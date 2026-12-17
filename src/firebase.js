import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const e = import.meta.env
export const cfg = {
  apiKey: e.VITE_FB_API_KEY,
  authDomain: e.VITE_FB_AUTH_DOMAIN,
  projectId: e.VITE_FB_PROJECT_ID,
  storageBucket: e.VITE_FB_STORAGE_BUCKET,
  messagingSenderId: e.VITE_FB_MESSAGING_SENDER_ID,
  appId: e.VITE_FB_APP_ID,
}

export const app = initializeApp(cfg)
export const auth = getAuth(app)
// Offline persistence: scans keep working if the shop Wi-Fi drops and sync later.
export const db = initializeFirestore(app, {
  localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }),
})
export const storage = getStorage(app)
