import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Layers, Sparkles, Plug, ShieldCheck, Workflow } from 'lucide-react'

const ITEMS = [
  { title: 'Apps that keep up as they grow', short: 'Growing apps', icon: Layers, note: 'Making apps that stay quick and easy to update as more people start using them.', art: 'bars' },
  { title: 'Working smarter with AI', short: 'Working with AI', icon: Sparkles, note: 'Using AI to brainstorm and track down bugs, while still checking the answers myself.', art: 'nodes' },
  { title: 'Connecting apps together', short: 'Connecting apps', icon: Plug, note: 'Getting different apps and services to share information without anyone retyping it.', art: 'link' },
  { title: 'Testing and quality', short: 'Testing', icon: ShieldCheck, note: 'Finding problems early, before the people using the app ever see them.', art: 'checks' },
  { title: 'Working well as a team', short: 'Teamwork', icon: Workflow, note: 'Sharing code, reviewing each other’s work, and keeping a group project on track.', art: 'loop' },
]


// Animated mini-demo per interest (illustrative sample content); plays each time a panel opens.
function Art({ kind }) {
  if (kind === 'bars') return (
    <span className="ia ix-scale">
      <span className="ix-card">
        <small>Active users</small>
        <b>12.4k <em>↑ 38%</em></b>
        <svg viewBox="0 0 200 50" aria-hidden="true"><path d="M0 44 C30 42 45 36 70 34 S110 22 130 20 S170 8 200 4" /></svg>
      </span>
      <span className="ix-servers">{['Fast', 'Mobile-ready', 'Easy updates'].map((t, k) => <i key={t} style={{ '--k': k }}>{t}</i>)}</span>
    </span>
  )
  if (kind === 'nodes') return (
    <span className="ia ix-ai">
      <span className="ix-ask">Give me 3 ideas for the booking page</span>
      <span className="ix-reply"><small><i>✦</i> AI</small><span className="ix-ghost">1. Show open time slots first<br />2. Add a reminder text<br />3. Let users reschedule</span></span>
      <span className="ix-hint">✓ I picked #1 and #3</span>
    </span>
  )
  if (kind === 'link') return (
    <span className="ia ix-api">
      <span className="ix-req"><em>📅</em> Booking app: “New booking for Sat, 10 AM”</span>
      <span className="ix-wire"><i /></span>
      <span className="ix-res">
        <span className="ix-status"><i /> Calendar updated <small>just now</small></span>
        <span className="ix-note">✉️ Confirmation email sent to the customer</span>
      </span>
    </span>
  )
  if (kind === 'checks') return (
    <span className="ia ix-qa">
      {['Login rejects wrong password', 'Booking blocks double slots', 'Report totals match'].map((t, k) => (
        <span className="ix-case" key={t} style={{ '--k': k }}><i>✓</i>{t}</span>
      ))}
      <span className="ix-cov"><small>Checks passed</small><span><i /></span><b>3/3</b></span>
    </span>
  )
  return (
    <span className="ia ix-git">
      <svg viewBox="0 0 220 70" aria-hidden="true">
        <path className="ix-main" d="M8 50 H212" />
        <path className="ix-branch" d="M50 50 C70 50 70 18 90 18 H140 C160 18 160 50 180 50" />
        {[[8, 50], [50, 50], [90, 18], [140, 18], [180, 50], [212, 50]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="5" style={{ '--k': k }} />)}
      </svg>
      <span className="ix-pr"><b>New booking form</b> by Kert <em>Approved</em></span>
      <span className="ix-checks">{['Reviewed', 'Tested', 'Live'].map((t, k) => <i key={t} style={{ '--k': k }}>✓ {t}</i>)}</span>
    </span>
  )
}

const COLORS = ['var(--toon-yellow)', 'var(--toon-blue)', 'var(--toon-green)', 'var(--toon-pink)', 'var(--toon-purple)']
const no = (i) => String(i + 1).padStart(2, '0')

// Board: the chosen interest is featured on the left (title, note and its animated demo, which replays
// on every switch); every interest has a sticker tile on the right, and picking one features it.
// Scrolling the board out of view returns to the first interest.
export default function Interests() {
  const [active, setActive] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) setActive(0) }, { threshold: 0 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  const item = ITEMS[active]
  const Icon = item.icon
  return (
    <div className="ix-board reveal" ref={ref}>
      <div className="card interest-panel ix-feature" data-open key={active} style={{ '--ic': COLORS[active] }} aria-live="polite">
        <div className="ix-feature-copy">
          <span className="ix-feature-top"><span className="ip-no">{no(active)}</span><span className="icon-tile"><Icon size={20} /></span><span className="ix-feature-count">{no(active)} of {no(ITEMS.length - 1)}</span></span>
          <span className="ip-body">
            <strong>{item.title}</strong>
            <small>{item.note}</small>
          </span>
          <span className="ix-feature-nav">
            <button type="button" onClick={() => setActive((active + ITEMS.length - 1) % ITEMS.length)}><ArrowLeft size={16} /> Prev</button>
            <button type="button" onClick={() => setActive((active + 1) % ITEMS.length)}>Next <ArrowRight size={16} /></button>
          </span>
        </div>
        <div className="ix-stage"><Art kind={item.art} /></div>
      </div>
      <div className="ix-tiles" role="tablist" aria-label="Interests">
        {ITEMS.map((it, i) => {
          const TileIcon = it.icon
          return (
            <button type="button" role="tab" aria-selected={active === i} className="ix-tile" data-on={active === i || undefined} key={it.title}
              style={{ '--ic': COLORS[i] }} onClick={() => setActive(i)}>
              <span className="ix-tile-top"><span className="ix-tile-no">{no(i)}</span><span className="ix-tile-icon"><TileIcon size={18} /></span></span>
              <b>{it.short}</b>
              {active === i && <span className="ix-tile-on">Showing</span>}
            </button>
          )
        })}
      </div>
    </div>
  )
}
