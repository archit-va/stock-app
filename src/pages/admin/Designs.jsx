import { useEffect, useMemo, useState } from 'react'
import { hit, tokens } from '../../lib/search'
import { barcodesByGid } from '../../lib/rates'
import { collection, doc, getDoc, getDocs, query, setDoc, where, writeBatch } from 'firebase/firestore'
import { decodeImage, renderPixels } from '../../lib/image'
import { detectColour } from '../../lib/colour'
import { db } from '../../firebase'
import { useCatalog } from '../../catalog'
import { forgetGroup, uploadGroupPhoto } from '../../groups'
import { mergeGroups } from '../../catalogWrite'
import { audit } from '../../audit'
import Thumb from '../../components/Thumb'
import ItemDialog from '../../components/ItemDialog'
import { ColourDot, ColourOf } from '../../components/ColourDot'
import { btn, btn2, inp, Card, Err } from '../../ui'

const label = (d) => `${d.brand} · ${d.name}${d.style ? ' · ' + d.style : ''}`

export default function Designs() {
  const cat = useCatalog()
  const [q, setQ] = useState('')
  const [fields, setFields] = useState([])
  const [edit, setEdit] = useState(null)   // gid whose custom fields are open
  const [vals, setVals] = useState({})
  const [mergeSrc, setMergeSrc] = useState(null)
  const [tq, setTq] = useState('')
  const [busy, setBusy] = useState('')
  const [err, setErr] = useState(null)
  const [rev, setRev] = useState(0)
  const [dlg, setDlg] = useState('')
  const [cmap, setCmap] = useState(null)   // gid -> colour, loaded on demand (one read per coloured design)
  const [cfilter, setCfilter] = useState('')

  useEffect(() => { getDoc(doc(db, 'settings', 'customFields')).then((d) => setFields(d.data()?.fields || [])).catch(() => {}) }, [])

  const [pmap, setPmap] = useState(new Map())   // barcode -> [pur, mrp, rate, wp], so a number in the search matches a price
  useEffect(() => { cat.loadPrices().then(setPmap).catch(() => {}) }, [cat.status]) // eslint-disable-line
  const byG = useMemo(() => barcodesByGid(cat.map), [cat.map])
  const match = (t) => { const tk = tokens(t); return (d) => hit(tk, `${d.brand} ${d.name} ${d.style} ${cmap?.get(d.gid) || ''}`.toLowerCase(), (byG.get(d.gid) || []).flatMap((b) => (pmap.get(b) || []).filter((n) => typeof n === 'number'))) }
  const list = useMemo(() => cat.designs.filter(match(q)).filter((d) => !cfilter || cmap?.get(d.gid) === cfilter).slice(0, 40), [cat.designs, q, cfilter, cmap, pmap, byG]) // eslint-disable-line
  const colourCounts = useMemo(() => { const m = new Map(); cmap?.forEach((c) => m.set(c, (m.get(c) || 0) + 1)); return [...m].sort((a, b) => b[1] - a[1]) }, [cmap])
  const targets = useMemo(() => (tq.trim() ? cat.designs.filter(match(tq)).slice(0, 8) : []), [cat.designs, tq, pmap, byG, cmap]) // eslint-disable-line

  const guard = (fn) => async (...a) => { setErr(null); try { await fn(...a) } catch (e) { setErr(e); setBusy('') } }

  const loadColours = guard(async () => {
    const sn = await getDocs(query(collection(db, 'groups'), where('colour', '!=', '')))
    setCmap(new Map(sn.docs.map((d) => [d.id, d.data().colour])))
  })

  // Re-reads the saved preview photo of every design whose colour was detected by the app and applies the current
  // colour names. Colours that someone typed or changed by hand are never touched.
  const redetect = guard(async () => {
    if (!window.confirm('Re-detect the colour of every design whose colour was set by the app? Colours typed by hand are not changed.')) return
    setBusy('redetect')
    const sn = await getDocs(query(collection(db, 'groups'), where('colourSrc', '==', 'auto')))
    const changes = []
    let seen = 0
    for (const d of sn.docs) {
      const x = d.data()
      if (!x.tiny) continue
      seen++
      try {
        const blob = await (await fetch(x.tiny)).blob()
        const img = await decodeImage(blob)
        let c = ''
        try { const px = renderPixels(img, 80); c = detectColour(px.data, px.w, px.h) } finally { img.cleanup() }
        if (c && c !== x.colour) changes.push([d.ref, c])
      } catch { /* skip a preview that cannot be read */ }
    }
    for (let i = 0; i < changes.length; i += 400) {
      const b = writeBatch(db)
      changes.slice(i, i + 400).forEach(([r, c]) => b.set(r, { colour: c }, { merge: true }))
      await b.commit()
    }
    audit('colour.redetect', `${changes.length} of ${seen}`)
    setBusy(''); setCmap(null)
    window.alert(`${changes.length} of ${seen} design(s) got a new colour name.`)
  })

  const photo = guard(async (gid, file) => {
    if (!file) return
    setBusy(gid); await uploadGroupPhoto(gid, file); audit('design.photo', gid); setBusy(''); setRev((r) => r + 1)
  })
  const openEdit = guard(async (gid) => {
    const s = await getDoc(doc(db, 'groups', gid))
    setVals(s.data()?.custom || {}); setEdit(gid)
  })
  const saveEdit = guard(async () => {
    await setDoc(doc(db, 'groups', edit), { custom: vals }, { merge: true }); forgetGroup(edit); audit('design.fields', edit); setEdit(null)
  })
  const doMerge = guard(async (tgt) => {
    if (!window.confirm(`Merge "${mergeSrc}" into "${tgt}"? All its barcodes move to the target design.`)) return
    setBusy('merge')
    const n = await mergeGroups({ src: mergeSrc, tgt, existing: cat.map })
    await cat.reload(); setMergeSrc(null); setTq(''); setBusy(''); setRev((r) => r + 1)
    window.alert(`${n} barcode(s) moved.`)
  })

  return (
    <Card>
      <h2 className="text-lg font-semibold">Designs</h2>
      <p className="text-sm text-slate-600 mb-3">Replace a photo, fill custom fields, or merge duplicate designs (for example "EV" and "E V"). Showing the first 40 matches.</p>
      <input className={inp} placeholder="Search brand, item name or style…" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="flex flex-wrap gap-1.5 mt-2 items-center">
        <button className={btn2} disabled={busy === 'redetect'} onClick={redetect}>{busy === 'redetect' ? 'Re-detecting…' : 'Re-detect colours'}</button>
        <button className={btn2} onClick={loadColours}>{cmap ? 'Refresh colours' : 'Filter by colour'}</button>
        {cmap && !colourCounts.length && <span className="text-sm text-slate-500">No colours found yet. They are detected when a photo is uploaded.</span>}
        {colourCounts.map(([c, n]) => (
          <button key={c} onClick={() => setCfilter(cfilter === c ? '' : c)} className={`px-2 py-1 rounded-full text-sm border ${cfilter === c ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-300'}`}>
            <ColourDot label={c} /> <span className={cfilter === c ? 'text-white' : 'text-slate-500'}>{n}</span>
          </button>
        ))}
      </div>
      <Err e={err} />
      <ul className="divide-y divide-slate-100 mt-2">
        {list.map((d) => (
          <li key={d.gid + rev} className="py-2">
            <div className="flex items-center gap-2 flex-wrap">
              <Thumb gid={d.gid} size={56} />
              <div className="min-w-0 flex-1"><div className="font-medium">{label(d)}</div><div className="text-xs text-slate-500">{[...new Set(d.sizes)].join(', ') || 'no sizes'} <ColourOf gid={d.gid} /></div></div>
              <label className={`${btn2} cursor-pointer`}>{busy === d.gid ? 'Uploading…' : 'Photo'}
                <input type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => { photo(d.gid, e.target.files[0]); e.target.value = '' }} /></label>
              <button className={btn2} onClick={() => setDlg(d.gid)}>Details</button>
              {fields.length > 0 && <button className={btn2} onClick={() => openEdit(d.gid)}>Fields</button>}
              <button className={btn2} onClick={() => { setMergeSrc(d.gid); setTq('') }}>Merge…</button>
            </div>
            {edit === d.gid && (
              <div className="mt-2 p-3 rounded-lg bg-slate-50 grid gap-2 sm:grid-cols-2">
                {fields.map((f) => (
                  <label key={f.key} className="text-sm">{f.label}
                    {f.type === 'dropdown'
                      ? <select className={inp} value={vals[f.key] ?? ''} onChange={(e) => setVals({ ...vals, [f.key]: e.target.value })}><option value="">-</option>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
                      : <input className={inp} type={f.type === 'number' ? 'number' : 'text'} value={vals[f.key] ?? ''} onChange={(e) => setVals({ ...vals, [f.key]: e.target.value })} />}
                  </label>
                ))}
                <div className="flex gap-2"><button className={btn} onClick={saveEdit}>Save</button><button className={btn2} onClick={() => setEdit(null)}>Cancel</button></div>
              </div>
            )}
            {mergeSrc === d.gid && (
              <div className="mt-2 p-3 rounded-lg bg-amber-50 border border-amber-200">
                <p className="text-sm mb-2">Merge <b>{label(d)}</b> into which design? (This one disappears; the target keeps its photo, or inherits this one's if it has none.)</p>
                <input className={inp} placeholder="Search target design…" value={tq} onChange={(e) => setTq(e.target.value)} autoFocus />
                <ul className="mt-1">{targets.filter((t) => t.gid !== d.gid).map((t) => (
                  <li key={t.gid} className="py-1 flex items-center gap-2"><span className="text-sm flex-1">{label(t)}</span><button className={btn} disabled={busy === 'merge'} onClick={() => doMerge(t.gid)}>Merge into this</button></li>
                ))}</ul>
                <button className={`${btn2} mt-2`} onClick={() => setMergeSrc(null)}>Cancel</button>
              </div>
            )}
          </li>
        ))}
        {!list.length && <li className="py-2 text-sm text-slate-500">No designs found.</li>}
      </ul>
      {dlg && <ItemDialog gid={dlg} onClose={() => { setDlg(''); setRev((r) => r + 1) }} />}
    </Card>
  )
}
