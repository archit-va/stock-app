import { useEffect, useMemo, useState } from 'react'
import { collection, deleteDoc, doc, onSnapshot } from 'firebase/firestore'
import { db } from '../firebase'
import { useCatalog } from '../catalog'
import { applyRateEdits } from '../catalogWrite'
import { audit } from '../audit'
import { barcodesByGid, inr, rangeText, rateRange } from '../lib/rates'
import { btn, btn2, Card, Err } from '../ui'

// Admin: Rate changes proposed by staff. Apply = update every size + lock the barcodes against the Excel import.
export default function RateEdits() {
  const cat = useCatalog()
  const [rows, setRows] = useState([])
  const [rates, setRates] = useState(new Map())
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState(null)
  const byGid = useMemo(() => barcodesByGid(cat.map), [cat.map])

  useEffect(() => onSnapshot(collection(db, 'rateEdits'), (sn) => setRows(sn.docs.map((d) => ({ gid: d.id, ...d.data() }))), () => {}), [])
  useEffect(() => {   // admin: Rate-only copy plus the full price list
    let on = true
    ;(async () => {
      const m = new Map(await cat.loadRates())
      for (const [b, p] of await cat.loadPrices()) if (typeof p[2] === 'number') m.set(b, p[2])
      if (on) setRates(m)
    })().catch(() => {})
    return () => { on = false }
  }, [cat.map]) // eslint-disable-line

  async function apply(list) {
    setErr(null); setBusy(true)
    try {
      const prices = await cat.loadPrices()
      await applyRateEdits({ edits: list.map((r) => ({ gid: r.gid, rate: r.rate })), existing: cat.map, existingPrices: prices })
      await cat.reload()
    } catch (e) { setErr(e) }
    setBusy(false)
  }
  async function reject(r) { await deleteDoc(doc(db, 'rateEdits', r.gid)).catch(setErr); audit('rate.reject', `${r.gid}=${r.rate}`) }

  if (!rows.length) return null
  return (
    <Card>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <h3 className="font-semibold">Rate changes from staff ({rows.length})</h3>
        <button className={btn} disabled={busy} onClick={() => apply(rows)}>{busy ? 'Applying…' : 'Apply all'}</button>
      </div>
      <p className="text-xs text-slate-500 mb-2">Applying changes the Rate of every size of the design and locks those barcodes against the Excel import.</p>
      <Err e={err} />
      <ul className="divide-y divide-slate-100">
        {rows.map((r) => (
          <li key={r.gid} className="py-2 flex items-center gap-2 flex-wrap">
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium">{r.label || r.gid}</div>
              <div className="text-xs text-slate-600">{rangeText(rateRange(byGid.get(r.gid), rates))} → <b>{inr(r.rate)}</b>{r.by ? ` · by ${r.by}` : ''}</div>
            </div>
            <button className={btn} disabled={busy} onClick={() => apply([r])}>Apply</button>
            <button className={btn2} disabled={busy} onClick={() => reject(r)}>Reject</button>
          </li>
        ))}
      </ul>
    </Card>
  )
}
