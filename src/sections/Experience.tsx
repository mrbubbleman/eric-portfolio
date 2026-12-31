import { Fragment, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { jobStories } from '../data/home'
import { jobs } from '../data/jobs'
import { Shader } from '../gl/Shader'
import { barFrag } from '../gl/shaders'

/** Each job's bar sticks under the last one, so they pile up as you read. */
export function Experience() {
  return (
    <section id="experience" className="experience" data-cursor="eric.automate();">
      <h2 className="display">Where I’ve<br />done it</h2>
      <div className="jobs">
        {jobs.map((job, i) => {
          const story = jobStories[job.id]
          if (!story) return null
          const [from, to] = story.colors
          return (
            <Fragment key={job.id}>
              <Link to={`/about#${job.id}`} className="job-bar" style={{ '--i': i } as CSSProperties} aria-label={`${job.role}, ${job.company}. Full details`}>
                <Shader frag={barFrag} density={0.6} className="absolute inset-0" uniforms={() => ({ uFrom: from, uTo: to, uSeed: i + 1 })} />
                <span className="display">{job.company}</span>
                <span className="job-dates"><span>{job.role}<br /></span>{job.start} to {job.end}</span>
              </Link>
              <article className="job">
                <h3>{story.lead}</h3>
                <dl>
                  {story.wins.map(([title, detail]) => <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>)}
                </dl>
                <ul aria-label="Built with">{job.uses.map((tech) => <li key={tech}>{tech}</li>)}</ul>
              </article>
            </Fragment>
          )
        })}
      </div>
    </section>
  )
}
