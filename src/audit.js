import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from './firebase'

let who = { uid: '', name: '' }
export const setWho = (w) => { who = w }

// Fire-and-forget audit record; never blocks the action it describes.
export function audit(action, details = '') {
  return addDoc(collection(db, 'auditLog'), {
    action, details: String(details), uid: who.uid, name: who.name, at: serverTimestamp(),
  }).catch(() => {})
}
