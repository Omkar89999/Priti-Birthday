import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { birthdayData } from '../data/birthdayData'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import SectionHeading from './SectionHeading'

export default function ReasonsILoveYou() {
  const { reasons } = birthdayData
  const reduced = usePrefersReducedMotion()

  return (
    <section id="reasons" className="section-pad relative" aria-labelledby="reasons-heading">
      <div className="section-wrap">
        <div id="reasons-heading">
          <SectionHeading eyebrow="With love" title={reasons.heading} intro={reasons.intro} />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {reasons.items.map((item, index) => (
            <motion.article
              key={item.title}
              className="glass min-h-[112px] rounded-3xl px-5 py-5 text-left"
              initial={reduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: (index % 4) * 0.05, duration: 0.45 }}
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blush text-deep-rose">
                  <Heart size={18} />
                </span>
                <div>
                  <p className="text-sm tracking-[0.2em] text-rose-gold uppercase">
                    Reason {index + 1}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl text-ink">{item.title}</h3>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
