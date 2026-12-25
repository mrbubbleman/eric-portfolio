import { AnimatePresence } from 'motion/react'
import { Link, useParams } from 'react-router'
import { Carousel } from '../components/Carousel'
import { ProjectSheet } from '../components/ProjectSheet'
import { education, jobs } from '../data/jobs'
import { profile } from '../data/profile'
import { projects } from '../data/projects'

/** Also renders /work/:id, as a sheet on top, so the page behind keeps its place. */
export function Component() {
  const { id } = useParams()
  const project = projects.find((p) => p.id === id)

  return (
    <>
      <section className="column pt-16 sm:pt-20">
        <h1 className="heading text-3xl!">I’m {profile.name}</h1>
        <p className="mt-3 max-w-xl text-2xl leading-snug text-muted">{profile.intro}</p>
        <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-muted">
          <span>Currently building <Link className="chip" to="/about#city-developer">@ City of Calgary</Link></span>
          <span>Computer Science <Link className="chip" to="/about#education">@ {education.school}</Link></span>
        </p>
      </section>

      <section className="pt-24" aria-labelledby="work">
        <h2 id="work" className="column heading border-b border-line pb-4">Latest work</h2>
        <Carousel projects={projects} />
      </section>

      <section className="column pt-24 pb-28" aria-labelledby="experience">
        <h2 id="experience" className="heading border-b border-line pb-4">Experience</h2>
        <ul className="mt-3">
          {jobs.map((job) => (
            <li key={job.id}>
              <Link to={`/about#${job.id}`} className="row">
                <span>{job.role} <span className="text-muted">@ {job.company}</span></span>
                <span className="text-muted">{job.start} to {job.end}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <AnimatePresence>{project && <ProjectSheet key={project.id} project={project} />}</AnimatePresence>
    </>
  )
}
