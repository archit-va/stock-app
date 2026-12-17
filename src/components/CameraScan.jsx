import { useEffect, useRef, useState } from 'react'
import { btn, btn2 } from '../ui'

// Code 128 only: fewer formats means faster, more reliable reads.
const FORMATS = ['code_128']
const VIDEO = { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } }

// Phone-camera fallback. Each detection counts once, then pauses 1.5 s so one piece is not counted repeatedly.
export default function CameraScan({ onCode, onClose }) {
  const video = useRef(null)
  const cb = useRef(onCode)
  cb.current = onCode
  const [msg, setMsg] = useState('Starting camera…')
  const [n, setN] = useState(0)
  const [torch, setTorch] = useState(null)   // null = not available, else on/off

  const track = () => video.current?.srcObject?.getVideoTracks?.()[0]
  async function focus() {
    const t = track()
    try { await t.applyConstraints({ advanced: [{ focusMode: 'single-shot' }] }); await t.applyConstraints({ advanced: [{ focusMode: 'continuous' }] }) } catch { /* not supported */ }
  }
  async function flip() {
    try { await track().applyConstraints({ advanced: [{ torch: !torch }] }); setTorch(!torch) } catch { /* not supported */ }
  }

  useEffect(() => {
    let timer, controls, stream
    const pause = { until: 0 }
    const emit = (code) => {
      const now = Date.now()
      if (!code || now < pause.until) return
      pause.until = now + 1500
      setN((x) => x + 1); setMsg('Last: ' + code)
      cb.current(code)
    }
    const afterStart = async () => {
      const t = track()
      try { await t.applyConstraints({ advanced: [{ focusMode: 'continuous' }] }) } catch { /* not supported */ }
      try { if (t.getCapabilities?.().torch) setTorch(false) } catch { /* not supported */ }
      setMsg('Hold 15-20 cm away, barcode flat and sharp')
    }
    const run = async () => {
      try {
        if ('BarcodeDetector' in window) {
          const det = new window.BarcodeDetector({ formats: FORMATS })
          stream = await navigator.mediaDevices.getUserMedia({ video: VIDEO })
          video.current.srcObject = stream
          await video.current.play()
          await afterStart()
          timer = setInterval(async () => {
            try { const r = await det.detect(video.current); if (r[0]) emit(r[0].rawValue) } catch { /* frame not ready */ }
          }, 200)
        } else {
          const { BrowserMultiFormatReader } = await import('@zxing/browser')
          const { DecodeHintType, BarcodeFormat } = await import('@zxing/library')
          const hints = new Map([[DecodeHintType.POSSIBLE_FORMATS, [BarcodeFormat.CODE_128]], [DecodeHintType.TRY_HARDER, true]])
          const reader = new BrowserMultiFormatReader(hints, { delayBetweenScanAttempts: 80 })
          controls = await reader.decodeFromConstraints({ video: VIDEO }, video.current, (res) => { if (res) emit(res.getText()) })
          await afterStart()
        }
      } catch (e) { setMsg('Camera error: ' + (e.message || e)) }
    }
    run()
    return () => { clearInterval(timer); controls?.stop(); stream?.getTracks().forEach((t) => t.stop()) }
  }, [])

  return (
    <div className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4 gap-3">
      <video ref={video} playsInline muted onClick={focus} className="w-full max-w-md rounded-xl bg-black" />
      <p className="text-white text-sm text-center">{msg} {n > 0 && <span className="opacity-70">· {n} scanned</span>}</p>
      <p className="text-white/60 text-xs">Tap the picture to refocus</p>
      <div className="flex gap-2">
        {torch !== null && <button className={btn2} onClick={flip}>{torch ? 'Light off' : 'Light on'}</button>}
        <button className={btn} onClick={onClose}>Close camera</button>
      </div>
    </div>
  )
}
