import type { FirebaseServices } from '~/plugins/firebase.client'

/** Bağlantı, kullanılacağı anda istenir; ayar eksikse işlem anlaşılır bir hatayla durur. */
export function useFirebase(): () => FirebaseServices {
  const nuxtApp = useNuxtApp()
  return () => {
    if (!nuxtApp.$firebase) throw new Error('Firebase ayarları eksik: .env dosyasını doldur.')
    return nuxtApp.$firebase
  }
}
