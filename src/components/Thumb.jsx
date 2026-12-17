import { useGroupOnce } from '../groups'

export default function Thumb({ gid, size = 48 }) {
  const g = useGroupOnce(gid)
  const s = { width: size, height: size }
  const src = g?.thumbUrl || g?.imageUrl || g?.tiny
  return src
    ? <img src={src} alt="" style={s} className="rounded-lg object-cover bg-slate-100 shrink-0" loading="lazy" />
    : <div style={s} className="rounded-lg bg-slate-100 text-slate-400 text-[10px] flex items-center justify-center shrink-0 text-center leading-tight">no photo</div>
}
