export const festivalSchedule = {
  friday: {
    door: { hour: 16, minute: 45 },
    end: { hour: 5, minute: 0 },
  },
  saturday: {
    door: { hour: 16, minute: 45 },
    end: { hour: 5, minute: 0 },
  },
} as const

type TimeHM = {
  hour: number
  minute: number
}

function pad2(n: number): string {
  return String(n).padStart(2, '0')
}

export function formatTimeHM(time: TimeHM, { padHour = false }: { padHour?: boolean } = {}) {
  const hh = padHour ? pad2(time.hour) : String(time.hour)
  const mm = pad2(time.minute)
  return `${hh}:${mm}`
}

export function getFestivalScheduleMessageValues(locale: string) {
  // Keep existing formatting differences:
  // - ES previously used "4:00", "5:00"
  // - EN previously used "04:00", "05:00"
  const padHour = locale === 'en'

  return {
    fridayDoor: formatTimeHM(festivalSchedule.friday.door, { padHour }),
    fridayEnd: formatTimeHM(festivalSchedule.friday.end, { padHour }),
    saturdayDoor: formatTimeHM(festivalSchedule.saturday.door, { padHour }),
    saturdayEnd: formatTimeHM(festivalSchedule.saturday.end, { padHour }),
  }
}
