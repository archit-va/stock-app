import { NavLink, Outlet } from 'react-router-dom'

const items = [['locations', 'Locations'], ['sessions', 'Sessions'], ['designs', 'Designs'], ['fields', 'Fields'], ['staff', 'Staff'], ['audit', 'Audit'], ['backup', 'Backup']]

export default function Setup() {
  return (
    <div>
      <div className="flex gap-1 overflow-x-auto mb-3">
        {items.map(([to, label]) => (
          <NavLink key={to} to={to}
            className={({ isActive }) => `px-3 py-1.5 rounded-full text-sm whitespace-nowrap ${isActive ? 'bg-slate-900 text-white' : 'bg-white border border-slate-300'}`}>
            {label}
          </NavLink>
        ))}
      </div>
      <Outlet />
    </div>
  )
}
