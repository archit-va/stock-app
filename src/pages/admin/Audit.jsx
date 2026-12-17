import { useEffect, useState } from 'react'
import { collection, onSnapshot, query, orderBy, limit } from 'firebase/firestore'
import { db } from '../../firebase'
import { Card, Err } from '../../ui'

export default function Audit() {
  const [rows, setRows] = useState([])
  const [err, setErr] = useState(null)
  useEffect(() => onSnapshot(query(collection(db, 'auditLog'), orderBy('at', 'desc'), limit(100)),
    (s) => setRows(s.docs.map((d) => ({ id: d.id, ...d.data() }))), setErr), [])

  return (
    <Card>
      <h2 className="text-lg font-semibold mb-3">Audit log <span className="text-sm font-normal text-slate-500">(last 100)</span></h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-left text-slate-500"><th className="py-1 pr-3">When</th><th className="pr-3">Who</th><th className="pr-3">Action</th><th>Details</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-slate-100">
                <td className="py-1 pr-3 whitespace-nowrap">{r.at?.toDate ? r.at.toDate().toLocaleString('en-IN') : ''}</td>
                <td className="pr-3">{r.name}</td><td className="pr-3 font-mono text-xs">{r.action}</td><td>{r.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <p className="text-sm text-slate-500 py-2">Nothing logged yet.</p>}
      </div>
      <Err e={err} />
    </Card>
  )
}
