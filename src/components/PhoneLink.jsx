import { useEffect, useState } from 'react'
import { btn2 } from '../ui'

// QR code on the laptop that opens the Photos list on a phone.
export default function PhoneLink() {
  const [open, setOpen] = useState(false)
  const [img, setImg] = useState('')
  const url = `${window.location.origin}/photos`
  useEffect(() => {
    if (!open || img) return
    import('qrcode').then((Q) => Q.toDataURL(url, { margin: 1, width: 220 })).then(setImg).catch(() => {})
  }, [open, img, url])
  return (
    <span className="relative">
      <button className={btn2} onClick={() => setOpen(!open)}>Phone photos link</button>
      {open && (
        <div className="absolute right-0 z-20 mt-1 bg-white border border-slate-300 rounded-xl p-3 text-center shadow-lg">
          {img ? <img src={img} alt="QR" width={220} height={220} /> : <p className="text-sm p-6">Loading…</p>}
          <p className="text-xs text-slate-600 mt-1 max-w-[220px] break-all">{url}</p>
          <p className="text-xs text-slate-500 mt-1">Scan with the phone, log in with your PIN.</p>
        </div>
      )}
    </span>
  )
}
