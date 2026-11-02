import { useEffect, useState } from 'react'

const COUNT_MS = 2200
const EXIT_MS = 1500
const SHOTS = '/assets/projects/'
// Four columns of real project screens; each column repeats once so its scroll loops seamlessly
const COLUMNS = [
  ['crochet-home', 'pos-store', 'itso-home', 'mechanic-login'],
  ['pos-added', 'crochet-shop', 'gym-login', 'itso-about'],
  ['itso-welcome', 'mechanic-register', 'crochet-product', 'pos-delivery'],
  ['gym-login', 'pos-search', 'crochet-custom', 'itso-login'],
]
const STAGES = ['Loading projects', 'Setting up demos', 'Polishing details', 'Welcome']
const WORDS = ['Kert', 'Cain', 'Abajo']

// Rolling odometer digit
function Digit({ value }) {
  return (
    <span className="odo">
      <span className="odo-strip" style={{ transform: `translateY(${-value * 10}%)` }}>
        {Array.from({ length: 10 }, (_, d) => <span key={d}>{d}</span>)}
      </span>
    </span>
  )
}

// Intro: a tilted 3D wall of real project screens drifts behind the name while a fine line fills.
// Exit: the wall rushes toward the camera, the name lifts away and the screen splits open like a curtain.
export default function Preloader({ onReveal }) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [phase, setPhase] = useState(reduced ? 'done' : 'count')
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (reduced) { onReveal(); return undefined }
    let frame = 0
    let timer = 0
    const start = performance.now()
    const tick = (now) => {
      const t = Math.min(1, (now - start) / COUNT_MS)
      const eased = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
      setValue(Math.round(eased * 100))
      if (t < 1) { frame = requestAnimationFrame(tick); return }
      setPhase('exit')
      onReveal()
      timer = window.setTimeout(() => setPhase('done'), EXIT_MS)
    }
    frame = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(frame); window.clearTimeout(timer) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (phase === 'done') return null
  const digits = String(value).padStart(3, '0').split('').map(Number)
  const stage = STAGES[Math.min(STAGES.length - 1, Math.floor(value / 34))]
  return (
    <div className={`preloader ${phase === 'exit' ? 'is-exit' : ''}`} aria-hidden="true">
      <div className="pre-curtain pre-curtain-top" />
      <div className="pre-curtain pre-curtain-bottom" />

      <div className="pre-wall-wrap">
        <div className="pre-wall">
          {COLUMNS.map((column, c) => (
            <div className="pre-col" key={c} style={{ '--c': c }}>
              {[...column, ...column].map((shot, i) => (
                <figure className="pre-shot" key={i}><img src={`${SHOTS}${shot}.webp`} alt="" decoding="async" draggable="false" /></figure>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="pre-scrim" />

      <div className="pre-corner pre-tl"><b>KA</b><span>Portfolio<br />© 2026</span></div>
      <div className="pre-corner pre-tr"><i /> Open to work</div>

      <div className="pre-center">
        <div className="pre-avatar">
          <div className="pre-avatar-frame">
            <span className="pre-avatar-photo">
              <img src="/assets/1p-cutout.webp" alt="" decoding="async" draggable="false" />
              <i className="pre-avatar-shine" />
            </span>
          </div>
          <span className="pre-avatar-tag"><i /> Available</span>
        </div>
        <span className="pre-kicker">Web &amp; Mobile Developer · Davao City</span>
        <div className="pre-name">
          {WORDS.map((word, i) => <span className="pre-word" key={word}><span style={{ '--i': i }}>{word}</span></span>)}
        </div>
        <div className="pre-progress">
          <span className="pre-line"><i style={{ transform: `scaleX(${value / 100})` }} /></span>
          <span className="pre-stage-label" key={stage}>{stage}</span>
        </div>
      </div>

      <div className="pre-foot">
        <span className="pre-hint">Websites · Mobile apps · Systems</span>
        <span className="pre-count">{digits.map((d, i) => <Digit value={d} key={i} />)}<em>%</em></span>
      </div>
    </div>
  )
}
