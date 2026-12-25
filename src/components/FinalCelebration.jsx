import { motion } from 'framer-motion'
import { birthdayData } from '../data/birthdayData'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import Confetti from './Confetti'
import Fireworks from './Fireworks'
import FloatingHearts from './FloatingHearts'

export default function FinalCelebration({ onReplay }) {
  const reduced = usePrefersReducedMotion()
  const { finale } = birthdayData

  return (
    <section
      id="finale"
      className="relative flex min-h-[100svh] items-center overflow-hidden px-5 py-24"
      aria-labelledby="finale-heading"
    >
      <Fireworks />
      <Confetti count={16} />
      <FloatingHearts count={7} />

      <div className="section-wrap relative z-10 text-center">
        <motion.h2
          id="finale-heading"
          className="heading-xl glow-text mx-auto max-w-4xl text-4xl sm:text-6xl"
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {finale.heading}
        </motion.h2>
        <motion.p
          className="mx-auto mt-6 max-w-2xl font-serif text-xl italic text-deep-rose sm:text-2xl"
          initial={reduced ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {finale.message}
        </motion.p>
        <button type="button" className="rose-btn mt-10" onClick={onReplay}>
          {finale.button}
        </button>
        <p className="mt-8 text-sm tracking-[0.22em] text-rose-gold uppercase">
          For Priti, with all my love · Omkar
        </p>
      </div>
    </section>
  )
}
