import { collection, doc, getDoc, getDocs, increment, updateDoc, query, serverTimestamp, where, writeBatch } from 'firebase/firestore'
import { db } from './firebase'

const hourKey = () => new Date().toISOString().slice(0, 13)

// Fire-and-forget: with offline persistence the write is queued and syncs later, so never await the server.
export function writeScan({ sid, locId, barcode, qty, source, user, onErr, tag }) {
  const b = writeBatch(db)
  const ref = doc(collection(db, 'sessions', sid, 'scans'))
  b.set(ref, { barcode, locationId: locId, qty, source, uid: user.uid, name: user.name, at: serverTimestamp(), ...(tag ? { tag } : {}) })
  b.set(doc(db, 'sessions', sid, 'counts', `${locId}__${barcode}`),
    { barcode, locationId: locId, qty: increment(qty), u: serverTimestamp() }, { merge: true })
  b.set(doc(db, 'sessions', sid, 'stats', user.uid),
    { name: user.name, scans: increment(qty), last: serverTimestamp(), h: { [hourKey()]: increment(qty) }, ...(qty > 0 ? { lastBarcode: barcode, lastAt: serverTimestamp() } : {}) }, { merge: true })
  return b.commit().catch((e) => onErr?.(e))
}

export function removeScan({ sid, scan, user, onErr }) {
  const b = writeBatch(db)
  b.delete(doc(db, 'sessions', sid, 'scans', scan.id))
  b.set(doc(db, 'sessions', sid, 'counts', `${scan.locationId}__${scan.barcode}`),
    { qty: increment(-scan.qty), u: serverTimestamp() }, { merge: true })
  b.set(doc(db, 'sessions', sid, 'stats', user.uid), { scans: increment(-scan.qty) }, { merge: true })
  return b.commit().catch((e) => onErr?.(e))
}

// Admin only. Scans are deleted; counts are zeroed (not deleted) so report delta-sync sees the change.
export async function clearLocation(sid, locId) {
  const [sc, cn] = await Promise.all([
    getDocs(query(collection(db, 'sessions', sid, 'scans'), where('locationId', '==', locId))),
    getDocs(query(collection(db, 'sessions', sid, 'counts'), where('locationId', '==', locId))),
  ])
  const ops = [
    ...sc.docs.map((d) => (b) => b.delete(d.ref)),
    ...cn.docs.map((d) => (b) => b.set(d.ref, { qty: 0, u: serverTimestamp() }, { merge: true })),
  ]
  for (let i = 0; i < ops.length; i += 450) {
    const b = writeBatch(db)
    ops.slice(i, i + 450).forEach((o) => o(b))
    await b.commit()
  }
  return { n: sc.size, barcodes: [...new Set(sc.docs.map((d) => d.data().barcode))] }
}

// Admin only. Deletes every scan at this location made before `scan`, and takes the same quantities off the counts and scan totals.
export async function removeScansBefore({ sid, locId, scan }) {
  const cut = scan.at?.toMillis?.()
  if (!cut) throw new Error('That scan is still syncing. Try again in a moment.')
  const sn = await getDocs(query(collection(db, 'sessions', sid, 'scans'), where('locationId', '==', locId)))
  const old = sn.docs.filter((d) => { const t = d.data().at?.toMillis?.(); return t && t < cut })
  const perBarcode = new Map(), perUser = new Map()
  for (const d of old) {
    const x = d.data()
    perBarcode.set(x.barcode, (perBarcode.get(x.barcode) || 0) + x.qty)
    perUser.set(x.uid, { name: x.name, n: (perUser.get(x.uid)?.n || 0) + x.qty })
  }
  const ops = [
    ...old.map((d) => (b) => b.delete(d.ref)),
    ...[...perBarcode].map(([bc, q]) => (b) => b.set(doc(db, 'sessions', sid, 'counts', `${locId}__${bc}`), { qty: increment(-q), u: serverTimestamp() }, { merge: true })),
    ...[...perUser].map(([uid, v]) => (b) => b.set(doc(db, 'sessions', sid, 'stats', uid), { scans: increment(-v.n) }, { merge: true })),
  ]
  for (let i = 0; i < ops.length; i += 400) {
    const b = writeBatch(db)
    ops.slice(i, i + 400).forEach((o) => o(b))
    await b.commit()
  }
  return { n: old.length, pieces: [...perBarcode.values()].reduce((a, b) => a + b, 0), barcodes: [...perBarcode.keys()] }
}

// A design with no photo that no longer has any counted piece in this session (any location) leaves the Photos list.
// It comes back by itself when it is scanned again.
export async function releasePhotoFlags({ sid, barcodes, map }) {
  const gids = new Set(barcodes.map((b) => map.get(b)?.[4]).filter(Boolean))
  for (const gid of gids) {
    const gref = doc(db, 'groups', gid)
    const g = await getDoc(gref)
    if (!g.exists() || !g.data().needsPhoto || g.data().imageUrl) continue
    const codes = [...map].filter(([, e]) => e[4] === gid).map(([b]) => b)
    let total = 0
    for (let i = 0; i < codes.length; i += 30) {
      const sn = await getDocs(query(collection(db, 'sessions', sid, 'counts'), where('barcode', 'in', codes.slice(i, i + 30))))
      sn.forEach((d) => { total += Math.max(0, d.data().qty || 0) })
    }
    if (total <= 0) await updateDoc(gref, { needsPhoto: false })
  }
}
