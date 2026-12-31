import { Link, NavLink, useLocation } from 'react-router'
import { profile, resumeUrl } from '../data/profile'
import { Logo } from './Logo'

/** The floating bar. Its colours swap over light sections; see `useScrollSpy`. */
export function Nav() {
  const { pathname } = useLocation()
  return (
    <nav aria-label="Main" className="nav">
      <Link to="/" className="nav-logo" aria-label="Eric Lee, home" onClick={() => pathname === '/' && window.scrollTo({ top: 0 })}>
        <Logo className="size-6" /><span className="max-sm:hidden">Eric Lee</span>
      </Link>
      <div className="nav-links">
        <Link to="/#work">Projects</Link>
        <Link to="/#experience" className="max-md:hidden">Experience</Link>
        <Link to="/#skills" className="max-md:hidden">Skills</Link>
        <NavLink to="/about">About</NavLink>
        <a href={resumeUrl}>Resume</a>
      </div>
      <a href={`mailto:${profile.email}`} className="nav-cta">
        <span className="plus-box" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M10 1v18M1 10h18" /></svg></span>
        <span className="max-sm:sr-only">Email</span>
      </a>
    </nav>
  )
}
