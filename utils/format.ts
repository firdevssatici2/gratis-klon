const lira = new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

/** 26900 -> "269,00 TL" */
export function formatPrice(kurus: number): string {
  return `${lira.format(kurus / 100)} TL`
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
}

/** Uzun Firestore kimliğinin ekranda gösterilen kısa hali */
export function orderCode(id: string): string {
  return id.slice(0, 8).toUpperCase()
}
