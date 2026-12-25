import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const COLORS = ['#B76E79', '#A64D68', '#F8DDE5', '#E8C4B8', '#FFF9F5', '#D4A0A8']

export default function Confetti({ count = 18 }) {
  const reduced = usePrefersReducedMotion()
  if (reduced) return null

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          className="confetti-piece"
          style={{
            left: `${(index * 17 + 8) % 100}%`,
            background: COLORS[index % COLORS.length],
            animationDelay: `${(index % 9) * 0.35}s`,
            animationDuration: `${7 + (index % 5)}s`,
            width: index % 3 === 0 ? 6 : 8,
            height: index % 2 === 0 ? 12 : 8,
            borderRadius: index % 4 === 0 ? '999px' : '2px',
          }}
        />
      ))}
    </div>
  )
}
