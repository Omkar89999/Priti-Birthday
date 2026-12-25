import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { birthdayData } from '../data/birthdayData'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import SectionHeading from './SectionHeading'

export default function LoveLetter() {
  const { letter } = birthdayData
  const reduced = usePrefersReducedMotion()
  const [open, setOpen] = useState(false)

  const revealLetter = () => {
    setOpen(true)
    window.setTimeout(() => {
      document.getElementById('love-letter-paper')?.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        block: 'center',
      })
    }, 80)
  }

  return (
    <section id="letter" className="section-pad relative" aria-labelledby="letter-heading">
      <div className="section-wrap">
        <div id="letter-heading">
          <SectionHeading
            eyebrow="From Omkar"
            title={letter.heading}
            intro={open ? 'Your letter is open.' : letter.hint}
          />
        </div>

        <div className="mx-auto flex max-w-2xl flex-col items-center">
          <button
            type="button"
            className="envelope relative w-full max-w-md"
            onClick={revealLetter}
            aria-expanded={open}
            aria-controls="love-letter-paper"
            aria-label="Open the letter envelope"
          >
            <div className="relative mx-auto h-52 w-full max-w-sm sm:h-60">
              <div className="absolute inset-x-0 bottom-0 h-[78%] rounded-b-xl rounded-t-md bg-gradient-to-b from-[#e8b7be] to-[#b76e79] shadow-[0_18px_40px_rgba(166,77,104,0.22)]" />
              <motion.div
                className="envelope-flap absolute inset-x-0 top-[18%] z-20 h-[42%] origin-top"
                animate={{ rotateX: open ? 180 : 0, opacity: open ? 0 : 1 }}
                transition={{ duration: reduced ? 0 : 0.7 }}
                style={{
                  background: 'linear-gradient(180deg, #f8dde5, #c9848d)',
                  clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
                }}
              />
              <div className="absolute inset-x-8 bottom-8 z-10 rounded-md bg-ivory/90 px-4 py-3 text-center shadow">
                <Heart className="mx-auto mb-1 text-deep-rose" size={18} fill="currentColor" />
                <p className="font-serif text-lg text-deep-rose">For Priti</p>
              </div>
            </div>
          </button>

          {!open ? (
            <button type="button" className="rose-btn mt-6" onClick={revealLetter}>
              Open Your Letter
            </button>
          ) : null}

          <AnimatePresence>
            {open ? (
              <motion.article
                id="love-letter-paper"
                className="glass relative mt-8 w-full rounded-3xl px-6 py-8 sm:px-10"
                initial={reduced ? false : { opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.55 }}
              >
                <p className="whitespace-pre-wrap font-serif text-lg leading-8 text-ink sm:text-xl">
                  {letter.body}
                </p>
              </motion.article>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
