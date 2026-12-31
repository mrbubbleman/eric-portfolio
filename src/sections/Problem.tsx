import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { problems } from '../data/home'
import { Shader } from '../gl/Shader'
import { scanFrag } from '../gl/shaders'

const STEPS = problems.length + 1
const frames = [{ width: 66, height: 56 }, { width: 54, height: 58 }, { width: 72, height: 48 }, { width: 74, height: 38 }] as const
const spots = [[8, 12], [74, 20], [5, 58], [78, 66], [22, 88], [62, 86], [40, 7]] as const
const solutionNotes = ['find(slow_step)\nbuild(fix)\ntest(fix)', 'while risk > 0:\n  add_check()', 'hours_saved += 35\nreturn hours_saved']

/** Pins to the screen while three problems, then the answer, scroll through one frame. */
export function Problem() {
  const track = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] })
  const [step, setStep] = useState(0)
  const [filled, setFilled] = useState(0)
  const position = useRef(0)
  const still = useReducedMotion()
  const thread = useTransform(scrollYProgress, [0.9, 1], [0, 1])

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    position.current = progress * STEPS
    const now = Math.min(STEPS - 1, Math.floor(position.current))
    setStep(now)
    setFilled(Math.floor((position.current - now) * 4))
  })

  const frame = frames[step] ?? frames[0]
  const problem = problems[step]
  return (
    <section id="problem" ref={track} className="problem">
      <div className="sr-only">
        <h2>The problem</h2>
        <p>{problems.map(({ lines }) => `${lines.join(' ')}.`).join(' ')}</p>
        <h2>The solution</h2>
        <p>Find the step that goes wrong most, and build something dependable to do it.</p>
      </div>
      <div className="problem-view" aria-hidden="true">
        <Shader
          frag={scanFrag}
          density={1}
          className="absolute inset-0"
          uniforms={() => {
            const within = position.current - Math.floor(position.current)
            const at = Math.floor(position.current)
            return { uBand: 0.2 + within * 0.6, uRed: at === 1 ? 1 : 0, uPower: at >= 3 ? 0 : Math.min(1, within * 8 + 0.15, (1 - within) * 8 + 0.15) }
          }}
        />
        <Notes texts={problem?.notes ?? solutionNotes} />
        <motion.div
          className="problem-frame"
          data-last={!problem}
          initial={false}
          animate={{ width: `${frame.width}%`, height: `${frame.height}%` }}
          transition={{ duration: still ? 0 : 0.7, ease: [0.7, 0, 0.2, 1] }}
        >
          {[0, 1, 2, 3].map((corner) => <i key={corner} data-red={step === 1 && corner === 1} />)}
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={step}
              className="problem-words"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0.3, 1] }}
              exit={{ opacity: [1, 0.2, 0.6, 0] }}
              transition={{ duration: 0.4 }}
            >
              {problem
                ? problem.lines.map((line, i) => (
                  <p key={line} className="raster" data-hollow={step === 1 && i > filled}>{line}</p>
                ))
                : <><p className="raster text-accent">The solution</p><p className="display">Find the step that goes wrong most, and build something dependable to do it</p></>}
            </motion.div>
          </AnimatePresence>
        </motion.div>
        <motion.span className="thread" style={{ scaleY: thread }} />
      </div>
    </section>
  )
}

/** Faint fragments of text that keep moving to new spots. */
function Notes({ texts }: { texts: readonly string[] }) {
  const [turn, setTurn] = useState(0)
  const still = useReducedMotion()
  useEffect(() => {
    if (still) return
    const timer = setInterval(() => setTurn((n) => n + 1), 2600)
    return () => clearInterval(timer)
  }, [still])
  return texts.concat(texts).map((text, i) => {
    const [left, top] = spots[(i * 2 + turn * 3) % spots.length] ?? spots[0]
    return <pre key={`${turn}-${i}`} className="note" style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${i * 0.12}s` }}>{text}</pre>
  })
}
