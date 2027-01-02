import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, serverTimestamp, setDoc, writeBatch } from 'firebase/firestore'
import { deleteObject, listAll, ref } from 'firebase/storage'
import { db, storage } from './firebase'
import { chunkObjects, chunkOf, makeGid } from './lib/keys'
import { planRateEdits } from './lib/rates'
import { num } from './lib/parse'
import { audit } from './audit'

// Firestore limits one save to ~10 MB including index entries, and each catalog chunk is index-heavy.
// So catalog chunks are saved a few at a time, and a save that is "too big" is split in half and retried.
async function commitGroup(ops) {
  const b = writeBatch(db)
  ops.forEach((o) => o(b))
  try { await b.commit() } catch (e) {
    if (ops.length > 1 && /too big|exceed|size/i.test(String(e.message))) {
      const h = ops.length >> 1
      await commitGroup(ops.slice(0, h))
      await commitGroup(ops.slice(h))
    } else throw e
  }
}

async function commitOps(ops, onDone, size = 400) {
  for (let i = 0; i < ops.length; i += size) {
    const part = ops.slice(i, i + size)
    await commitGroup(part)
    onDone?.(part.length)
  }
}

const chunkOps = (map, touched, coll) =>
  [...chunkObjects(map, touched)].map(([n, m]) => (b) => b.set(doc(db, coll, String(n)), { m }))

const CHUNK_SAVE = 3

// Clients re-download only chunks whose version changed; bump last so a half-finished import is never seen.
async function bumpVersions(cTouched, pTouched, rTouched = new Set()) {
  const v = Date.now(), cv = {}, pv = {}, rv = {}
  cTouched.forEach((n) => { cv[n] = v }); pTouched.forEach((n) => { pv[n] = v }); rTouched.forEach((n) => { rv[n] = v })
  // An empty map in a merge write would REPLACE (wipe) the stored one, so only send maps that have entries.
  const patch = {}
  if (cTouched.size) patch.cv = cv
  if (pTouched.size) patch.pv = pv
  if (rTouched.size) patch.rv = rv
  if (Object.keys(patch).length) await setDoc(doc(db, 'meta', 'catalogVersion'), patch, { merge: true })
}

// Rate-only copy of the prices: staff may read these (never Pur.P., MRP or WP).
const ratesOf = (pr) => { const m = new Map(); for (const [b, p] of pr) if (typeof p[2] === 'number') m.set(b, p[2]); return m }
const rateChanged = (e) => e.nextPrice[2] !== e.oldPrice[2]

export async function applyPlan({ plan, existing, existingPrices, fileName, parsed, onProgress }) {
  const cat = new Map(existing), pr = new Map(existingPrices)
  const tc = new Set(), tp = new Set(), tr = new Set()
  for (const e of plan.entries) {
    if (!e.apply) continue
    if (e.catChanged) { cat.set(e.barcode, e.next); tc.add(chunkOf(e.barcode)) } // overwriting also clears a lock
    if (e.priceChanged) { pr.set(e.barcode, e.nextPrice); tp.add(chunkOf(e.barcode)); if (rateChanged(e)) tr.add(chunkOf(e.barcode)) }
  }
  const chunks = [...chunkOps(cat, tc, 'catalog'), ...chunkOps(pr, tp, 'catalogPrices'), ...chunkOps(ratesOf(pr), tr, 'catalogRates')]
  const groups = [...plan.newGids].map(([gid, g]) => (b) =>
    b.set(doc(db, 'groups', gid), { ...g, imageUrl: '', thumbUrl: '', needsPhoto: false, lastScanned: null, custom: {} }))
  const total = chunks.length + groups.length || 1
  let done = 0
  const tick = (n) => { done += n; onProgress?.(Math.min(1, done / total)) }
  await commitOps(chunks, tick, CHUNK_SAVE)
  await commitOps(groups, tick, 400)
  await bumpVersions(tc, tp, tr)
  const c = plan.counts
  await addDoc(collection(db, 'importLogs'), {
    fileName, at: serverTimestamp(), new: c.new, changed: c.changed, unchanged: c.unchanged,
    regrouped: c.regrouped, regroupSkipped: c.regroupSkipped, lockedFound: c.locked,
    overridden: plan.entries.filter((e) => e.status === 'locked' && e.apply).length,
    skipped: parsed.skipped.length, duplicates: parsed.dups.length,
  })
  audit('import', `${fileName}: ${c.new} new, ${c.changed} changed, ${c.locked} locked`)
}

// Move quick-added items into the catalog, with the prices, colour and custom fields typed at the scan.
export async function applyNewItems({ existing, existingPrices = new Map(), onProgress }) {
  const sn = await getDocs(collection(db, 'newItems'))
  const cat = new Map(existing), pr = new Map(existingPrices), tc = new Set(), tp = new Set(), tr = new Set()
  const gids = new Map()
  let added = 0
  sn.forEach((d) => {
    const x = d.data()
    if (cat.has(d.id)) return
    cat.set(d.id, [x.name, x.brand, x.size || '', x.style || '', x.gid]); tc.add(chunkOf(d.id)); added++
    const price = [num(x.pur), num(x.mrp), num(x.rate), num(x.wp)]
    if (price.some((v) => v !== null)) { pr.set(d.id, price); tp.add(chunkOf(d.id)); if (price[2] !== null) tr.add(chunkOf(d.id)) }
    gids.set(x.gid, x)   // every new item gets its design record, so it can be listed for a photo
  })
  // Design records: fill colour and custom fields only where the design has none yet.
  for (const [gid, x] of gids) {
    const gref = doc(db, 'groups', gid), gs = await getDoc(gref), old = gs.exists() ? gs.data() : null
    const patch = {}
    if (!old) Object.assign(patch, { brand: x.brand, style: x.style || '', itemName: x.name, needsPhoto: true, lastScanned: serverTimestamp() })
    if (x.colour && !old?.colour) { patch.colour = x.colour; patch.colourSrc = 'manual' }
    const cu = { ...(x.custom || {}), ...(old?.custom || {}) }
    if (Object.keys(cu).length) patch.custom = cu
    if (Object.keys(patch).length) await setDoc(gref, patch, { merge: true })
  }
  await commitOps([...chunkOps(cat, tc, 'catalog'), ...chunkOps(pr, tp, 'catalogPrices'), ...chunkOps(ratesOf(pr), tr, 'catalogRates')], null, CHUNK_SAVE)
  await commitOps(sn.docs.map((d) => (b) => b.delete(d.ref)), onProgress, 400)
  await bumpVersions(tc, tp, tr)
  audit('newItems.apply', `${added} items`)
  return added
}

// Merge design `src` into `tgt`: repoint barcodes, keep one photo, remember the alias for future imports.
export async function mergeGroups({ src, tgt, existing }) {
  if (src === tgt) throw new Error('Pick two different designs.')
  const cat = new Map(existing), tc = new Set()
  let n = 0
  for (const [k, e] of existing) if (e[4] === src) { cat.set(k, [...e.slice(0, 4), tgt, ...e.slice(5)]); tc.add(chunkOf(k)); n++ }
  await commitOps(chunkOps(cat, tc, 'catalog'), null, CHUNK_SAVE)
  await setDoc(doc(db, 'settings', 'gidAlias'), { map: { [src]: tgt } }, { merge: true })
  const [s, t] = await Promise.all([getDoc(doc(db, 'groups', src)), getDoc(doc(db, 'groups', tgt))])
  if (s.exists() && s.data().imageUrl && !(t.exists() && t.data().imageUrl)) {
    const { imageUrl, thumbUrl } = s.data()
    await setDoc(doc(db, 'groups', tgt), { imageUrl, thumbUrl, needsPhoto: false }, { merge: true })
  }
  if (s.exists()) await deleteDoc(doc(db, 'groups', src))
  await bumpVersions(tc, new Set())
  audit('design.merge', `${src} -> ${tgt} (${n} barcodes)`)
  return n
}

// Edit a design and its barcodes. Edited barcodes are locked so the Excel import skips them.
// Changing name, brand or style renames the design: the photo and custom values move with it.
export async function saveItem({ gid, design, rows, custom, colour, existing, existingPrices }) {
  const name = design.name.trim(), brand = design.brand.trim(), style = design.style.trim()
  if (!name || !brand) throw new Error('Item name and brand are required.')
  const newGid = makeGid(brand, style, name)
  if (newGid !== gid) {
    for (const e of existing.values()) if (e[4] === newGid) throw new Error('Another design already has this name, brand and style. Use Merge instead.')
  }
  const cat = new Map(existing), pr = new Map(existingPrices), tc = new Set(), tp = new Set(), tr = new Set()
  let changed = 0
  for (const r of rows) {
    const old = existing.get(r.barcode)
    if (!old) continue
    const next = [name, brand, String(r.size ?? '').trim(), style, newGid]
    const price = [num(r.pur), num(r.mrp), num(r.rate), num(r.wp)]
    const oldP = existingPrices.get(r.barcode) || [null, null, null, null]
    const catDiff = next.some((v, i) => v !== old[i])
    const priceDiff = price.some((v, i) => v !== oldP[i])
    if (!catDiff && !priceDiff) continue
    cat.set(r.barcode, [...next, 1]); tc.add(chunkOf(r.barcode)); changed++
    if (priceDiff) { pr.set(r.barcode, price); tp.add(chunkOf(r.barcode)); if (price[2] !== oldP[2]) tr.add(chunkOf(r.barcode)) }
  }

  // Group record first (an extra record is harmless if a later step fails).
  const gref = doc(db, 'groups', gid)
  const gs = await getDoc(gref)
  const base = gs.exists() ? gs.data() : { imageUrl: '', thumbUrl: '', needsPhoto: false, lastScanned: null }
  // Colour typed by hand is marked manual so the photo detector never overwrites it; emptied = detector may fill it again.
  const col = colour === undefined || colour === (base.colour || '') ? {} : { colour, colourSrc: colour ? 'manual' : '' }
  if (newGid !== gid) await setDoc(doc(db, 'groups', newGid), { ...base, brand, style, itemName: name, custom, ...col })
  else await setDoc(gref, { brand, style, itemName: name, custom, ...col }, { merge: true })

  await commitOps([...chunkOps(cat, tc, 'catalog'), ...chunkOps(pr, tp, 'catalogPrices'), ...chunkOps(ratesOf(pr), tr, 'catalogRates')], null, CHUNK_SAVE)
  await bumpVersions(tc, tp, tr)
  if (newGid !== gid) {
    if (gs.exists()) await deleteDoc(gref)
    await setDoc(doc(db, 'settings', 'gidAlias'), { map: { [gid]: newGid } }, { merge: true })
  }
  audit('item.edit', `${gid}${newGid !== gid ? ' -> ' + newGid : ''} (${changed} barcodes)`)
  return newGid
}

// Erases all item data. Staff, locations, sessions, counts, custom-field definitions and logs are kept.
export async function resetItemData({ onStep }) {
  onStep?.('Removing catalog and prices…')
  const dels = []
  for (let n = 0; n < 40; n++) {
    dels.push((b) => b.delete(doc(db, 'catalog', String(n))))
    dels.push((b) => b.delete(doc(db, 'catalogPrices', String(n))))
    dels.push((b) => b.delete(doc(db, 'catalogRates', String(n))))
  }
  await commitOps(dels, null, 4)
  onStep?.('Removing designs…')
  const gs = await getDocs(collection(db, 'groups'))
  await commitOps(gs.docs.map((d) => (b) => b.delete(d.ref)), null, 400)
  onStep?.('Removing staff-added items…')
  const ns = await getDocs(collection(db, 'newItems'))
  await commitOps(ns.docs.map((d) => (b) => b.delete(d.ref)), null, 400)
  const re = await getDocs(collection(db, 'rateEdits'))
  await commitOps(re.docs.map((d) => (b) => b.delete(d.ref)), null, 400)
  onStep?.('Removing photos…')
  try {
    const list = await listAll(ref(storage, 'groupImages'))
    for (let i = 0; i < list.items.length; i += 10) {
      await Promise.all(list.items.slice(i, i + 10).map((r) => deleteObject(r).catch(() => {})))
    }
  } catch { /* photos are cleaned best-effort */ }
  await deleteDoc(doc(db, 'settings', 'gidAlias')).catch(() => {})
  await setDoc(doc(db, 'meta', 'catalogVersion'), { cv: {}, pv: {}, rv: {} })
  audit('items.reset', 'all item data erased')
}

// Admin approves Rate changes (from staff or typed by the admin): updates every size of each design.
export async function applyRateEdits({ edits, existing, existingPrices }) {
  if (!edits.length) return 0
  const { cat, pr, rates, tc, tp, n } = planRateEdits({ edits, existing, existingPrices, chunkOf })
  await commitOps([...chunkOps(cat, tc, 'catalog'), ...chunkOps(pr, tp, 'catalogPrices'), ...chunkOps(rates, tp, 'catalogRates')], null, CHUNK_SAVE)
  await bumpVersions(tc, tp, tp)
  await commitOps(edits.map((e) => (b) => b.delete(doc(db, 'rateEdits', e.gid))), null, 400).catch(() => {})
  audit('rate.apply', edits.map((e) => `${e.gid}=${e.rate}`).join(', ').slice(0, 900))
  return n
}

// Publishes the Rate-only copy for staff AND repairs the version pointers of the catalog, prices and rates.
// Reads the stored chunks directly (not through the version-based cache), so it works even if the pointers were lost.
export async function publishRates() {
  const ps = await getDocs(collection(db, 'catalogPrices'))
  const prices = new Map()
  ps.forEach((d) => { for (const [b, p] of Object.entries(d.data().m || {})) prices.set(b, p) })
  const rates = ratesOf(prices), all = new Set(Array.from({ length: 40 }, (_, n) => n))
  await commitOps(chunkOps(rates, all, 'catalogRates'), null, CHUNK_SAVE)
  await bumpVersions(all, all, all)
  audit('rates.publish', `${rates.size} rates`)
  return rates.size
}
