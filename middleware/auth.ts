/** Üyelik gerektiren sayfalar: misafiri girişe gönderir, sonra kaldığı yere döndürür. */
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const { $accountReady } = useNuxtApp()
  const auth = useAuthStore()
  await $accountReady
  if (!auth.isLoggedIn) return navigateTo({ path: '/giris', query: { donus: to.fullPath } })
})
