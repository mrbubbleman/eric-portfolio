import type { FormEvent } from 'react'
import { profile } from '../data/profile'

const places = ['City of Calgary', 'Dell Technologies', 'Cybera', 'University of Alberta']

export function Intro() {
  const write = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const message = String(new FormData(event.currentTarget).get('message') ?? '')
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Hello from your website')}&body=${encodeURIComponent(message)}`
  }
  return (
    <section className="intro">
      <p className="sr-only">I’ve worked at the City of Calgary, Dell Technologies and Cybera, and studied at the University of Alberta.</p>
      <div className="marquee" aria-hidden="true">
        {[0, 1].map((copy) => (
          <ul key={copy}>{[...places, ...places].map((place, i) => <li key={i} data-style={i % 4}>{place}</li>)}</ul>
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
