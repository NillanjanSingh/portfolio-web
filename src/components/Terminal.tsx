import { useEffect, useRef, useState } from 'react'
import { site, skills } from '../data/site'
import { projects } from './Apps'

interface Props {
  onOpen: (app: string, project?: string) => void
  onCoffee: () => void
  onRestart: () => void
  onClose: () => void
}

const HELP = `projects        list everything I have built
open <name>     open a project or an app
whoami          a fair question
skills          what I work with
email           how to reach me
coffee          recharge the developer
sleep           good luck
clear, exit     the usual`

/** Two-column output keeps its second column lined up when it wraps. */
function Row({ text }: { text: string }) {
  const indent = text.match(/^.*? {2,}/)?.[0].length ?? 0
  return <span style={{ display: 'block', paddingLeft: `${indent}ch`, textIndent: `-${indent}ch` }}>{text}</span>
}

export function Terminal({ onOpen, onCoffee, onRestart, onClose }: Props) {
  const [lines, setLines] = useState<{ text: string; mine?: boolean }[]>([
    { text: 'Welcome. Type help to see what works. Not everything does.' },
  ])
  const [value, setValue] = useState('')
  const past = useRef<string[]>([])
  const at = useRef(0)
  const input = useRef<HTMLInputElement>(null)
  const screen = useRef<HTMLDivElement>(null)

  useEffect(() => {
    input.current!.focus({ preventScroll: true })
  }, [])
  useEffect(() => {
    // The window's body is what scrolls
    screen.current!.parentElement!.scrollTop = 1e6
  }, [lines])

  const answer = (line: string): string | null => {
    const [name, ...rest] = line.toLowerCase().split(/\s+/)
    const arg = rest.join(' ')
    const plain = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '')
    switch (name) {
      case 'help':
        return HELP
      case 'projects':
      case 'ls':
        return projects.map((p) => `${p.id.padEnd(12)}${p.kind}`).join('\n')
      case 'open':
      case 'cd': {
        if (!arg) return 'Open what? Try: open vecs'
        const p = projects.find((q) => q.id === plain(arg) || plain(q.title) === plain(arg))
        if (p) onOpen('work', p.id)
        else if (['work', 'about', 'skills', 'results', 'contact'].includes(arg)) onOpen(arg)
        else return `I have not built "${arg}" yet.`
        return `Opening ${p?.title ?? arg}.`
      }
      case 'whoami':
        return 'A visitor with good taste. If you meant me, try: open about'
      case 'skills':
        return skills.map((s) => `${s.name.padEnd(12)}${s.tools.join(', ')}`).join('\n')
      case 'email':
      case 'contact':
        return site.email
      case 'coffee':
        onCoffee()
        return 'Charging. This will feel great and then it will not.'
      case 'sleep':
        return 'sleep: command not found'
      case 'sudo':
        return arg.startsWith('sleep') ? 'Nice try. Even root cannot do that.' : 'You are already trusted. Mostly.'
      case 'rm':
        return 'Removed sleep schedule. It was empty anyway.'
      case 'reboot':
      case 'kill':
        onRestart()
        return 'Goodbye.'
      case 'date':
        return new Date().toString()
      case 'echo':
        return line.slice(5)
      case 'vim':
        return 'Opening vim would trap us both here.'
      case 'clear':
        setLines([])
        return null
      case 'exit':
        onClose()
        return null
      default:
        return `${name}: command not found. Works on my machine.`
    }
  }

  const run = (e: React.FormEvent) => {
    e.preventDefault()
    const line = value.trim()
    setValue('')
    if (!line) return
    past.current.push(line)
    at.current = past.current.length
    setLines((l) => [...l, { text: line, mine: true }])
    const reply = answer(line)
    if (reply !== null) setLines((l) => [...l, { text: reply }])
  }

  const recall = (e: React.KeyboardEvent) => {
    const step = { ArrowUp: -1, ArrowDown: 1 }[e.key]
    if (!step) return
    e.preventDefault()
    at.current = Math.min(past.current.length, Math.max(0, at.current + step))
    setValue(past.current[at.current] ?? '')
  }

  return (
    <div ref={screen} className="screen" onClick={() => !window.getSelection()?.toString() && input.current!.focus({ preventScroll: true })}>
      <div role="log">
        {lines.map((l, i) => (
          <pre key={i} className={l.mine ? 'mine' : ''}>
            {l.mine ? l.text : l.text.split('\n').map((row, j) => <Row key={j} text={row} />)}
          </pre>
        ))}
      </div>
      <form onSubmit={run}>
        <span aria-hidden="true">$</span>
        <input
          ref={input}
          aria-label="Command"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={recall}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
        />
      </form>
    </div>
  )
}
