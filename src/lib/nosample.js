// "Stock without sample": designs counted at a shop's Stock location but not at any Samples location of the same shop.
// A location is "<shop> - <kind>": a kind containing "sample" is a sample location, one containing "stock" is stock.
export function splitLoc(name) {
  const i = String(name).lastIndexOf(' - ')
  if (i < 0) return { shop: String(name), kind: '' }
  const k = name.slice(i + 3).toLowerCase()
  return { shop: name.slice(0, i).trim(), kind: k.includes('sample') ? 'sample' : k.includes('stock') ? 'stock' : '' }
}

export function stockWithoutSample(rows) {
  const by = new Map()
  for (const r of rows) {
    if (String(r.gid).startsWith('unknown:') || !(r.qty > 0)) continue
    const { shop, kind } = splitLoc(r.loc)
    if (!kind) continue
    const k = shop + '\u0001' + r.gid
    let g = by.get(k)
    if (!g) { g = { shop, gid: r.gid, name: r.name, brand: r.brand, style: r.style, stock: 0, sample: 0, cost: 0, rate: 0, sizes: new Map(), barcodes: new Set() }; by.set(k, g) }
    if (kind === 'sample') g.sample += r.qty
    else { g.stock += r.qty; g.cost += r.cost; g.rate += r.vrate; g.sizes.set(r.size, (g.sizes.get(r.size) || 0) + r.qty); g.barcodes.add(r.barcode) }
  }
  return [...by.values()].filter((g) => g.stock > 0 && g.sample <= 0)
    .map((g) => ({ ...g, sizeText: [...g.sizes].map(([s, q]) => `${s} × ${q}`).join(' · ') }))
}
