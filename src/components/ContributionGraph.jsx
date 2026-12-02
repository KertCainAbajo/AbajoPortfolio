import { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, Flame, GitCommitHorizontal, Github, Trophy, FolderGit2 } from 'lucide-react'

import { GITHUB_USERNAME, fetchActivity } from '../lib/githubActivity.js'

const GITHUB_PROFILE = `https://github.com/${GITHUB_USERNAME}`
const SNAPSHOT_URL = '/github-activity.json'
const CACHE_KEY = 'gh-activity-v1'
const CACHE_MS = 6 * 60 * 60 * 1000
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const LANG_COLORS = { TypeScript: '#3178c6', JavaScript: '#f1e05a', PHP: '#4f5d95', CSS: '#663399', HTML: '#e34c26', Dart: '#00b4ab', Blade: '#f7523f', Python: '#3572a5', Java: '#b07219' }

function readCache() {
  try { return JSON.parse(window.localStorage.getItem(CACHE_KEY)) } catch { return null }
}
function writeCache(value) {
  try { window.localStorage.setItem(CACHE_KEY, JSON.stringify(value)) } catch { /* storage unavailable */ }
}

const dayKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
const ago = (iso) => {
  const s = (Date.now() - new Date(iso).getTime()) / 1000
  if (s < 3600) return `${Math.max(1, Math.round(s / 60))}m ago`
  if (s < 86400) return `${Math.round(s / 3600)}h ago`
  if (s < 86400 * 30) return `${Math.round(s / 86400)}d ago`
  return `${Math.round(s / 86400 / 30)}mo ago`
}

// A little cartoon buddy that cheers the commit count
function CommitBuddy() {
  return (
    <svg className="gh-buddy" viewBox="0 0 64 64" aria-hidden="true">
      <rect x="10" y="14" width="44" height="40" rx="13" className="gh-buddy-body" />
      <circle cx="25" cy="32" r="4" className="gh-buddy-ink" /><circle cx="39" cy="32" r="4" className="gh-buddy-ink" />
      <circle cx="26.3" cy="30.6" r="1.3" fill="#fff" /><circle cx="40.3" cy="30.6" r="1.3" fill="#fff" />
      <path d="M25 41 q7 6 14 0" className="gh-buddy-line" />
      <circle cx="19" cy="40" r="3" className="gh-buddy-cheek" /><circle cx="45" cy="40" r="3" className="gh-buddy-cheek" />
      <path d="M32 14 v-7" className="gh-buddy-line" /><circle cx="32" cy="6" r="3.5" className="gh-buddy-tip" />
      <path className="gh-buddy-arm gh-buddy-line" d="M54 34 q8 -4 6 -13" />
    </svg>
  )
}

export default function ContributionGraph() {
  const [data, setData] = useState(null)
  const [failed, setFailed] = useState(false)
  const [tip, setTip] = useState(null)

  // Newest of: this browser's cache, the snapshot saved with the build, then a live refresh from GitHub
  // when both are older than 6 hours. A failed refresh keeps whatever is already showing.
  useEffect(() => {
    let cancelled = false
    const newer = (a, b) => (!a ? b : !b ? a : a.fetchedAt >= b.fetchedAt ? a : b)
    const load = async () => {
      let best = readCache()
      try {
        const response = await fetch(SNAPSHOT_URL)
        if (response.ok) best = newer(best, await response.json())
      } catch { /* no snapshot */ }
      if (cancelled) return
      if (best) setData(best)
      if (best && Date.now() - best.fetchedAt < CACHE_MS) return
      try {
        const live = await fetchActivity()
        if (!cancelled) { setData(live); writeCache(live) }
      } catch {
        if (!cancelled && !best) setFailed(true)
      }
    }
    load()
    return () => { cancelled = true }
  }, [])

  const view = useMemo(() => {
    if (!data) return null
    const counts = new Map()
    for (const commit of data.commits) {
      const key = dayKey(new Date(commit.date))
      counts.set(key, (counts.get(key) || 0) + 1)
    }
    // 53 week columns ending this week, Sunday first, like GitHub
    const today = new Date(); today.setHours(0, 0, 0, 0)
    const start = new Date(today); start.setDate(start.getDate() - 364 - start.getDay())
    const max = Math.max(1, ...counts.values())
    const level = (n) => (n === 0 ? 0 : n <= Math.ceil(max * 0.25) ? 1 : n <= Math.ceil(max * 0.5) ? 2 : n <= Math.ceil(max * 0.75) ? 3 : 4)
    const weeks = []; const months = []
    let streak = 0, longest = 0, busiest = { n: 0, date: null }
    for (let d = new Date(start), i = 0; d <= today; d.setDate(d.getDate() + 1), i += 1) {
      const w = Math.floor(i / 7)
      if (!weeks[w]) weeks[w] = []
      const n = counts.get(dayKey(d)) || 0
      weeks[w].push({ date: new Date(d), n, level: level(n) })
      if (d.getDate() === 1) months.push({ label: MONTHS[d.getMonth()], week: w })
      streak = n ? streak + 1 : 0
      longest = Math.max(longest, streak)
      if (n > busiest.n) busiest = { n, date: new Date(d) }
    }
    const langCount = {}
    for (const lang of data.languages) langCount[lang] = (langCount[lang] || 0) + 1
    const languages = Object.entries(langCount).sort((a, b) => b[1] - a[1])
    const recent = [...data.commits].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5)
    const repos = new Set(data.commits.map((c) => c.repo)).size
    return { weeks, months, total: data.commits.length, longest, busiest, languages, langTotal: data.languages.length, recent, repos }
  }, [data])

  const showTip = (event) => {
    const cell = event.target.closest('[data-n]')
    if (!cell) return
    const box = event.currentTarget.getBoundingClientRect(), r = cell.getBoundingClientRect()
    const n = Number(cell.dataset.n)
    setTip({ x: r.left - box.left + r.width / 2, y: r.top - box.top, text: `${n === 0 ? 'No' : n} commit${n === 1 ? '' : 's'}`, date: cell.dataset.date })
  }

  return (
    <div className="gh-toon reveal">
      <div className="gh-head">
        <div className="gh-who">
          {data?.avatar ? <img className="gh-avatar" src={data.avatar} alt="" width="56" height="56" /> : <span className="gh-avatar gh-avatar-empty"><Github size={24} /></span>}
          <div>
            <span className="gh-kicker">Last 12 months on GitHub</span>
            <h3>@{GITHUB_USERNAME}</h3>
          </div>
        </div>
        <div className="gh-head-right">
          {view && <span className="gh-bubble"><b>{view.total}</b> commits this year!</span>}
          <CommitBuddy />
          <a className="gh-button" href={GITHUB_PROFILE} target="_blank" rel="noreferrer"><Github size={15} /> Profile <ArrowUpRight size={14} /></a>
        </div>
      </div>

      {view ? (
        <>
          <div className="gh-stickers">
            <div className="gh-sticker" style={{ '--sk': '#fde047' }}><GitCommitHorizontal size={18} /><b>{view.total}</b><span>commits</span></div>
            <div className="gh-sticker" style={{ '--sk': '#fda4af' }}><Flame size={18} /><b>{view.longest} day{view.longest === 1 ? '' : 's'}</b><span>longest streak</span></div>
            <div className="gh-sticker" style={{ '--sk': '#86efac' }}><Trophy size={18} /><b>{view.busiest.n}</b><span>busiest day{view.busiest.date ? ` · ${MONTHS[view.busiest.date.getMonth()]} ${view.busiest.date.getDate()}` : ''}</span></div>
            <div className="gh-sticker" style={{ '--sk': '#93c5fd' }}><FolderGit2 size={18} /><b>{view.repos}</b><span>active repos of {data.publicRepos}</span></div>
          </div>

          <div className="gh-board">
            <div className="gh-scroll">
              <div className="gh-months" style={{ '--weeks': view.weeks.length }}>
                {view.months.map((m) => <span key={`${m.label}${m.week}`} style={{ gridColumn: m.week + 1 }}>{m.label}</span>)}
              </div>
              <div className="gh-grid-wrap">
                <div className="gh-days"><span /><span>Mon</span><span /><span>Wed</span><span /><span>Fri</span><span /></div>
                <div className="gh-grid" style={{ '--weeks': view.weeks.length }} onPointerOver={showTip} onPointerLeave={() => setTip(null)}>
                  {view.weeks.map((week, w) => (
                    <div className="gh-week" key={w} style={{ '--w': w }}>
                      {week.map((day) => <span key={day.date.getTime()} className="gh-cell" data-l={day.level} data-n={day.n} data-date={`${MONTHS[day.date.getMonth()]} ${day.date.getDate()}, ${day.date.getFullYear()}`} />)}
                    </div>
                  ))}
                  {tip && <span className="gh-tip" style={{ left: tip.x, top: tip.y }}><b>{tip.text}</b> on {tip.date}</span>}
                </div>
              </div>
            </div>
            <div className="gh-legend"><span>Less</span>{[0, 1, 2, 3, 4].map((l) => <i key={l} className="gh-cell" data-l={l} />)}<span>More</span></div>
          </div>

          <div className="gh-panels">
            <div className="gh-panel">
              <span className="gh-panel-title">Recent activity</span>
              <ul className="gh-feed">
                {view.recent.map((c) => (
                  <li key={c.date + c.repo}>
                    <span className="gh-dot" />
                    <span className="gh-feed-text"><b>{c.message}</b><small><em>{c.repo}</em> · {ago(c.date)}</small></span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="gh-panel">
              <span className="gh-panel-title">Languages in my repos</span>
              <span className="gh-langbar">{view.languages.map(([lang, n]) => <i key={lang} style={{ flex: n, background: LANG_COLORS[lang] || '#9ca3af' }} title={lang} />)}</span>
              <ul className="gh-langs">
                {view.languages.map(([lang, n]) => <li key={lang}><i style={{ background: LANG_COLORS[lang] || '#9ca3af' }} />{lang}<small>{Math.round((n / view.langTotal) * 100)}%</small></li>)}
              </ul>
            </div>
          </div>
        </>
      ) : failed ? (
        <div className="gh-empty"><CommitBuddy /><p>GitHub isn’t answering right now. <a href={GITHUB_PROFILE} target="_blank" rel="noreferrer">See my profile <ArrowUpRight size={13} /></a></p></div>
      ) : (
        <div className="gh-empty gh-loading" aria-live="polite"><CommitBuddy /><p>Fetching my commits from GitHub…</p></div>
      )}
      <p className="gh-caption">Counts my public commits across my GitHub repositories, straight from GitHub. Refreshes every few hours.</p>
    </div>
  )
}
