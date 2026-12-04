import { useEffect, useRef } from 'react'

const GAP = 30
const RADIUS = 190

// Interactive dot field behind the hero: a slow wave plus a ripple that pushes dots away from the pointer.
export default function HeroField() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    // Grid columns / rows with their wave terms precomputed: sin(a + t) = sin a·cos t + cos a·sin t,
    // so each frame needs only four trig calls instead of two per dot
    let cols = []
    let rows = []
    let frame = 0
    let visible = true
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 }
    let color = '#fafafa'
    const readColor = () => { color = getComputedStyle(document.documentElement).getPropertyValue('--field').trim() || '#fafafa' }

    const resize = () => {
      const box = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = box.width
      height = box.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cols = []
      rows = []
      for (let x = GAP / 2; x < width; x += GAP) cols.push([x, Math.sin(x * 0.011), Math.cos(x * 0.011)])
      for (let y = GAP / 2; y < height; y += GAP) rows.push([y, Math.cos(y * 0.013), Math.sin(y * 0.013)])
    }

    const draw = (time) => {
      mouse.x += (mouse.tx - mouse.x) * 0.12
      mouse.y += (mouse.ty - mouse.y) * 0.12
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = color
      const st = Math.sin(time * 0.0011)
      const ct = Math.cos(time * 0.0011)
      const sv = Math.sin(time * 0.0009)
      const cv = Math.cos(time * 0.0009)
      for (const [py, cy, sy] of rows) {
        const cosRow = cy * cv - sy * sv // cos(py·0.013 + t·0.0009)
        const dy = py - mouse.y
        const rowNear = Math.abs(dy) < RADIUS
        for (const [px, sx, cx] of cols) {
          const wave = (sx * ct + cx * st) * cosRow // sin(px·0.011 + t·0.0011) · cos(…)
          let x = px
          let y = py + wave * 2
          let force = 0
          const dx = px - mouse.x
          // Only dots inside the pointer's reach need the push math
          if (rowNear && Math.abs(dx) < RADIUS) {
            const dist = Math.hypot(dx, dy) || 1
            force = Math.max(0, 1 - dist / RADIUS)
            x += (dx / dist) * force * 18
            y += (dy / dist) * force * 18
          }
          const size = 1.2 + force * 2.2
          ctx.globalAlpha = Math.min(1, 0.13 + wave * 0.07 + force * 0.75)
          ctx.fillRect(x - size / 2, y - size / 2, size, size)
        }
      }
      ctx.globalAlpha = 1
    }

    // The loop runs only while the hero is on screen; off screen it stops asking for frames at all
    // While the pointer is still, the slow 2px wave is redrawn every other frame (it looks the same at that pace);
    // as soon as the pointer moves, every frame is drawn so the ripple stays fluid
    let odd = false
    const loop = (time) => {
      const settled = Math.abs(mouse.tx - mouse.x) < 0.5 && Math.abs(mouse.ty - mouse.y) < 0.5
      odd = !odd
      if (!settled || odd) draw(time)
      frame = visible ? requestAnimationFrame(loop) : 0
    }

    const onMove = (event) => {
      const box = canvas.getBoundingClientRect()
      mouse.tx = event.clientX - box.left
      mouse.ty = event.clientY - box.top
    }
    const onLeave = () => { mouse.tx = -9999; mouse.ty = -9999 }

    readColor()
    resize()
    const themeWatch = new MutationObserver(readColor)
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    const sizeWatch = new ResizeObserver(resize)
    sizeWatch.observe(canvas)
    const viewWatch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !frame && !reduced) frame = requestAnimationFrame(loop)
    })
    viewWatch.observe(canvas)

    if (reduced) {
      draw(0)
    } else {
      window.addEventListener('pointermove', onMove, { passive: true })
      document.documentElement.addEventListener('pointerleave', onLeave)
      frame = requestAnimationFrame(loop)
    }
    return () => {
      cancelAnimationFrame(frame)
      themeWatch.disconnect(); sizeWatch.disconnect(); viewWatch.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas className="hero-field" ref={ref} aria-hidden="true" />
}
