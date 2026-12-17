import { makeGid } from './keys.js'

const eq = (a, b) => a.length === b.length && a.every((v, i) => v === b[i])

// Follow merge/rename aliases (A -> B -> C) with a loop guard.
function resolveAlias(alias, g) {
  let cur = g
  for (let i = 0; i < 10 && alias[cur] && alias[cur] !== cur; i++) cur = alias[cur]
  return cur
}

// existing: Map barcode -> [name, brand, size, style, gid, locked?]; existingPrices: barcode -> [pur, mrp, rate, wp]
// Blank cells never erase existing values. Regrouped rows are skipped unless applyRegroup.
// Items edited by hand are locked (entry[5] === 1): skipped unless their barcode is in `overrides`.
export function planImport({ rows, existing, existingPrices, alias = {}, applyRegroup = false, knownGids = new Set(), overrides = new Set() }) {
  const counts = { new: 0, changed: 0, unchanged: 0, regrouped: 0, regroupSkipped: 0, locked: 0 }
  const gids = new Set(knownGids)
  for (const v of existing.values()) gids.add(v[4])
  const newGids = new Map()
  const entries = []

  for (const r of rows) {
    const old = existing.get(r.barcode)
    const oldCore = old ? old.slice(0, 5) : null
    const oldP = existingPrices.get(r.barcode) || [null, null, null, null]
    const size = r.size || old?.[2] || ''
    const style = r.style || old?.[3] || ''
    const gid = resolveAlias(alias, makeGid(r.brand, style, r.name))
    const next = [r.name, r.brand, size, style, gid]
    const nextPrice = [r.pur, r.mrp, r.rate, r.wp].map((v, i) => (v != null ? v : oldP[i]))
    const priceDiff = !eq(nextPrice, oldP)

    let status, apply = true, catChanged = true
    if (!old) { status = 'new'; counts.new++ }
    else if (old[5] === 1) {
      if (eq(next, oldCore) && !priceDiff) { status = 'unchanged'; apply = false; counts.unchanged++ }
      else { status = 'locked'; counts.locked++; apply = overrides.has(r.barcode) }
    } else if (old[4] !== gid) {
      status = 'regrouped'
      if (applyRegroup) counts.regrouped++; else { apply = false; counts.regroupSkipped++ }
    } else {
      catChanged = !eq(next, oldCore)
      status = catChanged || priceDiff ? 'changed' : 'unchanged'
      apply = status !== 'unchanged'
      counts[status]++
    }
    if (apply && !gids.has(gid)) { gids.add(gid); newGids.set(gid, { brand: r.brand, style, itemName: r.name }) }
    entries.push({
      barcode: r.barcode, old: oldCore, oldPrice: oldP, next, nextPrice, status, apply,
      catChanged: apply && catChanged, priceChanged: apply && priceDiff,
    })
  }
  return { entries, counts, newGids }
}
