import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import PhotoFrame from './PhotoFrame'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export default function Lightbox({ photos, index, onClose, onPrev, onNext }) {
  const reduced = usePrefersReducedMotion()
  const photo = photos[index]
  const open = index !== null && photo
  const [direction, setDirection] = useState(0)

  useEffect(() => {
    if (!open) return undefined

    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') {
        setDirection(-1)
        onPrev()
      }
      if (event.key === 'ArrowRight') {
        setDirection(1)
        onNext()
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose, onPrev, onNext])

  const goPrev = () => {
    setDirection(-1)
    onPrev()
  }

  const goNext = () => {
    setDirection(1)
    onNext()
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#563c48]/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={photo.caption}
          onClick={onClose}
        >
          <motion.figure
            className="relative w-full max-w-3xl"
            initial={reduced ? false : { scale: 0.94, opacity: 0, y: 18 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { scale: 0.96, opacity: 0, y: 10 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="absolute -top-2 right-0 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-ivory text-deep-rose shadow-lg sm:-right-2"
              onClick={onClose}
              aria-label="Close photograph"
            >
              <X size={22} />
            </button>

            <div className="overflow-hidden rounded-2xl border border-rose-gold/40 bg-ivory p-3 shadow-2xl">
              <div className="relative max-h-[70svh] overflow-hidden rounded-xl bg-soft-pink">
                <motion.div
                  key={photo.src}
                  className="max-h-[70svh]"
                  initial={reduced ? false : { opacity: 0, x: direction === 0 ? 0 : direction > 0 ? 36 : -36 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.24, ease: 'easeOut' }}
                >
                  <PhotoFrame
                    src={photo.src}
                    alt={photo.alt}
                    fit="contain"
                    className="max-h-[70svh]"
                  />
                </motion.div>
              </div>
              <figcaption className="px-2 py-4 text-center font-serif text-xl text-ink">
                {photo.caption}
              </figcaption>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                className="flex h-12 min-w-12 items-center justify-center rounded-full bg-ivory px-4 text-deep-rose shadow"
                onClick={goPrev}
                aria-label="Previous photograph"
              >
                <ChevronLeft />
              </button>
              <p className="text-sm text-ivory">
                {index + 1} / {photos.length}
              </p>
              <button
                type="button"
                className="flex h-12 min-w-12 items-center justify-center rounded-full bg-ivory px-4 text-deep-rose shadow"
                onClick={goNext}
                aria-label="Next photograph"
              >
                <ChevronRight />
              </button>
            </div>
          </motion.figure>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
