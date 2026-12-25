import { Link, Outlet, ScrollRestoration, type Location, type RouteObject } from 'react-router'
import { Footer } from './components/Footer'
import { Logo } from './components/Logo'
import { Nav } from './components/Nav'
import * as Home from './pages/Home'

/** Every fresh page load gets the key 'default', so use the address instead. Otherwise pages share a scroll position. */
const scrollKey = ({ key, pathname, hash }: Location) => (key === 'default' ? pathname + hash : key)

function Layout() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="page">
        <header className="flex justify-center pt-4">
          <Link to="/" aria-label="Eric Lee, home" className="p-1"><Logo /></Link>
        </header>
        <main id="main"><Outlet /></main>
      </div>
      <Footer />
      <Nav />
      <ScrollRestoration getKey={scrollKey} />
    </>
  )
}

function NotFound() {
  return (
    <div className="column min-h-[60vh] pt-24">
      <h1 className="heading text-3xl!">There’s no page here</h1>
      <p className="mt-3 text-muted">The link may be old. <Link className="link" to="/">See my work</Link></p>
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
