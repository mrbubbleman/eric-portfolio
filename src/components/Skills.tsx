import { startTransition, useEffect, useRef, useState, ViewTransition } from 'react'
import { Link } from 'react-router'
import { skillGroups, type Skill } from '../data/skills'
import { evidenceFor } from '../lib/evidence'

/** Every skill on the resume. Picking one lists the jobs and projects that used it. */
export function Skills() {
  const [selected, setSelected] = useState<Skill>('Python')
  const panel = useRef<HTMLDivElement>(null)
  const shown = useRef(selected)

  // The panel sits below the list, so bring it into view when the skill changes.
  useEffect(() => {
    if (shown.current === selected) return
    shown.current = selected
    panel.current?.scrollIntoView({ block: 'nearest' })
  }, [selected])

  return (
    <>
      <p className="mt-4 text-muted">Pick a highlighted skill to see where I’ve used it.</p>
      <dl className="mt-6 space-y-4">
        {skillGroups.map((group) => (
          <div key={group.name} className="grid gap-x-6 gap-y-1 sm:grid-cols-[9rem_1fr]">
            <dt className="py-1 text-muted">{group.name}</dt>
            <dd className="flex flex-wrap gap-1.5">
              {group.skills.map((skill) =>
                evidenceFor(skill).length > 0 ? (
                  <button
                    key={skill}
                    type="button"
                    className="chip-button"
                    aria-pressed={skill === selected}
                    onClick={() => startTransition(() => setSelected(skill))}
                  >
                    {skill}
                  </button>
                ) : (
                  <span key={skill} className="px-2 py-1 text-muted">{skill}</span>
                ),
              )}
            </dd>
          </div>
        ))}
      </dl>
      <div ref={panel} aria-live="polite" className="mt-10 scroll-mb-28 rounded-2xl bg-soft p-6">
        <h3>Where I’ve used {selected}</h3>
        <ul className="mt-3 space-y-2">
          {evidenceFor(selected).map(({ href, title, detail }) => (
            <ViewTransition key={href}>
              <li className="flex flex-wrap justify-between gap-x-6">
                <Link className="link" to={href}>{title}</Link>
                <span className="text-muted">{detail}</span>
              </li>
            </ViewTransition>
          ))}
        </ul>
      </div>
    </>
  )
}
