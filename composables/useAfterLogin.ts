/** Giriş ve kayıt sayfalarında oturum açılınca (veya zaten açıksa) önceki sayfaya döner. */
export function useAfterLogin(): void {
  const route = useRoute()
  const auth = useAuthStore()

  onMounted(() => {
    watch(() => auth.user?.uid, (uid) => {
      if (!uid) return
      const target = route.query.donus
      // Yalnızca site içi adresler: "//baska-site.com" gibi bir bağlantı kabul edilmez.
      const isLocal = typeof target === 'string' && /^\/(?![/\\])/.test(target)
      navigateTo(isLocal ? target : '/hesabim', { replace: true })
    }, { immediate: true })
  })
}
