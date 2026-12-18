import { useEffect, useState } from 'react'
import { doc, getDoc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore'
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage'
import { db, storage } from './firebase'
import { decodeImage, renderBlob, renderDataUrl, renderPixels } from './lib/image'
import { detectColour } from './lib/colour'

// Live listener for one design (used by the big scan card, so a phone upload shows up instantly).
export function useGroupLive(gid) {
  const [s, setS] = useState({ loaded: false, data: null })
  useEffect(() => {
    setS({ loaded: false, data: null })
    if (!gid) return
    return onSnapshot(doc(db, 'groups', gid),
      (sn) => setS({ loaded: true, data: sn.exists() ? sn.data() : null }),
      () => setS({ loaded: true, data: null }))
  }, [gid])
  return s
}

const memo = new Map()
export function getGroupOnce(gid) {
  if (!memo.has(gid)) memo.set(gid, getDoc(doc(db, 'groups', gid)).then((s) => (s.exists() ? s.data() : null)).catch(() => null))
  return memo.get(gid)
}
export const forgetGroup = (gid) => memo.delete(gid)

export function useGroupOnce(gid) {
  const [d, setD] = useState(undefined)
  useEffect(() => { let on = true; setD(undefined); getGroupOnce(gid).then((x) => on && setD(x)); return () => { on = false } }, [gid])
  return d
}

// Marks a design as "scanned, needs a photo" so it appears in every phone's Photos list.
// For an existing design only the flag fields are sent (staff may not change its name/brand).
export const flagNeedsPhoto = (gid, { brand, style, name }, locName, exists) =>
  setDoc(doc(db, 'groups', gid),
    { ...(exists ? {} : { brand, style, itemName: name }), needsPhoto: true, lastScanned: serverTimestamp(), lastLoc: locName || '' }, { merge: true })

// One photo per design: all sizes share it.
// Step 1 (fast, a second or two): shrink the photo, save a tiny preview + detected colour in the design record,
// so the laptop shows it at once. Step 2 (`done`, in the background): upload the 800 px photo and 200 px thumbnail.
// needsPhoto stays true until step 2 finishes, so a failed upload stays in the Photos list.
export async function startGroupPhoto(gid, file, known) {
  const d = await decodeImage(file)
  let big, thumb, patch
  try {
    ;[big, thumb] = await Promise.all([renderBlob(d, 800, 0.8), renderBlob(d, 200, 0.7)])
    patch = { tiny: renderDataUrl(d, 80, 0.65) }
    try {
      // The Photos screen already knows the design's colour source, so it need not wait for the server.
      const src = known ? known.colourSrc : (await getDoc(doc(db, 'groups', gid))).data()?.colourSrc
      if (src !== 'manual') {
        const px = renderPixels(d, 96)
        const colour = detectColour(px.data, px.w, px.h)
        if (colour) Object.assign(patch, { colour, colourSrc: 'auto' })
      }
    } catch { /* colour is optional */ }
  } finally { d.cleanup() }
  setDoc(doc(db, 'groups', gid), patch, { merge: true }).catch(() => { /* preview is optional */ })   // not awaited: the device shows it at once
  const r1 = ref(storage, `groupImages/${gid}.jpg`), r2 = ref(storage, `groupImages/${gid}_t.jpg`)
  const done = (async () => {
    await Promise.all([uploadBytes(r1, big, { contentType: 'image/jpeg' }), uploadBytes(r2, thumb, { contentType: 'image/jpeg' })])
    const [imageUrl, thumbUrl] = await Promise.all([getDownloadURL(r1), getDownloadURL(r2)])
    await setDoc(doc(db, 'groups', gid), { imageUrl, thumbUrl }, { merge: true })
    forgetGroup(gid)
  })()
  done.catch(() => {})
  return { done }
}
// Waits for the whole upload (used on the laptop / admin screens).
export async function uploadGroupPhoto(gid, file) { await (await startGroupPhoto(gid, file)).done }
