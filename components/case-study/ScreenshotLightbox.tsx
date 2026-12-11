'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

/**
 * A screenshot that opens a larger image in a pop-up instead of a new tab,
 * e.g. a cropped website hero that opens the full-page screenshot. The pop-up
 * scrolls, so a very tall full-page capture can be read top to bottom.
 */
export default function ScreenshotLightbox({
  src,
  alt,
  fullSrc,
  className = '',
}: {
  src: string
  alt: string
  fullSrc: string
  className?: string
}) {
  const [open, setOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group block w-full cursor-zoom-in text-left"
        aria-label={`${alt}: open the full image`}
      >
        <Image
          src={src}
          alt={alt}
          width={900}
          height={560}
          className={`h-auto w-full rounded-2xl border border-[var(--color-ink-200)] shadow-[0_1px_0_rgba(15,15,15,0.04)] transition-opacity group-hover:opacity-90 ${className}`}
          loading="lazy"
        />
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-[2147483600] flex items-start justify-center overflow-y-auto bg-[rgba(15,15,15,0.75)] px-4 py-14 backdrop-blur-[2px] sm:py-16"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={alt}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            className="fixed right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-xl text-[var(--color-off-black)] shadow-lg transition-opacity hover:opacity-80"
            aria-label="Close"
          >
            ×
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element -- full-page captures have arbitrary heights */}
          <img
            src={fullSrc}
            alt={alt}
            className="h-auto w-full max-w-[1100px] rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      ) : null}
    </>
  )
}
