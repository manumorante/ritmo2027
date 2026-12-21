export type Viewport = { width: number; height: number; portrait: boolean }
export type Layer = {
  x: number
  y: number
  width: number
  opacity: number
  turn: number
  tilt: number
  yaw: number
}
export type LayerId = 'woods' | 'pine' | 'bloom' | 'curl' | 'small' | 'rose' | 'wine'
export type Poses = Record<LayerId, Layer>
type SceneElement = { id: LayerId; image: string; depth: number; ratio: number; cell?: number }

// Orthographic layout targets in CSS pixels. The camera adds perspective around them.
export const clamp = (value: number) => Math.min(1, Math.max(0, value))
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
export function interval(start: number, end: number, progress: number) {
  const t = clamp((progress - start) / (end - start))
  return t * t * (3 - 2 * t)
}

export const elements: SceneElement[] = [
  { id: 'woods', image: 'woodland', depth: -0.18, ratio: 1 },
  { id: 'pine', image: 'pine', depth: 0.06, ratio: 941 / 1672 },
  { id: 'bloom', image: 'poppy', depth: 0.12, ratio: 1402 / 1122 },
  { id: 'curl', image: 'petals', cell: 1, depth: 0.24, ratio: 1 },
  { id: 'small', image: 'petals', cell: 3, depth: 0.13, ratio: 1 },
  { id: 'rose', image: 'petals', cell: 0, depth: 0.19, ratio: 1 },
  { id: 'wine', image: 'petals', cell: 2, depth: 0.31, ratio: 1 },
]

// x and y denote the center of the image. Rotations use radians.
function layer(
  x: number,
  y: number,
  width: number,
  opacity: number,
  turn = 0,
  tilt = 0,
  yaw = 0,
): Layer {
  return { x, y, width, opacity, turn, tilt, yaw }
}

export function compose(p: number, { width: w, height: h, portrait }: Viewport): Poses {
  const rise = interval(0.03, 0.94, p)
  const forest = interval(0, 0.66, p)
  const pine = interval(0.01, 0.65, p)
  const bloom = interval(0.08, 0.99, p)
  const curl = interval(0.01, 0.86, p)
  const small = interval(0.13, 0.96, p)
  const rose = interval(0.09, 0.89, p)
  const wine = interval(0.38, 1, p)
  // The island bleeds off the right and bottom edges. Keep .landscape in art.css in step.
  const size = portrait ? Math.min(w * 1.45, h * 0.68) : Math.min(w * 0.7, h * 1.25)
  const startX = w - size * (portrait ? 0.18 : 0.3)
  const startY = portrait ? h - size * 0.36 : Math.max(h * 0.12 + size * 0.5, h - size * 0.4)
  const sceneWidth = portrait ? Math.min(w, h * 0.64) : w
  const petals = portrait ? sceneWidth * 1.35 : Math.min(w, h * 1.8)
  const pineWidth = (portrait ? 0.73 : 0.45) * sceneWidth
  const bloomWidth = (portrait ? 0.64 : 0.43) * sceneWidth
  return {
    woods: layer(
      startX + size * 0.055 * forest,
      startY - h * 0.31 * forest,
      size * (1 + 0.185 * forest),
      1 - interval(0.045, 0.65, p),
      -0.035 * rise,
    ),
    pine: layer(
      w + pineWidth * (0.52 - 0.77 * pine),
      h * mix(0.66, portrait ? 0.148 : 0.305, rise),
      pineWidth * (1.15 - 0.15 * rise),
      interval(0.012, 0.22, p),
      0.18 - 0.32 * rise,
    ),
    bloom: layer(
      w * 0.032,
      h * mix(1.17, portrait ? 1.005 : 0.88, bloom),
      bloomWidth * (0.85 + 0.15 * bloom),
      interval(0.08, 0.44, p),
      0.53 - 0.26 * bloom,
    ),
    curl: layer(
      w * mix(0.35, portrait ? 0.12 : 0.23, curl),
      h * mix(0.78, portrait ? 0.244 : 0.31, curl),
      petals * 0.078,
      curl ** 0.5,
      -0.51 + curl * 0.94,
      0.41 - 0.54 * curl,
      0.67 * Math.sin(curl * 5),
    ),
    small: layer(
      w * mix(0.32, portrait ? 0.057 : 0.345, small),
      h * mix(1, portrait ? 0.41 : 0.411, small),
      petals * 0.044,
      small,
      -0.7 * small,
      0.24 + small * 0.31,
      0.18 + small * 2.7,
    ),
    rose: layer(
      w * mix(0.795, portrait ? 0.943 : 0.704, rose),
      h * mix(0.964, portrait ? 0.45 : 0.465, rose),
      petals * 0.066,
      rose ** 0.5,
      -0.05 + rose * 0.81,
      0.38 * Math.sin(rose * 5),
      0.68 - 0.8 * rose,
    ),
    wine: layer(
      w * mix(0.94, portrait ? 0.918 : 0.807, wine),
      h * mix(1.14, portrait ? 0.73 : 0.79, wine),
      petals * 0.103,
      wine ** 0.5,
      0.02 + 1.01 * wine,
      wine * 0.35,
      2.85 * wine,
    ),
  }
}

// Keep the same meshes across frame 06. The branch clears the title first.
export function leaveLineup(poses: Poses, p: number, { width, height, portrait }: Viewport) {
  const rise = interval(0, 0.425, p)
  const { bloom, pine, small, rose, curl, wine } = poses
  pine.y -= height * rise * 0.65
  pine.opacity = 1 - interval(0, 0.2, p)
  bloom.y -= height * rise * 0.86
  bloom.x -= width * rise * 0.19
  bloom.turn -= rise * 0.84
  bloom.width *= 1 + rise * 0.78
  bloom.opacity = 1 - interval(0.21, 0.41, p)
  small.y -= height * rise * 0.48
  rose.y -= height * rise * 0.53
  wine.y -= height * rise * 0.94
  curl.x += width * rise * (portrait ? 0.93 : 0.5)
  curl.y += height * rise * 0.48
  curl.turn += rise * 0.8
  curl.opacity = 1 - interval(0.13, 0.25, p)
  for (const petal of [small, rose, wine]) {
    petal.opacity = 1 - interval(0.18, 0.34, p)
    petal.turn += rise * 0.55
  }
}
