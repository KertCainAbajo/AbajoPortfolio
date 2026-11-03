// Looping walkthrough of the live RefluxCare patient portal, played from real screenshots of the
// pages a visitor can reach: Sign in → Create an account → back to Sign in → Forgot password.
// (The tracking screens themselves are behind the login.)
// Scene timing reuses the shared .mdemo timeline (16s); pointer stops are the real positions of
// those controls as % of the 1440×900 screen.
const SCENES = ['login', 'register', 'login', 'forgot']
const PATHS = ['/', '/register', '/login', '/forgot-password']
const STEPS = ['Sign in', 'Create an account', 'Back to sign in', 'Reset password']

export function RefluxUrl() {
  return (
    <span className="url cdemo-url">refluxcare-74st.onrender.com<span className="cdemo-paths">{PATHS.map((p, i) => <i key={i} className={`md-on${i}`}>{p}</i>)}</span></span>
  )
}

export default function RefluxDemo() {
  return (
    <div className="device-screen mdemo rdemo">
      {SCENES.map((name, i) => (
        <div className={`cdemo-scene md-on${i}`} key={i}>
          <img src={`/assets/projects/reflux-${name}.webp`} alt="" loading="lazy" decoding="async" draggable="false" />
        </div>
      ))}
      <span className="cdemo-track md-track rd-track"><span className="cdemo-pointer md-pointer"><i className="cdemo-ripple md-ripple" /><svg viewBox="0 0 24 24"><path d="M5 3l14 8.5-6.2 1.3L9.6 19z" /></svg></span></span>
      <span className="cdemo-steps md-steps">{STEPS.map((s, i) => <i key={s} className={`cd-step md-step${i}`}><b>{i + 1}</b>{s}</i>)}</span>
    </div>
  )
}
