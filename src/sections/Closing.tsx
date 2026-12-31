import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { PlusButton } from '../components/PlusButton'
import { profile } from '../data/profile'

export function Closing() {
  const track = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: track, offset: ['start end', 'end end'] })
  const opacity = useTransform(scrollYProgress, [0.35, 0.6], [0.12, 1])
  const rings = useTransform(scrollYProgress, [0.2, 1], [0.4, 1.5])
  return (
    <section ref={track} className="closing" data-cursor="eric.reply();">
      <div className="closing-view">
        <motion.div className="closing-rings" aria-hidden="true" style={{ scale: rings }} />
        <motion.div style={{ opacity }}>
          <h2 className="display">Got a process<br />that’s still manual?<br /><span>Let’s fix it.</span></h2>
          <div className="mt-10"><PlusButton href={`mailto:${profile.email}`}>Email me</PlusButton></div>
        </motion.div>
      </div>
    </section>
  )
}
