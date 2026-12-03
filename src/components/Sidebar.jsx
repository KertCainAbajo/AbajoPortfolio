import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import ThemeSwitch from './ThemeSwitch.jsx'
import { scrollToSection } from '../lib/smoothScroll.js'
import { docTop, getScrollY, onLayoutChange } from '../lib/layoutCache.js'
import { Menu, X, ChevronsLeft, ChevronsRight, Github, Mail, MapPin, House, UserRound, Layers3, Zap, Award, FolderKanban, Lightbulb, Cpu, Activity, Send } from 'lucide-react'

const groups = [
  { label: 'Profile', links: [['about', 'Intro', House], ['education', 'About Me', UserRound]] },
  { label: 'Work', links: [['stack', 'Stack', Layers3], ['skills', 'Skills', Zap], ['leadership', 'Leadership', Award], ['projects', 'Projects', FolderKanban]] },
  { label: 'More', links: [['interests', 'Interests', Lightbulb], ['technologies', 'Technologies', Cpu], ['contributions', 'Activity', Activity]] },
  { label: 'Connect', links: [['contact', 'Contact', Send]] },
]
const links = groups.flatMap((group) => group.links)
const GITHUB_URL = 'https://github.com/KertCainAbajo'

export default function Sidebar() {
  const [active, setActive] = useState('about')
  const [open, setOpen] = useState(false)
  const [compact, setCompact] = useState(() => {
    try { return window.localStorage.getItem('sidebar-compact') === '1' } catch { return false }
  })
  const navRef = useRef(null)
  const progressRef = useRef(null)
  const [indicator, setIndicator] = useState({ top: 0, height: 0 })
  const activeId = links.some(([id]) => id === active) ? active : links[0][0]

  // Main content reads --side from the root, so the collapsed width is mirrored there.
  useEffect(() => {
    document.documentElement.classList.toggle('sidebar-collapsed', compact)
    try { window.localStorage.setItem('sidebar-compact', compact ? '1' : '0') } catch { /* storage unavailable */ }
  }, [compact])

  useEffect(() => {
    let frame = 0
    // Section positions are cached (refreshed on layout changes) so scrolling never forces a layout
    let sections = []
    const updateActiveSection = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        const marker = getScrollY() + window.innerHeight * 0.38
        let current = sections[0]
        for (const section of sections) if (section.top <= marker) current = section
        if (!current) return
        setActive((previous) => previous === current.id ? previous : current.id)
        // How far through the active section the reader is (fills the bar inside the active pill).
        // Written on the bar itself, not the nav, so only the bar restyles each frame.
        const bar = progressRef.current
        const value = Math.min(1, Math.max(0, (marker - current.top) / current.height)).toFixed(3)
        if (bar && bar.dataset.p !== value) { bar.dataset.p = value; bar.style.setProperty('--progress', value) }
      })
    }
    const stopMeasuring = onLayoutChange(() => {
      sections = links.map(([id]) => document.getElementById(id)).filter(Boolean).map((el) => ({ id: el.id, top: docTop(el), height: el.offsetHeight }))
      updateActiveSection()
    })
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    return () => {
      window.cancelAnimationFrame(frame)
      stopMeasuring()
      window.removeEventListener('scroll', updateActiveSection)
    }
  }, [])

  // Slide the rail marker to the active link; re-measure when the layout changes width.
  useLayoutEffect(() => {
    const measure = () => {
      const link = navRef.current?.querySelector(`[data-id="${activeId}"]`)
      if (link) setIndicator({ top: link.offsetTop, height: link.offsetHeight })
    }
    // On short screens the link list scrolls: keep the active link fully in view (scrolls the list only, never the page)
    const reveal = () => {
      const nav = navRef.current
      const link = nav?.querySelector(`[data-id="${activeId}"]`)
      if (!nav || !link || nav.scrollHeight <= nav.clientHeight) return
      const pad = 18
      const top = link.offsetTop - pad
      const bottom = link.offsetTop + link.offsetHeight + pad
      if (top < nav.scrollTop) nav.scrollTo({ top, behavior: 'smooth' })
      else if (bottom > nav.scrollTop + nav.clientHeight) nav.scrollTo({ top: bottom - nav.clientHeight, behavior: 'smooth' })
    }
    measure()
    reveal()
    const timer = window.setTimeout(measure, 320)
    window.addEventListener('resize', measure)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('resize', measure)
    }
  }, [activeId, compact, open])

  const navigate = (id) => {
    setActive(id)
    setOpen(false)
    scrollToSection(id)
  }

  let counter = 0
  return (
    <>
      <header className="mobile-header">
        <a className="brand" href="#top" onClick={() => setOpen(false)}><span className="brand-mark">KA</span><span className="brand-copy"><strong>Kert Cain Abajo</strong><small>Web &amp; Mobile Developer</small></span></a>
        <button className="mobile-menu-button" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X size={20} /> : <Menu size={20} />}</button>
      </header>
      {open && <button aria-label="Close navigation overlay" className="nav-scrim" onClick={() => setOpen(false)} />}
      <aside className={`sidebar ${compact ? 'sidebar-compact' : ''} ${open ? 'sidebar-open' : ''}`}>
        <a className="brand desktop-brand" href="#top" onClick={() => navigate('about')}>
          <span className="brand-mark">KA</span>
          <span className="brand-copy"><strong>Kert Cain Abajo</strong><small>Web &amp; Mobile Developer</small></span>
        </a>

        <nav aria-label="Main navigation" className="side-nav" ref={navRef}>
          <span className="side-rail" aria-hidden="true"><span className="side-indicator" style={{ transform: `translateY(${indicator.top}px)`, height: indicator.height }}><i className="side-progress" ref={progressRef} /></span></span>
          {groups.map((group) => (
            <div className="side-group" key={group.label}>
              <span className="side-group-label">{group.label}</span>
              {group.links.map(([id, label, Icon]) => {
                counter += 1
                return (
                  <a className={`side-link ${activeId === id ? 'active' : ''}`} key={id} data-id={id} href={`#${id}`} style={{ '--n': counter }} title={compact ? label : undefined} aria-current={activeId === id ? 'location' : undefined} onClick={(event) => { event.preventDefault(); navigate(id) }}>
                    <span className="side-icon" key={activeId === id ? 'on' : 'off'}><Icon size={15} strokeWidth={2} /></span><span className="side-label">{label}</span><span className="side-index">{String(counter).padStart(2, '0')}</span>
                  </a>
                )
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="status-card" title={compact ? 'Open to opportunities · Davao City, PH' : undefined}>
            <span className="status-dot" aria-hidden="true" />
            <span className="status-copy"><strong>Open to opportunities</strong><small><MapPin size={11} /> Davao City, PH</small></span>
          </div>
          <div className="side-socials">
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="GitHub profile" title="GitHub"><Github size={15} /></a>
            <a href="#contact" onClick={(event) => { event.preventDefault(); navigate('contact') }} aria-label="Contact" title="Contact"><Mail size={15} /></a>
          </div>
          <div className="side-controls">
            <ThemeSwitch />
            <button className="collapse-button" onClick={() => setCompact(!compact)} aria-label={compact ? 'Expand sidebar' : 'Collapse sidebar'} aria-expanded={!compact} title={compact ? 'Expand sidebar' : undefined}><span>Collapse</span>{compact ? <ChevronsRight size={16} /> : <ChevronsLeft size={16} />}</button>
          </div>
        </div>
      </aside>
    </>
  )
}
