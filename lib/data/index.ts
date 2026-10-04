import lineupJSON from '@/data/lineup.json'
import type { Artist } from '@/types'

const lineup = (lineupJSON?.lineup ?? []) as Artist[]
export const timetables = lineupJSON?.timetables

export function isValidArtist(artist: Partial<Artist> | null | undefined) {
  // Artist is valid if it has a name and id (intro/bio now come from translations)
  return !!artist?.name && !!artist?.id && !!artist?.image
}

export function getPublishedArtists() {
  return lineup
}

export function getArtistById(id: string) {
  return lineup.find((artist) => artist.id === id)
}

export function getNextArtistById(id: string) {
  const index = lineup.findIndex((artist) => artist.id === id)
  return lineup[index + 1] || lineup[0]
}

export function getPreviousArtistById(id: string) {
  const index = lineup.findIndex((artist) => artist.id === id)
  return lineup[index - 1] || lineup[lineup.length - 1]
}
