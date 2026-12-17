import { useEffect, useState } from 'react'
import { collection, onSnapshot, query, where, orderBy } from 'firebase/firestore'
import { db } from './firebase'

function useList(makeQuery, filter) {
  const [s, setS] = useState({ list: [], loaded: false })
  useEffect(() => onSnapshot(makeQuery(),
    (sn) => setS({ list: sn.docs.map((d) => ({ id: d.id, ...d.data() })).filter(filter), loaded: true }),
    () => setS((x) => ({ ...x, loaded: true }))), []) // eslint-disable-line
  return s
}

export const useOpenSessions = () =>
  useList(() => query(collection(db, 'sessions'), where('status', '==', 'open')), () => true)

export const useLocations = (all = false) =>
  useList(() => query(collection(db, 'locations'), orderBy('sortOrder')), (l) => all || l.active)
