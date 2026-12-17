import { collection, getDocs, query, where, Timestamp } from 'firebase/firestore'
import { db } from './firebase'
import { idbGet, idbSet } from './idb'

// Delta sync: after the first load only counts changed since the last refresh are read,
// so opening reports repeatedly stays far inside the free read quota.
export async function loadCounts(sid) {
  const key = 'counts:' + sid
  const c = (await idbGet(key)) || { last: 0, docs: {} }
  const col = collection(db, 'sessions', sid, 'counts')
  const snap = await getDocs(c.last ? query(col, where('u', '>=', Timestamp.fromMillis(c.last))) : col)
  let max = c.last
  snap.forEach((d) => {
    const x = d.data()
    c.docs[d.id] = [x.barcode, x.locationId, x.qty || 0]
    const u = x.u?.toMillis?.() || 0
    if (u > max) max = u
  })
  c.last = max
  await idbSet(key, c)
  return Object.values(c.docs).map(([barcode, locationId, qty]) => ({ barcode, locationId, qty })).filter((r) => r.qty > 0)
}
