export function Arrow({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

export const down = 'M12 2V22M3 13L12 22L21 13'
export const up = 'M12 22V2M3 11L12 2L21 11'
export const out = 'M4 20L20 4M5 4H20V19'
