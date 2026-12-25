import { useEffect, useState, type ReactNode } from 'react'
import { NavLink, useLocation } from 'react-router'
import { resumeUrl } from '../data/profile'
import { useTheme } from '../lib/theme'

/** True after scrolling down, false again after scrolling up or near the top. */
function useScrolledDown() {
  const [down, setDown] = useState(false)
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (y < 80) setDown(false)
      else if (Math.abs(y - last) > 8) setDown(y > last)
      else return
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return down
}

function Item({ icon, children }: { icon: string; children: ReactNode }) {
  return (
    <>
      <svg viewBox="0 0 20 20" className="nav-icon" aria-hidden="true"><path d={icon} /></svg>
      <span className="nav-label"><span>{children}</span></span>
    </>
  )
}

const icons = {
  work: 'M3 7.5h14v8.5H3zM7.5 7.5V4.5h5v3',
  about: 'M10 9.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM4 17c.4-3.2 2.8-5 6-5s5.6 1.8 6 5',
  resume: 'M5 2.5h7l3 3v12H5zM8 9h4M8 12.5h4',
} as const

export function Nav() {
  const compact = useScrolledDown()
  const { pathname } = useLocation()
  const [theme, setTheme] = useTheme()
  const other = theme === 'dark' ? 'light' : 'dark'
  const onWork = pathname === '/' || pathname.startsWith('/work')

  return (
    <nav aria-label="Main" className="nav" data-compact={compact}>
      <NavLink to="/" className="nav-item" aria-current={onWork ? 'page' : undefined}>
        <Item icon={icons.work}>Work</Item>
      </NavLink>
      <NavLink to="/about" className="nav-item"><Item icon={icons.about}>About</Item></NavLink>
      <a href={resumeUrl} className="nav-item"><Item icon={icons.resume}>Resume</Item></a>
      <button
        type="button"
        className="nav-item"
        aria-label={`Switch to ${other} theme`}
        title={`Switch to ${other} theme`}
        onClick={() => setTheme(other)}
      >
        <svg viewBox="0 0 20 20" className="size-4.5" aria-hidden="true">
          <circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M10 3a7 7 0 0 1 0 14z" fill="currentColor" />
        </svg>
      </button>
    </nav>
  )
}
