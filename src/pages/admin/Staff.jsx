import { useEffect, useState } from 'react'
import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from 'firebase/firestore'
import { getApps, initializeApp } from 'firebase/app'
import { getAuth, createUserWithEmailAndPassword, signOut } from 'firebase/auth'
import { db, cfg } from '../../firebase'
import { staffEmail } from '../../auth'
import { audit } from '../../audit'
import { btn, btn2, inp, Card, Err, Badge, slug } from '../../ui'

const listRef = doc(db, 'meta', 'staffList')
const getList = async () => (await getDoc(listRef)).data()?.list || []

// A second Firebase app instance creates the account so the admin stays signed in.
async function newAccount(id, ver, pin) {
  const sec = getApps().find((a) => a.name === 'sec') || initializeApp(cfg, 'sec')
  const a2 = getAuth(sec)
  const c = await createUserWithEmailAndPassword(a2, staffEmail(id, ver), pin)
  await signOut(a2)
  return c.user.uid
}
const okPin = (p) => /^\d{6}$/.test(p || '')

export default function Staff() {
  const [list, setList] = useState([])
  const [name, setName] = useState('')
  const [pin, setPin] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState(null)

  const load = () => getList().then(setList).catch(setErr)
  useEffect(() => { load() }, [])

  const run = async (fn) => {
    setBusy(true); setErr(null)
    try { await fn(); await load() } catch (e) { setErr(e.code === 'auth/email-already-in-use' ? new Error('That staff login already exists.') : e) }
    setBusy(false)
  }

  const add = () => run(async () => {
    if (!name.trim() || !okPin(pin)) throw new Error('Enter a name and a 6-digit PIN.')
    const cur = await getList()
    let id = slug(name) || 'staff', n = 1
    while (cur.some((s) => s.id === id)) id = `${slug(name)}-${++n}`
    const uid = await newAccount(id, 1, pin)
    await setDoc(doc(db, 'staff', uid), { name: name.trim(), id, ver: 1, active: true, createdAt: serverTimestamp() })
    await setDoc(listRef, { list: [...cur, { id, name: name.trim(), ver: 1, uid, active: true }] })
    audit('staff.add', name.trim()); setName(''); setPin('')
  })

  const toggle = (s) => run(async () => {
    const cur = await getList()
    await updateDoc(doc(db, 'staff', s.uid), { active: !s.active })
    await setDoc(listRef, { list: cur.map((x) => (x.uid === s.uid ? { ...x, active: !x.active } : x)) })
    audit(s.active ? 'staff.disable' : 'staff.enable', s.name)
  })

  // Reset = new account version with the new PIN; the old account is deactivated.
  const reset = (s) => run(async () => {
    const p = window.prompt(`New 6-digit PIN for ${s.name}`)
    if (p === null) return
    if (!okPin(p)) throw new Error('PIN must be exactly 6 digits.')
    const cur = await getList()
    const ver = s.ver + 1
    const uid = await newAccount(s.id, ver, p)
    await updateDoc(doc(db, 'staff', s.uid), { active: false })
    await setDoc(doc(db, 'staff', uid), { name: s.name, id: s.id, ver, active: true, createdAt: serverTimestamp() })
    await setDoc(listRef, { list: cur.map((x) => (x.id === s.id ? { ...x, ver, uid, active: true } : x)) })
    audit('staff.resetPin', s.name)
  })

  return (
    <Card>
      <h2 className="text-lg font-semibold mb-3">Staff</h2>
      <form className="flex gap-2 mb-4 flex-wrap" onSubmit={(e) => { e.preventDefault(); add() }}>
        <input className={`${inp} max-w-xs`} placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input className={`${inp} max-w-[10rem]`} inputMode="numeric" maxLength={6} placeholder="6-digit PIN"
          value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))} />
        <button className={btn} disabled={busy}>Add staff</button>
      </form>
      <ul className="divide-y divide-slate-100">
        {list.map((s) => (
          <li key={s.id} className="py-2 flex items-center gap-2 flex-wrap">
            <span className={`font-medium ${s.active ? '' : 'text-slate-400 line-through'}`}>{s.name}</span>
            <Badge tone={s.active ? 'green' : 'slate'}>{s.active ? 'active' : 'disabled'}</Badge>
            <span className="ml-auto flex gap-1">
              <button className={btn2} disabled={busy} onClick={() => reset(s)}>Reset PIN</button>
              <button className={btn2} disabled={busy} onClick={() => toggle(s)}>{s.active ? 'Disable' : 'Enable'}</button>
            </span>
          </li>
        ))}
        {!list.length && <li className="py-2 text-sm text-slate-500">No staff yet.</li>}
      </ul>
      <Err e={err} />
    </Card>
  )
}
