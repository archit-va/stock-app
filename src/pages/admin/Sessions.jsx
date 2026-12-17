import { useEffect, useState } from 'react'
import { collection, onSnapshot, query, orderBy, addDoc, updateDoc, doc, serverTimestamp } from 'firebase/firestore'
import { db } from '../../firebase'
import { audit } from '../../audit'
import { useCatalog } from '../../catalog'
import { loadCounts } from '../../reportData'
import { buildRows, totals } from '../../lib/pivot'
import { btn, btn2, inp, Card, Err, Badge } from '../../ui'

const fmt = (t) => (t?.toDate ? t.toDate().toLocaleString('en-IN') : '')

export default function Sessions() {
  const [rows, setRows] = useState([])
  const [name, setName] = useState('')
  const [err, setErr] = useState(null)
  const cat = useCatalog()

  useEffect(() => onSnapshot(query(collection(db, 'sessions'), orderBy('createdAt', 'desc')),
    (s) => setRows(s.docs.map((d) => ({ id: d.id, ...d.data() }))), setErr), [])

  const go = (f) => async (...a) => { try { setErr(null); await f(...a) } catch (e) { setErr(e) } }

  const add = go(async () => {
    if (!name.trim()) return
    await addDoc(collection(db, 'sessions'), { name: name.trim(), status: 'open', createdAt: serverTimestamp(), closedAt: null, totals: null })
    audit('session.create', name.trim()); setName('')
  })
  // Lock first, then save a totals snapshot so closed sessions never change when prices change later.
  const close = go(async (r) => {
    if (!window.confirm(`Close "${r.name}"? Nobody can scan into it afterwards.`)) return
    await updateDoc(doc(db, 'sessions', r.id), { status: 'closed', closedAt: serverTimestamp() })
    audit('session.close', r.name)
    const [counts, prices] = await Promise.all([loadCounts(r.id), cat.loadPrices()])
    const t = totals(buildRows(counts, { lookup: cat.lookup, prices, locName: () => '' }))
    await updateDoc(doc(db, 'sessions', r.id), { totals: t })
  })
  const reopen = go(async (r) => {
    if (!window.confirm(`Reopen "${r.name}"?`)) return
    await updateDoc(doc(db, 'sessions', r.id), { status: 'open', closedAt: null })
    audit('session.reopen', r.name)
  })

  return (
    <Card>
      <h2 className="text-lg font-semibold mb-3">Stock-take sessions</h2>
      <p className="text-sm text-slate-600 mb-3">One session can cover many locations. Staff can only scan into open sessions.</p>
      <form className="flex gap-2 mb-4" onSubmit={(e) => { e.preventDefault(); add() }}>
        <input className={inp} placeholder="New session (e.g. Dec 2026 full count)" value={name} onChange={(e) => setName(e.target.value)} />
        <button className={btn}>Create</button>
      </form>
      <ul className="divide-y divide-slate-100">
        {rows.map((r) => (
          <li key={r.id} className="py-2 flex items-center gap-2 flex-wrap">
            <span className="font-medium">{r.name}</span>
            <Badge tone={r.status === 'open' ? 'green' : 'slate'}>{r.status}</Badge>
            <span className="text-xs text-slate-500">{fmt(r.createdAt)}</span>
            {r.totals && <span className="text-xs text-slate-600">{r.totals.pieces} pcs · ₹{Math.round(r.totals.cost).toLocaleString('en-IN')}</span>}
            <span className="ml-auto">
              {r.status === 'open'
                ? <button className={btn2} onClick={() => close(r)}>Close</button>
                : <button className={btn2} onClick={() => reopen(r)}>Reopen</button>}
            </span>
          </li>
        ))}
        {!rows.length && <li className="py-2 text-sm text-slate-500">No sessions yet.</li>}
      </ul>
      <Err e={err} />
    </Card>
  )
}
