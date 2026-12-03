import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { askMe, buildFacts } from '../lib/askMe.js'

const CHIPS = ['What has he built?', 'Tech stack?', 'Available?']
const GREETING = 'Hi! I’m Kert’s AI helper. Ask me about his projects, his tools, or whether he’s free to work.'

// Comic speech bubble with a small robot. Answers type out letter by letter; screen readers get the
// whole answer at once through a polite live region.
export default function AskMe({ projects, inputRef }) {
  const facts = useMemo(() => buildFacts(projects), [projects])
  const [question, setQuestion] = useState('')
  const [asked, setAsked] = useState('')
  const [answer, setAnswer] = useState('')
  const [shown, setShown] = useState(GREETING)
  const [thinking, setThinking] = useState(false)
  const timer = useRef(0)

  // Type the answer out
  useEffect(() => {
    if (!answer) return undefined
    window.clearInterval(timer.current)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setShown(answer); return undefined }
    let i = 0
    setShown('')
    timer.current = window.setInterval(() => {
      i += 2
      setShown(answer.slice(0, i))
      if (i >= answer.length) window.clearInterval(timer.current)
    }, 22)
    return () => window.clearInterval(timer.current)
  }, [answer])

  const ask = async (text) => {
    const q = text.trim()
    if (!q || thinking) return
    setAsked(q)
    setQuestion('')
    setThinking(true)
    try {
      const reply = await askMe(q, facts)
      setAnswer(reply)
    } finally {
      setThinking(false)
    }
  }

  const typing = shown.length < answer.length

  return (
    <div className="hx-ask" role="region" aria-label="Ask my AI about Kert">
      <span className="hx-bot" aria-hidden="true">
        <svg viewBox="0 0 48 48"><path d="M24 6v6" /><circle cx="24" cy="5" r="2.6" /><rect x="8" y="12" width="32" height="26" rx="9" /><circle cx="18" cy="25" r="3" /><circle cx="30" cy="25" r="3" /><path d="M19 32q5 3.5 10 0" /></svg>
      </span>
      <div className="hx-bubble">
        {asked && <p className="hx-q"><span className="sr-only">You asked: </span>“{asked}”</p>}
        <p className="hx-a" aria-hidden="true">{thinking ? <span className="hx-dots-load"><i /><i /><i /></span> : shown}{typing && <span className="hx-caret" />}</p>
        <p className="sr-only" aria-live="polite">{answer}</p>
        <form className="hx-form" onSubmit={(event) => { event.preventDefault(); ask(question) }}>
          <label className="sr-only" htmlFor="hx-ask-input">Ask a question about Kert</label>
          <input id="hx-ask-input" ref={inputRef} value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Ask my AI anything about me…" autoComplete="off" maxLength={140} />
          <button type="submit" aria-label="Send question" disabled={!question.trim() || thinking}><ArrowUp size={16} strokeWidth={2.6} /></button>
        </form>
        <div className="hx-chips">
          {CHIPS.map((chip) => <button type="button" key={chip} onClick={() => ask(chip)} disabled={thinking}>{chip}</button>)}
        </div>
      </div>
    </div>
  )
}
