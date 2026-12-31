import { motion } from 'motion/react'
import { useState, type PointerEvent } from 'react'
import { PlusButton } from '../components/PlusButton'
import { profile } from '../data/profile'
import { Shader } from '../gl/Shader'
import { cityFrag } from '../gl/shaders'
import { drawSkyline } from '../gl/skyline'
import { Trail } from '../gl/trail'

const CELL = 19

export function Hero() {
  const [trail] = useState(() => new Trail(CELL, 85, 2.2))

  const follow = (event: PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    trail.move(event.clientX - box.left, event.clientY - box.top)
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
          <span className="line"><motion.span
            initial={{ y: '105%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >Software developer</motion.span></span>
        </h1>
        <div>
          <p>I’m {profile.name}, in Calgary. I build backend services, data pipelines and automations that take over work people were doing by hand.</p>
          <div className="mt-6"><PlusButton to="/#work">See my projects</PlusButton></div>
        </div>
      </div>
    </header>
  )
}
