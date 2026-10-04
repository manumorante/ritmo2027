export default function FestivalDate({ lang }: { lang: string }) {
  const dateText = lang === 'es' ? '29 - 30 Mayo 2026' : '29 - 30 May 2026'

  return (
    <div className="text-white text-lg font-light whitespace-nowrap py-1 border border-white px-2 leading-none">
      {dateText}
    </div>
  )
}
