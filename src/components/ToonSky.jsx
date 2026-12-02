// Simple cartoon backdrop, inked like the rest of the cartoon theme.
// Day (light mode): a sun peeking in from the corner and two slow clouds.
// Night (dark mode): a moon in the corner and a few twinkling stars.
// Everything moves with transform/opacity only, inside the fixed backdrop.
const Cloud = ({ className }) => (
  <svg className={`toon-cloud ${className}`} viewBox="0 0 160 80" aria-hidden="true">
    <path d="M30 66 h100 a22 22 0 0 0 0 -44 a30 30 0 0 0 -52 -10 a24 24 0 0 0 -40 14 a20 20 0 0 0 -8 40 z" />
  </svg>
)
const Star = ({ className }) => (
  <svg className={`toon-star ${className}`} viewBox="0 0 40 40" aria-hidden="true">
    <path d="M20 3 l5 11 12 1.5 -9 8 2.6 12 -10.6 -6 -10.6 6 2.6 -12 -9 -8 12 -1.5 z" />
  </svg>
)

export default function ToonSky() {
  return (
    <span className="toon-sky" aria-hidden="true">
      <span className="toon-day">
        <svg className="toon-sun" viewBox="0 0 120 120"><circle cx="60" cy="60" r="48" /></svg>
        <Cloud className="cl-1" /><Cloud className="cl-2" />
      </span>
      <span className="toon-night">
        <svg className="toon-moon" viewBox="0 0 120 120"><path d="M78 10 A52 52 0 1 0 110 86 A44 44 0 1 1 78 10 Z" /></svg>
        <Star className="st-1" /><Star className="st-2" /><Star className="st-3" />
      </span>
    </span>
  )
}
