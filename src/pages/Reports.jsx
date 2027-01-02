import { useEffect, useMemo, useState } from 'react'
import { hit, tokens } from '../lib/search'
import { collection, doc, getCountFromServer, getDoc, getDocs, onSnapshot, orderBy, query, where } from 'firebase/firestore'
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { db } from '../firebase'
import { useCatalog } from '../catalog'
import { useLocations } from '../hooks'
import { loadCounts } from '../reportData'
import { buildRows, DIMS as BASE_DIMS, grid, groupBy, MEAS, pareto, totals } from '../lib/pivot'
import { exportXlsx } from '../lib/xl'
import { stockWithoutSample } from '../lib/nosample'
import Thumb from '../components/Thumb'
import ItemDialog from '../components/ItemDialog'
import { Badge, btn, btn2, Card, Err, inp } from '../ui'

const inr = (n) => '₹' + Math.round(n || 0).toLocaleString('en-IN')
const num = (n) => Math.round(n || 0).toLocaleString('en-IN')
const fm = (m, v) => (m === 'pieces' ? num(v) : inr(v))

function MultiPick({ label, options, value, onChange }) {
  const toggle = (v) => { const n = new Set(value); n.has(v) ? n.delete(v) : n.add(v); onChange(n) }
  return (
    <details className="relative print:hidden">
      <summary className={`${btn2} cursor-pointer list-none`}>{label}{value.size ? ` (${value.size})` : ''}</summary>
      <div className="absolute z-10 mt-1 max-h-64 overflow-auto bg-white border border-slate-300 rounded-lg p-2 min-w-[12rem] shadow-lg">
        {options.map((o) => (
          <label key={o.value} className="flex gap-2 py-0.5 text-sm"><input type="checkbox" checked={value.has(o.value)} onChange={() => toggle(o.value)} />{o.label}</label>
        ))}
        {value.size > 0 && <button className="text-xs underline mt-1" onClick={() => onChange(new Set())}>Clear</button>}
      </div>
    </details>
  )
}

// Click a header to sort by it; click again to reverse. Numbers start high-to-low, text A-Z.
function useSort(def) {
  const [st, setSt] = useState(def)
  const on = (key, text) => setSt((c) => (c.key === key ? { key, dir: -c.dir } : { key, dir: text ? 1 : -1 }))
  const sort = (arr, get) => {
    if (!st.key) return arr
    const dir = st.dir
    return [...arr].sort((a, b) => {
      const x = get(a, st.key), y = get(b, st.key)
      return (typeof x === 'string' || typeof y === 'string' ? String(x).localeCompare(String(y), undefined, { numeric: true, sensitivity: 'base' }) : (x - y)) * dir
    })
  }
  return { st, on, sort }
}
function SortTh({ s, k, text, children, className = '' }) {
  const act = s.st.key === k
  return (
    <th className={`${className} ${text ? '' : 'text-right'} cursor-pointer select-none hover:text-slate-900 ${act ? 'text-slate-900' : ''}`} onClick={() => s.on(k, text)}>
      {children}{act ? (s.st.dir > 0 ? ' ▲' : ' ▼') : ''}
    </th>
  )
}

function Heat({ g, measure }) {
  const max = Math.max(1, ...g.cell.values())
  return (
    <div className="overflow-x-auto">
      <table className="text-xs">
        <thead><tr><th />{g.cols.map((c) => <th key={c.key} className="px-2 font-medium">{c.label}</th>)}</tr></thead>
        <tbody>
          {g.rows.map((r) => (
            <tr key={r.key}>
              <td className="pr-2 font-medium whitespace-nowrap">{r.label}</td>
              {g.cols.map((c) => {
                const v = g.cell.get(r.key + '||' + c.key) || 0
                return <td key={c.key} className="px-2 py-1 text-right" style={{ background: v ? `rgba(15,23,42,${0.08 + 0.6 * v / max})` : 'transparent', color: v / max > 0.5 ? '#fff' : '#0f172a' }}>{v ? fm(measure, v) : ''}</td>
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function Reports() {
  const cat = useCatalog()
  const locs = useLocations(true)
  const [sessions, setSessions] = useState([])
  const [sid, setSid] = useState('')
  const [counts, setCounts] = useState(null)
  const [prices, setPrices] = useState(new Map())
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState(null)
  const [tab, setTab] = useState('overview')
  const [fLoc, setFLoc] = useState(new Set()), [fBrand, setFBrand] = useState(new Set()), [fSize, setFSize] = useState(new Set())
  const [text, setText] = useState('')
  const [dim, setDim] = useState('brand'), [measure, setMeasure] = useState('cost'), [view, setView] = useState('table'), [shareBy, setShareBy] = useState('cost')
  const [limitN, setLimitN] = useState(48)
  const [stats, setStats] = useState([])
  const [details, setDetails] = useState(null)   // gid -> { colour, custom }, loaded on demand (about one read per design)
  const [cfields, setCfields] = useState([])
  async function loadDetails() {
    setErr(null)
    try {
      const [gs, f] = await Promise.all([getDocs(collection(db, 'groups')), getDoc(doc(db, 'settings', 'customFields'))])
      setCfields(f.data()?.fields || [])
      setDetails(new Map(gs.docs.map((d) => [d.id, { colour: d.data().colour || '', custom: d.data().custom || {} }])))
    } catch (e) { setErr(e) }
  }
  const DIMS = useMemo(() => {
    if (!details) return BASE_DIMS
    const d = { ...BASE_DIMS, colour: { label: 'Colour', key: (r) => r.colour } }
    cfields.forEach((f) => { d['cf_' + f.key] = { label: f.label, key: (r) => r['cf_' + f.key] } })
    return d
  }, [details, cfields])
  const [noPhoto, setNoPhoto] = useState(null)
  const [openGid, setOpenGid] = useState('')
  const [sidB, setSidB] = useState(''), [countsB, setCountsB] = useState(null), [dimB, setDimB] = useState('design')

  useEffect(() => onSnapshot(query(collection(db, 'sessions'), orderBy('createdAt', 'desc')), (s) => {
    const l = s.docs.map((d) => ({ id: d.id, ...d.data() }))
    setSessions(l); setSid((cur) => cur || l.find((x) => x.status === 'open')?.id || l[0]?.id || '')
  }, setErr), [])

  const refresh = async () => {
    if (!sid) return
    setBusy(true); setErr(null)
    try {
      const [c, p] = await Promise.all([loadCounts(sid), cat.loadPrices()])
      setCounts(c); setPrices(p)
      const st = await getDocs(collection(db, 'sessions', sid, 'stats'))
      setStats(st.docs.map((d) => d.data()))
    } catch (e) { setErr(e) }
    setBusy(false)
  }
  useEffect(() => { setCounts(null); refresh() }, [sid, cat.status]) // eslint-disable-line

  const locName = useMemo(() => { const m = new Map(locs.list.map((l) => [l.id, l.name])); return (id) => m.get(id) || id }, [locs.list])
  const decorate = (rs) => (details ? rs.map((r) => {
    const d = details.get(r.gid), o = { ...r, colour: d?.colour || '-' }
    cfields.forEach((f) => { o['cf_' + f.key] = String(d?.custom?.[f.key] ?? '') || '-' })
    return o
  }) : rs)
  const allRows = useMemo(() => (counts ? decorate(buildRows(counts, { lookup: cat.lookup, prices, locName })) : []), [counts, cat.lookup, prices, locName, details, cfields]) // eslint-disable-line
  const rows = useMemo(() => {
    const t = tokens(text)
    return allRows.filter((r) => (!fLoc.size || fLoc.has(r.locationId)) && (!fBrand.size || fBrand.has(r.brand)) && (!fSize.size || fSize.has(r.size)) &&
      (!t.length || hit(t, `${r.name} ${r.brand} ${r.style} ${r.size} ${r.colour || ''} ${cfields.map((f) => r['cf_' + f.key] || '').join(' ')} ${r.barcode}`.toLowerCase(), [r.pur, r.mrp, r.rate, r.wp].filter((n) => typeof n === 'number'))))
  }, [allRows, fLoc, fBrand, fSize, text])

  const tot = useMemo(() => totals(rows), [rows])
  const groups = useMemo(() => groupBy(rows, dim, DIMS).sort((a, b) => b[measure] - a[measure]), [rows, dim, measure])
  const abc = useMemo(() => pareto(groupBy(rows, 'design'), prices.size ? 'cost' : 'pieces'), [rows, prices])
  const ps = useSort({ key: '', dir: 1 })
  const sortedGroups = ps.sort(groups, (g, k) => (k === 'label' ? g.label : g[k] ?? 0))
  const cs = useSort({ key: '', dir: 1 })
  const [nsBy, setNsBy] = useState('shop'), [nsShop, setNsShop] = useState('')
  const noSampleAll = useMemo(() => {
    const t = tokens(text)
    return stockWithoutSample(allRows).filter((g) => (!fBrand.size || fBrand.has(g.brand)) &&
      (!t.length || hit(t, `${g.shop} ${g.name} ${g.brand} ${g.style} ${g.sizeText}`.toLowerCase(), [])))
  }, [allRows, fBrand, text]) // eslint-disable-line
  const nsShops = useMemo(() => [...new Set(noSampleAll.map((g) => g.shop))].sort(), [noSampleAll])
  const noSample = useMemo(() => {
    const l = noSampleAll.filter((g) => !nsShop || g.shop === nsShop)
    const by = { shop: (x, y) => x.shop.localeCompare(y.shop) || String(x.name).localeCompare(String(y.name), undefined, { numeric: true }),
      name: (x, y) => String(x.name).localeCompare(String(y.name), undefined, { numeric: true }), stock: (x, y) => y.stock - x.stock, cost: (x, y) => y.cost - x.cost }
    return [...l].sort(by[nsBy])
  }, [noSampleAll, nsShop, nsBy])
  const exportNoSample = () => exportXlsx('stock-without-sample.xlsx', { 'Stock without sample': [['Shop', 'Design', 'Brand', 'Style', 'Sizes in stock', 'Pieces', 'Value at cost'], ...noSample.map((g) => [g.shop, g.name, g.brand, g.style, g.sizeText, g.stock, g.cost])] })
  const pm = prices.size ? 'cost' : 'pieces'

  const brands = useMemo(() => [...new Set(allRows.map((r) => r.brand))].sort().map((v) => ({ value: v, label: v })), [allRows])
  const sizes = useMemo(() => [...new Set(allRows.map((r) => r.size))].sort().map((v) => ({ value: v, label: v })), [allRows])

  useEffect(() => {
    if (tab !== 'analytics' || noPhoto !== null) return
    getCountFromServer(query(collection(db, 'groups'), where('imageUrl', '==', ''))).then((s) => setNoPhoto(s.data().count)).catch(() => setNoPhoto(-1))
  }, [tab, noPhoto])

  useEffect(() => {
    if (tab !== 'compare' || !sidB) { setCountsB(null); return }
    loadCounts(sidB).then(setCountsB).catch(setErr)
  }, [tab, sidB])

  const never = () => {
    const seen = new Set(allRows.map((r) => r.barcode))
    return [...cat.map].filter(([b]) => !seen.has(b))
  }
  const exportNever = () => exportXlsx('never-scanned.xlsx', { 'Never scanned': [['Barcode', 'Item Name', 'Brand', 'Size', 'Style'], ...never().map(([b, e]) => [b, e[0], e[1], e[2], e[3]])] })
  const exportPivot = () => exportXlsx(`stock-by-${dim}.xlsx`, {
    [DIMS[dim].label]: [[DIMS[dim].label, 'Pieces', 'Cost value', 'WP value', 'MRP value', 'Rate value'], ...groups.map((g) => [g.label, g.pieces, g.cost, g.wp, g.mrp, g.rate])],
  })

  const cmp = useMemo(() => {
    if (!countsB) return []
    const a = groupBy(allRows, dimB, DIMS), b = groupBy(decorate(buildRows(countsB, { lookup: cat.lookup, prices, locName })), dimB, DIMS)
    const m = new Map()
    a.forEach((g) => m.set(g.key, { label: g.label, a: g.pieces, b: 0 }))
    b.forEach((g) => { const x = m.get(g.key) || { label: g.label, a: 0, b: 0 }; x.b = g.pieces; m.set(g.key, x) })
    return [...m.values()].map((x) => ({ ...x, d: x.a - x.b })).sort((x, y) => Math.abs(y.d) - Math.abs(x.d))
  }, [countsB, allRows, dimB, cat.lookup, prices, locName, DIMS, details, cfields])

  const itemCounts = useMemo(() => {
    const m = new Map()
    if (openGid) allRows.filter((r) => r.gid === openGid).forEach((r) => m.set(r.barcode, [...(m.get(r.barcode) || []), `${r.loc} ${r.qty}`]))
    return new Map([...m].map(([k, v]) => [k, v.join(', ')]))
  }, [openGid, allRows])
  const nameLink = (key, label) => (String(key).startsWith('unknown:') ? label
    : <button className="underline text-left" onClick={() => setOpenGid(key)}>{label}</button>)

  const session = sessions.find((s) => s.id === sid)
  const done = locs.list.filter((l) => l.status === 'done').length

  return (
    <div className="space-y-3">
      <Card className="!p-3 print:hidden">
        <div className="flex flex-wrap items-center gap-2">
          <select className={`${inp} max-w-xs`} value={sid} onChange={(e) => setSid(e.target.value)}>
            {sessions.map((s) => <option key={s.id} value={s.id}>{s.name} ({s.status})</option>)}
          </select>
          <button className={btn} onClick={refresh} disabled={busy}>{busy ? 'Loading…' : 'Refresh'}</button>
          <MultiPick label="Locations" options={locs.list.map((l) => ({ value: l.id, label: l.name }))} value={fLoc} onChange={setFLoc} />
          <MultiPick label="Brands" options={brands} value={fBrand} onChange={setFBrand} />
          <MultiPick label="Sizes" options={sizes} value={fSize} onChange={setFSize} />
          <input className={`${inp} max-w-[11rem]`} placeholder="Search…" value={text} onChange={(e) => setText(e.target.value)} />
        </div>
        <div className="flex gap-1 mt-2 flex-wrap">
          {[['overview', 'Overview'], ['pivot', 'Pivot'], ['analytics', 'Analytics'], ['compare', 'Compare'], ['nosample', 'Stock without sample']].map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} className={`px-3 py-1.5 rounded-full text-sm ${tab === k ? 'bg-slate-900 text-white' : 'bg-white border border-slate-300'}`}>{l}</button>
          ))}
          <button className={`${btn2} ml-auto`} onClick={() => window.print()}>Print / PDF</button>
        </div>
        <Err e={err} />
        {session?.status === 'open' ? <p className="text-xs text-amber-700 mt-1">Open session: press Refresh for the latest counts.</p> : session && <p className="text-xs text-slate-500 mt-1">Closed session (locked).</p>}
      </Card>

      {counts && tab === 'overview' && (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[['Pieces', num(tot.pieces)], ['Barcodes', num(tot.barcodes)], ['Designs', num(tot.designs)], ['Locations done', `${done}/${locs.list.length}`],
              ['Value at cost', inr(tot.cost)], ['Value at WP', inr(tot.wp)], ['Value at MRP', inr(tot.mrp)], ['No price (pieces)', num(tot.unpriced)]].map(([l, v]) => (
              <Card key={l} className="!p-3"><div className="text-xs text-slate-500">{l}</div><div className="text-xl font-semibold">{v}</div></Card>
            ))}
          </div>
          <Card>
            <h3 className="font-semibold mb-2">Counting progress</h3>
            <table className="text-sm w-full"><thead><tr className="text-left text-slate-500"><th>Person</th><th>Pieces counted</th><th>Per active hour</th></tr></thead>
              <tbody>{stats.map((s) => { const hrs = Math.max(1, Object.keys(s.h || {}).length); return <tr key={s.name} className="border-t border-slate-100"><td>{s.name}</td><td>{num(s.scans)}</td><td>{num(s.scans / hrs)}</td></tr> })}</tbody></table>
            {!stats.length && <p className="text-sm text-slate-500">No scans yet.</p>}
            <p className="text-xs text-slate-500 mt-2">Locations: {locs.list.map((l) => `${l.name} (${l.status})`).join(', ')}</p>
          </Card>
          <Card><h3 className="font-semibold mb-2">Pieces by brand</h3>
            <div style={{ height: 260 }}><ResponsiveContainer><BarChart data={groupBy(rows, 'brand').sort((a, b) => b.pieces - a.pieces).slice(0, 15)}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="label" tick={{ fontSize: 11 }} /><YAxis tick={{ fontSize: 11 }} /><Tooltip /><Bar dataKey="pieces" fill="#0f172a" /></BarChart></ResponsiveContainer></div>
          </Card>
        </>
      )}

      {counts && tab === 'pivot' && (
        <Card>
          <div className="flex flex-wrap gap-2 mb-3 print:hidden">
            <select className={`${inp} max-w-[9rem]`} value={dim} onChange={(e) => setDim(e.target.value)}>{Object.entries(DIMS).map(([k, d]) => <option key={k} value={k}>By {d.label}</option>)}</select>
            {!details && <button className={btn2} onClick={loadDetails}>+ Colour &amp; fields</button>}
            <select className={`${inp} max-w-[11rem]`} value={measure} onChange={(e) => setMeasure(e.target.value)}>{Object.entries(MEAS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
            {['table', 'chart', ...(dim === 'design' ? ['gallery'] : [])].map((v) => (
              <button key={v} onClick={() => setView(v)} className={`px-3 py-1.5 rounded-full text-sm ${view === v ? 'bg-slate-900 text-white' : 'bg-white border border-slate-300'}`}>{v}</button>
            ))}
            <button className={btn2} onClick={exportPivot}>Excel</button>
          </div>
          {view === 'chart' && (
            <div style={{ height: 320 }}><ResponsiveContainer><BarChart data={groups.slice(0, 20)} layout="vertical" margin={{ left: 60 }}><CartesianGrid strokeDasharray="3 3" /><XAxis type="number" tick={{ fontSize: 11 }} /><YAxis type="category" dataKey="label" tick={{ fontSize: 11 }} width={120} /><Tooltip formatter={(v) => fm(measure, v)} /><Bar dataKey={measure} fill="#0f172a" /></BarChart></ResponsiveContainer></div>
          )}
          {view === 'gallery' && dim === 'design' && (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {groups.slice(0, limitN).map((g) => (
                  <div key={g.key} className="rounded-xl border border-slate-200 p-2 text-sm">
                    <Thumb gid={g.key} size={110} />
                    <div className="font-medium mt-1 leading-tight">{nameLink(g.key, g.label)}</div>
                    <div className="text-slate-600">{num(g.pieces)} pcs · {inr(g[measure === 'pieces' ? 'cost' : measure])}</div>
                  </div>
                ))}
              </div>
              {groups.length > limitN && <button className={`${btn2} mt-2 print:hidden`} onClick={() => setLimitN(limitN + 48)}>Show more</button>}
            </>
          )}
          {view === 'table' && (
            <div className="overflow-x-auto">
              <label className="text-sm print:hidden">Share by{' '}
                <select className={`${inp} !w-auto inline-block`} value={shareBy} onChange={(e) => setShareBy(e.target.value)}><option value="cost">Cost</option><option value="pieces">Pieces</option></select>
              </label>
              <table className="w-full text-sm">
                <thead><tr className="text-left text-slate-500"><SortTh s={ps} k="label" text className="py-1">{DIMS[dim].label}</SortTh><SortTh s={ps} k="pieces">Pieces</SortTh><SortTh s={ps} k="cost">Cost</SortTh><SortTh s={ps} k="wp">WP</SortTh><SortTh s={ps} k="mrp">MRP</SortTh><SortTh s={ps} k="rate">Rate</SortTh><SortTh s={ps} k={shareBy}>Share ({shareBy === 'cost' ? 'cost' : 'pcs'})</SortTh></tr></thead>
                <tbody>
                  {sortedGroups.slice(0, 500).map((g) => (
                    <tr key={g.key} className="border-t border-slate-100"><td className="py-1">{dim === 'design' ? nameLink(g.key, g.label) : g.label}{g.unpriced > 0 && <span className="ml-1"><Badge tone="amber">{g.unpriced} unpriced</Badge></span>}</td>
                      <td className="text-right">{num(g.pieces)}</td><td className="text-right">{inr(g.cost)}</td><td className="text-right">{inr(g.wp)}</td><td className="text-right">{inr(g.mrp)}</td><td className="text-right">{inr(g.rate)}</td>
                      <td className="text-right">{tot[shareBy] ? Math.round(100 * g[shareBy] / tot[shareBy]) : 0}%</td></tr>
                  ))}
                </tbody>
              </table>
              {groups.length > 500 && <p className="text-xs text-slate-500 mt-1">Showing top 500 of {groups.length}. Use Excel for everything.</p>}
            </div>
          )}
        </Card>
      )}

      {counts && tab === 'analytics' && (
        <>
          <Card>
            <h3 className="font-semibold">ABC / Pareto <span className="text-sm font-normal text-slate-500">(designs ranked by {pm === 'cost' ? 'value at cost' : 'pieces'})</span></h3>
            <p className="text-sm text-slate-600 mb-2">
              {['A', 'B', 'C'].map((c) => `${c}: ${abc.filter((x) => x.cls === c).length} designs`).join(' · ')} — class A holds the first 80% of the total.
            </p>
            <div style={{ height: 220 }}><ResponsiveContainer><LineChart data={abc.map((x) => ({ rank: x.rank, pct: Math.round(x.cumPct * 100) }))}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="rank" tick={{ fontSize: 11 }} /><YAxis unit="%" tick={{ fontSize: 11 }} /><Tooltip /><Line dot={false} dataKey="pct" stroke="#0f172a" /></LineChart></ResponsiveContainer></div>
          </Card>
          <Card>
            <h3 className="font-semibold mb-2">Top 20 designs</h3>
            <table className="w-full text-sm"><tbody>
              {abc.slice(0, 20).map((x) => (
                <tr key={x.key} className="border-t border-slate-100"><td className="py-1 w-14"><Thumb gid={x.key} size={40} /></td><td>{nameLink(x.key, x.label)}</td><td className="text-right">{num(x.pieces)} pcs</td><td className="text-right">{inr(x.cost)}</td><td className="text-right"><Badge tone={x.cls === 'A' ? 'green' : x.cls === 'B' ? 'amber' : 'slate'}>{x.cls}</Badge></td></tr>
              ))}
            </tbody></table>
          </Card>
          <Card><h3 className="font-semibold mb-2">Size mix per brand (pieces)</h3><Heat g={grid(rows, 'brand', 'size', 'pieces')} measure="pieces" /></Card>
          <Card><h3 className="font-semibold mb-2">Brand × location (pieces)</h3><Heat g={grid(rows, 'brand', 'location', 'pieces')} measure="pieces" /></Card>
          <Card>
            <h3 className="font-semibold mb-2">Gaps and alerts</h3>
            <ul className="text-sm space-y-1">
              <li>Unknown scanned barcodes (not in catalog): <b>{num(allRows.filter((r) => !r.known).reduce((a, r) => a + r.qty, 0))}</b> pieces</li>
              <li>Catalog barcodes never scanned in this session: <b>{num(never().length)}</b> <button className="underline ml-1 print:hidden" onClick={exportNever}>Excel</button></li>
              <li>Designs with no photo: <b>{noPhoto === null ? '…' : noPhoto < 0 ? 'n/a' : num(noPhoto)}</b></li>
              <li>Pieces with no purchase price: <b>{num(tot.unpriced)}</b> (their cost value counts as 0)</li>
            </ul>
          </Card>
        </>
      )}

      {counts && tab === 'nosample' && (
        <Card>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h3 className="font-semibold">Stock without sample</h3>
            <span className="text-sm text-slate-500">{noSample.length} design{noSample.length === 1 ? '' : 's'}</span>
            <button className={`${btn2} ml-auto print:hidden`} onClick={exportNoSample} disabled={!noSample.length}>Download Excel</button>
          </div>
          <p className="text-xs text-slate-500 mb-2">Counted at a shop's Stock location and at none of that shop's Samples locations.</p>
          <div className="flex flex-wrap gap-1 items-center mb-3 print:hidden">
            {[['', 'All shops'], ...nsShops.map((x) => [x, x])].map(([k, l]) => (
              <button key={k} onClick={() => setNsShop(k)} className={`px-3 py-1 rounded-full text-sm ${nsShop === k ? 'bg-slate-900 text-white' : 'bg-white border border-slate-300'}`}>{l}</button>
            ))}
            <select className={`${inp} max-w-[9rem] ml-auto`} value={nsBy} onChange={(e) => setNsBy(e.target.value)}>
              <option value="shop">Sort: shop</option><option value="name">Sort: design</option><option value="stock">Sort: pieces</option>{prices.size > 0 && <option value="cost">Sort: value</option>}
            </select>
          </div>
          {!noSample.length ? <p className="text-sm text-slate-500">Nothing to list. Every design in stock has a sample in the same shop (or nothing is counted at a Stock location yet).</p> : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                {noSample.slice(0, limitN).map((g) => (
                  <button key={g.shop + g.gid} onClick={() => setOpenGid(g.gid)} className="rounded-xl border border-slate-200 p-2 text-sm text-left bg-white">
                    <Thumb gid={g.gid} size={150} />
                    <div className="font-medium mt-1 leading-tight">{g.name}{g.style && g.style !== '-' ? ` · ${g.style}` : ''}</div>
                    <div className="text-slate-600 text-xs">{g.brand}</div>
                    <div className="mt-1"><span className="text-xs rounded-full bg-amber-100 text-amber-800 px-2 py-0.5">{g.shop}: no sample</span></div>
                    <div className="text-xs text-slate-500 mt-1">{g.sizeText}</div>
                    <div className="font-medium">{num(g.stock)} pcs{prices.size > 0 ? ` · ${inr(g.cost)}` : ''}</div>
                  </button>
                ))}
              </div>
              {noSample.length > limitN && <button className={`${btn2} mt-2 print:hidden`} onClick={() => setLimitN(limitN + 48)}>Show more</button>}
            </>
          )}
        </Card>
      )}

      {counts && tab === 'compare' && (
        <Card>
          <div className="flex flex-wrap gap-2 mb-3 print:hidden items-center">
            <span className="text-sm">This session vs</span>
            <select className={`${inp} max-w-xs`} value={sidB} onChange={(e) => setSidB(e.target.value)}>
              <option value="">Choose another session</option>
              {sessions.filter((s) => s.id !== sid).map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
            <select className={`${inp} max-w-[9rem]`} value={dimB} onChange={(e) => setDimB(e.target.value)}>{Object.entries(DIMS).map(([k, d]) => <option key={k} value={k}>By {d.label}</option>)}</select>
          </div>
          {!sidB ? <p className="text-sm text-slate-500">Pick a second session to see what changed, in pieces. (Filters are not applied here.)</p> : !countsB ? <p className="text-sm">Loading…</p> : (
            <table className="w-full text-sm"><thead><tr className="text-left text-slate-500"><SortTh s={cs} k="label" text>{DIMS[dimB].label}</SortTh><SortTh s={cs} k="a">This</SortTh><SortTh s={cs} k="b">Other</SortTh><SortTh s={cs} k="d">Change</SortTh></tr></thead>
              <tbody>{cs.sort(cmp, (x, k) => x[k]).slice(0, 300).map((x) => (
                <tr key={x.label} className="border-t border-slate-100"><td className="py-1">{x.label}</td><td className="text-right">{num(x.a)}</td><td className="text-right">{num(x.b)}</td><td className={`text-right font-medium ${x.d > 0 ? 'text-green-700' : x.d < 0 ? 'text-red-600' : ''}`}>{x.d > 0 ? '+' : ''}{num(x.d)}</td></tr>
              ))}</tbody></table>
          )}
        </Card>
      )}

      {openGid && <ItemDialog gid={openGid} counts={itemCounts} onClose={() => setOpenGid('')} />}

      {!counts && !busy && <Card><p className="text-sm text-slate-600">{sessions.length ? 'Loading counts…' : 'No sessions yet.'}</p></Card>}
    </div>
  )
}
