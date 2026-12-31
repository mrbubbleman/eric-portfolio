import { useState } from 'react'
import { Link, Outlet, ScrollRestoration, type Location, type RouteObject } from 'react-router'
import { Chrome } from './components/Chrome'
import { CursorPill } from './components/CursorPill'
import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import * as Home from './pages/Home'

/** Every fresh page load gets the key 'default', so use the address instead. Otherwise pages share a scroll position. */
const scrollKey = ({ key, pathname, hash }: Location) => (key === 'default' ? pathname + hash : key)

function Layout() {
  const [consoleOpen, setConsoleOpen] = useState(true)
  return (
    <div className="app" data-console={consoleOpen}>
      <a href="#main" className="skip-link">Skip to content</a>
      <Chrome consoleOpen={consoleOpen} onConsole={setConsoleOpen} />
      <main id="main" tabIndex={-1}><Outlet /></main>
      <Footer />
      <Nav />
      <CursorPill />
      <ScrollRestoration getKey={scrollKey} />
    </div>
  )
}

function NotFound() {
  return (
    <div className="about min-h-[70vh]">
      <h1>There’s no page here</h1>
      <p className="mt-4 text-muted">The link may be old. <Link className="link" to="/">See my work</Link></p>
    </div>
  )
}

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    hydrateFallbackElement: <></>,
    children: [
      // One optional-segment route, so opening a project never remounts the home page.
      { path: '/', Component: Home.Component, children: [{ path: 'work/:id', element: null }] },
      { path: 'about', lazy: () => import('./pages/About') },
      { path: '*', Component: NotFound },
    ],
  },
]
