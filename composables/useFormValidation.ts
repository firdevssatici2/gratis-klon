import type { Rule } from '~/utils/validators'

/** Alanları ve hata mesajlarını tutar. Hatalar ilk gönderme denemesinden sonra yazdıkça güncellenir. */
export function useFormValidation<T extends Record<string, string>>(initial: T, rules: { [K in keyof T]?: Rule[] }) {
  const values = reactive({ ...initial }) as T
  const submitted = ref(false)

  const allErrors = computed(() => {
    const result: Partial<Record<keyof T, string>> = {}
    for (const field in rules) {
      const value = values[field]
      const message = rules[field]?.map(rule => rule(value)).find(Boolean)
      if (message) result[field] = message
    }
    return result
  })
  const errors = computed<Partial<Record<keyof T, string>>>(() => submitted.value ? allErrors.value : {})

  function validate(): boolean {
    submitted.value = true
    return Object.keys(allErrors.value).length === 0
  }

  function reset(next: T = initial): void {
    Object.assign(values, next)
    submitted.value = false
  }

  return { values, errors, validate, reset }
}
