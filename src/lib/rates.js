// Rate (selling price) helpers shared by the Photos list and the admin approval list.
export const inr = (n) => '₹' + Math.round(n || 0).toLocaleString('en-IN')

// gid -> sorted barcodes list, from the catalog map (barcode -> entry with gid at index 4).
export function barcodesByGid(map) {
  const out = new Map()
  for (const [b, e] of map) { const a = out.get(e[4]); if (a) a.push(b); else out.set(e[4], [b]) }
  return out
}
// [min, max] of the known rates of these barcodes, or null if none known.
export function rateRange(barcodes, rates) {
  let lo = Infinity, hi = -Infinity
  for (const b of barcodes || []) { const r = rates.get(b); if (typeof r === 'number') { if (r < lo) lo = r; if (r > hi) hi = r } }
  return lo === Infinity ? null : [lo, hi]
}
export const rangeText = (r) => (!r ? 'not set' : r[0] === r[1] ? inr(r[0]) : `${inr(r[0])} – ${inr(r[1])}`)

// Change the Rate of every barcode of the given designs. Returns new maps plus the chunks touched.
// edits: [{ gid, rate }]; the edited barcodes are locked (entry[5] = 1) so the Excel import skips them.
export function planRateEdits({ edits, existing, existingPrices, chunkOf }) {
  const by = barcodesByGid(existing)
  const cat = new Map(existing), pr = new Map(existingPrices)
  const tc = new Set(), tp = new Set()
  let n = 0
  for (const { gid, rate } of edits) {
    for (const b of by.get(gid) || []) {
      const p = [...(pr.get(b) || [null, null, null, null])]
      p[2] = rate
      pr.set(b, p); tp.add(chunkOf(b))
      cat.set(b, [...existing.get(b).slice(0, 5), 1]); tc.add(chunkOf(b)); n++
    }
  }
  const rates = new Map()
  for (const [b, p] of pr) if (typeof p[2] === 'number') rates.set(b, p[2])
  return { cat, pr, rates, tc, tp, n }
}
