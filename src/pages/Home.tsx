import { AnimatePresence } from 'motion/react'
import { useParams } from 'react-router'
import { ProjectSheet } from '../components/ProjectSheet'
import { Skills } from '../components/Skills'
import { projects } from '../data/projects'
import { Closing } from '../sections/Closing'
import { Experience } from '../sections/Experience'
import { Hero } from '../sections/Hero'
import { Intro } from '../sections/Intro'
import { Live } from '../sections/Live'
import { Meet } from '../sections/Meet'
import { Problem } from '../sections/Problem'
import { Projects } from '../sections/Projects'

/** Also renders /work/:id, as a sheet on top, so the page behind keeps its place. */
export function Component() {
  const { id } = useParams()
  const project = projects.find((p) => p.id === id)

  return (
    <>
      <Hero />
      <Intro />
      <Problem />
      <Meet />
      <Experience />
      <Live />
      <Projects />
      <section id="skills" className="skills-section">
        <h2 className="display">Tools, and<br /><span>where I used them</span></h2>
        <Skills />
      </section>
      <Closing />
      <AnimatePresence>{project && <ProjectSheet key={project.id} project={project} />}</AnimatePresence>
    </>
  )
}
