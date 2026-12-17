import { lazy, Suspense } from 'react'
import Version from './components/Version'
import { BrowserRouter, Routes, Route, NavLink, Navigate, Outlet } from 'react-router-dom'
import { AuthProvider, useAuth } from './auth'
import { CatalogProvider } from './catalog'
import { Badge } from './ui'
import Login from './pages/Login'
import Setup from './pages/Setup'
import Scan from './pages/Scan'
import Photos from './pages/Photos'
import Locations from './pages/admin/Locations'
import Sessions from './pages/admin/Sessions'
import CustomFields from './pages/admin/CustomFields'
import Staff from './pages/admin/Staff'
import Audit from './pages/admin/Audit'
import Designs from './pages/admin/Designs'

// Heavy admin screens load on demand so staff phones stay fast.
const Reports = lazy(() => import('./pages/Reports'))
const Import = lazy(() => import('./pages/Import'))
const Backup = lazy(() => import('./pages/admin/Backup'))

function Shell() {
  const { role, name, logout } = useAuth()
  const tabs = [['/scan', 'Scan'], ['/photos', 'Photos'],
    ...(role === 'admin' ? [['/reports', 'Reports'], ['/import', 'Import'], ['/setup', 'Setup']] : [])]
  return (
    <div className="min-h-screen pb-20 print:pb-0">
      <header className="flex items-center justify-between px-3 py-2 bg-slate-900 text-white print:hidden">
        <div className="font-semibold">Stock Taking</div>
        <div className="flex items-center gap-2 text-sm">
          <span>{name}</span><Badge tone={role === 'admin' ? 'amber' : 'green'}>{role}</Badge>
          <button onClick={logout} className="underline">Logout</button>
        </div>
      </header>
      <main className="p-3 max-w-5xl mx-auto">
        <Suspense fallback={<div className="p-4 text-slate-500">Loading…</div>}><Outlet /></Suspense>
        <div className="text-center mt-6 print:hidden"><Version /></div>
      </main>
      <nav className="fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 flex print:hidden">
        {tabs.map(([to, label]) => (
          <NavLink key={to} to={to}
            className={({ isActive }) => `flex-1 text-center py-3 text-sm font-medium ${isActive ? 'text-slate-900 border-t-2 border-slate-900' : 'text-slate-500'}`}>
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}

const AdminOnly = ({ children }) => (useAuth().role === 'admin' ? children : <Navigate to="/scan" replace />)

function Gate() {
  const { loading, user } = useAuth()
  if (loading) return <div className="p-6 text-slate-500">Loading…</div>
  if (!user) return <Login />
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route path="/scan" element={<Scan />} />
        <Route path="/photos" element={<Photos />} />
        <Route path="/reports" element={<AdminOnly><Reports /></AdminOnly>} />
        <Route path="/import" element={<AdminOnly><Import /></AdminOnly>} />
        <Route path="/setup" element={<AdminOnly><Setup /></AdminOnly>}>
          <Route index element={<Navigate to="locations" replace />} />
          <Route path="locations" element={<Locations />} />
          <Route path="sessions" element={<Sessions />} />
          <Route path="designs" element={<Designs />} />
          <Route path="fields" element={<CustomFields />} />
          <Route path="staff" element={<Staff />} />
          <Route path="audit" element={<Audit />} />
          <Route path="backup" element={<Backup />} />
        </Route>
        <Route path="*" element={<Navigate to="/scan" replace />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider><CatalogProvider><Gate /></CatalogProvider></AuthProvider>
    </BrowserRouter>
  )
}
