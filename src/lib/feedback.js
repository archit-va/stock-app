let ctx
const FREQ = { ok: 880, warn: 520, bad: 200 }
const LEN = { ok: 0.08, warn: 0.18, bad: 0.35 }

export function feedback(kind) {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)()
    const o = ctx.createOscillator(), g = ctx.createGain()
    o.frequency.value = FREQ[kind]; g.gain.value = 0.08
    o.connect(g); g.connect(ctx.destination)
    o.start(); o.stop(ctx.currentTime + LEN[kind])
  } catch { /* sound is optional */ }
  try { navigator.vibrate?.(kind === 'ok' ? 30 : [80, 60, 80]) } catch { /* optional */ }
}
