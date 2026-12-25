import { afterEach, describe, expect, it, vi } from 'vitest'
import { TEST_CARD, validCvc, validEmail, validExpiry, validPassword, validPhone, validTestCard } from '../utils/validators'

const OK = ''

describe('form kuralları', () => {
  afterEach(() => vi.useRealTimers())

  it('e-posta ve telefonu denetler', () => {
    expect(validEmail('test@example.com')).toBe(OK)
    expect(validEmail('test@example')).not.toBe(OK)
    expect(validPhone('0500 000 00 00')).toBe(OK)
    expect(validPhone('0212 000 00 00')).not.toBe(OK)
  })

  it('şifrede uzunluk, harf ve rakam ister', () => {
    expect(validPassword('çilek123')).toBe(OK)
    expect(validPassword('çilekler')).not.toBe(OK)
    expect(validPassword('abc1')).not.toBe(OK)
  })

  it('yalnızca deneme kartını kabul eder', () => {
    expect(validTestCard(TEST_CARD)).toBe(OK)
    expect(validTestCard('5555 5555 5555 4444')).not.toBe(OK)
    expect(validCvc('12')).not.toBe(OK)
  })

  it('kartı yazılı ayın sonuna kadar geçerli sayar', () => {
    vi.useFakeTimers({ now: new Date(2026, 11, 25) })
    expect(validExpiry('12/26')).toBe(OK)
    expect(validExpiry('11/26')).not.toBe(OK)
    expect(validExpiry('13/27')).not.toBe(OK)
  })
})
