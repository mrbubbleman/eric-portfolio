import { PUCK, type Engine } from './forkpoint'

const GREEN = '#5eff88'
const RED = '#ff2a3c'
const MARKING = '#2a9b5c'

/** Metres shown across and down, with a little margin around the 60 x 26 m rink. */
export const VIEW = { width: 62, height: 28 }

export function drawRink(canvas: HTMLCanvasElement, engine: Engine, playing: boolean) {
  const g = canvas.getContext('2d')
  if (!g) return
  const scale = canvas.width / VIEW.width
  g.setTransform(scale, 0, 0, scale, canvas.width / 2, canvas.height / 2)
  g.clearRect(-VIEW.width / 2, -VIEW.height / 2, VIEW.width, VIEW.height)

  const line = (x: number, y1: number, y2: number, width: number, color: string) => {
    g.fillStyle = color
    g.fillRect(x - width / 2, y1, width, y2 - y1)
  }
  const circle = (x: number, y: number, r: number, color: string, fill = false) => {
    g.beginPath()
    g.arc(x, y, r, 0, Math.PI * 2)
    g[fill ? 'fillStyle' : 'strokeStyle'] = color
    if (fill) g.fill()
    else g.stroke()
  }

  g.save()
  g.beginPath()
  g.roundRect(-30, -13, 60, 26, 8.5)
  g.fillStyle = '#0b191b'
  g.fill()
  g.clip()
  g.lineWidth = 0.12
  g.globalAlpha = 0.5
  for (const x of [-20, 20]) for (const y of [-7, 7]) {
    circle(x, y, 4.5, MARKING)
    circle(x, y, 0.3, MARKING, true)
  }
  circle(0, 0, 4.5, MARKING)
  line(0, -13, 13, 0.3, MARKING)
  for (const x of [-7.5, 7.5]) line(x, -13, 13, 0.3, MARKING)
  for (const x of [-26, 26]) line(x, -13, 13, 0.1, MARKING)
  g.globalAlpha = 1
  for (const side of [-1, 1]) {
    g.strokeStyle = MARKING
    g.lineWidth = 0.18
    g.strokeRect(side > 0 ? 26 : -27.1, -0.92, 1.1, 1.84)
  }
  g.restore()

  // Skaters and puck are drawn larger on small canvases so they stay readable.
  const cssWidth = canvas.clientWidth || canvas.width
  const size = Math.max(0.75, (5.5 * VIEW.width) / cssWidth)
  const me = playing ? engine.controlled() : -1
  for (let i = 0; i < 12; i++) {
    const { x, y } = engine.body(i)
    const facing = engine.facing(i)
    const color = i < 6 ? GREEN : RED
    g.strokeStyle = '#cdd6d8'
    g.lineWidth = size * 0.22
    g.lineCap = 'round'
    g.beginPath()
    g.moveTo(x, y)
    g.lineTo(x + facing.x * size * 1.7, y + facing.y * size * 1.7)
    g.stroke()
    circle(x, y, size, color, true)
    if (i === me) {
      g.lineWidth = size * 0.28
      circle(x, y, size * 1.6, '#fff')
    }
  }
  const puck = engine.body(PUCK)
  circle(puck.x, puck.y, size * 0.45, '#fff', true)
}
