/** Giriş ve kayıt sayfaları: oturumu açık olanı hesabına gönderir. */
export default defineNuxtRouteMiddleware(() => {
  // İlk yüklemede oturum henüz bilinmez; o durumu useAfterLogin karşılar.
  if (import.meta.server || useNuxtApp().isHydrating) return
  if (useAuthStore().isLoggedIn) return navigateTo('/hesabim')
})
