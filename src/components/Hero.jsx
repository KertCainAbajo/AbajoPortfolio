import { Component, Fragment, Suspense, lazy, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, GraduationCap, MapPin, Send, Sparkles } from 'lucide-react'
import { siLaravel, siMysql, siPhp, siReact, siTailwindcss, siTypescript } from 'simple-icons'
import PortraitStage from './PortraitStage.jsx'
import HeroField from './HeroField.jsx'
import AskMe from './AskMe.jsx'
import { useCurrentTheme } from '../hooks/useTheme.js'

// The 3D scene is a separate download, only fetched on desktop with motion allowed
const HeroScene = lazy(() => import('./HeroScene.jsx'))

const TECH = [['React', siReact], ['TypeScript', siTypescript], ['PHP', siPhp], ['Laravel', siLaravel], ['Tailwind', siTailwindcss], ['MySQL', siMysql]]
const NAME = ['Kert', 'Cain', 'Arvie', 'P.', 'Abajo']

// Flat comic drawing of the same "</>" for phones, reduced motion, or when 3D can't start
function SceneFallback() {
  return (
    <svg className="hx-scene hx-scene-flat" viewBox="0 0 300 160" aria-hidden="true">
      <g strokeLinejoin="round" strokeWidth="5">
        <path d="M95 30 L35 80 L95 130 L110 114 L68 80 L110 46 Z" fill="#7FB8F0" />
        <path d="M168 18 L186 22 L132 142 L114 138 Z" fill="#F28AB2" />
        <path d="M205 30 L265 80 L205 130 L190 114 L232 80 L190 46 Z" fill="#F5C842" />
      </g>
    </svg>
  )
}

class SceneBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? <SceneFallback /> : this.props.children }
}

export default function Hero({ projects }) {
  const theme = useCurrentTheme()
  const askInput = useRef(null)
  const [use3D] = useState(() => typeof window !== 'undefined'
    && window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)').matches
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const ink = theme === 'dark' ? '#F4EFE3' : '#1b1b1f'

  const openAsk = () => {
    const input = askInput.current
    if (!input) return
    input.scrollIntoView({ block: 'center', behavior: 'smooth' })
    window.setTimeout(() => input.focus({ preventScroll: true }), 350)
  }

  return (
    <>
      <header className="hx-top">
        <a className="hx-logo" href="#top" aria-label="Kert Cain Abajo, back to top"><b>KCA</b><span>Portfolio <i>/</i> 2026</span></a>
        <span className="hx-open"><i aria-hidden="true" /> Open to work</span>
      </header>

      <section id="about" className="hero-section hx" aria-labelledby="hx-name">
        <HeroField />
        <span className="hx-halftone" aria-hidden="true" />

        <div className="hx-copy">
          <span className="hx-badge hx-pop reveal" style={{ '--d': '100ms' }}><GraduationCap size={15} /> IT Graduate <i>·</i> Web &amp; Mobile Developer</span>
          <p className="hx-hello reveal" style={{ '--d': '160ms' }}>Hi, I’m
            <svg className="hx-squiggle" viewBox="0 0 70 18" aria-hidden="true"><path d="M2 12 C 9 2, 14 2, 18 10 S 27 18, 32 9 S 42 1, 47 9 S 57 17, 68 6" /></svg>
          </p>
          <h1 id="hx-name" className="hx-name reveal" aria-label="Kert Cain Arvie P. Abajo">
            {NAME.map((word, i) => (
              <Fragment key={word}>
                <span className="hx-word" style={{ '--i': i }} aria-hidden="true">{word === 'Abajo' ? <mark>{word}</mark> : word}</span>
                {i === 1 && <br />}
              </Fragment>
            ))}
          </h1>
          <p className="hx-tagline reveal" style={{ '--d': '520ms' }}>Build <i>✦</i> Innovate <i>✦</i> Deliver</p>
          <p className="hx-desc reveal" style={{ '--d': '600ms' }}>I build websites and mobile apps that make everyday tasks easier, like booking a service, tracking a request, or checking in at the gym.</p>
          <div className="hx-actions reveal" style={{ '--d': '680ms' }}>
            <a className="hx-btn hx-btn-yellow" href="#projects"><ArrowRight size={17} /> Explore my work</a>
            <a className="hx-btn hx-btn-dark" href="#contact"><Send size={16} /> Let’s connect</a>
            <button type="button" className="hx-btn hx-btn-pink" onClick={openAsk}><Sparkles size={16} /> Ask my AI</button>
          </div>
          <div className="reveal" style={{ '--d': '760ms' }}>
            <AskMe projects={projects} inputRef={askInput} />
          </div>
        </div>

        <div className="hx-visual">
          <span className="hx-speed" aria-hidden="true" />
          <span className="hx-ring" aria-hidden="true" />
          {use3D
            ? <SceneBoundary><Suspense fallback={<SceneFallback />}><HeroScene ink={ink} /></Suspense></SceneBoundary>
            : <SceneFallback />}

          <div className="hx-panel-wrap reveal" style={{ '--d': '250ms' }} data-tilt="8">
            <span className="hx-layer" aria-hidden="true" />
            <figure className="hx-panel">
              <div className="portrait-art" aria-label="Portrait of Kert Cain Arvie P. Abajo" role="img">
                <PortraitStage>
                  <div className="portrait-speedlines" />
                  <img className="portrait-photo portrait-base" src="/assets/1p-cutout.webp" alt="Kert Cain Arvie P. Abajo" onError={(event) => { event.currentTarget.style.display = 'none' }} />
                  <img className="portrait-photo portrait-base-head" src="/assets/1p-cutout.webp" alt="" aria-hidden="true" onError={(event) => { event.currentTarget.style.display = 'none' }} />
                </PortraitStage>
              </div>
              <span className="hx-panel-dots" aria-hidden="true" />
              <figcaption className="hx-label"><span>Information Technology</span><i aria-hidden="true">·</i><span><MapPin size={13} aria-hidden="true" /> Davao City, PH</span></figcaption>
            </figure>
            <span className="hx-sticker hx-code" aria-hidden="true"><b>&lt;/&gt;</b>Code today.<br />Build tomorrow.</span>
            <span className="hx-sticker hx-kca" aria-hidden="true"><b>KCA</b>Developer<br />Problem solver<br />Builder</span>
          </div>

          <ul className="hx-tech" aria-label="Main tools">
            {TECH.map(([name, icon], i) => (
              <li key={name} className={`hx-chip t${i}`} style={{ '--brand': `#${icon.hex}`, '--k': i }}>
                <span><svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon.path} /></svg>{name}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hx-foot">
          <a className="hx-scroll" href="#education"><span className="hx-mouse" aria-hidden="true"><i /></span> Scroll down <ArrowDown size={14} aria-hidden="true" /></a>
          <span className="hx-motto">Dream <i>✦</i> Develop <i>✦</i> Deliver</span>
          <span className="hx-loc"><MapPin size={14} aria-hidden="true" /> Davao City, PH</span>
        </div>
      </section>
    </>
  )
}
