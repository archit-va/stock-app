// Build version and time (set at build time, Indian time).
export default function Version({ className = '' }) {
  return <span className={`text-xs text-slate-400 ${className}`}>v{__APP_VERSION__} · {__BUILD_TIME__}</span>
}
