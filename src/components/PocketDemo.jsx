// Looping "how to use" video of the PocketPlan app, played from screens of the real app running with a
// sample student: welcome → set the allowance → see what's safe today → log an expense → the limit
// updates → budget → savings goal → activity. Shares the .mkdemo scene timeline (24s, 3s per screen);
// tap points are the real positions of those buttons as % of the screen.
const SCENES = ['welcome', 'onboarding', 'home', 'expense', 'home-after', 'budgets', 'goals', 'activity']
const STEPS = ['Open the app', 'Set your allowance', 'See what is safe today', 'Log what you spend', 'Your limit updates', 'Check your budget', 'Save for a goal', 'Review your activity']

export default function PocketDemo() {
  return (
    <div className="device-screen mkdemo ppdemo">
      {SCENES.map((name, i) => (
        <div className={`mk-scene mk-on${i}`} key={name}>
          <img src={`/assets/projects/pocket-${name}.webp`} alt="" loading="lazy" decoding="async" draggable="false" />
        </div>
      ))}
      <span className="mk-track"><span className="mk-touch"><i /></span></span>
      <span className="mk-caption">{STEPS.map((s, i) => <i key={s} className={`mk-on${i}`}><b>{i + 1}/{STEPS.length}</b>{s}</i>)}</span>
    </div>
  )
}
