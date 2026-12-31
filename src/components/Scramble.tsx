import { useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

const GLYPHS = '#%&$@+=/\\<>01'

/** One huge letter that flickers through symbols before settling. Point at it to run it again. */
export function ScrambleLetter({ children, delay = 0 }: { children: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useInView(ref, { once: true, amount: 0.4 })
  const still = useReducedMotion()
  const [run, setRun] = useState(0)
  const [glyph, setGlyph] = useState<string | null>(null)

  useEffect(() => {
    if (!seen || still) return
    let ticks = -Math.round((run === 0 ? delay : 0) / 50)
    const timer = setInterval(() => {
      ticks++
      if (ticks > 9) {
        clearInterval(timer)
        setGlyph(null)
      } else if (ticks >= 0) setGlyph(GLYPHS[Math.floor(Math.random() * GLYPHS.length)] ?? null)
    }, 50)
    return () => clearInterval(timer)
  }, [seen, still, run, delay])

  return (
    <span ref={ref} aria-hidden="true" className="letter" onPointerEnter={() => setRun((n) => n + 1)}>{glyph ?? children}</span>
  )
}
