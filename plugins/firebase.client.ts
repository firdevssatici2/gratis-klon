import { initializeApp } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'
import { getFirestore, type Firestore } from 'firebase/firestore'

export interface FirebaseServices {
  auth: Auth
  db: Firestore
}

/** Yalnızca tarayıcıda çalışır. `.env` doldurulmamışsa mağaza sayfaları üyeliksiz açılmaya devam eder. */
export default defineNuxtPlugin(() => {
  const { public: { firebase: config } } = useRuntimeConfig()
  let firebase: FirebaseServices | null = null
  if (config.apiKey) {
    const app = initializeApp({ ...config })
    firebase = { auth: getAuth(app), db: getFirestore(app) }
  }
  return { provide: { firebase } }
})
