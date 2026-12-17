import { useEffect, useRef, useState } from 'react'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../firebase'
import { useCatalog } from '../catalog'
import { uploadGroupPhoto, useGroupLive } from '../groups'
import { saveItem } from '../catalogWrite'
import { sizeCmp } from '../lib/pivot'
import { COLOUR_NAMES } from '../lib/colour'
import { ColourDot } from './ColourDot'
import { Badge, btn, btn2, Err, inp } from '../ui'

// Popup with the design's photo and every editable detail. `counts` (optional): Map barcode -> "Rack A 3, Godown 2".
export default function ItemDialog({ gid, counts, onClose }) {
  const cat = useCatalog()
  const g = useGroupLive(gid)
  const [prices, setPrices] = useState(null)
  const [fields, setFields] = useState([])
  const [design, setDesign] = useState({ name: '', brand: '', style: '' })
  const [rows, setRows] = useState([])
  const [custom, setCustom] = useState({})
  const [colour, setColour] = useState('')
  const [all, setAll] = useState({ pur: '', mrp: '', rate: '', wp: '' })
  const [touched, setTouched] = useState({})
  const [busy, setBusy] = useState('')
  const [err, setErr] = useState(null)
  const inited = useRef(false)

  useEffect(() => {
    Promise.all([cat.loadPrices(), getDoc(doc(db, 'settings', 'customFields'))])
      .then(([p, f]) => { setPrices(p); setFields(f.data()?.fields || []) }).catch(setErr)
  }, []) // eslint-disable-line

  useEffect(() => {
    if (inited.current || !prices || !g.loaded) return
    inited.current = true
    const es = [...cat.map].filter(([, e]) => e[4] === gid).sort((a, b) => sizeCmp(a[1][2], b[1][2]))
    const f = es[0]?.[1]
    setDesign({ name: f?.[0] ?? g.data?.itemName ?? '', brand: f?.[1] ?? g.data?.brand ?? '', style: f?.[3] ?? g.data?.style ?? '' })
    const rs = es.map(([b, e]) => {
      const p = prices.get(b) || []
      return { barcode: b, size: e[2], pur: p[0] ?? '', mrp: p[1] ?? '', rate: p[2] ?? '', wp: p[3] ?? '', locked: e[5] === 1 }
    })
    setRows(rs)
    const a = {}
    ;['pur', 'mrp', 'rate', 'wp'].forEach((k) => { a[k] = rs.length && rs.every((r) => String(r[k]) === String(rs[0][k])) ? rs[0][k] : '' })
    setAll(a)
    setCustom(g.data?.custom || {}); setColour(g.data?.colour || '')
  }, [prices, g.loaded]) // eslint-disable-line

  const setRow = (i, patch) => setRows(rows.map((r, k) => (k === i ? { ...r, ...patch } : r)))
  const setD = (k) => (e) => setDesign({ ...design, [k]: e.target.value })

  async function photo(file) {
    if (!file) return
    setBusy('photo'); setErr(null)
    try { await uploadGroupPhoto(gid, file) } catch (e) { setErr(e) }
    setBusy('')
  }
  async function save() {
    setBusy('save'); setErr(null)
    try {
      const out = rows.map((r) => {
        const n = { ...r }
        for (const k of Object.keys(touched)) if (touched[k] && String(all[k]).trim() !== '') n[k] = all[k]
        return n
      })
      await saveItem({ gid, design, rows: out, custom, colour: colour.trim(), existing: cat.map, existingPrices: prices })
      await cat.reload()
      onClose()
    } catch (e) { setErr(e); setBusy('') }
  }

  const ready = prices && g.loaded && inited.current
  return (
    <div className="fixed inset-0 z-40 bg-black/50 flex items-start justify-center p-2 sm:p-6 overflow-auto print:hidden">
      <div className="bg-white rounded-2xl w-full max-w-4xl p-4 my-2">
        <div className="flex items-start justify-between gap-2 mb-3">
          <h2 className="text-lg font-semibold">Item details</h2>
          <button className={btn2} onClick={onClose} disabled={busy === 'save'}>Close</button>
        </div>
        {!ready ? <p className="text-sm text-slate-500">Loading…</p> : (
          <>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="sm:w-56 shrink-0">
                {(g.data?.imageUrl || g.data?.tiny)
                  ? <img src={g.data.imageUrl || g.data.tiny} alt="" className="w-full rounded-xl bg-slate-100 object-cover" />
                  : <div className="w-full aspect-square rounded-xl bg-slate-100 text-slate-400 text-sm flex items-center justify-center">no photo</div>}
                <label className={`${btn2} mt-2 block text-center cursor-pointer`}>{busy === 'photo' ? 'Uploading…' : 'Change photo'}
                  <input type="file" accept="image/*" capture="environment" className="hidden" disabled={!!busy} onChange={(e) => { photo(e.target.files[0]); e.target.value = '' }} />
                </label>
              </div>
              <div className="flex-1 grid gap-2 sm:grid-cols-3 content-start">
                <label className="text-sm">Item name<input className={inp} value={design.name} onChange={setD('name')} /></label>
                <label className="text-sm">Brand<input className={inp} value={design.brand} onChange={setD('brand')} /></label>
                <label className="text-sm">Style<input className={inp} value={design.style} onChange={setD('style')} /></label>
                <label className="text-sm">Colour <ColourDot label={colour} />
                  <input className={inp} list="colour-names" placeholder="found from the photo" value={colour} onChange={(e) => setColour(e.target.value)} />
                  <datalist id="colour-names">{COLOUR_NAMES.map((n) => <option key={n} value={n} />)}</datalist>
                </label>
                {fields.map((f) => (
                  <label key={f.key} className="text-sm">{f.label}
                    {f.type === 'dropdown'
                      ? <select className={inp} value={custom[f.key] ?? ''} onChange={(e) => setCustom({ ...custom, [f.key]: e.target.value })}><option value="">-</option>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
                      : <input className={inp} type={f.type === 'number' ? 'number' : 'text'} value={custom[f.key] ?? ''} onChange={(e) => setCustom({ ...custom, [f.key]: e.target.value })} />}
                  </label>
                ))}
                <p className="text-xs text-slate-500 sm:col-span-3">Changing name, brand or style renames the design; the photo moves with it. Edited barcodes are locked against the Excel import.</p>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-slate-50 p-3">
              <p className="text-sm font-medium mb-1">Prices for all {rows.length} size(s)</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[['pur', 'Pur.P.'], ['mrp', 'MRP'], ['rate', 'Rate'], ['wp', 'WP']].map(([k, l]) => (
                  <label key={k} className="text-sm">{l}
                    <input className={inp} inputMode="decimal" value={all[k]} placeholder={rows.length > 1 && all[k] === '' ? 'sizes differ' : ''}
                      onChange={(e) => { setAll({ ...all, [k]: e.target.value }); setTouched({ ...touched, [k]: true }) }} />
                  </label>
                ))}
              </div>
              <p className="text-xs text-slate-500 mt-1">A value typed here is applied to every size. Leave a box empty to keep each size as it is.</p>
            </div>
            <details className="mt-3">
              <summary className="text-sm cursor-pointer text-slate-700">Prices per size</summary>
            <div className="overflow-x-auto mt-2">
              <table className="w-full text-sm">
                <thead><tr className="text-left text-slate-500"><th className="p-1">Barcode</th><th className="p-1">Size</th><th className="p-1">Pur.P.</th><th className="p-1">MRP</th><th className="p-1">Rate</th><th className="p-1">WP</th>{counts && <th className="p-1">Counted</th>}</tr></thead>
                <tbody>
                  {rows.map((r, i) => (
                    <tr key={r.barcode} className="border-t border-slate-100">
                      <td className="p-1 font-mono text-xs whitespace-nowrap">{r.barcode} {r.locked && <Badge tone="amber">locked</Badge>}</td>
                      <td className="p-1"><input className={`${inp} !w-20 !py-1`} value={r.size} onChange={(e) => setRow(i, { size: e.target.value })} /></td>
                      {['pur', 'mrp', 'rate', 'wp'].map((k) => (
                        <td key={k} className="p-1"><input className={`${inp} !w-24 !py-1`} inputMode="decimal" value={r[k]} onChange={(e) => setRow(i, { [k]: e.target.value })} /></td>
                      ))}
                      {counts && <td className="p-1 text-xs">{counts.get(r.barcode) || '–'}</td>}
                    </tr>
                  ))}
                  {!rows.length && <tr><td colSpan={7} className="p-2 text-slate-500">No catalog items for this design. If staff added it while scanning, apply it on the Import page first.</td></tr>}
                </tbody>
              </table>
            </div>
            </details>
          </>
        )}
        <Err e={err} />
        <div className="flex gap-2 mt-4">
          <button className={btn} onClick={save} disabled={!ready || !!busy}>{busy === 'save' ? 'Saving…' : 'Save changes'}</button>
          <button className={btn2} onClick={onClose} disabled={busy === 'save'}>Cancel</button>
        </div>
      </div>
    </div>
  )
}
