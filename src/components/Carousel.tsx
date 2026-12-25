import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import type { Project } from '../data/projects'

/** How far the list must scroll to put a card in the middle. */
function centreOf(list: HTMLElement, card: HTMLElement) {
  return card.offsetLeft - (list.clientWidth - card.offsetWidth) / 2
}

/** Opens on the middle project, so there is a neighbour on each side. */
export function Carousel({ projects }: { projects: readonly Project[] }) {
  const middle = Math.floor(projects.length / 2)
  const listRef = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState(middle)

  // Runs before the first paint, so the carousel never appears to jump.
  useLayoutEffect(() => {
    const list = listRef.current
    const card = list?.children[middle]
    if (list && card instanceof HTMLElement) list.scrollTo({ left: centreOf(list, card), behavior: 'instant' })
  }, [middle])

  const updateActive = () => {
    const list = listRef.current
    if (!list) return
    const distances = Array.from(list.children, (card) =>
      card instanceof HTMLElement ? Math.abs(centreOf(list, card) - list.scrollLeft) : Infinity)
    setActive(distances.indexOf(Math.min(...distances)))
  }

  const show = (index: number) =>
    listRef.current?.children[index]?.scrollIntoView({ inline: 'center', block: 'nearest' })

  return (
    <>
      <ul ref={listRef} onScroll={updateActive} className="carousel">
        {projects.map((project) => (
          <li key={project.id}>
            <Link to={`/work/${project.id}`} state={{ fromHome: true }} preventScrollReset className="card">
              <h3 className="font-display text-3xl sm:text-4xl">{project.title}</h3>
              <p className="mt-4 max-w-md text-lg leading-snug text-pretty">{project.summary}</p>
              <p className="mt-auto pt-8 text-sm text-muted">{project.uses.join(', ')}</p>
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex justify-center">
        {projects.map((project, i) => (
          <button
            key={project.id}
            type="button"
            className="dash"
            aria-label={`Show ${project.title}`}
            aria-current={i === active}
            onClick={() => show(i)}
          />
        ))}
      </div>
    </>
  )
}
