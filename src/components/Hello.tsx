import { useEffect, useRef, useState } from 'react'

const FINAL = "Hi, I'm Nillanjan. I build software at hours I will not discuss."
/** Text to type, then how many letters of it to regret. */
const script: [string, number][] = [
  ["Hi, I'm Nillanjan. I am a normal, well rested developer.", 37],
  ['I build software at 4 a.m.', 6],
  ['hours I will not discuss.', 0],
]

interface Props {
  /** Skip the typing, for anyone who has already watched it. */
  quick: boolean
  onRegret: () => void
  onDone: () => void
  onOpen: (app: 'work' | 'contact') => void
}

export function Hello({ quick, onRegret, onDone, onOpen }: Props) {
  const [text, setText] = useState(quick ? FINAL : '')
  const [doomed, setDoomed] = useState(0)
  const calls = useRef({ onRegret, onDone })
  calls.current = { onRegret, onDone }

  useEffect(() => {
    if (quick) {
      // A restart can land here halfway through the typing.
      setText(FINAL)
      setDoomed(0)
      return
    }
    let gone = false
    const wait = (ms: number) => new Promise<void>((go, stop) => window.setTimeout(() => (gone ? stop() : go()), ms))
    const run = async () => {
      let now = ''
      await wait(500)
      for (const [i, [line, regret]] of script.entries()) {
        for (const letter of line) {
          now += letter
          setText(now)
          await wait(22 + Math.random() * 46)
        }
        if (!regret) break
        await wait(650)
        if (!i) calls.current.onRegret()
        await wait(i ? 0 : 650)
        setDoomed(regret)
        await wait(480)
        now = now.slice(0, -regret)
        setText(now)
        setDoomed(0)
        await wait(200)
      }
      await wait(900)
      calls.current.onDone()
    }
    run().catch(() => {})
    return () => {
      gone = true
    }
  }, [quick])

  const cut = text.length - doomed
  return (
    <>
      <h1 aria-label={FINAL}>
        <span aria-hidden="true">
          {text.slice(0, cut)}
          {doomed > 0 && <mark>{text.slice(cut)}</mark>}
          <i className="caret" />
        </span>
      </h1>
      <p>
        Computer science student at IIT Tirupati and quantitative research consultant at WorldQuant, working across
        systems, AI and quant.
      </p>
      <div className="buttons">
        <button type="button" className="button" onClick={() => onOpen('work')}>
          See my work
        </button>
        <button type="button" className="button quiet" onClick={() => onOpen('contact')}>
          Get in touch
        </button>
      </div>
    </>
  )
}
