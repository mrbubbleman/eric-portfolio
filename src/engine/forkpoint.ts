import wasmUrl from '../assets/forkpoint.wasm?url'

/** The functions Forkpoint's WebAssembly build exports that this site uses. */
interface Exports {
  memory: WebAssembly.Memory
  _initialize?: () => void
  init: (seed: number) => void
  world: () => number
  tick: (
    search: number, active: number, slot: number, ax: number, ay: number,
    release: number, aimX: number, aimY: number, speed: number,
  ) => void
}

// Word offsets into the engine's 93-word world (include/forkpoint/world.h in the Forkpoint repo).
const WORDS = 93
const SCORE = 2
const CARRIER = 4
const PX = 5
const PY = 18
const VX = 31
const VY = 44
const FX = 57
const FY = 69
export const PUCK = 12

export interface Input {
  /** Direction to skate, each from -1 to 1. */
  x: number
  y: number
  action: 'shoot' | 'pass' | null
}

export type Engine = Awaited<ReturnType<typeof loadEngine>>

let compiled: Promise<WebAssembly.Module> | undefined

export async function loadEngine() {
  compiled ??= WebAssembly.compileStreaming(fetch(wasmUrl))
  const noop = () => 0
  const instance = await WebAssembly.instantiate(await compiled, {
    wasi_snapshot_preview1: { fd_close: noop, fd_seek: noop, fd_write: noop },
  })
  const engine = instance.exports as unknown as Exports
  engine._initialize?.()

  const words = () => new Float32Array(engine.memory.buffer, engine.world(), WORDS)
  const at = (w: Float32Array, i: number) => w[i] ?? 0
  const body = (w: Float32Array, i: number) => ({
    x: at(w, PX + i), y: at(w, PY + i), vx: at(w, VX + i), vy: at(w, VY + i),
  })
  const distance = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y)

  /** You control blue's puck carrier, or the blue skater closest to the puck. Never the goalie. */
  function controlled(w = words()) {
    const carrier = at(w, CARRIER)
    if (carrier > 0 && carrier < 6) return carrier
    const puck = body(w, PUCK)
    return [1, 2, 3, 4, 5].reduce((best, i) =>
      distance(body(w, i), puck) < distance(body(w, best), puck) ? i : best)
  }

  /** The teammate who is furthest up the ice and least covered. */
  function passTarget(w: Float32Array, from: number) {
    let best = { x: 26, y: 0 }
    let bestValue = -Infinity
    for (let i = 1; i < 6; i++) {
      if (i === from) continue
      const mate = body(w, i)
      let space = 9
      for (let j = 6; j < 12; j++) space = Math.min(space, distance(mate, body(w, j)))
      const value = mate.x * 0.3 + space
      if (value > bestValue) {
        bestValue = value
        best = { x: mate.x + mate.vx * 0.4, y: mate.y + mate.vy * 0.4 }
      }
    }
    return best
  }

  return {
    start: (seed: number) => engine.init(seed),

    /** Advances 1/60 s. Without input, the engine's AI plays both teams. Returns true if a shot or pass was released. */
    tick(input: Input | null): boolean {
      if (!input) {
        engine.tick(0, 0, 0, 0, 0, 0, 0, 0, 0)
        return false
      }
      const w = words()
      const me = controlled(w)
      let release = 0
      let aim = { x: 0, y: 0 }
      let speed = 34
      if (input.action && at(w, CARRIER) === me) {
        release = 1
        if (input.action === 'pass') {
          aim = passTarget(w, me)
          speed = 18
        } else {
          // Shoot at the corner the goalie is further from.
          aim = { x: 26, y: body(w, 6).y > 0 ? -0.72 : 0.72 }
        }
      }
      engine.tick(0, 1, me, input.x, input.y, release, aim.x, aim.y, speed)
      return release === 1
    },

    controlled: () => controlled(),
    body: (i: number) => body(words(), i),
    facing(i: number) {
      const w = words()
      return { x: at(w, FX + i), y: at(w, FY + i) }
    },
    score() {
      const w = words()
      return { you: at(w, SCORE), engine: at(w, SCORE + 1) }
    },
  }
}
