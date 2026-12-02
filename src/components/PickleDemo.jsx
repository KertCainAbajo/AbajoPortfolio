// Looping walkthrough of Pickle Rally in a browser, from real frames of the game: the menu → match setup →
// a doubles point played by the game's own engine (serve, rush the kitchen line, the point call) → practice
// drills → a rules lesson. Shares the .mkdemo scene timeline (24s, 3s per frame); the pointer clicks the
// real menu buttons and hides during play, which is on the keyboard.
const SCENES = ['home', 'setup', 'serve', 'rush', 'point', 'net', 'practice', 'lesson']
const STEPS = ['Pick a mode', 'Set up the match', 'Serve', 'Rush the kitchen line', 'The game calls it', 'Play at the net', 'Practice drills', 'Learn the rules']

export function PickleUrl() {
  return <span className="url">kertcainabajo.github.io/PickleBall-Game</span>
}

export default function PickleDemo() {
  return (
    <div className="device-screen mkdemo pkdemo">
      {SCENES.map((name, i) => (
        <div className={`mk-scene mk-on${i}`} key={name}>
          <img src={`/assets/projects/pickle-${name}.webp`} alt="" loading="lazy" decoding="async" draggable="false" />
        </div>
      ))}
      <span className="mk-track"><span className="mk-touch"><i /></span></span>
      <span className="mk-caption">{STEPS.map((s, i) => <i key={s} className={`mk-on${i}`}><b>{i + 1}/{STEPS.length}</b>{s}</i>)}</span>
    </div>
  )
}
