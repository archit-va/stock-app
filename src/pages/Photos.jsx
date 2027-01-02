import { useEffect, useMemo, useRef, useState } from 'react'
import { collection, doc, documentId, getDoc, getDocs, limit, onSnapshot, orderBy, query, serverTimestamp, setDoc, where } from 'firebase/firestore'
import { db } from '../firebase'
import { useCatalog } from '../catalog'
import { startGroupPhoto, useGroupLive } from '../groups'
import { ColourDot } from '../components/ColourDot'
import ItemDialog from '../components/ItemDialog'
import { useAuth } from '../auth'
import { useLocations } from '../hooks'
import { applyRateEdits } from '../catalogWrite'
import { COLOUR_NAMES } from '../lib/colour'
import { barcodesByGid, inr, rangeText, rateRange } from '../lib/rates'
import { audit } from '../audit'
import { Badge, btn, btn2, Card, Err, inp } from '../ui'

// One line, replaced by every new scan (any device): does the last scanned design need a photo?
function LastScan({ cat }) {
  const sid = localStorage.getItem('sid') || ''
  const [last, setLast] = useState(null)
  useEffect(() => {
    if (!sid) return
    return onSnapshot(collection(db, 'sessions', sid, 'stats'), (sn) => {
      let best = null
      sn.forEach((d) => { const x = d.data(); const t = x.lastAt?.toMillis?.(); if (x.lastBarcode && t && (!best || t > best.t)) best = { t, barcode: x.lastBarcode } })
      setLast(best)
    }, () => {})
  }, [sid])
  const row = last && cat.map.get(last.barcode)
  const g = useGroupLive(row?.[4])
  if (!row || !g.loaded) return null
  const has = !!g.data?.imageUrl
  return (
    <div className={`rounded-lg px-3 py-2 text-sm border ${has ? 'bg-green-50 border-green-300 text-green-800' : 'bg-amber-50 border-amber-300 text-amber-800'}`}>
      Last scanned: <b>{row[0]}</b>{row[1] ? ` · ${row[1]}` : ''} — {has ? 'photo already added ✓' : 'needs a photo ↓'}
    </div>
  )
}

const REQUIRED_FIELD = /fabric/i   // custom field that must be filled before "Save and next"

// "Finish this design": check name, Rate, photo, colour and custom fields, then go to the next design.
export default function Photos() {
  const cat = useCatalog()
  const { role, user, name: me } = useAuth()
  const [mode, setMode] = useState('flagged')
  const [rows, setRows] = useState([])
  const [err, setErr] = useState(null)
  const [busy, setBusy] = useState('')
  const [fields, setFields] = useState([])
  const [rates, setRates] = useState(new Map())
  const [pending, setPending] = useState(new Map())   // gid -> { rate, by }
  const [active, setActive] = useState('')
  const [form, setForm] = useState({ colour: '', custom: {}, rate: '' })
  const [tried, setTried] = useState(false)
  const [dlg, setDlg] = useState('')
  const locs = useLocations()
  const myLoc = locs.list.find((l) => l.id === localStorage.getItem('loc'))?.name || ''
  const [onlyMine, setOnlyMine] = useState(false)
  const [showAll, setShowAll] = useState(false)
  const mySid = localStorage.getItem('sid') || '', myLocId = localStorage.getItem('loc') || ''
  const [myGids, setMyGids] = useState(null)   // designs with pieces counted at this device's location in its session
  useEffect(() => {
    if (!onlyMine || !mySid || !myLocId) { setMyGids(null); return }
    return onSnapshot(query(collection(db, 'sessions', mySid, 'counts'), where('locationId', '==', myLocId)), (sn) => {
      const g = new Set()
      sn.forEach((d) => { const x = d.data(); if (x.qty > 0) { const e = cat.map.get(x.barcode) || cat.news?.get(x.barcode); if (e?.[4]) g.add(e[4]) } })
      setMyGids(g)
    }, () => setMyGids(null))
  }, [onlyMine, mySid, myLocId, cat.map, cat.news])
  const [up, setUp] = useState({})   // gid -> 'up' | 'fail'
  const mine = useRef(new Set())   // designs photographed on this screen: stay listed until Save and next
  const files = useRef({}), labels = useRef({}), touched = useRef({})
  const byGid = useMemo(() => barcodesByGid(cat.map), [cat.map])

  useEffect(() => { getDoc(doc(db, 'settings', 'customFields')).then((d) => setFields(d.data()?.fields || [])).catch(() => {}) }, [])
  const [rateInfo, setRateInfo] = useState('Rates: loading…')
  useEffect(() => {   // staff read the Rate-only copy; admin also falls back to the full price list
    let on = true
    ;(async () => {
      const m = new Map(await cat.loadRates(true))
      if (role === 'admin') { for (const [b, p] of await cat.loadPrices()) if (typeof p[2] === 'number') m.set(b, p[2]) }
      if (on) { setRates(m); setRateInfo(`Rates loaded: ${m.size}${m.size ? '' : ' (none published yet)'}`) }
    })().catch((e) => { if (on) setRateInfo(`Rates could not be read: ${e.code || ''} ${e.message || e}`) })
    return () => { on = false }
  }, [cat.map, role]) // eslint-disable-line
  useEffect(() => onSnapshot(collection(db, 'rateEdits'), (sn) => {
    const m = new Map(); sn.forEach((d) => m.set(d.id, d.data())); setPending(m)
  }, () => {}), [])
  useEffect(() => {
    const col = collection(db, 'groups')
    const q = mode === 'flagged'
      ? query(col, where('needsPhoto', '==', true), limit(300))
      : query(col, where('imageUrl', '==', ''), limit(1000))
    return onSnapshot(q, (sn) => setRows(sn.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => (b.lastScanned?.toMillis?.() ?? 9e15) - (a.lastScanned?.toMillis?.() ?? 9e15))), setErr)
  }, [mode])

  // Designs with no photo that have pieces counted in this device's session, even if their "needs a photo" mark is missing.
  const [cnt, setCnt] = useState(null)
  useEffect(() => {
    if (!mySid) { setCnt(null); return }
    return onSnapshot(collection(db, 'sessions', mySid, 'counts'), (sn) => {
      const g = new Set()
      sn.forEach((d) => { const x = d.data(); if (x.qty > 0) { const e = cat.map.get(x.barcode) || cat.news?.get(x.barcode); if (e?.[4]) g.add(e[4]) } })
      setCnt(g)
    }, () => setCnt(null))
  }, [mySid, cat.map, cat.news])
  const [extra, setExtra] = useState([])
  const rowKey = rows.map((r) => r.id).join('|')
  const cntKey = cnt ? [...cnt].sort().join('|') : ''
  useEffect(() => {
    if (mode !== 'flagged' || !cnt) { setExtra([]); return }
    const have = new Set(rows.map((r) => r.id))
    const missing = [...cnt].filter((g) => !have.has(g))
    let on = true
    ;(async () => {
      const out = []
      for (let i = 0; i < missing.length; i += 30) {
        const sn = await getDocs(query(collection(db, 'groups'), where(documentId(), 'in', missing.slice(i, i + 30))))
        sn.forEach((d) => { if (!d.data().imageUrl) out.push({ id: d.id, ...d.data() }) })
      }
      if (on) setExtra(out)
    })().catch(() => {})
    return () => { on = false }
  }, [mode, rowKey, cntKey]) // eslint-disable-line

  const shown = useMemo(() => {
    let l = mode === 'flagged' ? [...rows, ...extra.filter((x) => !rows.some((r) => r.id === x.id))] : rows
    if (mode === 'flagged' && cnt && !showAll) l = l.filter((r) => cnt.has(r.id) || mine.current.has(r.id))   // default: this session only
    if (mode === 'flagged') l = l.filter((r) => !r.imageUrl || mine.current.has(r.id))   // a design that already has a photo is not listed, unless its photo was just added here
    if (mode === 'flagged' && onlyMine && myGids) l = l.filter((r) => myGids.has(r.id))
    if (mode === 'all') l = l.filter((r) => r.lastScanned)   // only designs that were scanned at least once
    return l
  }, [rows, extra, mode, onlyMine, myGids, up, cnt, showAll]) // eslint-disable-line
  const cur = shown.find((r) => r.id === active) || shown[0]
  const curId = cur?.id
  useEffect(() => {   // a new design is opened: load its values into the form
    touched.current = {}
    setTried(false)
    setForm({ colour: cur?.colour || '', custom: { ...(cur?.custom || {}) }, rate: '' })
  }, [curId]) // eslint-disable-line
  const curRate = cur ? (pending.get(cur.id)?.rate ?? rateRange(byGid.get(cur.id), rates)?.[0]) : undefined
  useEffect(() => {   // show the old Rate in the box so it can be corrected in place
    if (curRate !== undefined && !touched.current.rate) setForm((f) => ({ ...f, rate: String(curRate) }))
  }, [curId, curRate]) // eslint-disable-line
  useEffect(() => {   // colour found from the photo arrives after the form opened: fill it unless already typed
    if (cur && !touched.current.colour) setForm((f) => ({ ...f, colour: cur.colour || '' }))
  }, [cur?.colour]) // eslint-disable-line

  const label = (r) => `${r.brand} · ${r.itemName}${r.style ? ' · ' + r.style : ''}`
  const reqField = fields.find((f) => REQUIRED_FIELD.test(f.label))
  const missing = (r, f = form) => [
    !r.imageUrl && 'photo', !f.colour.trim() && 'colour',
    reqField && !String(f.custom[reqField.key] ?? '').trim() && reqField.label,
  ].filter(Boolean)

  const mark = (gid, v) => setUp((u) => { const n = { ...u }; if (v) n[gid] = v; else delete n[gid]; return n })
  // Step 1 (shrink + preview) takes a moment; the upload then runs in the background so you can carry on.
  async function pick(r, file) {
    if (!file) return
    files.current[r.id] = file; labels.current[r.id] = label(r); mine.current.add(r.id)
    setBusy('photo'); setErr(null); mark(r.id, 'up')
    try {
      const { done } = await startGroupPhoto(r.id, file, { colourSrc: r.colourSrc })
      setBusy('')
      done.then(() => { mark(r.id); delete files.current[r.id] }).catch(() => mark(r.id, 'fail'))
    } catch (e) { setErr(e); setBusy(''); mark(r.id, 'fail') }
  }

  // Staff: saved as a pending change the admin approves. Admin: applied straight away.
  async function saveRate(r, v) {
    if (role === 'admin') {
      const prices = await cat.loadPrices()
      await applyRateEdits({ edits: [{ gid: r.id, rate: v }], existing: cat.map, existingPrices: prices })
      await cat.reload()
    } else {
      await setDoc(doc(db, 'rateEdits', r.id), { rate: v, uid: user.uid, by: me || '', label: label(r), at: serverTimestamp() })
      audit('rate.propose', `${r.id}=${v}`)
    }
  }

  async function saveNext() {
    const r = cur
    setTried(true); setErr(null)
    if (missing(r).length) return
    const typed = touched.current.rate ? form.rate.trim().replace(/,/g, '') : ''   // only a changed Rate is saved
    const v = Number(typed)
    if (typed !== '' && (!Number.isFinite(v) || v < 0)) { setErr(new Error('Enter a valid Rate, or leave it empty.')); return }
    setBusy('save')
    try {
      const patch = { custom: form.custom, checked: true, needsPhoto: false }
      const col = form.colour.trim()
      if (col !== (r.colour || '')) { patch.colour = col; patch.colourSrc = 'manual' }
      const i = shown.findIndex((x) => x.id === r.id)
      const next = (shown[i + 1] || shown[i - 1])?.id || ''
      await setDoc(doc(db, 'groups', r.id), patch, { merge: true })
      setActive(next)
      audit('design.check', r.id)
      setBusy('')
      if (typed !== '') {
        setBusy('rate')
        try { await saveRate(r, v) } catch (e) { setErr(new Error(`Rate for "${label(r)}" was not saved: ${e.message || e}`)) }
      }
    } catch (e) { setErr(e) }
    setBusy('')
  }

  const failed = Object.keys(up).filter((g) => up[g] === 'fail' && files.current[g])
  const setCustom = (k, v) => setForm((f) => ({ ...f, custom: { ...f.custom, [k]: v } }))

  const marks = (r) => [['photo', r.imageUrl || r.tiny], ['colour', r.colour], ...(reqField ? [[reqField.label, r.custom?.[reqField.key]]] : [])]

  return (
    <div className="space-y-3">
      <div className="flex gap-2 items-center flex-wrap">
        {[['flagged', 'To check'], ['all', 'No photo yet']].map(([k, l]) => (
          <button key={k} onClick={() => { setMode(k); setActive('') }} className={`px-3 py-1.5 rounded-full text-sm ${mode === k ? 'bg-slate-900 text-white' : 'bg-white border border-slate-300'}`}>{l}</button>
        ))}
        <span className="text-sm text-slate-500">{shown.length} design{shown.length === 1 ? '' : 's'}{mode === 'flagged' && onlyMine && myGids ? ` at ${myLoc}` : ''}</span>
        {mode === 'flagged' && mySid && <button onClick={() => setShowAll((v) => !v)} className="text-sm underline text-slate-600">{showAll ? 'Only this session' : 'Show all designs'}</button>}
        {mode === 'flagged' && myLoc && mySid && <button onClick={() => setOnlyMine((v) => !v)} className="text-sm underline text-slate-600">{onlyMine ? 'Show all locations' : `Only ${myLoc}`}</button>}
      </div>
      <p className="text-sm text-slate-600">New designs appear here when scanned. Check the details, add the photo, then press Save and next. One photo is shared by every size.</p>
      <p className={`text-xs ${rateInfo.includes('not be read') || rateInfo.includes('none') ? 'text-red-600' : 'text-slate-400'}`}>{rateInfo}</p>
      <LastScan cat={cat} />
      <Err e={err} />
      {busy === 'rate' && <p className="text-sm text-amber-700">Saving the Rate… you can keep working.</p>}
      {failed.length > 0 && (
        <Card className="!p-3 border-red-300 bg-red-50">
          <p className="text-sm font-medium text-red-700">Photo upload failed:</p>
          {failed.map((g) => (
            <div key={g} className="flex items-center gap-2 mt-1 text-sm"><span className="flex-1">{labels.current[g] || g}</span>
              <button className={btn} onClick={() => pick({ id: g, brand: '', itemName: labels.current[g] || g, style: '' }, files.current[g])}>Retry upload</button></div>
          ))}
        </Card>
      )}

      <ul className="space-y-2">
        {shown.map((r) => {
          const sizes = [...new Set(cat.sizesOf(r.id))]
          const isCur = r.id === curId
          const rr = rangeText(rateRange(byGid.get(r.id), rates))
          const pend = pending.get(r.id)
          if (!isCur) {
            return (
              <Card key={r.id} className="!p-3 flex items-center gap-3">
                {r.tiny ? <img src={r.tiny} alt="" className="w-12 h-12 rounded-lg object-cover shrink-0" /> : <div className="w-12 h-12 rounded-lg bg-slate-100 shrink-0" />}
                <div className="min-w-0 flex-1">
                  <div className="font-medium leading-tight">{r.itemName}</div>
                  <div className="text-xs text-slate-600">{r.brand}{r.style ? ` · ${r.style}` : ''}{sizes.length ? ` · ${sizes.join(', ')}` : ''}</div>
                  <div className="flex gap-1 mt-0.5 flex-wrap">{marks(r).map(([l, ok]) => <Badge key={l} tone={ok ? 'green' : 'amber'}>{ok ? '✓' : '–'} {l}</Badge>)}</div>
                </div>
                <button className={btn2} onClick={() => setActive(r.id)}>Open</button>
              </Card>
            )
          }
          const miss = tried ? missing(r) : []
          const red = (k) => (miss.includes(k) ? 'ring-2 ring-red-400' : '')
          const img = r.imageUrl || r.thumbUrl || r.tiny
          return (
            <Card key={r.id} className="!p-3 border-slate-900">
              <div className="flex gap-3">
                <div className="w-32 shrink-0">
                  {img ? <img src={img} alt="" className="w-32 h-32 rounded-xl object-cover bg-slate-100" />
                    : <div className={`w-32 h-32 rounded-xl bg-slate-100 text-slate-400 text-sm flex items-center justify-center ${red('photo')}`}>no photo</div>}
                  <label className={`${img ? btn2 : btn} mt-2 block text-center cursor-pointer`}>{busy === 'photo' ? 'Preparing…' : img ? 'Retake' : 'Take photo'}
                    <input type="file" accept="image/*" capture="environment" className="hidden" disabled={!!busy} onChange={(e) => { pick(r, e.target.files[0]); e.target.value = '' }} />
                  </label>
                  {!r.imageUrl && r.tiny && (up[r.id] === 'up'
                    ? <div className="text-xs text-amber-700 mt-1 text-center">Saving photo…</div>
                    : <div className="text-xs text-red-600 mt-1 text-center">Photo not saved. Tap Retake.</div>)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-lg leading-tight">{r.itemName}</div>
                  <div className="text-sm text-slate-600">{r.brand}{r.style ? ` · ${r.style}` : ''}</div>
                  <div className="text-xs text-slate-500">{sizes.length ? `Sizes: ${sizes.join(', ')}` : ''}{r.lastLoc ? ` · at ${r.lastLoc}` : ''}</div>
                  {role === 'admin' && <button className="text-xs text-blue-700 underline" onClick={() => setDlg(r.id)}>Edit name, brand, style or prices…</button>}
                </div>
              </div>

              <div className="grid gap-2 sm:grid-cols-2 mt-3">
                <label className="text-sm">Rate (all sizes) <span className="text-slate-500">was {rr}</span>
                  {rr.includes('–') && <span className="text-xs text-amber-700"> (sizes differ: saving sets all sizes to the box value)</span>}
                  {pend && <> <Badge tone="amber">pending {inr(pend.rate)}{pend.by ? ` by ${pend.by}` : ''}</Badge></>}
                  <input className={inp} inputMode="decimal" placeholder="Rate" value={form.rate} onChange={(e) => { touched.current.rate = true; setForm({ ...form, rate: e.target.value }) }} />
                </label>
                <label className="text-sm">Colour <ColourDot label={form.colour} />
                  <input className={`${inp} ${red('colour')}`} list="colour-names" placeholder="from the photo, or type" value={form.colour}
                    onChange={(e) => { touched.current.colour = true; setForm({ ...form, colour: e.target.value }) }} />
                  <datalist id="colour-names">{COLOUR_NAMES.map((n) => <option key={n} value={n} />)}</datalist>
                </label>
                {fields.map((f) => (
                  <label key={f.key} className="text-sm">{f.label}
                    {f.type === 'dropdown'
                      ? <select className={`${inp} ${red(f.label)}`} value={form.custom[f.key] ?? ''} onChange={(e) => setCustom(f.key, e.target.value)}><option value="">-</option>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
                      : <input className={`${inp} ${red(f.label)}`} type={f.type === 'number' ? 'number' : 'text'} value={form.custom[f.key] ?? ''} onChange={(e) => setCustom(f.key, e.target.value)} />}
                  </label>
                ))}
              </div>
              {miss.length > 0 && <p className="text-sm text-red-600 mt-2">Still needed: {miss.map((m) => (m === 'photo' ? 'photo (saved)' : m)).join(', ')}.</p>}
              <div className="flex gap-2 mt-3">
                <button className={btn} disabled={busy === 'save' || busy === 'photo' || up[r.id] === 'up'} onClick={saveNext}>{busy === 'save' ? 'Saving…' : up[r.id] === 'up' ? 'Saving photo…' : 'Save and next'}</button>
                {shown.length > 1 && <button className={btn2} onClick={() => setActive((shown[shown.findIndex((x) => x.id === r.id) + 1] || shown[0]).id)}>Skip</button>}
              </div>
            </Card>
          )
        })}
        {!shown.length && <p className="text-sm text-slate-500">Nothing waiting. 🎉 New designs will appear here when they are scanned.</p>}
      </ul>
      {dlg && <ItemDialog gid={dlg} onClose={() => setDlg('')} />}
    </div>
  )
}
