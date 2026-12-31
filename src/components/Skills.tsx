import { startTransition, useState, ViewTransition } from 'react'
import { Link } from 'react-router'
import { skillGroups, type Skill } from '../data/skills'
import { evidenceFor } from '../lib/evidence'

type Group = (typeof skillGroups)[number]
const firstUsed = (group: Group): Skill => group.skills.find((skill) => evidenceFor(skill).length > 0) ?? group.skills[0]

/** Every skill on the resume. Picking one lists the jobs and projects that used it. */
export function Skills() {
  const [group, setGroup] = useState<Group>(skillGroups[0])
  const [selected, setSelected] = useState<Skill>('Python')

  return (
    <div className="skills">
      <ul className="skill-tabs">
        {skillGroups.map((item) => (
          <li key={item.name}>
            <button
              type="button"
              aria-pressed={item === group}
              onClick={() => startTransition(() => {
                setGroup(item)
                setSelected(firstUsed(item))
              })}
            >{item.name}</button>
          </li>
        ))}
      </ul>
      <div className="skill-panel">
        <div>
          <p className="text-muted">Pick an outlined skill to see where I’ve used it.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {group.skills.map((skill) =>
              evidenceFor(skill).length > 0 ? (
                <button
                  key={skill}
                  type="button"
                  className="chip-button"
                  aria-pressed={skill === selected}
                  onClick={() => startTransition(() => setSelected(skill))}
                >{skill}</button>
              ) : (
                <span key={skill} className="chip-plain">{skill}</span>
              ),
            )}
          </div>
        </div>
        <div aria-live="polite" className="skill-evidence">
          <h3>Where I’ve used {selected}</h3>
          <ul>
            {evidenceFor(selected).map(({ href, title, detail }) => (
              <ViewTransition key={href}>
                <li><Link className="link" to={href}>{title}</Link><span>{detail}</span></li>
              </ViewTransition>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
