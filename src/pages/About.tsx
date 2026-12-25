import photoLarge from '../assets/eric-1200.webp'
import photoSmall from '../assets/eric-640.webp'
import { Skills } from '../components/Skills'
import { education, jobs } from '../data/jobs'
import { resumeUrl } from '../data/profile'
import { useTitle } from '../lib/useTitle'

export function Component() {
  useTitle('About')
  return (
    <div className="column pt-12 pb-28">
      <img
        className="polaroid"
        src={photoLarge}
        srcSet={`${photoSmall} 640w, ${photoLarge} 1200w`}
        sizes="16rem"
        width={1200}
        height={1286}
        alt="Eric in a blue hoodie, sitting on a yellow bench beside a large bear statue"
      />
      <h1 className="heading mt-14 text-3xl!">Hey, I’m Eric Lee</h1>
      <div className="mt-4 space-y-4 text-muted">
        <p>
          I’m a developer at <strong>the City of Calgary</strong>, where I build tools that replace manual, repetitive
          work. I like finding the error-prone part of a process and building something dependable to fix it.
        </p>
        <p>
          Before that I worked with data at <strong>Dell Technologies</strong> and <strong>Cybera</strong>, and studied
          computer science at the <strong>University of Alberta</strong>.
        </p>
        <p>Outside of coding, I love <strong>bouldering</strong> and reading manga like <strong>Berserk</strong>.</p>
      </div>

      <h2 className="heading mt-20 flex items-baseline justify-between border-b border-line pb-4">
        Work <a className="link font-sans text-base" href={resumeUrl}>Resume</a>
      </h2>
      <ol className="mt-8 space-y-12">
        {jobs.map((job) => (
          <li key={job.id} id={job.id}>
            <h3>{job.role} <span className="text-muted">@ {job.company}</span></h3>
            <p className="text-sm text-muted">{job.start} to {job.end}, {job.place}</p>
            <ul className="points mt-4 text-muted">
              {job.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </li>
        ))}
      </ol>

      <h2 id="education" className="heading mt-20 border-b border-line pb-4">Education</h2>
      <p className="mt-6">{education.degree} <span className="text-muted">@ {education.school}</span></p>
      <p className="text-sm text-muted">{education.year}, {education.place}</p>

      <h2 className="heading mt-20 border-b border-line pb-4">Skills</h2>
      <Skills />
    </div>
  )
}
