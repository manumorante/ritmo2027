export default function FestivalDate({ lang }: { lang: string }) {
  const dateText = lang === 'es' ? '28 - 29 Mayo 2027' : '28 - 29 May 2027'

  return (
    <div className="text-white text-lg font-light whitespace-nowrap py-1 border border-white px-2 leading-none">
      {dateText}
    </div>
  )
}
