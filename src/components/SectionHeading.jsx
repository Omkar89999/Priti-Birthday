import { motion } from 'framer-motion'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export default function SectionHeading({ eyebrow, title, intro }) {
  const reduced = usePrefersReducedMotion()

  return (
    <motion.header
      className="mx-auto mb-10 max-w-3xl text-center"
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      {eyebrow ? (
        <p className="mb-3 text-sm tracking-[0.28em] text-rose-gold uppercase">{eyebrow}</p>
      ) : null}
      <h2 className="heading-xl text-3xl sm:text-4xl md:text-5xl">{title}</h2>
      {intro ? <p className="mt-4 text-base text-ink/80 sm:text-lg">{intro}</p> : null}
    </motion.header>
  )
}
