import type { CSSProperties, ReactNode } from 'react'
import { education, jobs, type Gradient } from '../data/jobs'
import { Shader } from '../gl/Shader'
import { barFrag } from '../gl/shaders'

interface EntryProps {
  id: string
  index: number
  name: string
  place: string
  dates: string
  title: string
  colors: Gradient
  children?: ReactNode
}

/** A gradient bar, then what happened there. */
function Entry({ id, index, name, place, dates, title, colors: [from, to], children }: EntryProps) {
  const style = { '--i': index } as CSSProperties
  return (
    <>
      <div className="job-bar" style={style}>
        <Shader frag={barFrag} density={0.6} className="absolute inset-0" uniforms={() => ({ uFrom: from, uTo: to, uSeed: index + 1 })} />
        <h3 className="display">{name}</h3>
        <p className="job-dates"><span>{place}<br /></span>{dates}</p>
      </div>
      <article id={id} className="job" style={style}>
        <h4>{title}</h4>
        {children}
      </article>
    </>
  )
}

/** The resume's jobs and degree. Each bar sticks under the last one, so they pile up as you read. */
export function Experience() {
  return (
    <section id="experience" className="experience" data-cursor="eric.automate();">
      <h2 className="display">Where I’ve<br />done it</h2>
      <div className="jobs">
        {jobs.map(({ id, role, company, place, start, end, points, uses, colors }, i) => (
          <Entry key={id} id={id} index={i} name={company} place={place} dates={`${start} to ${end}`} title={role} colors={colors}>
            <div>
              <ul className="points">{points.map((point) => <li key={point}>{point}</li>)}</ul>
              <ul className="tools" aria-label="Built with">{uses.map((tech) => <li key={tech}>{tech}</li>)}</ul>
            </div>
          </Entry>
        ))}
        <Entry
          id="education"
          index={jobs.length}
          name={education.school}
          place={education.place}
          dates={education.year}
          title={education.degree}
          colors={education.colors}
        />
      </div>
    </section>
  )
}
