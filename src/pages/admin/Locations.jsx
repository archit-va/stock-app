import { useEffect, useState } from 'react'
import { collection, onSnapshot, query, orderBy, addDoc, updateDoc, doc, writeBatch } from 'firebase/firestore'
import { db } from '../../firebase'
import { audit } from '../../audit'
import { btn, btn2, inp, Card, Err, Badge } from '../../ui'

const tone = { notStarted: 'slate', inProgress: 'amber', done: 'green' }

export default function Locations() {
  const [rows, setRows] = useState([])
  const [name, setName] = useState('')
  const [edit, setEdit] = useState(null) // {id, name}
  const [err, setErr] = useState(null)

  useEffect(() => onSnapshot(query(collection(db, 'locations'), orderBy('sortOrder')),
    (s) => setRows(s.docs.map((d) => ({ id: d.id, ...d.data() }))), setErr), [])

  const go = (f) => async (...a) => { try { setErr(null); await f(...a) } catch (e) { setErr(e) } }

  const add = go(async () => {
    if (!name.trim()) return
    await addDoc(collection(db, 'locations'), { name: name.trim(), active: true, sortOrder: Date.now(), status: 'notStarted', claimedBy: '' })
    audit('location.add', name.trim()); setName('')
  })
  const rename = go(async () => {
    if (!edit.name.trim()) return
    await updateDoc(doc(db, 'locations', edit.id), { name: edit.name.trim() })
    audit('location.rename', edit.name.trim()); setEdit(null)
  })
  const toggle = go((r) => updateDoc(doc(db, 'locations', r.id), { active: !r.active }))
  const reset = go(async (r) => {
    if (!window.confirm(`Reset status of "${r.name}" to not started?`)) return
    await updateDoc(doc(db, 'locations', r.id), { status: 'notStarted', claimedBy: '' })
    audit('location.reset', r.name)
  })
  const move = go(async (i, j) => {
    const a = rows[i], b = rows[j]
    if (!b) return
    const bt = writeBatch(db)
    bt.update(doc(db, 'locations', a.id), { sortOrder: b.sortOrder })
    bt.update(doc(db, 'locations', b.id), { sortOrder: a.sortOrder })
    await bt.commit()
  })

  return (
    <Card>
      <h2 className="text-lg font-semibold mb-3">Locations</h2>
      <form className="flex gap-2 mb-4" onSubmit={(e) => { e.preventDefault(); add() }}>
        <input className={inp} placeholder="New location (e.g. Rack A, Godown)" value={name} onChange={(e) => setName(e.target.value)} />
        <button className={btn}>Add</button>
      </form>
      <ul className="divide-y divide-slate-100">
        {rows.map((r, i) => (
          <li key={r.id} className="py-2 flex items-center gap-2 flex-wrap">
            {edit?.id === r.id ? (
              <>
                <input className={`${inp} max-w-xs`} value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} />
                <button className={btn} onClick={rename}>Save</button>
                <button className={btn2} onClick={() => setEdit(null)}>Cancel</button>
              </>
            ) : (
              <>
                <span className={`font-medium ${r.active ? '' : 'text-slate-400 line-through'}`}>{r.name}</span>
                <Badge tone={tone[r.status]}>{r.status}{r.claimedBy ? ` · ${r.claimedBy}` : ''}</Badge>
                <span className="ml-auto flex gap-1">
                  <button className={btn2} onClick={() => move(i, i - 1)} disabled={i === 0}>↑</button>
                  <button className={btn2} onClick={() => move(i, i + 1)} disabled={i === rows.length - 1}>↓</button>
                  <button className={btn2} onClick={() => setEdit({ id: r.id, name: r.name })}>Rename</button>
                  <button className={btn2} onClick={() => reset(r)}>Reset</button>
                  <button className={btn2} onClick={() => toggle(r)}>{r.active ? 'Disable' : 'Enable'}</button>
                </span>
              </>
            )}
          </li>
        ))}
        {!rows.length && <li className="py-2 text-sm text-slate-500">No locations yet.</li>}
      </ul>
      <Err e={err} />
    </Card>
  )
}
