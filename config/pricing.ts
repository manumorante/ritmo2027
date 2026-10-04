export const pricing = {
  // Festival services
  parkingDailyEur: 10,
  busTripEur: 5,

  // Local transport estimates (taxi)
  taxiOneWayEur: 10,
  taxiReturnMinEur: 15,
  taxiReturnMaxEur: 18,

  // Airports (estimates)
  airportTaxiEur: 28,
  airportBusEur: 3,
} as const

function formatEUR(amount: number): string {
  // Intentional simple format: same output for ES/EN and always EUR.
  // Examples: 10 -> "10€"
  //           3  -> "3€"
  if (!Number.isFinite(amount)) return ''
  return `${amount}€`
}

export function getPricingMessageValues() {
  return {
    parkingDailyPrice: formatEUR(pricing.parkingDailyEur),
    busTripPrice: formatEUR(pricing.busTripEur),
    taxiOneWayPrice: formatEUR(pricing.taxiOneWayEur),
    taxiReturnMinPrice: formatEUR(pricing.taxiReturnMinEur),
    taxiReturnMaxPrice: formatEUR(pricing.taxiReturnMaxEur),
    airportTaxiPrice: formatEUR(pricing.airportTaxiEur),
    airportBusPrice: formatEUR(pricing.airportBusEur),
  }
}
