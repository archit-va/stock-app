import { dotStyle } from '../lib/colour'
import { useGroupOnce } from '../groups'

export function ColourDot({ label, size = 14 }) {
  if (!label) return null
  return (
    <span className="inline-flex items-center gap-1 text-xs text-slate-600 align-middle whitespace-nowrap">
      <span className="inline-block rounded-full border border-slate-300" style={{ width: size, height: size, background: dotStyle(label) }} />{label}
    </span>
  )
}
export const ColourOf = ({ gid }) => <ColourDot label={useGroupOnce(gid)?.colour} />
