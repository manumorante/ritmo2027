export default function FestivalDate({ lang }: { lang: string }) {
  const days = lang === 'es' ? '28 - 29 Mayo' : '28 - 29 May'

  return (
    <div className="text-white text-subhead font-light whitespace-nowrap py-1 border border-white px-2 leading-none">
      {days}
      {/* No room for the year in the mobile header bar */}
      <span className="max-lg:hidden"> 2027</span>
    </div>
  )
}
