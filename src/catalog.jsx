import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { hit, tokens } from './lib/search'
import { collection, doc, getDoc, onSnapshot } from 'firebase/firestore'
import { db } from './firebase'
import { useAuth } from './auth'
import { idbGet, idbSet } from './idb'
import { CHUNKS } from './lib/keys'

const Ctx = createContext(null)
export const useCatalog = () => useContext(Ctx)

async function getVers() {
  try { return (await getDoc(doc(db, 'meta', 'catalogVersion'))).data() || {} } catch { return null } // null = offline
}

// Downloads only the chunks whose version changed; everything else comes from IndexedDB.
async function sync(coll, key, vers) {
  const cached = (await idbGet(key)) || { chunks: {} }
  if (vers) {
    const todo = []
    for (let n = 0; n < CHUNKS; n++) {
      const v = vers[n] || 0, c = cached.chunks[n]
      if (v && (!c || c.v !== v)) todo.push([n, v])
      if (!v && c) delete cached.chunks[n]
    }
    for (let i = 0; i < todo.length; i += 8) {
      await Promise.all(todo.slice(i, i + 8).map(async ([n, v]) => {
        const s = await getDoc(doc(db, coll, String(n)))
        cached.chunks[n] = { v, m: s.exists() ? s.data().m || {} : {} }
      }))
    }
    if (todo.length) await idbSet(key, cached)
  }
  const out = new Map()
  for (const c of Object.values(cached.chunks)) for (const [k, v] of Object.entries(c.m)) out.set(k, v)
  return out
}

export function CatalogProvider({ children }) {
  const { user, role } = useAuth()
  const [st, setSt] = useState({ status: 'idle', map: new Map(), error: null })
  const [news, setNews] = useState(new Map())
  const pricesRef = useRef(null)
  const ratesRef = useRef(null)

  const load = useCallback(async () => {
    setSt((s) => ({ ...s, status: 'loading' }))
    pricesRef.current = null; ratesRef.current = null
    try {
      const vers = await getVers()
      const map = await sync('catalog', 'catalog', vers?.cv)
      setSt({ status: 'ready', map, error: null })
    } catch (e) { setSt((s) => ({ ...s, status: 'error', error: e })) }
  }, [])

  useEffect(() => { if (user) load(); else setSt({ status: 'idle', map: new Map(), error: null }) }, [user, load])

  // Items quick-added by staff, available for scanning immediately (before the admin applies them).
  useEffect(() => {
    if (!user) return
    return onSnapshot(collection(db, 'newItems'), (sn) => {
      const m = new Map()
      sn.forEach((d) => { const x = d.data(); m.set(d.id, [x.name, x.brand, x.size || '', x.style || '', x.gid]) })
      setNews(m)
    }, () => {})
  }, [user])

  const loadPrices = useCallback(async () => {
    if (role !== 'admin') return new Map()
    if (pricesRef.current) return pricesRef.current
    const vers = await getVers()
    pricesRef.current = await sync('catalogPrices', 'prices', vers?.pv)
    return pricesRef.current
  }, [role])

  // Rate only (selling price): readable by staff too.
  const loadRates = useCallback(async (force) => {
    if (ratesRef.current && !force) return ratesRef.current
    const vers = await getVers()
    ratesRef.current = await sync('catalogRates', 'rates', vers?.rv)
    return ratesRef.current
  }, [])

  useEffect(() => { if (st.status === 'ready') { loadRates().catch(() => {}); loadPrices().catch(() => {}) } }, [st.status, loadRates, loadPrices])

  const value = useMemo(() => {
    const { map } = st
    const lookup = (b) => map.get(b) || news.get(b) || null
    const all = () => [...map.entries(), ...news.entries()]
    const search = (q) => {
      const t = tokens(q)
      const res = []
      const pr = pricesRef.current, rt = ratesRef.current
      for (const [b, e] of all()) {
        const hay = `${e[0]} ${e[1]} ${e[2]} ${e[3]} ${b}`.toLowerCase()
        const p = pr?.get(b)
        const nums = p ? p.filter((n) => typeof n === 'number') : (typeof rt?.get(b) === 'number' ? [rt.get(b)] : [])
        if (hit(t, hay, nums)) res.push([b, e])
      }
      // Newest first: items quick-added by staff, then the highest barcodes (new barcodes are the largest numbers).
      const isNew = (b) => (news.has(b) ? 1 : 0)
      res.sort((x, y) => isNew(y[0]) - isNew(x[0]) || y[0].length - x[0].length || (x[0] < y[0] ? 1 : x[0] > y[0] ? -1 : 0))
      return res.slice(0, 60)
    }
    const dm = new Map()
    for (const [, e] of all()) {
      let d = dm.get(e[4])
      if (!d) { d = { gid: e[4], name: e[0], brand: e[1], style: e[3], sizes: [] }; dm.set(e[4], d) }
      if (e[2]) d.sizes.push(e[2])
    }
    const designs = [...dm.values()].sort((a, b) => a.brand.localeCompare(b.brand) || String(a.name).localeCompare(String(b.name), undefined, { numeric: true }))
    const sizesOf = (gid) => dm.get(gid)?.sizes || []
    return { ...st, news, lookup, search, designs, sizesOf, reload: load, loadPrices, loadRates, newItemGids: new Set([...news.values()].map((e) => e[4])) }
  }, [st, news, load, loadPrices, loadRates])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
