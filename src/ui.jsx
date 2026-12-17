export const btn = 'rounded-lg px-3 py-2 text-sm font-medium bg-slate-900 text-white active:opacity-80 disabled:opacity-40'
export const btn2 = 'rounded-lg px-3 py-2 text-sm font-medium border border-slate-300 bg-white active:bg-slate-100 disabled:opacity-40'
export const btnDanger = 'rounded-lg px-3 py-2 text-sm font-medium border border-red-300 text-red-700 bg-white active:bg-red-50 disabled:opacity-40'
export const inp = 'w-full rounded-lg border border-slate-300 px-3 py-2 text-base bg-white'

export const Card = ({ children, className = '' }) => (
  <div className={`rounded-xl bg-white border border-slate-200 p-4 ${className}`}>{children}</div>
)

export const Err = ({ e }) =>
  e ? <p className="text-sm text-red-600 mt-2">{String(e.message || e)}</p> : null

export const Badge = ({ children, tone = 'slate' }) => {
  const t = { slate: 'bg-slate-100 text-slate-700', green: 'bg-green-100 text-green-800', amber: 'bg-amber-100 text-amber-800', red: 'bg-red-100 text-red-800' }[tone]
  return <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${t}`}>{children}</span>
}

export const Soon = ({ title, phase }) => (
  <Card>
    <h2 className="text-lg font-semibold">{title}</h2>
    <p className="text-sm text-slate-600 mt-1">Coming in phase {phase}.</p>
  </Card>
)

export const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
