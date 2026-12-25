import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export default function Fireworks() {
  const canvasRef = useRef(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) return undefined
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    let frame = 0
    let running = true
    const particles = []
    const colors = ['#F8DDE5', '#B76E79', '#A64D68', '#FFF9F5', '#E8C4B8']

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }

    const burst = (x, y) => {
      const count = 22
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count
        const speed = 1.4 + Math.random() * 2.2
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          color: colors[i % colors.length],
        })
      }
    }

    const tick = () => {
      if (!running) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      if (Math.random() < 0.035) {
        burst(Math.random() * canvas.width, 40 + Math.random() * canvas.height * 0.4)
      }
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.02
        p.life -= 0.016
        ctx.globalAlpha = Math.max(p.life, 0)
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, 2.1, 0, Math.PI * 2)
        ctx.fill()
        if (p.life <= 0) particles.splice(i, 1)
      }
      ctx.globalAlpha = 1
      frame = window.requestAnimationFrame(tick)
    }

    resize()
    window.addEventListener('resize', resize)
    frame = window.requestAnimationFrame(tick)

    return () => {
      running = false
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [reduced])

  if (reduced) return null

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  )
}
