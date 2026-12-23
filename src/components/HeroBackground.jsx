import { useEffect, useRef } from 'react'

const COLORS = ['139,92,246', '236,72,153', '34,211,238']
const rand = (min, max) => min + Math.random() * (max - min)

// Drifting "cells" that gather and recycle small particles, a nod to autophagy.
function CellField() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    let w = 0, h = 0, cells = [], dots = [], frame = 0, visible = true
    const pointer = { x: -999, y: -999 }

    const dot = () => ({ x: rand(0, w), y: rand(0, h), vx: rand(-0.25, 0.25), vy: rand(-0.25, 0.25), r: rand(1, 2.6), c: COLORS[Math.floor(rand(0, 3))] })
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cells = Array.from({ length: w < 640 ? 5 : 11 }, (_, i) => {
        // Start cells towards the sides so the headline stays clear.
        const x = i % 2 ? rand(0, w * 0.28) : rand(w * 0.72, w)
        return { x, y: rand(0, h), vx: rand(-0.18, 0.18), vy: rand(-0.18, 0.18), r: rand(18, w < 640 ? 34 : 56), c: COLORS[i % 3], phase: rand(0, 6.28) }
      })
      dots = Array.from({ length: Math.min(90, Math.round((w * h) / 12000)) }, dot)
      draw(0)
    }

    const move = (p) => {
      p.x += p.vx
      p.y += p.vy
      const m = p.r + 10
      if (p.x < -m) p.x = w + m
      if (p.x > w + m) p.x = -m
      if (p.y < -m) p.y = h + m
      if (p.y > h + m) p.y = -m
    }

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h)
      for (const [i, d] of dots.entries()) {
        for (let j = i + 1; j < dots.length; j++) {
          const e = dots[j]
          const gap = Math.hypot(d.x - e.x, d.y - e.y)
          if (gap > 90) continue
          ctx.strokeStyle = `rgba(${d.c},${0.16 * (1 - gap / 90)})`
          ctx.beginPath()
          ctx.moveTo(d.x, d.y)
          ctx.lineTo(e.x, e.y)
          ctx.stroke()
        }
        ctx.fillStyle = `rgba(${d.c},0.6)`
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, 6.29)
        ctx.fill()
      }
      for (const c of cells) {
        const r = c.r * (1 + 0.06 * Math.sin(t / 900 + c.phase))
        const fill = ctx.createRadialGradient(c.x - r / 3, c.y - r / 3, r / 8, c.x, c.y, r)
        fill.addColorStop(0, `rgba(${c.c},0.04)`)
        fill.addColorStop(1, `rgba(${c.c},0.2)`)
        ctx.fillStyle = fill
        ctx.strokeStyle = `rgba(${c.c},0.45)`
        ctx.lineWidth = 1.5
        ctx.beginPath()
        // A slightly wobbly membrane.
        for (let a = 0; a <= 6.3; a += 0.2) {
          const k = r * (1 + 0.05 * Math.sin(a * 3 + t / 700 + c.phase))
          ctx.lineTo(c.x + Math.cos(a) * k, c.y + Math.sin(a) * k)
        }
        ctx.closePath()
        ctx.fill()
        ctx.stroke()
        ctx.lineWidth = 1
        ctx.fillStyle = `rgba(${c.c},0.35)`
        ctx.beginPath()
        ctx.arc(c.x + Math.cos(t / 2000 + c.phase) * r * 0.3, c.y + Math.sin(t / 2000 + c.phase) * r * 0.3, r * 0.18, 0, 6.29)
        ctx.fill()
      }
    }

    const tick = (t) => {
      for (const c of cells) move(c)
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i]
        move(d)
        // Nearby cells, and the pointer, draw particles in.
        for (const c of [...cells, { x: pointer.x, y: pointer.y, r: 24 }]) {
          const dx = c.x - d.x, dy = c.y - d.y
          const gap = Math.hypot(dx, dy)
          if (gap > c.r * 3) continue
          if (gap < c.r * 0.5) { dots[i] = dot(); break }
          d.x += (dx / gap) * 0.35
          d.y += (dy / gap) * 0.35
        }
      }
      draw(t)
      frame = requestAnimationFrame(tick)
    }

    const run = () => {
      cancelAnimationFrame(frame)
      if (visible && !still.matches) frame = requestAnimationFrame(tick)
    }
    const onPointer = (e) => {
      const box = canvas.getBoundingClientRect()
      pointer.x = e.clientX - box.left
      pointer.y = e.clientY - box.top
    }
    const sizes = new ResizeObserver(resize)
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run() })
    sizes.observe(canvas)
    seen.observe(canvas)
    still.addEventListener('change', run)
    window.addEventListener('pointermove', onPointer, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      seen.disconnect()
      still.removeEventListener('change', run)
      window.removeEventListener('pointermove', onPointer)
    }
  }, [])

  return <canvas ref={ref} className="absolute inset-0 size-full" />
}

export default function HeroBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="hero-grid absolute inset-0" />
      <div className="absolute -top-40 left-[5%] size-[30rem] animate-aurora rounded-full bg-violet-500/25 blur-3xl" />
      <div className="absolute -top-20 right-[0%] size-[26rem] animate-aurora rounded-full bg-pink-500/20 blur-3xl [animation-delay:-6s]" />
      <div className="absolute top-60 left-[35%] size-[24rem] animate-aurora rounded-full bg-cyan-400/15 blur-3xl [animation-delay:-11s]" />
      <CellField />
      {/* Calms the centre so text stays readable, and fades into the page below. */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_40%_at_50%_40%,var(--hero-veil),transparent)]" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-[#faf9fc] to-transparent dark:from-[#0a0612]" />
    </div>
  )
}
