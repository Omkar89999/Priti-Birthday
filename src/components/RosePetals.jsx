import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const PETALS = [
  { left: '8%', delay: '0s', duration: '11s', size: 12 },
  { left: '22%', delay: '1.6s', duration: '13s', size: 16 },
  { left: '37%', delay: '0.4s', duration: '12s', size: 11 },
  { left: '51%', delay: '2.8s', duration: '14s', size: 15 },
  { left: '66%', delay: '1.1s', duration: '10.5s', size: 13 },
  { left: '79%', delay: '3.4s', duration: '12.8s', size: 17 },
  { left: '91%', delay: '0.9s', duration: '11.6s', size: 12 },
]

export default function RosePetals() {
  const reduced = usePrefersReducedMotion()
  if (reduced) return null

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {PETALS.map((petal, index) => (
        <span
          key={index}
          className="petal"
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size + 4,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
          }}
        />
      ))}
    </div>
  )
}
