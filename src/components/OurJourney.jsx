import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { birthdayData } from '../data/birthdayData'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import SectionHeading from './SectionHeading'

export default function OurJourney() {
  const { journey } = birthdayData
  const reduced = usePrefersReducedMotion()

  return (
    <section id="journey" className="section-pad relative" aria-labelledby="journey-heading">
      <div className="section-wrap">
        <div id="journey-heading">
          <SectionHeading eyebrow="Our Journey" title={journey.heading} intro={journey.intro} />
        </div>

        <ol className="relative mx-auto max-w-2xl border-l border-rose-gold/40 pl-8">
          {journey.entries.map((entry, index) => (
            <motion.li
              key={entry.id}
              className="relative mb-10 last:mb-0"
              initial={reduced ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <span className="absolute -left-[2.55rem] flex h-8 w-8 items-center justify-center rounded-full bg-ivory text-deep-rose shadow-[0_0_0_4px_#f8dde5]">
                <Heart size={14} fill="currentColor" />
              </span>
              <article className="glass rounded-3xl px-5 py-5">
                {entry.placeholder ? (
                  <p className="mb-2 inline-flex rounded-full bg-blush px-3 py-1 text-xs tracking-[0.16em] text-deep-rose uppercase">
                    Editable placeholder
                  </p>
                ) : null}
                <p className="text-sm text-rose-gold">{entry.date}</p>
                <h3 className="mt-1 font-serif text-2xl">{entry.title}</h3>
                <p className="mt-2 text-ink/80">{entry.text}</p>
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
