import { useEffect, useState } from 'react'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { db } from '../../firebase'
import { audit } from '../../audit'
import { btn, btn2, btnDanger, inp, Card, Err, slug } from '../../ui'

const ref = doc(db, 'settings', 'customFields')
const MAX = 8

export default function CustomFields() {
  const [fields, setFields] = useState([])
  const [err, setErr] = useState(null)
  const [saved, setSaved] = useState(false)

  useEffect(() => { getDoc(ref).then((d) => setFields(d.data()?.fields || [])).catch(setErr) }, [])

  const set = (i, patch) => { setSaved(false); setFields(fields.map((f, k) => (k === i ? { ...f, ...patch } : f))) }
  const add = () => { setSaved(false); setFields([...fields, { label: '', type: 'text', scope: 'group', options: '' }]) }
  const del = (i) => { setSaved(false); setFields(fields.filter((_, k) => k !== i)) }

  const save = async () => {
    try {
      setErr(null)
      const clean = fields.filter((f) => f.label.trim()).map((f) => ({
        key: slug(f.label).replace(/-/g, '_'), label: f.label.trim(), type: f.type, scope: 'group',
        options: f.type === 'dropdown' ? String(f.options).split(',').map((o) => o.trim()).filter(Boolean) : [],
      }))
      const keys = clean.map((f) => f.key)
      if (new Set(keys).size !== keys.length) throw new Error('Two fields have the same name.')
      await setDoc(ref, { fields: clean })
      audit('fields.save', clean.map((f) => f.label).join(', '))
      setFields(clean.map((f) => ({ ...f, options: f.options.join(', ') }))); setSaved(true)
    } catch (e) { setErr(e) }
  }

  return (
    <Card>
      <h2 className="text-lg font-semibold">Custom fields</h2>
      <p className="text-sm text-slate-600 mb-3">Up to {MAX}. Values are shared by all sizes of a design and are filled in under Setup &gt; Designs.</p>
      <div className="space-y-2">
        {fields.map((f, i) => (
          <div key={i} className="flex gap-2 flex-wrap items-center">
            <input className={`${inp} max-w-[11rem]`} placeholder="Label" value={f.label} onChange={(e) => set(i, { label: e.target.value })} />
            <select className={`${inp} max-w-[8rem]`} value={f.type} onChange={(e) => set(i, { type: e.target.value })}>
              <option value="text">Text</option><option value="number">Number</option><option value="dropdown">Dropdown</option>
            </select>
            {f.type === 'dropdown' && (
              <input className={`${inp} max-w-xs`} placeholder="Options, comma separated" value={f.options} onChange={(e) => set(i, { options: e.target.value })} />
            )}
            <button className={btnDanger} onClick={() => del(i)}>Remove</button>
          </div>
        ))}
        {!fields.length && <p className="text-sm text-slate-500">No custom fields yet.</p>}
      </div>
      <div className="flex gap-2 mt-4 items-center">
        <button className={btn2} onClick={add} disabled={fields.length >= MAX}>Add field</button>
        <button className={btn} onClick={save}>Save</button>
        {saved && <span className="text-sm text-green-700">Saved</span>}
      </div>
      <Err e={err} />
    </Card>
  )
}
