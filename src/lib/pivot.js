const SIZE_ORDER = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL', '2XL', '3XL', '4XL', '5XL', 'FREE', 'FREE SIZE']
export const sizeCmp = (a, b) => {
  const A = String(a).toUpperCase(), B = String(b).toUpperCase()
  const ia = SIZE_ORDER.indexOf(A), ib = SIZE_ORDER.indexOf(B)
  if (ia >= 0 && ib >= 0) return ia - ib
  const na = parseFloat(A), nb = parseFloat(B)
  if (!isNaN(na) && !isNaN(nb)) return na - nb
  if (ia >= 0) return -1
  if (ib >= 0) return 1
  return A.localeCompare(B)
}

export const MEAS = { pieces: 'Pieces', cost: 'Value at cost', wp: 'Value at WP', mrp: 'Value at MRP', rate: 'Value at Rate' }

export const DIMS = {
  brand: { label: 'Brand', key: (r) => r.brand },
  design: { label: 'Design', key: (r) => r.gid, text: (r) => `${r.brand} · ${r.name}${r.style !== '-' ? ' · ' + r.style : ''}` },
  size: { label: 'Size', key: (r) => r.size },
  location: { label: 'Location', key: (r) => r.locationId, text: (r) => r.loc },
  style: { label: 'Style', key: (r) => r.style },
}

// counts: [{barcode, locationId, qty}]
export function buildRows(counts, { lookup, prices, locName }) {
  return counts.map((c) => {
    const e = lookup(c.barcode), p = prices.get(c.barcode)
    const pur = p?.[0] ?? null, mrp = p?.[1] ?? null, rate = p?.[2] ?? null, wp = p?.[3] ?? null
    return {
      barcode: c.barcode, locationId: c.locationId, loc: locName(c.locationId), qty: c.qty, known: !!e,
      name: e?.[0] ?? '(unknown)', brand: e?.[1] ?? '(unknown)', size: e?.[2] || '-', style: e?.[3] || '-',
      gid: e?.[4] ?? 'unknown:' + c.barcode, pur, mrp, rate, wp, priced: pur != null,
      cost: (pur ?? 0) * c.qty, vwp: (wp ?? 0) * c.qty, vmrp: (mrp ?? 0) * c.qty, vrate: (rate ?? 0) * c.qty,
    }
  })
}

export function groupBy(rows, dim, dims = DIMS) {
  const d = dims[dim], m = new Map()
  for (const r of rows) {
    const k = d.key(r)
    let g = m.get(k)
    if (!g) { g = { key: k, label: (d.text || d.key)(r), pieces: 0, cost: 0, wp: 0, mrp: 0, rate: 0, unpriced: 0, barcodes: new Set(), sample: r }; m.set(k, g) }
    g.pieces += r.qty; g.cost += r.cost; g.wp += r.vwp; g.mrp += r.vmrp; g.rate += r.vrate
    if (!r.priced) g.unpriced += r.qty
    g.barcodes.add(r.barcode)
  }
  return [...m.values()]
}

export function pareto(groups, measure) {
  const s = [...groups].sort((a, b) => b[measure] - a[measure])
  const tot = s.reduce((x, g) => x + g[measure], 0) || 1
  let cum = 0
  return s.map((g, i) => {
    const before = cum / tot
    cum += g[measure]
    return { ...g, rank: i + 1, cumPct: cum / tot, cls: before < 0.8 ? 'A' : before < 0.95 ? 'B' : 'C' }
  })
}

const val = (r, m) => (m === 'pieces' ? r.qty : m === 'cost' ? r.cost : m === 'wp' ? r.vwp : m === 'mrp' ? r.vmrp : r.vrate)

export function grid(rows, rowDim, colDim, measure, dims = DIMS) {
  const rd = dims[rowDim], cd = dims[colDim]
  const cell = new Map(), rl = new Map(), cl = new Map(), rt = new Map()
  for (const r of rows) {
    const rk = rd.key(r), ck = cd.key(r), v = val(r, measure)
    rl.set(rk, (rd.text || rd.key)(r)); cl.set(ck, (cd.text || cd.key)(r))
    cell.set(rk + '||' + ck, (cell.get(rk + '||' + ck) || 0) + v)
    rt.set(rk, (rt.get(rk) || 0) + v)
  }
  const rowsOut = [...rl].map(([key, label]) => ({ key, label })).sort((a, b) => rt.get(b.key) - rt.get(a.key))
  let cols = [...cl].map(([key, label]) => ({ key, label }))
  cols = colDim === 'size' ? cols.sort((a, b) => sizeCmp(a.label, b.label)) : cols.sort((a, b) => a.label.localeCompare(b.label))
  return { rows: rowsOut, cols, cell }
}

// Plain-object snapshot saved on the session when it is closed.
export function totals(rows) {
  const t = { pieces: 0, cost: 0, wp: 0, mrp: 0, rate: 0, unpriced: 0, byBrand: {} }
  const bc = new Set(), ds = new Set()
  for (const r of rows) {
    t.pieces += r.qty; t.cost += r.cost; t.wp += r.vwp; t.mrp += r.vmrp; t.rate += r.vrate
    if (!r.priced) t.unpriced += r.qty
    bc.add(r.barcode); ds.add(r.gid)
    const b = (t.byBrand[r.brand] ||= { pieces: 0, cost: 0 })
    b.pieces += r.qty; b.cost += r.cost
  }
  t.barcodes = bc.size; t.designs = ds.size
  return t
}
