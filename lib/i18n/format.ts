export function formatEUR(amount: number): string {
  // Intentional simple format: same output for ES/EN and always EUR.
  // Examples: 10 -> "10€"
  //           3  -> "3€"
  if (!Number.isFinite(amount)) return ''
  return `${amount}€`
}
