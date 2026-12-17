import { useEffect, useState } from 'react'
import Version from '../components/Version'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../firebase'
import { useAuth } from '../auth'
import { btn, inp, Card, Err } from '../ui'

export default function Login() {
  const { loginAdmin, loginStaff, denied } = useAuth()
  const [tab, setTab] = useState('staff')
  const [staff, setStaff] = useState([])
  const [pick, setPick] = useState('')
  const [pin, setPin] = useState('')
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [err, setErr] = useState(denied ? new Error('This account has no access.') : null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    getDoc(doc(db, 'meta', 'staffList'))
      .then((d) => setStaff((d.data()?.list || []).filter((s) => s.active)))
      .catch(setErr)
  }, [])

  const run = async (fn) => {
    setBusy(true); setErr(null)
    try { await fn() } catch (e) {
      const bad = ['auth/invalid-credential', 'auth/wrong-password', 'auth/user-not-found', 'auth/invalid-email']
      setErr(bad.includes(e.code) ? new Error(tab === 'staff' ? 'Wrong PIN.' : 'Wrong email or password.')
        : e.code === 'auth/too-many-requests' ? new Error('Too many attempts. Wait a few minutes and try again.') : e)
    }
    setBusy(false)
  }

  const staffGo = (e) => {
    e.preventDefault()
    const s = staff.find((x) => x.id === pick)
    if (!s) return setErr(new Error('Pick your name.'))
    run(() => loginStaff(s.id, s.ver, pin))
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <h1 className="text-xl font-semibold mb-3">Stock Taking</h1>
        <div className="flex gap-1 mb-4">
          {[['staff', 'Staff PIN'], ['admin', 'Admin']].map(([k, l]) => (
            <button key={k} onClick={() => { setTab(k); setErr(null) }}
              className={`flex-1 py-2 rounded-lg text-sm font-medium ${tab === k ? 'bg-slate-900 text-white' : 'bg-slate-100'}`}>{l}</button>
          ))}
        </div>
        {tab === 'staff' ? (
          <form onSubmit={staffGo} className="space-y-3">
            <select className={inp} value={pick} onChange={(e) => setPick(e.target.value)}>
              <option value="">Select your name</option>
              {staff.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
            <input className={inp} type="password" inputMode="numeric" pattern="\d{6}" maxLength={6}
              placeholder="6-digit PIN" value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))} />
            <button className={`${btn} w-full`} disabled={busy || pin.length !== 6}>Log in</button>
          </form>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); run(() => loginAdmin(email.trim(), pw)) }} className="space-y-3">
            <input className={inp} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input className={inp} type="password" placeholder="Password" value={pw} onChange={(e) => setPw(e.target.value)} />
            <button className={`${btn} w-full`} disabled={busy || !email || !pw}>Log in</button>
          </form>
        )}
        <Err e={err} />
        <div className="mt-4 text-center"><Version /></div>
      </Card>
    </div>
  )
}
