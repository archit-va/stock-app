import { useEffect, useMemo, useRef, useState } from 'react'
import { collection, doc, getDoc, limit, onSnapshot, orderBy, query, serverTimestamp, setDoc, updateDoc, where } from 'firebase/firestore'
import { db } from '../firebase'
import { useAuth } from '../auth'
import { useCatalog } from '../catalog'
import { useLocations, useOpenSessions } from '../hooks'
import { clearLocation, releasePhotoFlags, removeScan, removeScansBefore, writeScan } from '../scanApi'
import { feedback } from '../lib/feedback'
import { cleanBarcode, makeGid } from '../lib/keys'
import { flagNeedsPhoto, useGroupLive } from '../groups'
import { ColourDot } from '../components/ColourDot'
import { audit } from '../audit'
import CameraScan from '../components/CameraScan'
import PhoneLink from '../components/PhoneLink'
import { COLOUR_NAMES } from '../lib/colour'
import { applyNewItems } from '../catalogWrite'
import { Badge, btn, btn2, btnDanger, Card, inp } from '../ui'

const tone = { notStarted: 'slate', inProgress: 'amber', done: 'green' }
const timeOf = (t) => (t?.toDate ? t.toDate().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '')

export default function Scan() {
  const { name } = useAuth()
  const cat = useCatalog()
  const sessions = useOpenSessions()
  const locations = useLocations()
  const [sid, setSid] = useState(localStorage.getItem('sid') || '')
  const [locId, setLocId] = useState(localStorage.getItem('loc') || '')

  const session = sessions.list.find((s) => s.id === sid)
  const loc = locations.list.find((l) => l.id === locId)

  useEffect(() => {
    if (sessions.loaded && !session && sessions.list.length === 1) { setSid(sessions.list[0].id); localStorage.setItem('sid', sessions.list[0].id) }
  }, [sessions, session])

  if (cat.status === 'loading' || cat.status === 'idle') return <Card>Loading catalog…</Card>
  if (cat.status === 'error') return <Card><p className="text-red-600 text-sm">Could not load the catalog: {String(cat.error?.message || cat.error)}</p><button className={`${btn} mt-2`} onClick={cat.reload}>Retry</button></Card>
  if (!cat.map.size && !cat.news.size) return <Card>The catalog is empty. An admin needs to import the Excel file first.</Card>

  if (!session) {
    return (
      <Card>
        <h2 className="text-lg font-semibold mb-2">Choose a stock-take session</h2>
        {!sessions.loaded && <p className="text-sm text-slate-500">Loading…</p>}
        {sessions.loaded && !sessions.list.length && <p className="text-sm text-slate-600">No open session. Ask an admin to create one (Setup &gt; Sessions).</p>}
        <div className="flex flex-wrap gap-2">
          {sessions.list.map((s) => <button key={s.id} className={btn} onClick={() => { setSid(s.id); localStorage.setItem('sid', s.id) }}>{s.name}</button>)}
        </div>
      </Card>
    )
  }

  async function pickLoc(l) {
    if (l.status === 'inProgress' && l.claimedBy && l.claimedBy !== name &&
      !window.confirm(`${l.claimedBy} is already counting ${l.name}. Join anyway?`)) return
    if (l.status === 'done' && !window.confirm(`${l.name} is marked done. Count it again?`)) return
    try { await updateDoc(doc(db, 'locations', l.id), { status: 'inProgress', claimedBy: name }) } catch { /* status is informational */ }
    localStorage.setItem('loc', l.id); setLocId(l.id)
  }

  if (!loc) {
    return (
      <Card>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-semibold">Select location</h2>
          <span className="text-sm text-slate-600">{session.name} · <button className="underline" onClick={() => { setSid(''); localStorage.removeItem('sid') }}>change</button></span>
        </div>
        <p className="text-sm text-slate-600 mb-3">Scanning stays locked until you choose where you are counting.</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {locations.list.map((l) => (
            <button key={l.id} onClick={() => pickLoc(l)} className="rounded-xl border border-slate-300 bg-white p-3 text-left active:bg-slate-100">
              <div className="font-medium">{l.name}</div>
              <Badge tone={tone[l.status]}>{l.status}{l.claimedBy ? ` · ${l.claimedBy}` : ''}</Badge>
            </button>
          ))}
        </div>
        {locations.loaded && !locations.list.length && <p className="text-sm text-slate-600">No locations yet. An admin adds them under Setup &gt; Locations.</p>}
      </Card>
    )
  }
  return <ScanView key={`${sid}:${loc.id}`} session={session} loc={loc} onChangeLoc={() => { localStorage.removeItem('loc'); setLocId('') }} />
}

function ScanView({ session, loc, onChangeLoc }) {
  const { user, name, role } = useAuth()
  const cat = useCatalog()
  const sid = session.id
  const me = useMemo(() => ({ uid: user.uid, name }), [user.uid, name])
  const [counts, setCounts] = useState(new Map())
  const [scans, setScans] = useState([])
  const [tab, setTab] = useState('live')
  const [mine, setMine] = useState(false)
  const [card, setCard] = useState(null)
  const [sizePick, setSizePick] = useState(null)   // barcode whose piece is really another size
  const [unknown, setUnknown] = useState(null)
  const [toast, setToast] = useState('')
  const [camera, setCamera] = useState(false)
  const [existing, setExisting] = useState(0)
  const [q, setQ] = useState('')
  const inputRef = useRef(null)
  const last = useRef({ code: '', t: 0 })
  const first = useRef(true)
  const flagged = useRef(new Set())
  const g = useGroupLive(card?.entry?.[4])

  useEffect(() => onSnapshot(query(collection(db, 'sessions', sid, 'counts'), where('locationId', '==', loc.id)), (sn) => {
    const m = new Map()
    sn.forEach((d) => { const x = d.data(); if (x.qty > 0) m.set(x.barcode, x.qty) })
    setCounts(m)
    if (first.current) { first.current = false; setExisting([...m.values()].reduce((a, b) => a + b, 0)) }
  }, (e) => setToast(e.message)), [sid, loc.id])

  const [lim, setLim] = useState(100)
  useEffect(() => onSnapshot(
    query(collection(db, 'sessions', sid, 'scans'), where('locationId', '==', loc.id), orderBy('at', 'desc'), limit(lim)),
    (sn) => setScans(sn.docs.map((d) => ({ id: d.id, pending: d.metadata.hasPendingWrites, ...d.data({ serverTimestamps: 'estimate' }) }))),
    (e) => setToast(e.message)), [sid, loc.id, lim])

  // Photo pending: flag the design once per device when it has no image yet.
  useEffect(() => {
    if (!card || !g.loaded || g.data?.imageUrl) return
    const gid = card.entry[4]
    if (flagged.current.has(gid)) return
    flagged.current.add(gid)
    flagNeedsPhoto(gid, { brand: card.entry[1], style: card.entry[3], name: card.entry[0] }, loc.name, !!g.data).catch(() => {})
  }, [card, g.loaded, g.data?.imageUrl, loc.name])

  // Keep the hardware-scanner input focused whenever nothing else is being edited.
  useEffect(() => {
    const t = setInterval(() => {
      const a = document.activeElement
      if (!camera && !unknown && (!a || a === document.body)) inputRef.current?.focus()
    }, 800)
    return () => clearInterval(t)
  }, [camera, unknown])

  // Newest-scanned first, so rows keep their place while + / − are pressed.
  const order = useMemo(() => {
    const seen = []
    for (const sc of scans) if (sc.source === 'scan' && counts.has(sc.barcode) && !seen.includes(sc.barcode)) seen.push(sc.barcode)
    for (const b of counts.keys()) if (!seen.includes(b)) seen.push(b)
    return seen.map((b) => [b, counts.get(b)])
  }, [scans, counts])
  const total = useMemo(() => [...counts.values()].reduce((a, b) => a + b, 0), [counts])
  const myScans = scans.filter((s) => s.uid === user.uid)
  const onErr = (e) => setToast(String(e.message || e))

  const release = (barcodes) => releasePhotoFlags({ sid, barcodes, map: cat.map }).catch(() => {})
  const add = (barcode, qty, source) => {
    const p = writeScan({ sid, locId: loc.id, barcode, qty, source, user: me, onErr })
    if (qty < 0) p.then(() => release([barcode]))
    return p
  }

  function onCode(raw) {
    const code = cleanBarcode(raw)
    if (!code) return
    const entry = cat.lookup(code)
    if (!entry) { feedback('bad'); setUnknown(code); return }
    const now = Date.now()
    const dup = last.current.code === code && now - last.current.t < 2000
    last.current = { code, t: now }
    add(code, 1, 'scan')
    feedback(dup ? 'warn' : 'ok')
    setToast('')
    setCard({ code, entry, dup, at: now })
  }

  const onKey = (e) => {
    if (e.key === 'Enter' || e.key === 'Tab') {
      e.preventDefault()
      const v = e.currentTarget.value
      e.currentTarget.value = ''
      if (v.trim()) onCode(v)
    }
  }

  const undoLast = () => { const sc = myScans[0]; if (sc) removeScan({ sid, scan: sc, user: me, onErr }).then(() => release([sc.barcode])); setCard(null) }
  const delScan = (s) => {
    if (!window.confirm('Delete this scan?')) return
    removeScan({ sid, scan: s, user: me, onErr }).then(() => release([s.barcode]))
    audit('scan.delete', `${s.barcode} x${s.qty} at ${loc.name} (scanned by ${s.name})`)
  }
  async function delBefore(s) {
    const when = timeOf(s.at)
    if (!window.confirm(`Delete ALL scans at ${loc.name} made BEFORE this one (${when})? This scan and everything after it stay. Download a backup first if you are unsure.`)) return
    try {
      const { n, pieces, barcodes } = await removeScansBefore({ sid, locId: loc.id, scan: s })
      release(barcodes); audit('scan.deleteBefore', `${loc.name}: ${n} scans (${pieces} pieces) before ${s.barcode} at ${when}`)
      window.alert(`${n} scans (${pieces} pieces) removed.`)
    } catch (e) { onErr(e) }
  }
  // The tag of the piece in hand is missing, so another size was scanned: move one piece to the real size.
  const sizeOptions = useMemo(() => {
    if (!sizePick) return []
    const gid = cat.lookup(sizePick)?.[4]
    const out = []
    const seen = new Set()
    for (const m of [cat.map, cat.news]) for (const [b, e] of m) if (e[4] === gid && !seen.has(b)) { seen.add(b); out.push([b, e[2] || '–', counts.get(b) || 0]) }
    return out.sort((a, b) => String(a[1]).localeCompare(String(b[1]), undefined, { numeric: true }))
  }, [sizePick, cat.map, cat.news, counts])
  const moveSize = (toBarcode) => {
    const from = sizePick
    if (!from || !toBarcode || toBarcode === from) return setSizePick(null)
    const sc = myScans.find((s) => s.barcode === from && s.locationId === loc.id && s.qty > 0 && !s.tag)
    if (sc) removeScan({ sid, scan: sc, user: me, onErr }); else writeScan({ sid, locId: loc.id, barcode: from, qty: -1, source: 'manual', user: me, onErr })
    writeScan({ sid, locId: loc.id, barcode: toBarcode, qty: 1, source: sc ? 'scan' : 'manual', user: me, onErr, tag: from })
    audit('scan.size', `${cat.lookup(from)?.[0]}: ${cat.lookup(from)?.[2]} -> ${cat.lookup(toBarcode)?.[2]} at ${loc.name}`)
    if (card?.code === from) setCard({ code: toBarcode, entry: cat.lookup(toBarcode), dup: false, at: Date.now(), tagSize: cat.lookup(from)?.[2] })
    setSizePick(null)
    setTimeout(() => release([from]), 1500)
  }
  const setExact = (barcode, cur) => {
    const v = window.prompt(`Exact quantity of this item at ${loc.name}`, String(cur))
    if (v === null) return
    const n = parseInt(v, 10)
    if (!(n >= 0)) return setToast('Enter a whole number, 0 or more.')
    if (n !== cur) add(barcode, n - cur, 'manual')
  }

  async function quickAdd(f) {
    const item = { barcode: unknown, name: f.name.trim(), brand: f.brand.trim(), size: f.size.trim(), style: f.style.trim() }
    item.gid = makeGid(item.brand, item.style, item.name)
    const extra = {}
    const n = (v) => { const x = parseFloat(String(v).replace(/[₹,\s]/g, '')); return Number.isFinite(x) ? x : null }
    if (n(f.rate) !== null) extra.rate = n(f.rate)
    if (role === 'admin') ['pur', 'mrp', 'wp'].forEach((k) => { if (n(f[k]) !== null) extra[k] = n(f[k]) })
    if (f.colour.trim()) extra.colour = f.colour.trim()
    const cu = Object.fromEntries(Object.entries(f.custom).filter(([, v]) => String(v).trim() !== ''))
    if (Object.keys(cu).length) extra.custom = cu
    try {
      await setDoc(doc(db, 'newItems', unknown), { ...item, ...extra, by: name, at: serverTimestamp() })
      if (role === 'admin') { await applyNewItems({ existing: cat.map, existingPrices: await cat.loadPrices() }); await cat.reload() }
    } catch (e) { return onErr(new Error('Could not add the item (it may already exist): ' + e.message)) }
    try {   // make sure the design record exists and is marked "needs a photo", without waiting for the scan card
      const gs = await getDoc(doc(db, 'groups', item.gid))
      if (!gs.exists() || !gs.data().imageUrl) await flagNeedsPhoto(item.gid, { brand: item.brand, style: item.style, name: item.name }, loc.name, gs.exists())
    } catch (e) { onErr(new Error('Item added, but it could not be listed for a photo: ' + (e.message || e))) }
    const code = unknown
    setUnknown(null)
    add(code, 1, 'scan')
    feedback('ok')
    setCard({ code, entry: [item.name, item.brand, item.size, item.style, item.gid], dup: false, at: Date.now() })
  }

  async function markDone() {
    if (!window.confirm(`Mark ${loc.name} as done?`)) return
    try { await updateDoc(doc(db, 'locations', loc.id), { status: 'done', claimedBy: '' }) } catch { /* informational */ }
    onChangeLoc()
  }
  async function clearHere() {
    if (!window.confirm(`Delete ALL counts at ${loc.name} in this session and start again?`)) return
    try { const { n, barcodes } = await clearLocation(sid, loc.id); release(barcodes); audit('location.clear', `${loc.name}: ${n} scans removed`); setExisting(0); setCard(null) } catch (e) { onErr(e) }
  }

  const searchRes = useMemo(() => (q.trim().length >= 2 ? cat.search(q) : []), [q, cat])
  const rows = (mine ? myScans : scans)
  const photoPending = card && g.loaded && !g.data?.imageUrl

  return (
    <div className="space-y-3">
      <Card className="flex flex-wrap items-center gap-2 !p-3">
        <div className="min-w-0">
          <div className="text-xs text-slate-500">{session.name}</div>
          <div className="font-semibold text-lg leading-tight">{loc.name}</div>
        </div>
        <div className="ml-auto flex flex-wrap gap-2 print:hidden">
          <PhoneLink />
          <button className={btn2} onClick={() => setCamera(true)}>Camera</button>
          <button className={btn2} onClick={onChangeLoc}>Change location</button>
          <button className={btn2} onClick={markDone}>Mark done</button>
        </div>
      </Card>

      {existing > 0 && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-sm flex flex-wrap items-center gap-2">
          <span>{loc.name} already has {existing} pieces counted in this session.</span>
          <button className={btn2} onClick={() => setExisting(0)}>Continue adding</button>
          {role === 'admin' && <button className={btnDanger} onClick={clearHere}>Clear and restart</button>}
        </div>
      )}

      <Card className="!p-3">
        <input ref={inputRef} autoFocus onKeyDown={onKey} className={`${inp} text-lg`} placeholder="Scan barcode here…" inputMode="none" aria-label="Scan barcode" />
        <div className="mt-2 flex gap-4 text-sm text-slate-600">
          <span><b className="text-slate-900">{total}</b> pieces here</span>
          <span><b className="text-slate-900">{counts.size}</b> barcodes</span>
        </div>
        {toast && <p className="text-sm text-red-600 mt-1">{toast}</p>}
      </Card>

      {card && (
        <Card className={`!p-3 flex gap-3 ${card.dup ? 'border-amber-400 bg-amber-50' : 'border-green-300 bg-green-50'}`}>
          {(g.data?.thumbUrl || g.data?.imageUrl || g.data?.tiny)
            ? <img src={g.data.thumbUrl || g.data.imageUrl || g.data.tiny} alt="" className="w-24 h-24 rounded-lg object-cover bg-white shrink-0" />
            : <div className="w-24 h-24 rounded-lg bg-white text-slate-400 text-xs flex items-center justify-center shrink-0">no photo</div>}
          <div className="min-w-0 flex-1">
            <div className="text-lg font-semibold leading-tight">{card.entry[0]}</div>
            <div className="text-sm text-slate-700">{card.entry[1]}{card.entry[3] ? ` · ${card.entry[3]}` : ''}{card.entry[2] ? ` · Size ${card.entry[2]}` : ''} {card.tagSize && <span className="text-amber-700">(tag said {card.tagSize})</span>} <ColourDot label={g.data?.colour} /></div>
            <div className="text-sm mt-1">At {loc.name}: <b className="text-xl">{counts.get(card.code) || 0}</b></div>
            <div className="flex flex-wrap gap-1 mt-1 items-center">
              {card.dup && <Badge tone="amber">Possible double scan</Badge>}
              {photoPending && <Badge tone="amber">Photo pending · Design {card.entry[0]}</Badge>}
              {card && g.loaded && g.data?.imageUrl && <Badge tone="green">Photo added ✓ · Design {card.entry[0]}</Badge>}
              <button className={`${card.dup ? btn : btn2} !py-1`} onClick={undoLast}>Undo</button>
              <button className={`${btn2} !py-1`} onClick={() => setSizePick(card.code)}>Change size</button>
            </div>
          </div>
        </Card>
      )}

      <Card className="!p-3">
        <input className={inp} placeholder="Barcode damaged? Search item by name, brand or size…" value={q} onChange={(e) => setQ(e.target.value)} />
        {searchRes.length > 0 && (
          <ul className="mt-2 divide-y divide-slate-100 max-h-72 overflow-auto">
            {searchRes.map(([b, e]) => (
              <li key={b} className="py-1.5 flex items-center gap-2">
                <div className="min-w-0 flex-1 text-sm"><b>{e[0]}</b> · {e[1]} {e[3]} {e[2] && `· ${e[2]}`}<div className="text-xs text-slate-500">{b}</div></div>
                <button className={btn} onClick={() => { onCode(b); setQ('') }}>+1</button>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <div className="flex items-center gap-2 print:hidden">
        {[['live', 'Live scans'], ['items', 'Counted items']].map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)} className={`px-3 py-1.5 rounded-full text-sm ${tab === k ? 'bg-slate-900 text-white' : 'bg-white border border-slate-300'}`}>{l}</button>
        ))}
        <button className={`${btnDanger} ml-auto`} onClick={undoLast} disabled={!myScans.length}>Undo last scan</button>
      </div>

      {tab === 'live' ? (
        <Card className="!p-3">
          <label className="text-sm flex items-center gap-2 mb-2"><input type="checkbox" checked={mine} onChange={(e) => setMine(e.target.checked)} /> Only my scans</label>
          <ul className="divide-y divide-slate-100">
            {rows.map((s) => {
              const e = cat.lookup(s.barcode)
              return (
                <li key={s.id} className="py-1.5 flex items-center gap-2 text-sm">
                  <span className="text-xs text-slate-500 w-16 shrink-0">{timeOf(s.at)}</span>
                  <span className="min-w-0 flex-1 truncate">{e ? `${e[0]} · ${e[1]}${e[2] ? ' · ' + e[2] : ''}` : s.barcode}{s.tag && cat.lookup(s.tag)?.[2] ? ` (tag ${cat.lookup(s.tag)[2]})` : ''}</span>
                  <span className={`font-semibold ${s.qty < 0 ? 'text-red-600' : ''}`}>{s.qty > 0 ? '+' : ''}{s.qty}</span>
                  <span className="text-xs text-slate-500 hidden sm:inline">{s.name}</span>
                  {s.pending && <span className="text-xs text-amber-600">syncing</span>}
                  {(s.uid === user.uid || role === 'admin') && <button className="text-red-600 text-xs underline" onClick={() => delScan(s)}>delete</button>}
                  {role === 'admin' && !s.pending && <button className="text-red-600 text-xs underline" onClick={() => delBefore(s)}>delete all before</button>}
                </li>
              )
            })}
            {!rows.length && <li className="py-2 text-sm text-slate-500">No scans yet.</li>}
          </ul>
          {scans.length >= lim && <button className="mt-2 text-sm underline text-slate-600" onClick={() => setLim((n) => n + 300)}>Show more (older scans)</button>}
        </Card>
      ) : (
        <Card className="!p-3">
          <ul className="divide-y divide-slate-100">
            {[...order].map(([b, n]) => {
              const e = cat.lookup(b)
              return (
                <li key={b} className="py-1.5 flex items-center gap-2 text-sm">
                  <span className="min-w-0 flex-1 truncate">{e ? `${e[0]} · ${e[1]}${e[2] ? ' · ' + e[2] : ''}` : b}</span>
                  <button className={btn2} onClick={() => setSizePick(b)}>Size</button>
                  <button className={btn2} onClick={() => add(b, -1, 'manual')}>−</button>
                  <button className="min-w-10 font-semibold underline" onClick={() => setExact(b, n)}>{n}</button>
                  <button className={btn2} onClick={() => add(b, 1, 'manual')}>+</button>
                </li>
              )
            })}
            {!counts.size && <li className="py-2 text-sm text-slate-500">Nothing counted here yet.</li>}
          </ul>
        </Card>
      )}

      {sizePick && <SizeDialog entry={cat.lookup(sizePick)} from={sizePick} options={sizeOptions} onMove={moveSize} onClose={() => setSizePick(null)} />}
      {unknown && <UnknownDialog role={role} code={unknown} onAdd={quickAdd} onClose={() => setUnknown(null)} />}
      {camera && <CameraScan onCode={onCode} onClose={() => setCamera(false)} />}
    </div>
  )
}

function UnknownDialog({ role, code, onAdd, onClose }) {
  const [f, setF] = useState({ name: '', brand: '', size: '', style: '', colour: '', rate: '', pur: '', mrp: '', wp: '', custom: {} })
  const [form, setForm] = useState(false)
  const [fields, setFields] = useState([])
  useEffect(() => { getDoc(doc(db, 'settings', 'customFields')).then((d) => setFields(d.data()?.fields || [])).catch(() => {}) }, [])
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const setC = (k, v) => setF({ ...f, custom: { ...f.custom, [k]: v } })
  const ok = f.name.trim() && f.brand.trim() && f.size.trim()
  return (
    <div className="fixed inset-0 z-40 bg-black/50 flex items-end sm:items-center justify-center p-3 overflow-auto">
      <div className="bg-white rounded-2xl p-4 w-full max-w-md border-2 border-red-400 max-h-full overflow-auto">
        <h3 className="font-semibold text-red-700">Unknown barcode</h3>
        <p className="font-mono text-sm mb-3">{code}</p>
        {!form ? (
          <div className="flex flex-col gap-2">
            <button className={btn} onClick={() => setForm(true)}>Add as new item and count it</button>
            <button className={btn2} onClick={onClose}>Dismiss</button>
          </div>
        ) : (
          <form className="space-y-2" onSubmit={(e) => { e.preventDefault(); if (ok) onAdd(f) }}>
            <input className={inp} placeholder="Item name *" value={f.name} onChange={set('name')} autoFocus />
            <input className={inp} placeholder="Brand *" value={f.brand} onChange={set('brand')} />
            <div className="flex gap-2"><input className={inp} placeholder="Size *" value={f.size} onChange={set('size')} /><input className={inp} placeholder="Style" value={f.style} onChange={set('style')} /></div>
            <input className={inp} list="uk-colours" placeholder="Colour" value={f.colour} onChange={set('colour')} />
            <datalist id="uk-colours">{COLOUR_NAMES.map((n) => <option key={n} value={n} />)}</datalist>
            <div className="grid grid-cols-2 gap-2">
              <input className={inp} inputMode="decimal" placeholder="Rate" value={f.rate} onChange={set('rate')} />
              {role === 'admin' && <>
                <input className={inp} inputMode="decimal" placeholder="Pur.P." value={f.pur} onChange={set('pur')} />
                <input className={inp} inputMode="decimal" placeholder="MRP" value={f.mrp} onChange={set('mrp')} />
                <input className={inp} inputMode="decimal" placeholder="WP" value={f.wp} onChange={set('wp')} />
              </>}
            </div>
            {fields.map((c) => c.type === 'dropdown'
              ? <select key={c.key} className={inp} value={f.custom[c.key] ?? ''} onChange={(e) => setC(c.key, e.target.value)}><option value="">{c.label}</option>{c.options.map((o) => <option key={o}>{o}</option>)}</select>
              : <input key={c.key} className={inp} type={c.type === 'number' ? 'number' : 'text'} placeholder={c.label} value={f.custom[c.key] ?? ''} onChange={(e) => setC(c.key, e.target.value)} />)}
            <div className="flex gap-2"><button className={btn} disabled={!ok}>Add and count</button><button type="button" className={btn2} onClick={onClose}>Cancel</button></div>
            <p className="text-xs text-slate-500">{role === 'admin' ? 'Goes straight into the catalog.' : 'An admin applies it to the catalog from the Import page. Add the photo in the Photos tab.'} Name, brand and size are required.</p>
          </form>
        )}
      </div>
    </div>
  )
}

function SizeDialog({ entry, from, options, onMove, onClose }) {
  const [to, setTo] = useState('')
  const here = options.find((o) => o[0] === from)
  return (
    <div className="fixed inset-0 z-40 bg-black/50 flex items-end sm:items-center justify-center p-3">
      <div className="bg-white rounded-2xl p-4 w-full max-w-md">
        <h3 className="font-semibold">Which size is this piece?</h3>
        <p className="text-sm text-slate-600 mb-3">{entry?.[0]} · {entry?.[1]}. Tag scanned: <b>{here?.[1] || '–'}</b>. Pick the real size.</p>
        <div className="grid grid-cols-2 gap-2">
          {options.map(([b, size, n]) => (
            <button key={b} disabled={b === from} onClick={() => setTo(b)}
              className={`rounded-lg border px-3 py-2 text-left flex justify-between items-center ${b === from ? 'bg-slate-100 text-slate-400' : to === b ? 'border-2 border-blue-600' : 'border-slate-300'}`}>
              <span className="font-medium">{size}</span><span className="text-xs text-slate-500">{b === from ? 'scanned' : `${n} counted`}</span>
            </button>
          ))}
        </div>
        <div className="flex gap-2 mt-3">
          <button className={btn2} onClick={onClose}>Cancel</button>
          <button className={btn} disabled={!to} onClick={() => onMove(to)}>{to ? `Move 1 piece to ${options.find((o) => o[0] === to)?.[1]}` : 'Pick a size'}</button>
        </div>
      </div>
    </div>
  )
}
