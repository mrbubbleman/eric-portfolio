import photoLarge from '../assets/eric-1200.webp'
import photoSmall from '../assets/eric-640.webp'
import { PlusButton } from '../components/PlusButton'
import { Skills } from '../components/Skills'
import { education, jobs } from '../data/jobs'
import { resumeUrl } from '../data/profile'
import { useTitle } from '../lib/useTitle'

export function Component() {
  useTitle('About')
  return (
    <div className="about">
      <div id="about" className="about-top">
        <div>
          <h1>Hey, I’m Eric Lee</h1>
          <p>
            I’m a developer at the <strong>City of Calgary</strong>. I work with <strong>Python</strong>, <strong>SQL Server</strong>,{' '}
            <strong>Azure Logic Apps</strong>, <strong>Power Automate</strong> and <strong>Copilot Studio</strong>. For web
            apps and APIs I use <strong>TypeScript</strong>, <strong>React</strong>, <strong>FastAPI</strong> and <strong>Django</strong>.
          </p>
          <p>
            Outside of coding, I love <strong>bouldering</strong>, <strong>volleyball</strong> and reading manga like{' '}
            <strong>Berserk</strong> and <strong>Oyasumi Punpun</strong>.
          </p>
          <div className="mt-8"><PlusButton href={resumeUrl}>Read my resume</PlusButton></div>
        </div>
        <img
          src={photoLarge}
          srcSet={`${photoSmall} 640w, ${photoLarge} 1200w`}
          sizes="(min-width: 60rem) 26rem, 90vw"
          width={1200}
          height={1286}
          alt="Eric in a blue hoodie, sitting on a yellow bench beside a large bear statue"
        />
      </div>

      <h2 id="work-history" className="display">Work</h2>
      <ol className="about-jobs">
        {jobs.map((job) => (
          <li key={job.id} id={job.id}>
            <div>
              <h3>{job.role}</h3>
              <p>{job.company}</p>
              <p className="text-muted">{job.start} to {job.end}<br />{job.place}</p>
            </div>
            <ul className="points">{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </li>
        ))}
      </ol>

      <h2 id="education" className="display">Education</h2>
      <ol className="about-jobs">
        <li>
          <div><h3>{education.school}</h3><p className="text-muted">{education.year}<br />{education.place}</p></div>
          <p>{education.degree}</p>
        </li>
      </ol>

      <h2 id="skills" className="display">Skills</h2>
      <Skills />
    </div>
  )
}
