import cx from 'clsx'

export type StageArtist = {
  name: string
  start: number
  end: number
}

const REM_PER_HOUR = 6

function toDisplayTime(h: number): string {
  const hour = Math.floor(h % 24)
  const mins = h % 1 === 0.5 ? '30' : '00'
  return `${hour.toString().padStart(2, '0')}:${mins}`
}

export default function Stage({
  title,
  artists,
  startHour,
}: {
  title: string
  artists: StageArtist[]
  startHour: number
}) {
  const mainCx = cx('w-[70vw] sm:w-[44vw]')
  const lineupList = cx('flex flex-col')

  const titleCx = cx(
    'h-12 mx-1',
    'text-xl font-medium text-white',
    'text-pink-600 bg-primary content-center text-center',
    'rounded-t-lg shadow-sm',
  )

  const getBoxHeight = (hours: number) => `${hours * REM_PER_HOUR}rem`

  const offsetHours = artists.length > 0 ? artists[0].start - startHour : 0

  return (
    <div className={mainCx}>
      <div className={titleCx}>{title}</div>

      <div className={lineupList}>
        {offsetHours > 0 && <div style={{ height: getBoxHeight(offsetHours) }} />}
        {artists.map((artist) => (
          <div
            key={artist.name}
            className="group content-center text-center relative"
            style={{ height: getBoxHeight(artist.end - artist.start) }}>
            {artist.name !== '' && (
              <div
                className={cx(
                  'absolute inset-1 shadow-lg rounded content-center',
                  'text-black bg-gradient-to-b from-white/80 to-white',
                  'md:hover:shadow-xl md:hover:ring-2 md:hover:ring-primary',
                  'md:transition-all',
                )}>
                <div className="text-neutral-700 text-xl md:text-2xl">{artist.name}</div>
                <div className="text-lg opacity-50">
                  {toDisplayTime(artist.start)}-{toDisplayTime(artist.end)}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
