const VIDEO_PROVIDER = 'local' as const

const videos = {
  local: {
    medium: '/2025/ritmo2025-summary-medium.mp4',
    small: '/2025/ritmo2025-summary-small.mp4',
  },
} as const

export const currentVideos = videos[VIDEO_PROVIDER]
