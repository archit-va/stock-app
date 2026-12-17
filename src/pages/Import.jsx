import { useEffect, useMemo, useRef, useState } from 'react'
import { collection, doc, getDoc, limit, onSnapshot, orderBy, query } from 'firebase/firestore'
import { db } from '../firebase'
import { useCatalog } from '../catalog'
import { parseSheetRows, highestBarcode, countAbove } from '../lib/parse'
import { planImport } from '../lib/diff'
import { downloadCsv } from '../lib/xl'
import { applyNewItems, applyPlan, publishRates } from '../catalogWrite'
import RateEdits from '../components/RateEdits'
import { Badge, btn, btn2, Card, Err } from '../ui'

const FIELDS = ['Name', 'Brand', 'Size', 'Style']
const PRICES = ['Pur.P.', 'MRP', 'Rate', 'WP']
const tone = { new: 'green', changed: 'slate', locked: 'amber', regrouped: 'red' }

function describe(e) {
  const out = []
  if (e.old) FIELDS.forEach((f, i) => { if (e.old[i] !== e.next[i]) out.push(`${f}: ${e.old[i] || '–'} → ${e.next[i] || '–'}`) })
  else out.push([e.next[0], e.next[1], e.next[3], e.next[2] && `size ${e.next[2]}`].filter(Boolean).join(' · '))
  PRICES.forEach((f, i) => { if (e.oldPrice[i] !== e.nextPrice[i]) out.push(`${f}: ${e.oldPrice[i] ?? '–'} → ${e.nextPrice[i] ?? '–'}`) })
  return out.join('  |  ')
}

export default function Import() {
  const cat = useCatalog()
  const [plan, setPlan] = useState(null)
  const [regroup, setRegroup] = useState(false)
  const [overrides, setOverrides] = useState(new Set())
  const [flt, setFlt] = useState('all')
  const [busy, setBusy] = useState('')
  const [prog, setProg] = useState(0)
  const [err, setErr] = useState(null)
  const [done, setDone] = useState('')
  const [logs, setLogs] = useState([])
  const catHigh = useMemo(() => highestBarcode(cat.map.keys()), [cat.map])
  const parsed = useRef(null)
  const prices = useRef(new Map())
  const alias = useRef({})

  useEffect(() => onSnapshot(query(collection(db, 'importLogs'), orderBy('at', 'desc'), limit(8)),
    (s) => setLogs(s.docs.map((d) => ({ id: d.id, ...d.data() }))), () => {}), [])

  const replan = (applyRegroup, ov) =>
    setPlan(planImport({ rows: parsed.current.rows, existing: cat.map, existingPrices: prices.current, alias: alias.current, applyRegroup, knownGids: cat.newItemGids, overrides: ov }))

  async function onFile(f) {
    if (!f) return
    setErr(null); setDone(''); setPlan(null); setRegroup(false); setOverrides(new Set()); setFlt('all'); setBusy('Reading file…')
    try {
      if (cat.status !== 'ready') throw new Error('The catalog is still loading. Try again in a moment.')
      const XLSX = await import('xlsx')
      const wb = XLSX.read(await f.arrayBuffer(), { type: 'array' })
      const aoa = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, raw: true, defval: '' })
      parsed.current = { ...parseSheetRows(aoa), fileName: f.name }
      prices.current = await cat.loadPrices()
      alias.current = (await getDoc(doc(db, 'settings', 'gidAlias'))).data()?.map || {}
      replan(false, new Set())
    } catch (e) { setErr(e) }
    setBusy('')
  }

  const toggleLock = (barcode) => {
    const n = new Set(overrides)
    n.has(barcode) ? n.delete(barcode) : n.add(barcode)
    setOverrides(n); replan(regroup, n)
  }
  const tickAllLocked = (on) => {
    const n = on ? new Set(plan.entries.filter((e) => e.status === 'locked').map((e) => e.barcode)) : new Set()
    setOverrides(n); replan(regroup, n)
  }

  async function confirm() {
    setErr(null); setBusy('Writing…'); setProg(0)
    try {
      const over = plan.entries.filter((e) => e.status === 'locked' && e.apply).length
      await applyPlan({ plan, existing: cat.map, existingPrices: prices.current, fileName: parsed.current.fileName, parsed: parsed.current, onProgress: setProg })
      await cat.reload()
      setDone(`Import finished: ${plan.counts.new} new, ${plan.counts.changed} changed${over ? `, ${over} locked item(s) overwritten` : ''}.`)
      setPlan(null)
    } catch (e) { setErr(e) }
    setBusy('')
  }

  async function applyNew() {
    setErr(null); setBusy('Applying staff-added items…')
    try { const n = await applyNewItems({ existing: cat.map, existingPrices: await cat.loadPrices() }); await cat.reload(); setDone(`${n} staff-added item(s) moved into the catalog with the prices and details entered at the scan.`) } catch (e) { setErr(e) }
    setBusy('')
  }

  async function publish() {
    setErr(null); setBusy('Publishing Rates…')
    try { const n = await publishRates(); await cat.reload(); setDone(`Rates published for staff: ${n} barcodes. Catalog and price versions refreshed.`) } catch (e) { setErr(e) }
    setBusy('')
  }

  const errorList = () => downloadCsv('import-issues.csv', [['Row', 'Barcode', 'Issue'],
    ...parsed.current.skipped.map((s) => [s.row, s.barcode || '', s.reason]),
    ...parsed.current.dups.map((s) => [s.row, s.barcode, s.reason])])

  const c = plan?.counts
  const changes = plan ? plan.entries.filter((e) => e.status !== 'unchanged') : []
  const shown = changes.filter((e) => flt === 'all' || e.status === flt)
  const applied = plan ? plan.entries.filter((e) => e.apply).length : 0
  const FILTERS = plan ? [['all', 'All', changes.length], ['new', 'New', c.new], ['changed', 'Changed', c.changed], ['locked', 'Locked', c.locked], ['regrouped', 'Regrouped', c.regrouped + c.regroupSkipped]] : []

  return (
    <div className="space-y-3">
      <Card>
        <h2 className="text-lg font-semibold">Import from Excel</h2>
        <p className="text-sm text-slate-600 mb-3">
          Use your billing export (.xlsx). Only Barcode, Item Name, Brand, Size, Style, Pur.P. (or Purchase Price), MRP, Rate and WP are read; other columns are ignored.
          A matching barcode is updated; blank cells never erase existing values. Items you edited by hand are locked and skipped unless you tick them.
          Nothing is written until you confirm.
        </p>
        <p className="text-sm rounded-lg bg-slate-50 p-2 mb-3">
          Highest barcode in the catalog: <b className="font-mono">{catHigh || '–'}</b> · {cat.map.size} barcodes in total. Import from the next number onward.
        </p>
        <input type="file" accept=".xlsx,.xls,.csv" disabled={!!busy} onChange={(e) => { onFile(e.target.files[0]); e.target.value = '' }} />
        {busy && <p className="text-sm mt-2">{busy} {prog > 0 && `${Math.round(prog * 100)}%`}</p>}
        {busy && prog > 0 && <div className="h-2 bg-slate-100 rounded mt-1"><div className="h-2 bg-slate-900 rounded" style={{ width: `${prog * 100}%` }} /></div>}
        <Err e={err} />
        {done && <p className="text-sm text-green-700 mt-2">{done}</p>}
      </Card>

      {plan && (
        <Card>
          <h3 className="font-semibold mb-2">Preview: {parsed.current.rows.length} rows read from {parsed.current.fileName}</h3>
          <p className="text-sm mt-1">
            Highest barcode in this file: <b className="font-mono">{highestBarcode(parsed.current.rows.map((r) => r.barcode)) || '–'}</b>
            {' · '}{countAbove(parsed.current.rows.map((r) => r.barcode), catHigh)} row(s) above the catalog's highest.
          </p>
          {parsed.current.notFound.length > 0 && <p className="text-xs text-amber-700 mt-1">Columns not found in this file: {parsed.current.notFound.join(', ')}. Those values are left as they are.</p>}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center mt-2">
            {[['New', c.new], ['Changed', c.changed], ['Unchanged', c.unchanged], ['Locked (edited by hand)', c.locked],
              ['Regrouped', c.regrouped + c.regroupSkipped], ['Skipped rows', parsed.current.skipped.length], ['Duplicates', parsed.current.dups.length], ['New designs', plan.newGids.size]].map(([l, v]) => (
              <div key={l} className="rounded-lg bg-slate-50 p-2"><div className="text-xl font-semibold">{v}</div><div className="text-xs text-slate-600">{l}</div></div>
            ))}
          </div>
          {(c.regrouped + c.regroupSkipped) > 0 && (
            <label className="flex gap-2 text-sm mt-3 p-2 rounded-lg bg-amber-50 border border-amber-200">
              <input type="checkbox" checked={regroup} onChange={(e) => { setRegroup(e.target.checked); replan(e.target.checked, overrides) }} />
              <span>{c.regrouped + c.regroupSkipped} existing barcode(s) now have a different item name, brand or style, which moves them to another design with no photo. Tick to apply them; unticked they are skipped.</span>
            </label>
          )}

          <div className="flex flex-wrap gap-1 mt-3">
            {FILTERS.map(([k, l, n]) => (
              <button key={k} onClick={() => setFlt(k)} className={`px-3 py-1 rounded-full text-sm ${flt === k ? 'bg-slate-900 text-white' : 'bg-white border border-slate-300'}`}>{l} ({n})</button>
            ))}
            {c.locked > 0 && (
              <span className="ml-auto text-sm flex gap-2 items-center">
                <button className="underline" onClick={() => tickAllLocked(true)}>Tick all locked</button>
                <button className="underline" onClick={() => tickAllLocked(false)}>Untick</button>
              </span>
            )}
          </div>
          <div className="mt-2 max-h-96 overflow-auto border border-slate-200 rounded-lg">
            <table className="w-full text-xs">
              <thead className="sticky top-0 bg-slate-100"><tr className="text-left"><th className="p-1.5 w-8">Use</th><th className="p-1.5">Status</th><th className="p-1.5">Barcode</th><th className="p-1.5">What changes</th></tr></thead>
              <tbody>
                {shown.slice(0, 300).map((e) => (
                  <tr key={e.barcode} className="border-t border-slate-100 align-top">
                    <td className="p-1.5">{e.status === 'locked' ? <input type="checkbox" checked={overrides.has(e.barcode)} onChange={() => toggleLock(e.barcode)} /> : e.apply ? '✓' : '–'}</td>
                    <td className="p-1.5"><Badge tone={tone[e.status]}>{e.status === 'locked' ? (e.apply ? 'locked: overwrite' : 'locked: skipped') : e.status === 'regrouped' && !e.apply ? 'regrouped: skipped' : e.status}</Badge></td>
                    <td className="p-1.5 font-mono">{e.barcode}</td>
                    <td className="p-1.5">{describe(e)}</td>
                  </tr>
                ))}
                {!shown.length && <tr><td colSpan={4} className="p-3 text-slate-500">Nothing in this view.</td></tr>}
              </tbody>
            </table>
          </div>
          {shown.length > 300 && <p className="text-xs text-slate-500 mt-1">Showing the first 300 of {shown.length}. Everything marked ✓ will be written.</p>}

          <div className="flex gap-2 mt-3 flex-wrap">
            <button className={btn} disabled={!!busy || !applied} onClick={confirm}>Confirm and import ({applied})</button>
            {(parsed.current.skipped.length > 0 || parsed.current.dups.length > 0) && <button className={btn2} onClick={errorList}>Download issue list</button>}
            <button className={btn2} onClick={() => setPlan(null)}>Cancel</button>
          </div>
        </Card>
      )}

      <RateEdits />

      <Card>
        <h3 className="font-semibold">Rates for staff</h3>
        <p className="text-sm text-slate-600 mb-2">Staff see only the Rate, never cost, MRP or WP. Press this if staff see "not set" or an empty catalog. It also refreshes the catalog and price versions. New imports update it automatically.</p>
        <button className={btn2} disabled={!!busy} onClick={publish}>Publish Rates now</button>
      </Card>

      <Card>
        <h3 className="font-semibold">Items added by staff while scanning</h3>
        <p className="text-sm text-slate-600 mb-2">{cat.news.size} waiting. They already work for scanning; applying moves them into the main catalog.</p>
        <button className={btn2} disabled={!!busy || !cat.news.size} onClick={applyNew}>Apply to catalog</button>
      </Card>

      <Card>
        <h3 className="font-semibold mb-2">Import history</h3>
        <ul className="text-sm divide-y divide-slate-100">
          {logs.map((l) => (
            <li key={l.id} className="py-1">{l.at?.toDate?.().toLocaleString('en-IN')} · {l.fileName} · {l.new} new, {l.changed} changed, {l.unchanged} unchanged{l.skipped ? `, ${l.skipped} skipped` : ''}{l.lockedFound ? `, ${l.lockedFound} locked` : ''}</li>
          ))}
          {!logs.length && <li className="py-1 text-slate-500">No imports yet.</li>}
        </ul>
        <p className="text-xs text-slate-500 mt-2">Catalog size: {cat.map.size} barcodes.</p>
      </Card>
    </div>
  )
}
