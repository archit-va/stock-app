export const CHUNKS = 40

// Normalise text for matching: case, spaces, punctuation ignored ("E.V" == "ev").
export const norm = (s) =>
  String(s ?? '').toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{M}\p{N}]+/gu, '')

// A "design" = brand + style + item name. Never starts with "__" (reserved by Firestore).
export const makeGid = (brand, style, name) => [brand, style, name].map((p) => norm(p) || '-').join('__')

export const cleanBarcode = (s) => String(s ?? '').trim().replace(/\s+/g, '')

export function chunkOf(barcode) {
  let h = 5381
  for (let i = 0; i < barcode.length; i++) h = ((h << 5) + h + barcode.charCodeAt(i)) >>> 0
  return h % CHUNKS
}

// Rebuild the full contents of the touched chunks from the in-memory map.
export function chunkObjects(map, touched) {
  const out = new Map()
  touched.forEach((n) => out.set(n, {}))
  for (const [k, v] of map) {
    const n = chunkOf(k)
    if (touched.has(n)) out.get(n)[k] = v
  }
  return out
}
