import { useState } from 'react'
import { Link } from 'react-router'
import { isIcon, PixelIcon, type IconName } from '../components/PixelIcon'
import { socials } from '../data/profile'
import { projects } from '../data/projects'

const order = ['forkpoint', 'calgary-311', 'gym-buddy', 'social-network', 'qr-hunter']
const sorted = projects.toSorted((a, b) => order.indexOf(a.id) - order.indexOf(b.id))

/** Tiles that dissolve into the page to show their description. The last one pointed at stays open. */
export function Projects() {
  const [open, setOpen] = useState(0)
  const face = (icon: IconName, title: string, text: string) => (
    <>
      <span className="tile-half" /><span className="tile-half" />
      <span className="tile-top">
        <PixelIcon name={icon} />
        <span className="tile-arrow" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M2 10h15M11.5 4.5 17 10l-5.5 5.5" /></svg></span>
      </span>
      <span className="tile-copy"><h3>{title}</h3><span className="tile-text"><span>{text}</span></span></span>
    </>
  )
  const events = (i: number) => ({ className: 'tile', 'data-open': open === i, onPointerEnter: () => setOpen(i), onFocus: () => setOpen(i) })

  return (
    <section id="work" className="projects" data-cursor="open.project();">
      <h2 className="display">What I’ve built<br /><span>on my own time</span></h2>
      <ul>
        {sorted.map((project, i) => (
          <li key={project.id}>
            <Link to={`/work/${project.id}`} state={{ fromHome: true }} preventScrollReset {...events(i)}>
              {face(isIcon(project.id) ? project.id : 'github', project.title, project.summary)}
            </Link>
          </li>
        ))}
        <li>
          <a href={socials[0].href} {...events(sorted.length)}>{face('github', 'More on GitHub', 'The code for all of these, and for this website.')}</a>
        </li>
      </ul>
    </section>
  )
}
