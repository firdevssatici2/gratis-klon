import { FirebaseError } from 'firebase/app'
import {
  createUserWithEmailAndPassword, sendPasswordResetEmail, signInWithEmailAndPassword, signOut, type User as FirebaseUser,
} from 'firebase/auth'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import type { User } from '~/types'

type ProfileNames = Pick<User, 'firstName' | 'lastName'>

const MESSAGES: Record<string, string> = {
  'auth/invalid-credential': 'E-posta veya şifre hatalı.',
  'auth/email-already-in-use': 'Bu e-posta ile bir hesap zaten var.',
  'auth/too-many-requests': 'Çok fazla deneme yapıldı. Biraz sonra tekrar dene.',
  'auth/network-request-failed': 'Bağlantı kurulamadı. İnternetini kontrol et.',
  'auth/weak-password': 'Daha güçlü bir şifre seç.',
  'permission-denied': 'Bu işlem için iznin yok.',
}

export function authErrorMessage(error: unknown): string {
  if (error instanceof FirebaseError) return MESSAGES[error.code] ?? 'İşlem tamamlanamadı. Tekrar dene.'
  return error instanceof Error ? error.message : 'İşlem tamamlanamadı. Tekrar dene.'
}

export function useAuth() {
  const auth = useAuthStore()
  const firebase = useFirebase()

  /** Firebase oturumunu, `users` koleksiyonundaki ad bilgisiyle birlikte store'a yazar. */
  async function loadUser(account: FirebaseUser): Promise<void> {
    if (auth.user?.uid === account.uid) return
    // Profil okunamazsa oturum yine açılır; ad daha sonra Profilim sayfasından düzeltilebilir.
    const profile = await getDoc(doc(firebase().db, 'users', account.uid)).then(snapshot => snapshot.data(), () => undefined)
    // Kayıt işlemi bu sırada adı yazmış olabilir; onu ezme.
    if (auth.user?.uid === account.uid) return
    auth.user = {
      uid: account.uid,
      email: account.email ?? '',
      firstName: String(profile?.firstName ?? ''),
      lastName: String(profile?.lastName ?? ''),
    }
  }

  async function login(email: string, password: string): Promise<void> {
    const { user } = await signInWithEmailAndPassword(firebase().auth, email, password)
    await loadUser(user)
  }

  async function saveProfile(uid: string, email: string, names: ProfileNames): Promise<void> {
    await setDoc(doc(firebase().db, 'users', uid), { email, ...names })
    auth.user = { uid, email, ...names }
  }

  async function register(email: string, password: string, names: ProfileNames): Promise<void> {
    const { user } = await createUserWithEmailAndPassword(firebase().auth, email, password)
    await saveProfile(user.uid, email, names)
  }

  async function updateNames(names: ProfileNames): Promise<void> {
    if (auth.user) await saveProfile(auth.user.uid, auth.user.email, names)
  }

  async function resetPassword(email: string): Promise<void> {
    const services = firebase()
    services.auth.languageCode = 'tr'
    await sendPasswordResetEmail(services.auth, email)
  }

  async function logout(): Promise<void> {
    await signOut(firebase().auth)
  }

  return { loadUser, login, register, updateNames, resetPassword, logout }
}
