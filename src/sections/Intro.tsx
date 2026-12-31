import type { FormEvent } from 'react'
import { profile } from '../data/profile'

const technologies = [
  'Python', 'TypeScript', 'React', 'SQL Server', 'C++', 'FastAPI', 'Django', 'Azure Logic Apps', 'Docker', 'PostgreSQL',
  'Pandas', 'TensorFlow',
]

export function Intro() {
  const write = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const message = String(new FormData(event.currentTarget).get('message') ?? '')
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Hello from your website')}&body=${encodeURIComponent(message)}`
  }
  return (
    <section className="intro">
      <p className="sr-only">Technologies I use: {technologies.join(', ')}.</p>
      <div className="marquee" aria-hidden="true">
        {[0, 1].map((copy) => (
          <ul key={copy}>{technologies.map((name, i) => <li key={name} data-style={i % 4}>{name}</li>)}</ul>
        ))}
      </div>
      <h2>I find the slow step, then build software that does it.</h2>
      <p>Currently at the City of Calgary. Before that, I worked with data at Dell Technologies and Cybera, and studied computer science at the University of Alberta.</p>
      <form className="write" onSubmit={write}>
        <label className="sr-only" htmlFor="message">Message to Eric</label>
        <input id="message" name="message" placeholder="Write me a message" autoComplete="off" required />
        <button type="submit">Open in email</button>
      </form>
    </section>
  )
}
