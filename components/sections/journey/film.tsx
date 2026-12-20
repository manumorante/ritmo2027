'use client'

import { type ReactNode, useCallback, useState } from 'react'
import { createPortal } from 'react-dom'
import { currentVideos } from '@/config/videos'

// The dialog mounts on demand, outside the pinned stage, so the video only loads when requested.
export default function Film({
  children,
  closeLabel,
}: {
  children: ReactNode
  closeLabel: string
}) {
  const [open, setOpen] = useState(false)
  const show = useCallback((dialog: HTMLDialogElement | null) => {
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return (
    <>
      <button type="button" className="watch" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <span className="play">
          <svg viewBox="0 0 12 14" aria-hidden="true">
            <path d="M1 0L12 7L1 14Z" fill="currentColor" stroke="none" />
          </svg>
        </span>
        {children}
      </button>
      {open &&
        createPortal(
          // biome-ignore lint/a11y/useKeyWithClickEvents: Escape already closes a modal dialog.
          <dialog
            className="film"
            ref={show}
            aria-label="Aftermovie 2025"
            onClose={() => setOpen(false)}
            onClick={(event) => {
              if (event.target === event.currentTarget) event.currentTarget.close()
            }}>
            <form method="dialog">
              <strong>RIT/MO · 2025 · 00:09</strong>
              <button className="close" aria-label={closeLabel} type="submit">
                ×
              </button>
            </form>
            <video src={currentVideos.small} playsInline controls muted loop autoPlay />
          </dialog>,
          document.body,
        )}
    </>
  )
}
