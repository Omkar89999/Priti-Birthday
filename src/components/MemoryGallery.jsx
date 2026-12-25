import { useState } from 'react'
import { motion } from 'framer-motion'
import { birthdayData } from '../data/birthdayData'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import Lightbox from './Lightbox'
import PhotoFrame from './PhotoFrame'
import SectionHeading from './SectionHeading'
import FloralDecor from './FloralDecor'

const ROTATIONS = [-4, 3, -2, 3.5, -3, 2.2, -2.8, 1.6, -3.2, 2.6, -1.8]

export default function MemoryGallery() {
  const { gallery } = birthdayData
  const reduced = usePrefersReducedMotion()
  const [active, setActive] = useState(null)

  const close = () => setActive(null)
  const prev = () =>
    setActive((current) => (current === null ? 0 : (current + gallery.photos.length - 1) % gallery.photos.length))
  const next = () =>
    setActive((current) => (current === null ? 0 : (current + 1) % gallery.photos.length))

  return (
    <section id="memories" className="section-pad relative overflow-hidden" aria-labelledby="memories-heading">
      <FloralDecor className="right-0 top-10 hidden h-32 w-32 md:block" />
      <div className="section-wrap">
        <div id="memories-heading">
          <SectionHeading eyebrow="Our Beautiful Memories" title={gallery.heading} intro={gallery.intro} />
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {gallery.photos.map((photo, index) => {
            const tilt = ROTATIONS[index % ROTATIONS.length]
            return (
              <motion.button
                key={photo.src}
                type="button"
                className="polaroid w-full max-w-sm text-left sm:w-[calc(50%-1rem)] lg:w-[calc((100%-4rem)/3)]"
                onClick={() => setActive(index)}
                initial={reduced ? false : { opacity: 0, y: 64, scale: 0.84, rotate: tilt * 2.4 }}
                whileInView={{ opacity: 1, y: 0, scale: 1, rotate: reduced ? 0 : tilt }}
                whileHover={reduced ? undefined : { y: -12, rotate: 0, scale: 1.04 }}
                whileTap={reduced ? undefined : { scale: 0.98 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  type: 'spring',
                  stiffness: 130,
                  damping: 16,
                  delay: reduced ? 0 : (index % 3) * 0.1,
                }}
                aria-label={`Open photograph: ${photo.caption}`}
              >
                <div className="aspect-[4/5] overflow-hidden bg-soft-pink">
                  <PhotoFrame
                    src={photo.src}
                    alt={photo.alt}
                    objectPosition={photo.objectPosition}
                    className="gallery-photo"
                  />
                </div>
                <span className="mt-3 block px-1 text-center font-serif text-lg text-ink">
                  {photo.caption}
                </span>
              </motion.button>
            )
          })}
        </div>
      </div>

      <Lightbox
        photos={gallery.photos}
        index={active}
        onClose={close}
        onPrev={prev}
        onNext={next}
      />
    </section>
  )
}
