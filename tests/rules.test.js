// Run with: npm run test:rules (needs Java for the Firestore emulator)
import { initializeTestEnvironment, assertFails, assertSucceeds } from '@firebase/rules-unit-testing'
import { readFileSync } from 'node:fs'
import { test, before, after } from 'node:test'
import { doc, getDoc, setDoc, deleteDoc, updateDoc } from 'firebase/firestore'

let env
before(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-stock',
    firestore: { rules: readFileSync('firestore.rules', 'utf8') },
  })
  await env.withSecurityRulesDisabled(async (c) => {
    const d = c.firestore()
    await setDoc(doc(d, 'admins/A'), { name: 'admin' })
    await setDoc(doc(d, 'staff/S1'), { active: true, name: 's1' })
    await setDoc(doc(d, 'staff/S2'), { active: true, name: 's2' })
    await setDoc(doc(d, 'staff/S3'), { active: false, name: 's3' })
    await setDoc(doc(d, 'sessions/open'), { status: 'open' })
    await setDoc(doc(d, 'sessions/closed'), { status: 'closed' })
    await setDoc(doc(d, 'catalogPrices/0'), { x: 1 })
    await setDoc(doc(d, 'groups/g'), { brand: 'b', needsPhoto: true })
    await setDoc(doc(d, 'sessions/open/scans/s2scan'), { uid: 'S2', barcode: '1' })
  })
})
after(() => env.cleanup())

const staff = () => env.authenticatedContext('S1').firestore()
const admin = () => env.authenticatedContext('A').firestore()

test('staff cannot read prices', () => assertFails(getDoc(doc(staff(), 'catalogPrices/0'))))
test('admin can read prices', () => assertSucceeds(getDoc(doc(admin(), 'catalogPrices/0'))))
test('disabled staff cannot read catalog', () =>
  assertFails(getDoc(doc(env.authenticatedContext('S3').firestore(), 'catalog/0'))))
test('staff cannot write scan in closed session', () =>
  assertFails(setDoc(doc(staff(), 'sessions/closed/scans/x'), { uid: 'S1', barcode: '1' })))
test('staff can write own scan in open session', () =>
  assertSucceeds(setDoc(doc(staff(), 'sessions/open/scans/y'), { uid: 'S1', barcode: '1' })))
test('staff cannot write scan as someone else', () =>
  assertFails(setDoc(doc(staff(), 'sessions/open/scans/z'), { uid: 'S2', barcode: '1' })))
test("staff cannot delete another person's scan", () =>
  assertFails(deleteDoc(doc(staff(), 'sessions/open/scans/s2scan'))))
test('staff updates image fields only', async () => {
  await assertSucceeds(updateDoc(doc(staff(), 'groups/g'), { imageUrl: 'u', needsPhoto: false, lastLoc: 'Rack A' }))
  await assertFails(updateDoc(doc(staff(), 'groups/g'), { brand: 'x' }))
})
test('staff cannot edit sessions', () => assertFails(updateDoc(doc(staff(), 'sessions/open'), { status: 'closed' })))
test('staff cannot read audit log', () => assertFails(getDoc(doc(staff(), 'auditLog/a'))))

test('staff can write only their own stats doc', async () => {
  await assertSucceeds(setDoc(doc(staff(), 'sessions/open/stats/S1'), { scans: 1 }))
  await assertFails(setDoc(doc(staff(), 'sessions/open/stats/S2'), { scans: 1 }))
})
test('staff cannot write counts in a closed session', () =>
  assertFails(setDoc(doc(staff(), 'sessions/closed/counts/a__1'), { qty: 1 })))
test('staff can create but not change quick-added items', async () => {
  await assertSucceeds(setDoc(doc(staff(), 'newItems/999'), { name: 'x' }))
  await assertFails(setDoc(doc(staff(), 'newItems/999'), { name: 'y' }))
})
test('anyone can read the staff name list, nobody but admin can write it', async () => {
  await assertSucceeds(getDoc(doc(env.unauthenticatedContext().firestore(), 'meta/staffList')))
  await assertFails(setDoc(doc(staff(), 'meta/staffList'), { list: [] }))
})
