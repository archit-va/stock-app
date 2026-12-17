import { useEffect, useState } from 'react'
import { collection, getDocs, orderBy, query } from 'firebase/firestore'
import { db } from '../../firebase'
import { useCatalog } from '../../catalog'
import { loadCounts } from '../../reportData'
import { buildRows } from '../../lib/pivot'
import { exportXlsx } from '../../lib/xl'
import { resetItemData } from '../../catalogWrite'
import { audit } from '../../audit'
import { btn, btnDanger, Card, Err, inp } from '../../ui'

export default function Backup() {
  const cat = useCatalog()
  const [sessions, setSessions] = useState([])
  const [sid, setSid] = useState('')
  const [busy, setBusy] = useState('')
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState(null)
  const [backedUp, setBackedUp] = useState(false)
  const [word, setWord] = useState('')

  useEffect(() => {
    getDocs(query(collection(db, 'sessions'), orderBy('createdAt', 'desc')))
      .then((s) => { const l = s.docs.map((d) => ({ id: d.id, ...d.data() })); setSessions(l); setSid(l[0]?.id || '') }).catch(setErr)
  }, [])

  const run = async (label, fn) => { setErr(null); setMsg(''); setBusy(label); try { await fn() } catch (e) { setErr(e) } setBusy('') }
  const catalogRows = (prices) => [...cat.map].map(([b, e]) => { const p = prices.get(b) || []; return [b, e[0], e[1], e[2], e[3], p[0] ?? '', p[1] ?? '', p[2] ?? '', p[3] ?? '', e[5] === 1 ? 'yes' : ''] })
  const CAT_HEAD = ['Barcode', 'Item Name', 'Brand', 'Size', 'Style', 'Pur.P.', 'MRP', 'Rate', 'WP', 'Locked']

  const catalog = () => run('catalog', async () => {
    const prices = await cat.loadPrices()
    const rows = catalogRows(prices)
    await exportXlsx(`catalog-backup-${new Date().toISOString().slice(0, 10)}.xlsx`, { Catalog: [CAT_HEAD, ...rows] })
    audit('backup.catalog', `${rows.length} rows`)
  })

  const session = () => run('session', async () => {
    const [counts, prices, locSnap] = await Promise.all([loadCounts(sid), cat.loadPrices(), getDocs(collection(db, 'locations'))])
    const names = new Map(locSnap.docs.map((d) => [d.id, d.data().name]))
    const rows = buildRows(counts, { lookup: cat.lookup, prices, locName: (id) => names.get(id) || id })
    const s = sessions.find((x) => x.id === sid)
    await exportXlsx(`session-${(s?.name || sid).replace(/[^\w-]+/g, '_')}.xlsx`, {
      Counts: [['Location', 'Barcode', 'Item Name', 'Brand', 'Size', 'Style', 'Qty', 'Cost value', 'WP value', 'MRP value'],
        ...rows.map((r) => [r.loc, r.barcode, r.name, r.brand, r.size, r.style, r.qty, r.cost, r.vwp, r.vmrp])],
    })
    audit('backup.session', s?.name || sid)
  })

  // One Excel file: the catalog with prices + a summary sheet + one sheet with every session's counts.
  const full = () => run('full', async () => {
    const [prices, ss, locSnap] = await Promise.all([cat.loadPrices(), getDocs(query(collection(db, 'sessions'), orderBy('createdAt', 'desc'))), getDocs(collection(db, 'locations'))])
    const names = new Map(locSnap.docs.map((d) => [d.id, d.data().name]))
    const summary = [['Session', 'Status', 'Created', 'Pieces', 'Cost value']]
    const all = [['Session', 'Location', 'Barcode', 'Item Name', 'Brand', 'Size', 'Style', 'Qty', 'Cost value']]
    let i = 0
    for (const d of ss.docs) {
      const s = d.data()
      setMsg(`Reading session ${++i} of ${ss.size}…`)
      const rows = buildRows(await loadCounts(d.id), { lookup: cat.lookup, prices, locName: (id) => names.get(id) || id })
      rows.forEach((r) => all.push([s.name, r.loc, r.barcode, r.name, r.brand, r.size, r.style, r.qty, r.cost]))
      summary.push([s.name, s.status, s.createdAt?.toDate?.().toLocaleString('en-IN') || '', rows.reduce((a, r) => a + r.qty, 0), rows.reduce((a, r) => a + r.cost, 0)])
    }
    setMsg('Creating the file…')
    await exportXlsx(`full-backup-${new Date().toISOString().slice(0, 10)}.xlsx`, { Catalog: [CAT_HEAD, ...catalogRows(prices)], Sessions: summary, 'Session counts': all })
    audit('backup.full', `${cat.map.size} items, ${ss.size} sessions`)
    setBackedUp(true)
    setMsg('Backup downloaded. Keep the file safe.')
  })

  const reset = () => run('reset', async () => {
    if (!window.confirm('Erase ALL item data (catalog, prices, photos, staff-added items)? This cannot be undone.')) return
    await resetItemData({ onStep: setMsg })
    await cat.reload()
    setBackedUp(false); setWord('')
    setMsg('Done. The item database is empty. Staff, locations and sessions were kept; import the Excel file to start again.')
  })

  return (
    <div className="space-y-3">
      <Card>
        <h2 className="text-lg font-semibold">Backup / export</h2>
        <p className="text-sm text-slate-600 mb-3">Download copies as Excel. Barcodes are saved as text. Keep a copy before any large import.</p>
        <div className="flex flex-wrap gap-2">
          <button className={btn} disabled={!!busy || cat.status !== 'ready'} onClick={catalog}>{busy === 'catalog' ? 'Preparing…' : `Export catalog with prices (${cat.map.size})`}</button>
        </div>
      </Card>
      <Card>
        <h3 className="font-semibold mb-2">Export one stock-take session</h3>
        <div className="flex gap-2 flex-wrap">
          <select className={`${inp} max-w-xs`} value={sid} onChange={(e) => setSid(e.target.value)}>{sessions.map((s) => <option key={s.id} value={s.id}>{s.name} ({s.status})</option>)}</select>
          <button className={btn} disabled={!!busy || !sid} onClick={session}>{busy === 'session' ? 'Preparing…' : 'Export session'}</button>
        </div>
      </Card>

      <Card className="border-red-300">
        <h3 className="font-semibold text-red-700">Start over: erase all item data</h3>
        <p className="text-sm text-slate-600 mt-1">
          Erases the catalog, all prices, all photos (records and image files), staff-added items, locks and merge history.
          Kept: staff, locations, stock-take sessions and their counts, custom field definitions, logs. After a reset, old counts show as unknown items until you import again.
        </p>
        <ol className="text-sm mt-3 space-y-3 list-decimal pl-5">
          <li>
            Download the full backup (catalog, prices and every session's counts). This is required.
            <div><button className={`${btn} mt-1`} disabled={!!busy || cat.status !== 'ready'} onClick={full}>{busy === 'full' ? 'Preparing…' : backedUp ? 'Download again' : 'Download full backup'}</button> {backedUp && <span className="text-green-700">✓ downloaded</span>}</div>
          </li>
          <li>
            Type <b>RESET</b> to confirm.
            <div><input className={`${inp} max-w-[10rem] mt-1`} value={word} onChange={(e) => setWord(e.target.value)} disabled={!backedUp} placeholder="RESET" /></div>
          </li>
          <li>
            <button className={btnDanger} disabled={!!busy || !backedUp || word !== 'RESET'} onClick={reset}>{busy === 'reset' ? 'Erasing…' : 'Erase all item data'}</button>
          </li>
        </ol>
        {msg && <p className="text-sm mt-3">{msg}</p>}
        <Err e={err} />
      </Card>
    </div>
  )
}
