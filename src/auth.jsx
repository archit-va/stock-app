import { createContext, useContext, useEffect, useState } from 'react'
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { auth, db } from './firebase'
import { setWho } from './audit'

const Ctx = createContext(null)
export const useAuth = () => useContext(Ctx)

// Staff accounts are normal Firebase users: {id}-{ver}@staff.local, password = 6-digit PIN.
export const staffEmail = (id, ver) => `${id}-${ver}@staff.local`

const STAFF_TTL = 12 * 3600 * 1000
const LS = 'staffLoginAt'

export function AuthProvider({ children }) {
  const [s, setS] = useState({ loading: true, user: null, role: null, name: '', denied: false })

  useEffect(() => onAuthStateChanged(auth, async (u) => {
    if (!u) { setWho({ uid: '', name: '' }); setS({ loading: false, user: null, role: null, name: '', denied: false }); return }
    try {
      const a = await getDoc(doc(db, 'admins', u.uid))
      if (a.exists()) {
        const name = a.data().name || 'Admin'
        setWho({ uid: u.uid, name })
        setS({ loading: false, user: u, role: 'admin', name, denied: false })
        return
      }
      const st = await getDoc(doc(db, 'staff', u.uid))
      if (st.exists() && st.data().active) {
        const t = Number(localStorage.getItem(LS) || 0)
        if (t && Date.now() - t > STAFF_TTL) { await signOut(auth); return }
        if (!t) localStorage.setItem(LS, String(Date.now()))
        const name = st.data().name
        setWho({ uid: u.uid, name })
        setS({ loading: false, user: u, role: 'staff', name, denied: false })
        return
      }
    } catch { /* fall through to denied */ }
    await signOut(auth)
    setS({ loading: false, user: null, role: null, name: '', denied: true })
  }), [])

  // Staff auto-logout after 12 hours.
  useEffect(() => {
    if (s.role !== 'staff') return
    const i = setInterval(() => {
      const t = Number(localStorage.getItem(LS) || 0)
      if (t && Date.now() - t > STAFF_TTL) signOut(auth)
    }, 60000)
    return () => clearInterval(i)
  }, [s.role])

  const value = {
    ...s,
    loginAdmin: (email, pw) => signInWithEmailAndPassword(auth, email, pw),
    loginStaff: async (id, ver, pin) => {
      localStorage.setItem(LS, String(Date.now()))
      await signInWithEmailAndPassword(auth, staffEmail(id, ver), pin)
    },
    logout: () => { localStorage.removeItem(LS); return signOut(auth) },
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
