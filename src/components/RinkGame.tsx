import { useEffect, useEffectEvent, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { drawRink, VIEW } from '../engine/drawRink'
import { loadEngine, type Engine, type Input } from '../engine/forkpoint'

const SHIFT_SECONDS = 60
const TICK = 1 / 60
/** How long a press of Shoot or Pass waits for you to have the puck, in ticks. */
const ACTION_TICKS = 15

type Phase = 'idle' | 'playing' | 'over'
type Action = NonNullable<Input['action']>
interface Hud { you: number; engine: number; seconds: number }

const freshHud: Hud = { you: 0, engine: 0, seconds: SHIFT_SECONDS }
const directions: Partial<Record<string, readonly [number, number]>> = {
  ArrowLeft: [-1, 0], a: [-1, 0], ArrowRight: [1, 0], d: [1, 0],
  ArrowUp: [0, -1], w: [0, -1], ArrowDown: [0, 1], s: [0, 1],
}
const keyName = (event: KeyboardEvent) => (event.key.length === 1 ? event.key.toLowerCase() : event.key)

/** Forkpoint, compiled to WebAssembly. Its AI plays both sides until you take over blue. */
export function RinkGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const engineRef = useRef<Engine>(null)
  const keys = useRef(new Set<string>())
  const pointer = useRef<{ x: number; y: number }>(null)
  const action = useRef<{ kind: Action; ticks: number }>(null)
  const ticksPlayed = useRef(0)
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading')
  const [phase, setPhase] = useState<Phase>('idle')
  const [hud, setHud] = useState(freshHud)

  const draw = useEffectEvent(() => {
    const canvas = canvasRef.current
    if (canvas && engineRef.current) drawRink(canvas, engineRef.current, phase === 'playing')
  })

  const readInput = (engine: Engine): Input => {
    let x = 0
    let y = 0
    for (const key of keys.current) {
      const [dx, dy] = directions[key] ?? [0, 0]
      x += dx
      y += dy
    }
    if (pointer.current) {
      const me = engine.body(engine.controlled())
      x = pointer.current.x - me.x
      y = pointer.current.y - me.y
      if (Math.hypot(x, y) < 0.4) x = y = 0
    }
    const length = Math.hypot(x, y) || 1
    return { x: x / length, y: y / length, action: action.current?.kind ?? null }
  }

  const advance = useEffectEvent((ticks: number) => {
    const engine = engineRef.current
    if (!engine) return
    for (let i = 0; i < ticks; i++) {
      if (phase !== 'playing') {
        if (phase === 'idle') engine.tick(null)
        continue
      }
      const released = engine.tick(readInput(engine))
      if (action.current && (released || --action.current.ticks <= 0)) action.current = null
      ticksPlayed.current++
      const seconds = Math.max(0, SHIFT_SECONDS - Math.floor(ticksPlayed.current / 60))
      const score = engine.score()
      if (seconds !== hud.seconds || score.you !== hud.you || score.engine !== hud.engine) setHud({ ...score, seconds })
      if (seconds === 0) {
        setPhase('over')
        break
      }
    }
    draw()
  })

  // Load the engine and run it only while the rink is near the screen.
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let last = 0
    let owed = 0
    let loading = false
    let gone = false

    const loop = (now: number) => {
      owed += Math.min(0.1, (now - last) / 1000)
      last = now
      const ticks = Math.floor(owed / TICK)
      owed -= ticks * TICK
      // With reduced motion, nothing moves until you press Play.
      if (ticks > 0 && !(still.matches && canvas.dataset.phase === 'idle')) advance(ticks)
      frame = requestAnimationFrame(loop)
    }
    const run = () => {
      cancelAnimationFrame(frame)
      last = performance.now()
      frame = requestAnimationFrame(loop)
    }

    const visibility = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return cancelAnimationFrame(frame)
      if (engineRef.current) return run()
      if (loading) return
      loading = true
      loadEngine().then(
        (engine) => {
          if (gone) return
          engine.start(7)
          engineRef.current = engine
          setStatus('ready')
          draw()
          run()
        },
        () => !gone && setStatus('failed'),
      )
    }, { rootMargin: '200px' })
    visibility.observe(canvas)

    const resize = new ResizeObserver(() => {
      const density = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(canvas.clientWidth * density)
      canvas.height = Math.round((canvas.width * VIEW.height) / VIEW.width)
      draw()
    })
    resize.observe(canvas)

    return () => {
      gone = true
      cancelAnimationFrame(frame)
      visibility.disconnect()
      resize.disconnect()
    }
  }, [])

  const play = () => {
    engineRef.current?.start(Math.floor(Math.random() * 1e6) + 1)
    ticksPlayed.current = 0
    action.current = null
    keys.current.clear()
    setHud(freshHud)
    setPhase('playing')
    canvasRef.current?.focus({ preventScroll: true })
  }

  const act = (kind: Action) => {
    action.current = { kind, ticks: ACTION_TICKS }
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if (phase !== 'playing' || event.ctrlKey || event.metaKey || event.altKey) return
    const key = keyName(event)
    if (directions[key]) keys.current.add(key)
    else if (key === ' ' || key === 'j') act('shoot')
    else if (key === 'k') act('pass')
    else return
    event.preventDefault()
  }

  const follow = (event: PointerEvent<HTMLCanvasElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    pointer.current = {
      x: ((event.clientX - box.left) / box.width - 0.5) * VIEW.width,
      y: ((event.clientY - box.top) / box.height - 0.5) * VIEW.height,
    }
  }
  const letGo = () => {
    pointer.current = null
  }

  if (status === 'failed') {
    return <p className="column pb-32 text-muted">The game couldn’t load in this browser. Its code is on GitHub.</p>
  }

  const playing = phase === 'playing'
  const result = hud.you > hud.engine ? 'You win' : hud.you < hud.engine ? 'The engine wins' : 'A tie'

  return (
    <div className="rink">
      <div className="relative">
        <canvas
          ref={canvasRef}
          data-phase={phase}
          tabIndex={playing ? 0 : -1}
          aria-label="Hockey rink seen from above. You play the blue team."
          onKeyDown={onKeyDown}
          onKeyUp={(event) => keys.current.delete(keyName(event))}
          onBlur={() => keys.current.clear()}
          onPointerDown={(event) => {
            if (!playing) return
            event.currentTarget.setPointerCapture(event.pointerId)
            follow(event)
          }}
          onPointerMove={(event) => pointer.current && follow(event)}
          onPointerUp={letGo}
          onPointerCancel={letGo}
          className={`block aspect-[62/28] w-full ${playing ? 'touch-none' : ''}`}
        />
        {!playing && status === 'ready' && (
          <div className="absolute inset-0 grid place-content-center justify-items-center gap-3">
            {phase === 'over' && (
              <p role="status" className="rounded-full bg-white px-4 py-1.5 text-black shadow-md">
                {result}, {hud.you} to {hud.engine}
              </p>
            )}
            <button type="button" className="pill-button" onClick={play}>
              {phase === 'over' ? 'Play again' : 'Play'}
            </button>
          </div>
        )}
      </div>
      <div className="mt-4 flex min-h-11 flex-wrap items-center justify-between gap-x-6 gap-y-3 text-sm text-muted">
        {playing ? (
          <>
            <p className="tabular-nums">
              You {hud.you}, engine {hud.engine}. {hud.seconds} s left
            </p>
            <div className="flex gap-2">
              <button type="button" className="chip-button" onPointerDown={() => act('shoot')} onClick={() => act('shoot')}>Shoot</button>
              <button type="button" className="chip-button" onPointerDown={() => act('pass')} onClick={() => act('pass')}>Pass</button>
            </div>
          </>
        ) : (
          <p>
            You’re blue, shooting right. Skate with the arrow keys or WASD, or hold where you want to go. Space shoots, K
            passes.
          </p>
        )}
      </div>
    </div>
  )
}
