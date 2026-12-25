import { Link } from 'react-router'
import { resumeUrl, socials } from '../data/profile'
import { RinkGame } from './RinkGame'

export function Footer() {
  return (
    <footer className="footer">
      <div className="column flex flex-wrap justify-between gap-x-12 gap-y-8">
        <div className="max-w-80">
          <h2 className="heading">Let’s get connected</h2>
          <p className="mt-2 text-muted">
            I’m open to full-time roles and collaborations. Or take a 60-second shift against my game engine and send me
            your score.
          </p>
        </div>
        <div className="flex gap-12">
          <ul className="space-y-2">
            {socials.map(({ label, href }) => (
              <li key={label}><a className="quiet-link" href={href}>{label}</a></li>
            ))}
          </ul>
          <ul className="space-y-2">
            <li><Link className="quiet-link" to="/">Work</Link></li>
            <li><Link className="quiet-link" to="/about">About</Link></li>
            <li><a className="quiet-link" href={resumeUrl}>Resume</a></li>
          </ul>
        </div>
      </div>
      <RinkGame />
    </footer>
  )
}
