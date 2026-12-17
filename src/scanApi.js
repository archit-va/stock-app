import { collection, doc, getDocs, increment, query, serverTimestamp, where, writeBatch } from 'firebase/firestore'
import { db } from './firebase'

const hourKey = () => new Date().toISOString().slice(0, 13)

// Fire-and-forget: with offline persistence the write is queued and syncs later, so never await the server.
export function writeScan({ sid, locId, barcode, qty, source, user, onErr }) {
  const b = writeBatch(db)
  const ref = doc(collection(db, 'sessions', sid, 'scans'))
  b.set(ref, { barcode, locationId: locId, qty, source, uid: user.uid, name: user.name, at: serverTimestamp() })
  b.set(doc(db, 'sessions', sid, 'counts', `${locId}__${barcode}`),
    { barcode, locationId: locId, qty: increment(qty), u: serverTimestamp() }, { merge: true })
  b.set(doc(db, 'sessions', sid, 'stats', user.uid),
    { name: user.name, scans: increment(qty), last: serverTimestamp(), h: { [hourKey()]: increment(qty) } }, { merge: true })
  b.commit().catch((e) => onErr?.(e))
  return ref.id
}

export function removeScan({ sid, scan, user, onErr }) {
  const b = writeBatch(db)
  b.delete(doc(db, 'sessions', sid, 'scans', scan.id))
  b.set(doc(db, 'sessions', sid, 'counts', `${scan.locationId}__${scan.barcode}`),
    { qty: increment(-scan.qty), u: serverTimestamp() }, { merge: true })
  b.set(doc(db, 'sessions', sid, 'stats', user.uid), { scans: increment(-scan.qty) }, { merge: true })
  b.commit().catch((e) => onErr?.(e))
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
  return sc.size
}
