import { useEffect, useRef, useState } from 'react'
import { featured, others } from '../data/projects'
import { places, results, site, skills, wins } from '../data/site'
import { Art, colours } from './Art'
import { Icon } from './Icon'

export const projects = [...featured, ...others]

export function Work({ id, onPick }: { id: string; onPick: (id: string) => void }) {
  const p = projects.find((q) => q.id === id) ?? projects[0]
  const pane = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLElement>(null)

  useEffect(() => {
    pane.current!.scrollTop = 0
    const row = list.current!.querySelector<HTMLElement>('[aria-current="true"]')!
    // Keep the chosen project in view in both the tall list and the phone's sideways one.
    list.current!.scrollTo({ left: row.offsetLeft - 40, top: row.offsetTop - 120, behavior: 'smooth' })
  }, [p.id])

  return (
    <>
      <nav ref={list} aria-label="Projects">
        {projects.map((q) => (
          <button key={q.id} type="button" aria-current={q.id === p.id} onClick={() => onPick(q.id)}>
            <Icon id={q.id} colour={colours[q.id]} />
            {q.title}
          </button>
        ))}
      </nav>
      <div className="pane" ref={pane}>
        <Art key={p.id} id={p.id} />
        <article>
          <h2>{p.title}</h2>
          <p className="kind">{p.kind}</p>
          <p className="text">{p.text}</p>
          <p className="fine">
            {p.tech.join(', ')}
            {p.credit && <span>{p.credit}</span>}
          </p>
          <div className="buttons">
            {p.live && (
              <a className="button" href={p.live} target="_blank" rel="noreferrer">
                Open app
              </a>
            )}
            <a className={`button ${p.live ? 'quiet' : ''}`} href={p.source} target="_blank" rel="noreferrer">
              View source
            </a>
          </div>
        </article>
      </div>
    </>
  )
}

export function About() {
  return (
    <>
      <h2>I like going underneath the tools I use.</h2>
      <p className="lead">I learn how something works by building it myself, then I try to build it better.</p>
      {places.map((p) => (
        <section key={p.name}>
          <h3>{p.name}</h3>
          <p className="kind">{p.role}</p>
          <p className="fine">{p.when}</p>
          {p.what && <p className="text">{p.what}</p>}
        </section>
      ))}
    </>
  )
}

export function Skills() {
  return (
    <>
      {skills.map((s) => (
        <section key={s.name}>
          <h2>{s.name}</h2>
          <p className="fine">{s.line}</p>
          <p className="tools">{s.tools.join(', ')}</p>
        </section>
      ))}
    </>
  )
}

export function Results() {
  return (
    <>
      <div className="wins">
        {wins.map((r) => (
          <p key={r.score}>
            <strong>{r.score}</strong>
            {r.what}
          </p>
        ))}
      </div>
      <dl>
        {results.map((r) => (
          <div key={r.what}>
            <dt>{r.what}</dt>
            <dd>{r.score}</dd>
          </div>
        ))}
      </dl>
    </>
  )
}

/** Outlives the window, so closing it by accident does not lose the message. */
const draft = { subject: '', message: '' }

export function Contact() {
  const [subject, setSubject] = useState(draft.subject)
  const [message, setMessage] = useState(draft.message)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    Object.assign(draft, { subject, message })
  }, [subject, message])

  const send = (e: React.FormEvent) => {
    e.preventDefault()
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject || 'A hard problem')}&body=${encodeURIComponent(message)}`
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  return (
    <form onSubmit={send}>
      <p className="row">
        <span>To</span>
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <button type="button" onClick={copy} aria-live="polite">
          {copied ? 'Copied' : 'Copy'}
        </button>
      </p>
      <p className="row">
        <label htmlFor="subject">Subject</label>
        <input id="subject" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="A hard problem" />
      </p>
      <textarea
        aria-label="Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="I'm available for freelance work: AI prototypes, RAG systems and agents, data and ML pipelines, automation, web and mobile apps, quant research, and C++ systems."
      />
      <div className="buttons">
        <button type="submit" className="button">
          Open in mail app
        </button>
        <a className="button quiet" href={site.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a className="button quiet" href={site.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </div>
    </form>
  )
}
