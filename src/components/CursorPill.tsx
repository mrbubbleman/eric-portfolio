import { motion, useMotionValue, useSpring, useTransform, useVelocity } from 'motion/react'
import { useEffect, useState } from 'react'

/** A line of code that trails the mouse. Sections set the text with `data-cursor`. */
export function CursorPill() {
  const [text, setText] = useState<string | null>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const smoothX = useSpring(x, { stiffness: 220, damping: 26 })
  const smoothY = useSpring(y, { stiffness: 220, damping: 26 })
  const rotate = useSpring(useTransform(useVelocity(smoothX), [-1200, 1200], [-14, 14]), { stiffness: 200, damping: 20 })

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    const move = (event: PointerEvent) => {
      x.set(event.clientX + 18)
      y.set(event.clientY + 20)
      const target = event.target instanceof Element ? event.target : null
      // Out of the way of anything you can click or read closely.
      const busy = target?.closest('a, button, input, dialog, .chrome, .nav, .console')
      setText(busy ? null : (target?.closest('[data-cursor]')?.getAttribute('data-cursor') ?? null))
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])

  const [, object = '', method = '', args = ''] = text?.match(/^(\w+)\.(\w+)(.*)$/) ?? []
  return (
    <motion.div aria-hidden="true" className="cursor-pill" style={{ x: smoothX, y: smoothY, rotate }} animate={{ opacity: text ? 1 : 0, scale: text ? 1 : 0.8 }}>
      <i /><span className="tok-method">{object}</span>.<span className="tok-name">{method}</span>{args}
    </motion.div>
  )
}
