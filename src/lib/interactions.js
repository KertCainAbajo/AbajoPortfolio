// Page-wide micro-interactions:
// - `.reveal` elements fade up once they scroll into view (stagger with the --d custom property)
// - `.card` elements get a soft spotlight that follows the pointer (--mx / --my)
export function initInteractions() {
  const root = document.documentElement
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const targets = () => document.querySelectorAll('.reveal:not(.is-visible)')

  let observer = null
  if (reduced || !('IntersectionObserver' in window)) {
    targets().forEach((el) => el.classList.add('is-visible'))
  } else {
    root.classList.add('reveal-ready')
    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      })
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })
    targets().forEach((el) => observer.observe(el))
  }

  // Spotlight position, at most once per frame. The card is measured in the pointer event (start of a frame,
  // where reading layout is free) and written in the frame callback, so the two never force an extra restyle.
  let pending = null
  let queued = false
  const applySpot = () => {
    queued = false
    if (!pending) return
    const { card, x, y } = pending
    card.style.setProperty('--mx', `${x}px`)
    card.style.setProperty('--my', `${y}px`)
  }
  const onPointer = (event) => {
    const card = event.target.closest?.('.card')
    if (!card) return
    const box = card.getBoundingClientRect()
    pending = { card, x: Math.round(event.clientX - box.left), y: Math.round(event.clientY - box.top) }
    if (!queued) { queued = true; requestAnimationFrame(applySpot) }
  }
  window.addEventListener('pointermove', onPointer, { passive: true })

  return () => {
    observer?.disconnect()
    root.classList.remove('reveal-ready')
    window.removeEventListener('pointermove', onPointer)
  }
}
