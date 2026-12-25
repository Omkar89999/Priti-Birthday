import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { birthdayData } from '../data/birthdayData'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import SectionHeading from './SectionHeading'

export default function SpecialSurprise() {
  const { surprise } = birthdayData
  const reduced = usePrefersReducedMotion()
  const [open, setOpen] = useState(false)

  return (
    <section id="surprise" className="section-pad relative overflow-hidden" aria-labelledby="surprise-heading">
      <div className="section-wrap text-center">
        <div id="surprise-heading">
          <SectionHeading eyebrow="A Special Surprise" title={surprise.teaser} intro={surprise.hint} />
        </div>

        <button
          type="button"
          className="envelope mx-auto block w-full max-w-sm"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="surprise-message"
        >
            <div className="relative mx-auto h-56 w-full">
            <div className="absolute inset-x-4 bottom-0 h-[72%] rounded-2xl bg-gradient-to-br from-[#e7c2b4] via-[#b76e79] to-[#a64d68] shadow-[0_20px_40px_rgba(166,77,104,0.28)]" />
            <motion.div
              className="envelope-flap absolute inset-x-4 top-[18%] z-20 h-[40%]"
              animate={{ rotateX: open ? 180 : 0, opacity: open ? 0 : 1 }}
              transition={{ duration: reduced ? 0 : 0.75 }}
              style={{
                background: 'linear-gradient(180deg, #f3d2c8, #c9848d)',
                clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
              }}
            />
            <div className="absolute inset-x-0 bottom-10 z-10 text-center text-ivory">
              <Heart className="mx-auto" fill="currentColor" />
              <p className="mt-2 font-serif text-xl">Open me</p>
            </div>
          </div>
        </button>

        <AnimatePresence>
          {open ? (
            <motion.div
              id="surprise-message"
              className="mx-auto mt-10 max-w-xl"
              initial={reduced ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                className="mx-auto mb-6 flex h-24 w-24 items-center justify-center"
                initial={reduced ? false : { scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.15, type: 'spring', stiffness: 160, damping: 12 }}
              >
                <Heart className="glow-heart text-deep-rose" size={84} fill="currentColor" />
              </motion.div>
              <div className="glass rounded-3xl px-6 py-8">
                <p className="whitespace-pre-wrap font-serif text-xl leading-8 text-ink sm:text-2xl">
                  {surprise.message}
                </p>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  )
}
