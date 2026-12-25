import { Heart } from 'lucide-react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const HEARTS = [
  { left: '6%', size: 14, delay: '0s', duration: '14s' },
  { left: '18%', size: 10, delay: '2.4s', duration: '16s' },
  { left: '31%', size: 16, delay: '1.1s', duration: '13s' },
  { left: '47%', size: 12, delay: '3.6s', duration: '17s' },
  { left: '62%', size: 18, delay: '0.8s', duration: '15s' },
  { left: '74%', size: 11, delay: '4.2s', duration: '18s' },
  { left: '86%', size: 15, delay: '1.8s', duration: '14.5s' },
  { left: '93%', size: 9, delay: '5s', duration: '16.5s' },
]

export default function FloatingHearts({ count = 8 }) {
  const reduced = usePrefersReducedMotion()
  if (reduced) return null

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {HEARTS.slice(0, count).map((heart, index) => (
        <Heart
          key={index}
          className="heart-float"
          size={heart.size}
          fill="currentColor"
          style={{
            left: heart.left,
            bottom: '-8%',
            animationDelay: heart.delay,
            animationDuration: heart.duration,
          }}
        />
      ))}
    </div>
  )
}
