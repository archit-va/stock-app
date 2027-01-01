// Colour naming from photo pixels. Pure logic (no DOM) so it can be tested in Node.

export const FAMILIES = {
  Red: '#d32f2f', Maroon: '#7b1e2b', Orange: '#f57c00', Peach: '#ffc9a3', Coral: '#ff7f6e',
  Yellow: '#fdd835', Mustard: '#c9a227', Gold: '#d4af37', Green: '#2e9d4a', Olive: '#7a7d2a',
  Teal: '#00796b', Turquoise: '#26c6da', Blue: '#1e66d0', Navy: '#1a2a5e', Purple: '#7b3fa8',
  Pink: '#f06292', Magenta: '#c2188b', Brown: '#7a4a2a', Beige: '#d9c3a0', Cream: '#fff3d1',
  White: '#ffffff', Grey: '#8a8f98', Silver: '#c4c8cf', Black: '#16181d', Multicolour: 'conic',
  'Rani pink': '#e5287a', Wine: '#722f48', Rust: '#b7410e', Lavender: '#c9b6e8', Mauve: '#b784a7', Plum: '#5e2a63',
  'Sky blue': '#87ceeb', 'Royal blue': '#2a4fd6', Aqua: '#00e5e5', Mint: '#a8e6cf', 'Bottle green': '#0b4d2e', Mehendi: '#7d8f2a',
  Lemon: '#fff176', Khaki: '#b7ad6c', Copper: '#b87333', Charcoal: '#36454f', Ivory: '#fffff0', Tan: '#c8a06e',
}
// Colours that can get the "Pastel" prefix when they are light and soft.
const PASTELABLE = new Set(['Red', 'Orange', 'Yellow', 'Green', 'Turquoise', 'Blue', 'Purple', 'Pink', 'Magenta'])

export const COLOUR_NAMES = [...Object.keys(FAMILIES), ...[...PASTELABLE].filter((n) => n !== 'Red' && n !== 'Magenta').map((n) => `Pastel ${n.toLowerCase()}`)]

function lighten(hex, amt) {
  const n = parseInt(hex.slice(1), 16)
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (255 - v) * amt))
  return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`
}

// CSS background for the round dot of a colour label ('' when unknown).
export function dotStyle(label) {
  if (!label) return ''
  const pastel = /^pastel /i.test(label)
  const fam = label.replace(/^pastel /i, '')
  const key = Object.keys(FAMILIES).find((k) => k.toLowerCase() === fam.toLowerCase())
  if (!key) return '#cbd5e1'
  if (key === 'Multicolour') return 'conic-gradient(#d32f2f, #fdd835, #2e9d4a, #1e66d0, #7b3fa8, #d32f2f)'
  return pastel ? lighten(FAMILIES[key], 0.6) : FAMILIES[key]
}

export function rgbToHsv(r, g, b) {
  r /= 255; g /= 255; b /= 255
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn
  let h = 0
  if (d) {
    if (mx === r) h = ((g - b) / d) % 6
    else if (mx === g) h = (b - r) / d + 2
    else h = (r - g) / d + 4
    h *= 60; if (h < 0) h += 360
  }
  return [h, mx ? d / mx : 0, mx]
}

// One pixel -> [family, isPastel]
export function classify(r, g, b) {
  const [h, s, v] = rgbToHsv(r, g, b)
  if (v < 0.18) return ['Black', false]
  if (s < 0.1 && v > 0.88 && s >= 0.04 && h >= 30 && h < 65) return ['Ivory', false]
  if (s < 0.4 && v < 0.4) return ['Charcoal', false]
  if (s < 0.1) return [v > 0.85 ? 'White' : v > 0.62 ? 'Silver' : 'Grey', false]
  // warm neutrals
  if (h >= 25 && h < 65 && s < 0.3 && v > 0.85) return ['Cream', false]
  if (h >= 20 && h < 55 && s < 0.38 && v >= 0.55 && v <= 0.85) return ['Beige', false]
  if (h >= 8 && h < 40 && s >= 0.2 && s < 0.45 && v > 0.85) return ['Peach', false]
  if (h >= 8 && h < 20 && s >= 0.45 && s <= 0.78 && v > 0.85) return ['Coral', false]
  const pastel = s <= 0.42 && v >= 0.75
  if (h >= 20 && h < 45 && s >= 0.38 && s < 0.6 && v >= 0.6 && v < 0.85) return ['Tan', false]
  if (h >= 8 && h < 22 && s >= 0.6 && v >= 0.5 && v < 0.78) return ['Rust', false]
  if (h >= 22 && h < 32 && s >= 0.6 && v >= 0.55 && v < 0.8) return ['Copper', false]
  if (h >= 330 && h < 345 && s >= 0.45 && v < 0.6) return ['Wine', false]
  if (h >= 325 && h < 345 && s > 0.55 && v >= 0.7) return ['Rani pink', false]
  if (h >= 255 && h < 290 && pastel) return ['Lavender', false]
  if (h >= 270 && h < 320 && s > 0.4 && v < 0.45) return ['Plum', false]
  if (h >= 280 && h < 330 && s >= 0.2 && s < 0.42 && v >= 0.45 && v < 0.75) return ['Mauve', false]
  if (h >= 190 && h < 228 && pastel) return ['Sky blue', false]
  if (h >= 220 && h < 252 && s >= 0.7 && v >= 0.4 && v < 0.85) return ['Royal blue', false]
  if (h >= 175 && h < 195 && !pastel && v >= 0.8 && s >= 0.4) return ['Aqua', false]
  if (h >= 130 && h < 170 && pastel) return ['Mint', false]
  if (h >= 100 && h < 170 && v < 0.45) return ['Bottle green', false]
  if (h >= 68 && h < 100 && s >= 0.5 && v >= 0.4 && v < 0.7) return ['Mehendi', false]
  if (h >= 48 && h < 68 && pastel) return ['Lemon', false]
  if (h >= 50 && h < 68 && s >= 0.25 && s < 0.55 && v >= 0.5 && v < 0.8) return ['Khaki', false]
  if (h >= 340 || h < 8) {
    if (pastel) return ['Pink', true]
    if (s < 0.65 && v >= 0.75) return ['Pink', false]
    return [v < 0.5 ? 'Maroon' : 'Red', false]
  }
  if (h < 20) return [v < 0.55 ? 'Brown' : 'Red', false]
  if (h < 40) return v < 0.55 ? ['Brown', false] : pastel ? ['Peach', false] : ['Orange', false]
  if (h < 52) {
    if (pastel) return ['Yellow', true]
    if (v < 0.5) return ['Brown', false]
    if (v < 0.8 && s >= 0.6) return ['Mustard', false]
    if (s < 0.65 && v < 0.95) return ['Gold', false]
    return ['Yellow', false]
  }
  if (h < 68) return v < 0.55 ? ['Olive', false] : [pastel ? 'Yellow' : 'Yellow', pastel]
  if (h < 160) return v < 0.6 && h < 100 ? ['Olive', false] : ['Green', pastel]
  if (h < 190) return pastel ? ['Turquoise', true] : v < 0.6 ? ['Teal', false] : ['Turquoise', false]
  if (h < 255) return v < 0.45 ? ['Navy', false] : ['Blue', pastel]
  if (h < 290) return ['Purple', pastel]
  if (h < 320) return pastel ? ['Pink', true] : s > 0.5 ? ['Magenta', false] : ['Purple', false]
  return pastel ? ['Pink', true] : s > 0.7 ? ['Magenta', false] : ['Pink', false]
}

// rgba: Uint8ClampedArray of a w x h image. Looks at the central 60% only.
export function detectColour(rgba, w, h) {
  const x0 = Math.floor(w * 0.2), x1 = Math.ceil(w * 0.8), y0 = Math.floor(h * 0.2), y1 = Math.ceil(h * 0.8)
  const count = {}, pastelCount = {}
  let n = 0
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      const i = (y * w + x) * 4
      if (rgba[i + 3] < 128) continue
      const [fam, p] = classify(rgba[i], rgba[i + 1], rgba[i + 2])
      count[fam] = (count[fam] || 0) + 1
      if (p) pastelCount[fam] = (pastelCount[fam] || 0) + 1
      n++
    }
  }
  if (!n) return ''
  const ranked = Object.entries(count).sort((a, b) => b[1] - a[1])
  const [top, topN] = ranked[0]
  return PASTELABLE.has(top) && (pastelCount[top] || 0) / topN > 0.5 ? `Pastel ${top.toLowerCase()}` : top
}
