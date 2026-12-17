import { cleanBarcode } from './keys.js'

const hkey = (h) => String(h ?? '').toLowerCase().replace(/[^a-z0-9]+/g, '')
// Only these source columns are read; everything else in the billing export is ignored.
const MAP = { barcode: 'barcode', itemname: 'name', brand: 'brand', size: 'size', style: 'style', purp: 'pur', purchaseprice: 'pur', purchaserate: 'pur', mrp: 'mrp', rate: 'rate', wp: 'wp' }

// Numbers are expanded without exponent so long barcodes never become 8.5E+09.
export const barcodeText = (v) =>
  typeof v === 'number' ? v.toLocaleString('en-US', { useGrouping: false, maximumFractionDigits: 0 }) : String(v ?? '')
export const textOf = (v) => (v == null ? '' : String(v).trim())
export const num = (v) => {
  if (v === '' || v == null) return null
  const n = typeof v === 'number' ? v : parseFloat(String(v).replace(/[₹,\s]/g, ''))
  return Number.isFinite(n) ? n : null
}

export function parseSheetRows(aoa) {
  const hi = aoa.findIndex((r) => r.some((c) => hkey(c) === 'barcode'))
  if (hi < 0) throw new Error('No "Barcode" header row found in the file.')
  const cols = {}
  aoa[hi].forEach((c, i) => { const f = MAP[hkey(c)]; if (f && cols[f] === undefined) cols[f] = i })
  const missing = ['barcode', 'name', 'brand'].filter((f) => cols[f] === undefined)
  if (missing.length) throw new Error(`Missing column(s): ${missing.join(', ')}`)

  const rows = [], skipped = []
  for (let i = hi + 1; i < aoa.length; i++) {
    const r = aoa[i]
    if (!r || r.every((c) => c === '' || c == null)) continue
    const g = (f) => (cols[f] === undefined ? '' : r[cols[f]])
    const barcode = cleanBarcode(barcodeText(g('barcode')))
    const name = textOf(g('name')), brand = textOf(g('brand'))
    if (!barcode) { skipped.push({ row: i + 1, reason: 'empty barcode' }); continue }
    if (!name || !brand) { skipped.push({ row: i + 1, barcode, reason: 'empty item name or brand' }); continue }
    rows.push({ row: i + 1, barcode, name, brand, size: textOf(g('size')), style: textOf(g('style')),
      pur: num(g('pur')), mrp: num(g('mrp')), rate: num(g('rate')), wp: num(g('wp')) })
  }
  // Duplicate barcodes in one file: the last row wins.
  const seen = new Map(), dups = []
  for (const r of rows) {
    if (seen.has(r.barcode)) dups.push({ row: seen.get(r.barcode).row, barcode: r.barcode, reason: 'duplicate barcode, later row used' })
    seen.set(r.barcode, r)
  }
  const notFound = ['size', 'style', 'pur', 'mrp', 'rate', 'wp'].filter((f) => cols[f] === undefined)
  return { rows: [...seen.values()], skipped, dups, notFound }
}

// Highest all-digit barcode, compared as numbers. Barcodes with letters are skipped.
export function highestBarcode(barcodes) {
  let best = null
  for (const b of barcodes) {
    if (!/^\d+$/.test(b)) continue
    const v = BigInt(b)
    if (best === null || v > best) best = v
  }
  return best === null ? null : best.toString()
}
export function countAbove(barcodes, high) {
  if (high == null) return 0
  const h = BigInt(high)
  let n = 0
  for (const b of barcodes) if (/^\d+$/.test(b) && BigInt(b) > h) n++
  return n
}
