/** Form gönderimini sarar: çift tıklamayı engeller, hata mesajını tutar. Başarılıysa true döner. */
export function useSubmit() {
  const pending = ref(false)
  const failure = ref('')

  async function submit(action: () => Promise<void>): Promise<boolean> {
    if (pending.value) return false
    pending.value = true
    failure.value = ''
    try {
      await action()
      return true
    }
    catch (error) {
      failure.value = authErrorMessage(error)
      return false
    }
    finally {
      pending.value = false
    }
  }

  return { pending, failure, submit }
}
