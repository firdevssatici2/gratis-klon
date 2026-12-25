/** Değer geçerliyse boş metin, değilse hata mesajı döndürür. */
export type Rule = (value: string) => string

/** Gerçek kart kullanılmasın diye yalnızca bu deneme numarası kabul edilir. */
export const TEST_CARD = '4242 4242 4242 4242'

const digits = (value: string) => value.replace(/\D/g, '')

export const required = (message = 'Bu alan zorunlu.'): Rule => value => value.trim() ? '' : message

export const minLength = (length: number): Rule => value => value.trim().length >= length ? '' : `En az ${length} karakter yazmalısın.`

export const maxLength = (length: number): Rule => value => value.trim().length <= length ? '' : `En fazla ${length} karakter yazabilirsin.`

export const validEmail: Rule = value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : 'Geçerli bir e-posta yaz.'

export const validPassword: Rule = value => value.length >= 8 && /\p{L}/u.test(value) && /\d/.test(value) ? '' : 'En az 8 karakter, bir harf ve bir rakam kullan.'

export const validPhone: Rule = value => /^0?5\d{9}$/.test(digits(value)) ? '' : 'Numarayı 05XX XXX XX XX biçiminde yaz.'

export const matches = (other: () => string, message: string): Rule => value => value === other() ? '' : message

export const validTestCard: Rule = value => digits(value) === digits(TEST_CARD) ? '' : `Gerçek kart girme. Yalnızca deneme kartı geçerli: ${TEST_CARD}`

export const validExpiry: Rule = (value) => {
  const [, month, year] = /^(\d{2})\s*\/\s*(\d{2})$/.exec(value.trim()) ?? []
  if (!month || !year || Number(month) < 1 || Number(month) > 12) return 'AA/YY biçiminde yaz.'
  // Kart, yazılı ayın sonuna kadar geçerlidir.
  return new Date(2000 + Number(year), Number(month), 1) > new Date() ? '' : 'Kartın süresi dolmuş.'
}

export const validCvc: Rule = value => /^\d{3}$/.test(value.trim()) ? '' : 'Üç rakam yaz.'
