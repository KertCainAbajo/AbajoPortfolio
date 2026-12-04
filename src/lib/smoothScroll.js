import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { setScrollSource } from './layoutCache.js'

let lenis = null
let frame = 0
let idleFrames = 0

// Lenis only needs a frame while the page is moving. Ticking it forever (autoRaf) made the browser
// build a full frame 60–120 times a second even on a still page, which slow laptops feel as lag.
// The loop wakes on any input that can start a scroll and sleeps after a short quiet spell.
function tick(time) {
  lenis.raf(time)
  idleFrames = lenis.isScrolling ? 0 : idleFrames + 1
  frame = idleFrames < 20 ? requestAnimationFrame(tick) : 0
}
function wake() {
  idleFrames = 0
  if (!lenis || frame) return
  // Lenis eases by the time since its last frame; after a sleep that gap would make it jump straight to
  // the target, so the first frame after waking counts as no time passed.
  lenis.time = 0
  frame = requestAnimationFrame(tick)
}
const WAKE_EVENTS = ['wheel', 'touchstart', 'touchmove', 'keydown', 'pointerdown', 'click', 'scroll']

// Extra offset on top of the CSS scroll-padding/scroll-margin (which Lenis already applies): clears the fixed mobile header
const scrollOffset = () => (window.matchMedia("(max-width: 760px)").matches ? -30 : 0)

// Lenis eases wheel/trackpad scrolling and in-page "#section" links.
// Skipped for visitors who ask for reduced motion: they keep native scrolling.
export function initSmoothScroll() {
  if (lenis || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  lenis = new Lenis({
    autoRaf: false,
    lerp: 0.1,
    wheelMultiplier: 1,
    anchors: { offset: scrollOffset(), duration: 1.2 },
    // Let inner scroll areas (sidebar nav, GitHub year list, textarea) scroll natively
    allowNestedScroll: true,
  })
  setScrollSource(lenis)
  // Capture phase, so the loop is awake before Lenis handles the same wheel or touch
  WAKE_EVENTS.forEach((type) => window.addEventListener(type, wake, { capture: true, passive: true }))
  wake()
  return () => {
    WAKE_EVENTS.forEach((type) => window.removeEventListener(type, wake, { capture: true }))
    cancelAnimationFrame(frame)
    frame = 0
    lenis?.destroy()
    lenis = null
    setScrollSource(null)
  }
}

// Freeze/unfreeze page scrolling (e.g. while a dialog is open); native scrolling inside the dialog still works
export function setSmoothScrollPaused(paused) {
  if (!lenis) return
  if (paused) lenis.stop()
  else { lenis.start(); wake() }
}

// Gentle start and finish (Lenis' default curve launches at full speed and crawls to a stop)
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

// Smoothly scroll to a page position in px (falls back to native smooth scrolling without Lenis)
export function scrollToY(y, duration = 1.1) {
  if (lenis) { lenis.scrollTo(y, { duration, easing: easeInOutCubic, force: true }); wake() }
  else window.scrollTo({ top: y, behavior: 'smooth' })
}

// Smoothly scroll to a section by id (falls back to native scrolling without Lenis)
export function scrollToSection(id) {
  const target = document.getElementById(id)
  if (!target) return
  if (lenis) { lenis.scrollTo(target, { offset: scrollOffset(), duration: 1.2 }); wake() }
  else target.scrollIntoView({ behavior: 'smooth' })
}
