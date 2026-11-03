// Looping "how to use" video of the MataKo Android app, played from the app's real screens:
// open the app → pick a language → choose a profile → start the check-up → answer → result → care tips → comfort settings.
// Timing lives in the .mkdemo keyframes (one shared 24s timeline, 3s per screen); tap points are the
// real positions of those buttons as % of the screen.
const SCENES = ['welcome', 'language', 'profile', 'home', 'question', 'result', 'tips', 'settings']
const STEPS = ['Open the app', 'Pick a language', 'Choose your profile', 'Start the check-up', 'Answer 16 questions', 'See your result', 'Read the care tips', 'Comfort settings']

export default function MatakoDemo() {
  return (
    <div className="device-screen mkdemo">
      {SCENES.map((name, i) => (
        <div className={`mk-scene mk-on${i}`} key={name}>
          <img src={`/assets/projects/matako-${name}.webp`} alt="" loading="lazy" decoding="async" draggable="false" />
        </div>
      ))}
      <span className="mk-track"><span className="mk-touch"><i /></span></span>
      <span className="mk-caption">{STEPS.map((s, i) => <i key={s} className={`mk-on${i}`}><b>{i + 1}/{STEPS.length}</b>{s}</i>)}</span>
    </div>
  )
}
