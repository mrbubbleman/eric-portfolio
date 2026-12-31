import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link, useLocation } from 'react-router'
import { consoleBlocks } from '../data/console'

const homeTabs = [
  ['top', 'Index.page'], ['problem', 'Problem.section'], ['eric', 'Eric.section'], ['experience', 'Experience.section'],
  ['live', 'Calgary311.section'], ['work', 'Projects.section'], ['skills', 'Skills.section'],
] as const
const aboutTabs = [
  ['about', 'About.page'], ['work-history', 'Work.section'], ['education', 'Education.section'], ['skills', 'Skills.section'],
] as const

/** Follows which section is on screen, moves the progress line, and tells the nav bar what it is floating over. */
function useScrollSpy(tabs: readonly (readonly [string, string])[], line: React.RefObject<HTMLElement | null>, list: React.RefObject<HTMLElement | null>) {
  const [active, setActive] = useState(0)
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const middle = window.innerHeight * 0.5
      const tops = tabs.map(([id]) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity)
      const index = Math.max(0, tops.findLastIndex((top) => top <= middle))
      setActive(index)

      const start = tops[index] ?? 0
      const end = tops[index + 1] ?? document.documentElement.getBoundingClientRect().bottom
      const share = Math.min(1, Math.max(0, (middle - start) / Math.max(1, end - start)))
      const tab = list.current?.children[index]
      if (line.current && list.current && tab instanceof HTMLElement) {
        // On narrow screens the tabs don't all fit, so keep the current one in view.
        list.current.scrollLeft = tab.offsetLeft - 24
        line.current.style.width = `${tab.offsetLeft - list.current.scrollLeft + tab.offsetWidth * (index === 0 ? 1 : share)}px`
      }
      const navLine = window.innerHeight - 48
      const light = [...document.querySelectorAll('[data-tone="light"]')].some((el) => {
        const { top, bottom } = el.getBoundingClientRect()
        return top < navLine && bottom > navLine
      })
      document.documentElement.dataset.under = light ? 'light' : 'dark'
    }
    const queue = () => { frame ||= requestAnimationFrame(update) }
    queue()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [tabs, line, list])
  return active
}

/** The announcement, the editor tabs that track the page, and the console that prints along with it. */
export function Chrome({ consoleOpen, onConsole }: { consoleOpen: boolean; onConsole: (open: boolean) => void }) {
  const { pathname } = useLocation()
  const [news, setNews] = useState(true)
  const line = useRef<HTMLSpanElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const tabs = pathname.startsWith('/about') ? aboutTabs : homeTabs
  const active = useScrollSpy(tabs, line, list)

  useEffect(() => {
    document.documentElement.style.setProperty('--news', news ? '2.5rem' : '0rem')
  }, [news])

  return (
    <>
      <div className="chrome">
        {news && (
          <div className="news">
            <span className="news-tag">Now</span>
            <p>Building automation <span className="max-sm:hidden">that replaces manual work</span> at the <b>City of Calgary</b></p>
            <Link to="/about#city-developer" className="news-link max-sm:hidden">See the job →</Link>
            <button type="button" aria-label="Dismiss" className="news-close" onClick={() => setNews(false)}>×</button>
          </div>
        )}
        <div className="tabs">
          <ul ref={list}>
            {tabs.map(([id, label], i) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  data-reached={i <= active}
                  aria-current={i === active ? 'true' : undefined}
                  onClick={(event) => {
                    event.preventDefault()
                    document.getElementById(id)?.scrollIntoView()
                  }}
                >{label}</a>
              </li>
            ))}
          </ul>
          <span ref={line} className="tabs-line" />
          <button type="button" className="console-tab" data-open={consoleOpen} aria-expanded={consoleOpen} onClick={() => onConsole(!consoleOpen)}>
            Console.log <span aria-hidden="true">{consoleOpen ? '×' : '«'}</span>
          </button>
        </div>
      </div>
      <Console key={pathname.startsWith('/about') ? 'about' : 'home'} open={consoleOpen} ids={tabs.slice(0, active + 1).map(([id]) => id)} />
    </>
  )
}

/** Prints a block of code for each section reached so far. Decoration, so hidden from screen readers. */
function Console({ open, ids }: { open: boolean; ids: readonly string[] }) {
  const scroller = useRef<HTMLDivElement>(null)
  const [printed, setPrinted] = useState(ids)
  if (ids.length > printed.length) setPrinted(ids)

  useEffect(() => {
    const el = scroller.current
    el?.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [printed])

  let number = 0
  return (
    <div className="console" data-open={open} aria-hidden="true">
      <div ref={scroller} className="console-body">
        {printed.map((id) => (
          <pre key={id}>
            {`${consoleBlocks[id] ?? ''}\n\n`.split('\n').slice(0, -1).map((text, i) => (
              <span key={i} className="console-line" data-bad={text.startsWith('!')} style={{ '--i': i } as CSSProperties}>
                <i>{String(++number).padStart(3, '0')}</i><Code text={text.replace(/^!/, '')} />
              </span>
            ))}
          </pre>
        ))}
      </div>
    </div>
  )
}

const TOKENS = /(\/\/.*)|('[^']*')|\b(while|for|if|of|await|return|this|const)\b|([a-zA-Z_]+)(?=\()|(\.[a-zA-Z_]+)/g

/** Just enough syntax highlighting for the snippets above. */
function Code({ text }: { text: string }) {
  const parts = []
  let last = 0
  for (const match of text.matchAll(TOKENS)) {
    if (match.index > last) parts.push(text.slice(last, match.index))
    const kind = match[1] ? 'comment' : match[2] ? 'string' : match[3] ? 'keyword' : match[4] ? 'method' : 'name'
    parts.push(<span key={match.index} className={`tok-${kind}`}>{match[0]}</span>)
    last = match.index + match[0].length
  }
  return <code>{parts}{text.slice(last)}</code>
}
