/** Ödeme sayfası boş sepetle açılmaz. */
export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return
  const { $accountReady } = useNuxtApp()
  const cart = useCartStore()
  await $accountReady
  if (!cart.lines.length) return navigateTo('/sepet')
})
