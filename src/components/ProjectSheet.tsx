import { motion, useDragControls } from 'motion/react'
import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router'
import type { Project } from '../data/projects'
import { useTitle } from '../lib/useTitle'

/** A project's details, in a sheet over the home page. Close it with Escape, the button, a click outside, or a drag down. */
export function ProjectSheet({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const drag = useDragControls()
  const navigate = useNavigate()
  const { state } = useLocation()
  useTitle(project.title)

  // A native modal dialog traps focus and makes the page behind it inert.
  useLayoutEffect(() => {
    const el = dialog.current
    if (el && !el.open) el.showModal()
    return () => el?.close()
  }, [])

  const close = () => {
    const cameFromHome = typeof state === 'object' && state !== null && 'fromHome' in state
    if (cameFromHome) navigate(-1)
    else navigate('/', { preventScrollReset: true })
  }

  return (
    <dialog
      ref={dialog}
      className="sheet-dialog"
      aria-labelledby="project-title"
      onCancel={(event) => {
        event.preventDefault()
        close()
      }}
      onClick={(event) => event.target === event.currentTarget && close()}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[#040c0e]/80"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />
      <motion.article
        className="sheet"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', duration: 0.5, bounce: 0.08 }}
        drag="y"
        dragControls={drag}
        dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.8 }}
        onDragEnd={(_, { offset, velocity }) => {
          if (offset.y > 140 || velocity.y > 600) close()
        }}
      >
        <div className="sheet-handle" onPointerDown={(event) => drag.start(event)} />
        <button type="button" className="sheet-close" aria-label="Close" onClick={close}>
          <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true">
            <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
        <div className="sheet-scroll">
          <div className="column pt-14 pb-28">
            <h2 id="project-title" className="sheet-title">{project.title}</h2>
            <p className="mt-3 text-xl leading-snug text-muted">{project.summary}</p>

            {project.note && <p className="mt-3 text-muted">{project.note}</p>}
            {project.shots && (
              <ul className="shots">
                {project.shots.map(({ src, alt }) => <li key={src}><img src={src} alt={alt} width={390} height={844} /></li>)}
              </ul>
            )}

            <dl className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-[1fr_2fr_1fr]">
              <Fact name="Type">{project.type}</Fact>
              <Fact name="Built with">{project.uses.join(', ')}</Fact>
              <Fact name="Code"><a className="link" href={project.repo}>View on GitHub</a></Fact>
            </dl>

            <ul className="points mt-10">
              {project.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </div>
        </div>
      </motion.article>
    </dialog>
  )
}

function Fact({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div>
      <dt>{name}</dt>
      <dd className="mt-1 text-muted">{children}</dd>
    </div>
  )
}
