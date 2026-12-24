const lira = new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

/** 26900 -> "269,00 TL" */
export function formatPrice(kurus: number): string {
  return `${lira.format(kurus / 100)} TL`
}
