import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { birthdayData } from '../data/birthdayData'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import RosePetals from './RosePetals'
import FloralDecor from './FloralDecor'

export default function WelcomeScreen({ onOpen }) {
  const reduced = usePrefersReducedMotion()
  const { welcome, siteTitle, siteSubtitle } = birthdayData

  return (
    <motion.section
      className="fixed inset-0 z-50 flex min-h-[100svh] items-center justify-center overflow-hidden px-5 py-16"
      style={{
        background:
          'radial-gradient(circle at 50% 20%, #ffffff 0%, #fceef2 42%, #f8dde5 100%)',
      }}
      initial={{ opacity: 1 }}
      exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.7 }}
      aria-label="Welcome"
    >
      <RosePetals />
      <FloralDecor className="left-[-28px] top-8 h-28 w-28 sm:left-8 sm:h-36 sm:w-36" />
      <FloralDecor className="bottom-6 right-[-24px] h-28 w-28 rotate-180 sm:right-8 sm:h-36 sm:w-36" />

      <div className="relative z-10 mx-auto max-w-xl text-center">
        <p className="mb-6 text-xs tracking-[0.32em] text-rose-gold uppercase">{siteTitle}</p>

        <motion.div
          className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-white/70 shadow-[0_0_40px_rgba(183,110,121,0.35)]"
          initial={reduced ? false : { scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <Heart className="glow-heart text-deep-rose" size={48} fill="currentColor" />
        </motion.div>

        <motion.h1
          className="heading-xl glow-text text-4xl sm:text-6xl"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7 }}
        >
          {welcome.greeting}
        </motion.h1>

        <motion.p
          className="mx-auto mt-5 max-w-md text-lg text-ink/80 sm:text-xl"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          {welcome.line}
        </motion.p>

        <p className="mt-3 font-serif text-lg italic text-rose-gold">{siteSubtitle}</p>

        <motion.button
          type="button"
          className="rose-btn mt-10 min-w-[220px]"
          onClick={onOpen}
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6 }}
        >
          {welcome.button}
        </motion.button>
      </div>
    </motion.section>
  )
}
