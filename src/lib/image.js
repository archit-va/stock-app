// Decode a photo once, then render several sizes from it (keeps phones fast).
const isHeic = (f) => /heic|heif/i.test(f.type || '') || /\.(heic|heif)$/i.test(f.name || '')

async function openFile(file) {
  try {
    const b = await createImageBitmap(file, { imageOrientation: 'from-image' })
    return { src: b, w: b.width, h: b.height, cleanup: () => b.close?.() }
  } catch {
    const url = URL.createObjectURL(file)
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('bad image')); i.src = url })
    return { src: img, w: img.naturalWidth, h: img.naturalHeight, cleanup: () => URL.revokeObjectURL(url) }
  }
}

// HEIC (iPhone photos) cannot be opened by Chrome on Windows: convert it to JPEG first (the converter loads only then).
export async function decodeImage(file) {
  try { return await openFile(file) } catch (e) {
    if (isHeic(file)) {
      try {
        const { default: heic2any } = await import('heic2any')
        const out = await heic2any({ blob: file, toType: 'image/jpeg', quality: 0.9 })
        return await openFile(Array.isArray(out) ? out[0] : out)
      } catch { throw new Error('This HEIC photo could not be converted. Save it as JPG or PNG and try again.') }
    }
    throw new Error("This photo can't be read. Use a JPG or PNG.")
  }
}

function draw(d, max) {
  const s = Math.min(1, max / Math.max(d.w, d.h))
  const c = document.createElement('canvas')
  c.width = Math.max(1, Math.round(d.w * s)); c.height = Math.max(1, Math.round(d.h * s))
  c.getContext('2d', { willReadFrequently: true }).drawImage(d.src, 0, 0, c.width, c.height)
  return c
}
const toBlob = (c, q) => new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error('Could not process the photo'))), 'image/jpeg', q))

export const renderBlob = (d, max, q) => toBlob(draw(d, max), q)
export function renderDataUrl(d, max, q) { return draw(d, max).toDataURL('image/jpeg', q) }
export function renderPixels(d, max) {
  const c = draw(d, max)
  return { data: c.getContext('2d').getImageData(0, 0, c.width, c.height).data, w: c.width, h: c.height }
}

// Resize in the browser so every photo stays small (about 100-200 KB at 800 px).
export async function resizeImage(file, max, quality) {
  const d = await decodeImage(file)
  try { return await renderBlob(d, max, quality) } finally { d.cleanup() }
}
