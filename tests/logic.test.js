import { test } from 'node:test'
import { stockWithoutSample, splitLoc } from '../src/lib/nosample.js'
import { hit, tokens } from '../src/lib/search.js'
import assert from 'node:assert/strict'
import { norm, makeGid, chunkOf, CHUNKS, chunkObjects } from '../src/lib/keys.js'
import { parseSheetRows } from '../src/lib/parse.js'
import { planImport } from '../src/lib/diff.js'
import { buildRows, groupBy, pareto, grid, totals, sizeCmp } from '../src/lib/pivot.js'

const HEAD = ['Barcode', 'Category', 'Item Name', 'HSN Code', 'GST(%)', 'Brand', 'Size', 'Colour', 'Style', 'DESIGN', 'ITEM CODE', 'Qty', 'Pur.P.', 'Disc1(%)', 'Disc1(Rs)', 'Total Disc1(Rs)', 'MRP', 'Rate', 'WP', 'SWP']
const R1 = ['8511495634', 'LAHENGA', 186, '620419', 'GST(5,12 to 5,18)', 'EV', 'FREE', 'Colour', 'LAHENGA', 'DESIGN', 186, 1, 6251, '', '', '', 15700, 9800, 7490, '']
const R2 = [8511495635, 'LAHENGA', 101, '620419', 'GST(5,12 to 5,18)', 'EV', 'FREE', 'Colour', 'LAHENGA', 'DESIGN', 101, 1, 8451, '', '', '', 21200, 13800, 10140, '']
const aoa = [HEAD, R1, R2]

test('normalisation and design key', () => {
  assert.equal(norm(' E.V '), 'ev')
  assert.equal(makeGid('EV', 'LAHENGA', 186), 'ev__lahenga__186')
  assert.equal(makeGid('E V', 'lahenga', '186'), makeGid('EV', 'LAHENGA', 186))
  assert.ok(!makeGid('', '', '').startsWith('__'))
})

test('chunkOf is stable and in range', () => {
  for (const b of ['8511495634', '1', '0000123']) { const n = chunkOf(b); assert.ok(n >= 0 && n < CHUNKS); assert.equal(n, chunkOf(b)) }
  const m = new Map([['8511495634', ['a']], ['8511495635', ['b']]])
  const t = new Set([chunkOf('8511495634')])
  assert.ok('8511495634' in chunkObjects(m, t).get([...t][0]))
})

test('parses the sample billing export, ignoring unwanted columns', () => {
  const { rows, skipped, dups } = parseSheetRows(aoa)
  assert.equal(rows.length, 2); assert.equal(skipped.length, 0); assert.equal(dups.length, 0)
  assert.deepEqual(rows[0], { row: 2, barcode: '8511495634', name: '186', brand: 'EV', size: 'FREE', style: 'LAHENGA', pur: 6251, mrp: 15700, rate: 9800, wp: 7490 })
  assert.equal(rows[1].barcode, '8511495635') // numeric cell stays a plain digit string
})

test('skips bad rows and keeps the last duplicate', () => {
  const { rows, skipped, dups } = parseSheetRows([HEAD, R1, [...R1].map((v, i) => (i === 12 ? 7000 : v)), ['', 'x', 5, '', '', 'EV'], ['999', 'x', '', '', '', 'EV']])
  assert.equal(rows.length, 1); assert.equal(rows[0].pur, 7000)
  assert.equal(dups.length, 1); assert.equal(skipped.length, 2)
})

test('missing required column is an error', () => {
  assert.throws(() => parseSheetRows([['Barcode', 'Brand'], ['1', 'EV']]), /Missing column/)
})

test('import plan: new, unchanged, changed, regrouped, blanks never erase', () => {
  const { rows } = parseSheetRows(aoa)
  const empty = planImport({ rows, existing: new Map(), existingPrices: new Map() })
  assert.equal(empty.counts.new, 2); assert.equal(empty.newGids.size, 2)

  const existing = new Map(empty.entries.map((e) => [e.barcode, e.next]))
  const prices = new Map(empty.entries.map((e) => [e.barcode, e.nextPrice]))
  assert.equal(planImport({ rows, existing, existingPrices: prices }).counts.unchanged, 2)

  const changed = planImport({ rows: [{ ...rows[0], mrp: 99999, size: '' , wp: null }], existing, existingPrices: prices })
  assert.equal(changed.counts.changed, 1)
  assert.equal(changed.entries[0].nextPrice[1], 99999); assert.equal(changed.entries[0].nextPrice[3], 7490) // blank WP kept
  assert.equal(changed.entries[0].next[2], 'FREE') // blank size kept

  const rg = { ...rows[0], name: '187' }
  const skip = planImport({ rows: [rg], existing, existingPrices: prices })
  assert.equal(skip.counts.regroupSkipped, 1); assert.equal(skip.entries[0].apply, false)
  const app = planImport({ rows: [rg], existing, existingPrices: prices, applyRegroup: true })
  assert.equal(app.counts.regrouped, 1); assert.equal(app.newGids.size, 1)
})

test('alias from a merge keeps rows in the merged design', () => {
  const { rows } = parseSheetRows(aoa)
  const alias = { 'ev__lahenga__186': 'ev__lahenga__101' }
  const r = planImport({ rows: [rows[0]], existing: new Map(), existingPrices: new Map(), alias })
  assert.equal(r.entries[0].next[4], 'ev__lahenga__101')
})

test('pivot, pareto, grid, totals', () => {
  const e = { 1: ['186', 'EV', 'FREE', 'LAHENGA', 'ev__lahenga__186'], 2: ['101', 'EV', 'M', 'LAHENGA', 'ev__lahenga__101'] }
  const prices = new Map([['1', [6251, 15700, 9800, 7490]], ['2', [8451, 21200, 13800, 10140]]])
  const counts = [{ barcode: '1', locationId: 'A', qty: 3 }, { barcode: '2', locationId: 'B', qty: 1 }, { barcode: '3', locationId: 'A', qty: 2 }]
  const rows = buildRows(counts, { lookup: (b) => e[b] || null, prices, locName: (l) => 'Rack ' + l })
  const t = totals(rows)
  assert.equal(t.pieces, 6); assert.equal(t.cost, 3 * 6251 + 8451); assert.equal(t.unpriced, 2)
  const byBrand = groupBy(rows, 'brand')
  assert.equal(byBrand.find((g) => g.label === 'EV').pieces, 4)
  assert.equal(byBrand.find((g) => g.label === '(unknown)').pieces, 2)
  const p = pareto(groupBy(rows, 'design'), 'cost')
  assert.equal(p[0].cls, 'A'); assert.ok(Math.abs(p.at(-1).cumPct - 1) < 1e-9)
  const g = grid(rows, 'brand', 'location', 'pieces')
  assert.equal(g.cell.get('EV||A'), 3); assert.equal(g.cols.length, 2)
  assert.ok(sizeCmp('S', 'XL') < 0 && sizeCmp('28', '30') < 0 && sizeCmp('M', 'FREE') < 0)
})

test('locked items are skipped unless overridden; overriding clears the lock', () => {
  const { rows } = parseSheetRows(aoa)
  const base = planImport({ rows, existing: new Map(), existingPrices: new Map() })
  const existing = new Map(base.entries.map((e) => [e.barcode, [...e.next, 1]])) // both locked
  const prices = new Map(base.entries.map((e) => [e.barcode, e.nextPrice]))
  assert.equal(planImport({ rows, existing, existingPrices: prices }).counts.unchanged, 2) // same data: nothing to skip
  const edited = rows.map((r) => ({ ...r, mrp: 1 }))
  const skip = planImport({ rows: edited, existing, existingPrices: prices })
  assert.equal(skip.counts.locked, 2); assert.ok(skip.entries.every((e) => !e.apply))
  const over = planImport({ rows: edited, existing, existingPrices: prices, overrides: new Set(['8511495634']) })
  const e = over.entries.find((x) => x.barcode === '8511495634')
  assert.ok(e.apply && e.priceChanged); assert.equal(e.next.length, 5)
  assert.equal(over.entries.find((x) => x.barcode === '8511495635').apply, false)
})

test('alias chains resolve (A -> B -> C)', () => {
  const { rows } = parseSheetRows(aoa)
  const alias = { 'ev__lahenga__186': 'x__1', 'x__1': 'x__2' }
  const r = planImport({ rows: [rows[0]], existing: new Map(), existingPrices: new Map(), alias })
  assert.equal(r.entries[0].next[4], 'x__2')
})

import { detectColour, dotStyle } from '../src/lib/colour.js'
const solid = (rgb, w = 10, h = 10) => { const a = new Uint8ClampedArray(w * h * 4); for (let i = 0; i < w * h; i++) a.set([...rgb, 255], i * 4); return a }
test('colour detection names', () => {
  const t = (rgb) => detectColour(solid(rgb), 10, 10)
  assert.equal(t([200, 30, 30]), 'Red')
  assert.equal(t([240, 110, 140]), 'Pink')
  assert.equal(t([120, 20, 40]), 'Maroon')
  assert.equal(t([248, 187, 208]), 'Pastel pink')
  assert.equal(t([30, 110, 200]), 'Blue')
  assert.equal(t([190, 215, 245]), 'Sky blue')
  assert.equal(t([25, 35, 90]), 'Navy')
  assert.equal(t([40, 160, 70]), 'Green')
  assert.equal(t([240, 240, 240]), 'White')
  assert.equal(t([10, 10, 10]), 'Black')
  assert.equal(t([130, 130, 130]), 'Grey')
  assert.equal(t([255, 245, 215]), 'Cream')
  assert.equal(t([230, 40, 120]), 'Rani pink')
  assert.equal(t([114, 47, 72]), 'Wine')
  assert.equal(t([183, 65, 14]), 'Rust')
  assert.equal(t([201, 182, 232]), 'Lavender')
  assert.equal(t([42, 79, 214]), 'Royal blue')
  assert.equal(t([168, 230, 207]), 'Mint')
  assert.equal(t([11, 77, 46]), 'Bottle green')
  assert.equal(t([54, 69, 79]), 'Charcoal')
})
test('colour: mixed photo gives one colour (never Multicolour), dots drawn', () => {
  const a = solid([200, 30, 30]); // left half red, right half blue
  for (let y = 0; y < 10; y++) for (let x = 5; x < 10; x++) a.set([30, 80, 200, 255], (y * 10 + x) * 4)
  assert.ok(['Red', 'Blue'].includes(detectColour(a, 10, 10)))
  assert.ok(dotStyle('Pastel pink').startsWith('#') && dotStyle('Multicolour').includes('conic') && dotStyle('') === '')
})

import { barcodesByGid, rateRange, rangeText, planRateEdits } from '../src/lib/rates.js'
test('rate edits: all sizes of a design change and lock; other designs untouched', () => {
  const ex = new Map([['1', ['A', 'B', 'S', 'x', 'g1']], ['2', ['A', 'B', 'M', 'x', 'g1']], ['3', ['C', 'B', 'S', 'x', 'g2']]])
  const pr = new Map([['1', [100, 500, 300, 200]], ['3', [90, 400, 250, 150]]])
  const r = planRateEdits({ edits: [{ gid: 'g1', rate: 350 }], existing: ex, existingPrices: pr, chunkOf })
  assert.equal(r.n, 2)
  assert.deepEqual(r.pr.get('1'), [100, 500, 350, 200])
  assert.deepEqual(r.pr.get('2'), [null, null, 350, null])
  assert.deepEqual(r.pr.get('3'), [90, 400, 250, 150])
  assert.equal(r.cat.get('1')[5], 1); assert.equal(r.cat.get('3')[5], undefined)
  assert.equal(r.rates.get('2'), 350)
  assert.equal(rangeText(rateRange(['1', '2'], new Map([['1', 300], ['2', 350]]))), '₹300 – ₹350')
  assert.equal(rangeText(rateRange(['9'], new Map())), 'not set')
  assert.deepEqual(barcodesByGid(ex).get('g1'), ['1', '2'])
})

import { formatVersion } from '../src/lib/version.js'
test('version numbers', () => {
  assert.equal(formatVersion(4), '1.04'); assert.equal(formatVersion(99), '1.99'); assert.equal(formatVersion(100), '2.00'); assert.equal(formatVersion(101), '2.01')
})

test('search: every word narrows, numbers match prices exactly', () => {
  const hay = 'kurti is 3 pcs set m 77883 8511491710'
  assert.ok(hit(tokens('IS kurti 2100'), hay, [1200, 2100]))
  assert.ok(!hit(tokens('IS kurti 2100'), hay, [1200, 12100]))
  assert.ok(!hit(tokens('IS saree'), hay, []))
  assert.ok(hit(tokens('  '), hay, []))
})

test('stock without sample: per shop, by design', () => {
  const r = (loc, gid, qty, size = 'M') => ({ loc, gid, qty, size, name: gid, brand: 'B', style: '', cost: qty * 100, vrate: qty * 200, barcode: gid + size })
  assert.deepEqual(splitLoc('Radha Kripa Imperia - Retail Samples'), { shop: 'Radha Kripa Imperia', kind: 'sample' })
  const out = stockWithoutSample([
    r('Radha Kripa Bhatar - Stock', 'A', 3), r('Radha Kripa Bhatar - Stock', 'A', 2, 'L'), // no sample at Bhatar -> listed
    r('Radha Kripa Bhatar - Stock', 'B', 1), r('Radha Kripa Bhatar - Samples', 'B', 1),     // has sample -> not listed
    r('Radha Kripa Imperia - Stock', 'B', 4), r('Radha Kripa Imperia - Wholesale Samples', 'C', 1), // B has a sample only at Bhatar -> listed for Imperia
  ])
  assert.deepEqual(out.map((x) => x.shop + ':' + x.gid + ':' + x.stock).sort(), ['Radha Kripa Bhatar:A:5', 'Radha Kripa Imperia:B:4'])
  assert.equal(out.find((x) => x.gid === 'A').sizeText, 'M × 3 · L × 2')
})
