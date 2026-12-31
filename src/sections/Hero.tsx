import { motion } from 'motion/react'
import { useState, type PointerEvent } from 'react'
import { PlusButton } from '../components/PlusButton'
import { findings } from '../data/home'
import { profile } from '../data/profile'
import { Shader } from '../gl/Shader'
import { cityFrag } from '../gl/shaders'
import { drawSkyline } from '../gl/skyline'
import { Trail } from '../gl/trail'

const CELL = 19

export function Hero() {
  const [trail] = useState(() => new Trail(CELL, 85, 2.2))
  const [open, setOpen] = useState<number | null>(0)
  const [fixed, setFixed] = useState<ReadonlySet<number>>(new Set())

  const follow = (event: PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    trail.move(event.clientX - box.left, event.clientY - box.top)
  }
  const fix = (index: number) => {
    const next = new Set(fixed).add(index)
    setFixed(next)
    const rest = findings.findIndex((_, i) => !next.has(i))
    setOpen(rest < 0 ? null : rest)
  }

  return (
    <header id="top" className="hero" onPointerMove={follow} onPointerLeave={() => trail.leave()}>
      <Shader
        frag={cityFrag}
        className="absolute inset-0"
        image={drawSkyline}
        trail={(frame) => trail.read(frame)}
        uniforms={({ seconds }) => ({ uCell: CELL, uIntro: Math.min(1, seconds / 1.8) })}
      />
      <div className="hero-copy">
        <h1>
          {['Software developer.', 'Manual work, automated.'].map((text, i) => (
            <span key={text} className="line"><motion.span
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.15 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >{text}</motion.span></span>
          ))}
        </h1>
        <div>
          <p>I’m {profile.name}, in Calgary. I build backend services, data pipelines and automation that take over work people were doing by hand.</p>
          <div className="mt-6"><PlusButton to="/#work">See my projects</PlusButton></div>
        </div>
      </div>
      <ul className="findings" aria-label="Manual work I’ve automated">
        {findings.map((finding, i) => {
          const done = fixed.has(i)
          return (
            <motion.li
              key={finding.found}
              className="finding"
              data-open={open === i && !done}
              data-fixed={done}
              style={{ left: `${finding.x}%`, top: `${finding.y}%`, zIndex: open === i ? 2 : 1 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0.2, 1] }}
              transition={{ duration: 0.4, delay: 1.5 + i * 0.16 }}
              onPointerEnter={(event) => event.pointerType === 'mouse' && !done && setOpen(i)}
            >
              <button type="button" className="finding-tag" disabled={done} aria-expanded={done ? undefined : open === i} onClick={() => setOpen(i)}>
                <i aria-hidden="true" />{done ? finding.fixed : finding.found}
              </button>
              {!done && (
                <div className="finding-box">
                  <button type="button" tabIndex={open === i ? 0 : -1} aria-label={`Automate: ${finding.found}`} onClick={() => fix(i)}>Automate</button>
                </div>
              )}
            </motion.li>
          )
        })}
      </ul>
    </header>
  )
}
