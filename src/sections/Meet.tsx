import { useInView, useReducedMotion, useScroll } from 'motion/react'
import { useRef, useState, type CSSProperties } from 'react'
import photoLarge from '../assets/eric-1200.webp'
import { PlusButton } from '../components/PlusButton'
import { ScrambleLetter } from '../components/Scramble'
import { resumeUrl } from '../data/profile'
import { Shader } from '../gl/Shader'
import { portraitFrag } from '../gl/shaders'
import { Trail } from '../gl/trail'

const letters = [
  ...[...'HEY'].map((letter, i) => ({ letter, row: 1, column: i + 1 })),
  ...[...'I’M'].map((letter, i) => ({ letter, row: 3, column: i + 5 })),
  ...[...'ERICLEE'].map((letter, i) => ({ letter, row: 6, column: i + 1 })),
]
const cells = Array.from({ length: 63 }, (_, i) => i)

const loadPhoto = async () => {
  const photo = new Image()
  photo.src = photoLarge
  await photo.decode()
  return photo
}

export function Meet() {
  const photo = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: photo, offset: ['start end', 'center center'] })
  const still = useReducedMotion()
  const [trail] = useState(() => new Trail(16, 90, 1.6))

  return (
    <section id="eric" data-tone="light">
      <div className="meet">
        <h2 className="sr-only">Hey, I’m Eric Lee</h2>
        <div className="meet-cells" aria-hidden="true">{cells.map((i) => <i key={i} />)}</div>
        <p className="meet-lead">I like finding the error-prone part of a process and building something dependable to fix it.</p>
        <p className="meet-note"><span>Hello,<br />I am<br />Eric.</span><b>The<br />developer<br />behind this</b></p>
        <div
          ref={photo}
          className="meet-photo"
          role="img"
          aria-label="Eric in a blue hoodie, sitting on a bench beside a large bear statue"
          data-cursor="eric.wave();"
          onPointerMove={(event) => {
            const box = event.currentTarget.getBoundingClientRect()
            trail.move(event.clientX - box.left, event.clientY - box.top)
          }}
          onPointerLeave={() => trail.leave()}
        >
          <Shader
            frag={portraitFrag}
            className="size-full"
            density={1}
            image={loadPhoto}
            trail={(frame) => trail.read(frame)}
            uniforms={() => ({ uReveal: still ? 1 : scrollYProgress.get() })}
            fallback={<img src={photoLarge} alt="" className="size-full object-cover" />}
          />
        </div>
        <p className="meet-side">Off the clock,{' '}<br />I go bouldering, play volleyball{' '}<br />and read manga like Berserk{' '}<br />and Oyasumi Punpun.</p>
        {letters.map(({ letter, row, column }) => (
          <div key={`${row}-${column}`} className="meet-letter" data-row={row} style={{ gridArea: `${row} / ${column}` } as CSSProperties}>
            <ScrambleLetter delay={column * 60}>{letter}</ScrambleLetter>
          </div>
        ))}
      </div>
      <Impact />
    </section>
  )
}

const accuracies = Array.from({ length: 12 }, (_, i) => 91 - i)

function Impact() {
  const cards = useRef<HTMLDivElement>(null)
  const seen = useInView(cards, { once: true, amount: 0.25 })
  return (
    <div className="impact" data-seen={seen} data-cursor="work.measure();">
      <h2 className="display">Hours back, backlogs gone, matches in sync.</h2>
      <p>Numbers from my jobs at the City of Calgary and Dell, and from Forkpoint, the game engine I wrote in C++.</p>
      <div ref={cards} className="impact-cards">
        <article className="card-sun">
          <h3>Hours of manual reporting removed every week</h3>
          <div className="sun" aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <i key={i} style={{ '--i': i } as CSSProperties} />)}</div>
          <p className="raster">35</p>
        </article>
        <article className="card-dial">
          <h3>Accuracy sorting NBA players into 5 positions</h3>
          <p className="sr-only">About 91%</p>
          <div className="dial" aria-hidden="true"><ul className="raster">{accuracies.map((n) => <li key={n}>{n}</li>)}</ul><span className="raster">%</span></div>
        </article>
        <article className="card-orb">
          <p className="raster">4.2x</p>
          <h3>faster than scalar code, after vectorizing Forkpoint’s physics and AI</h3>
          <div className="stars" aria-hidden="true">{Array.from({ length: 22 }, (_, i) => (
            <i key={i} style={{ left: `${(i * 37) % 100}%`, top: `${(i * 61) % 100}%`, animationDelay: `${(i % 7) * -0.9}s` }} />
          ))}</div>
          <div className="orb" aria-hidden="true" />
        </article>
        <article className="card-stacks">
          <h3>Forms that no longer need typing</h3>
          <div className="stacks" aria-hidden="true">{[9, 16, 24].map((height) => (
            <div key={height}>{Array.from({ length: height }, (_, i) => <i key={i} style={{ '--i': i, '--x': `${((i * 7) % 5) - 2}px` } as CSSProperties} />)}</div>
          ))}</div>
          <p className="raster">12,000</p>
        </article>
        <article className="card-dots">
          <div className="dots" aria-hidden="true">{Array.from({ length: 256 }, (_, i) => (
            <i key={i} style={{ '--i': (i % 16) + Math.floor(i / 16) } as CSSProperties} />
          ))}</div>
          <div><h3>Futures Forkpoint simulates in half a millisecond</h3><p className="raster">256</p></div>
        </article>
      </div>
      <div className="impact-more"><PlusButton href={resumeUrl}>Read my resume</PlusButton></div>
    </div>
  )
}
