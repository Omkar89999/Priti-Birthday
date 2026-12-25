import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { birthdayData } from '../data/birthdayData'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import BirthdayCake from './BirthdayCake'
import Confetti from './Confetti'
import FloatingHearts from './FloatingHearts'

export default function BirthdayHero({ onExplore }) {
  const reduced = usePrefersReducedMotion()
  const { hero } = birthdayData

  return (
    <section
      id="celebration"
      className="relative flex min-h-[100svh] items-center overflow-hidden px-5 py-24"
      aria-labelledby="birthday-heading"
    >
      <Confetti />
      <FloatingHearts />
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => (
          <span
            key={i}
            className="sparkle"
            style={{
              left: `${8 + i * 9}%`,
              top: `${12 + ((i * 13) % 70)}%`,
              animationDelay: `${i * 0.25}s`,
            }}
          />
        ))}
      </div>

      <div className="section-wrap relative z-10 text-center">
        <motion.p
          className="mb-4 inline-flex items-center gap-2 text-sm tracking-[0.28em] text-rose-gold uppercase"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Sparkles size={16} />
          {hero.date}
          <Sparkles size={16} />
        </motion.p>

        <motion.h1
          id="birthday-heading"
          className="heading-xl hero-heading mx-auto max-w-4xl text-4xl sm:text-6xl md:text-7xl"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {hero.headingLines.map((line) => (
            <span key={line} className="hero-heading-line">
              {line}
            </span>
          ))}
        </motion.h1>

        <motion.p
          className="mt-5 font-serif text-2xl italic text-deep-rose sm:text-3xl"
          initial={reduced ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.7 }}
        >
          {hero.subheading}
        </motion.p>

        <motion.p
          className="mt-3 text-sm tracking-[0.22em] text-rose-gold uppercase"
          initial={reduced ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {hero.ageLine}
        </motion.p>

        <BirthdayCake />

        <motion.button
          type="button"
          className="rose-btn mt-8"
          onClick={onExplore}
          initial={reduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {hero.button}
        </motion.button>
      </div>
    </section>
  )
}
