/** Mulberry32, so the skyline is the same on every visit. */
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const LIGHTS = ['#65f292', '#8ff5ae', '#c8ffd9', '#c9a9bd', '#a98fa6', '#3f9f6c', '#2f6f58', '#2f6f58', '#ff8126'] as const

/** Downtown Calgary at night, drawn from scratch: the Bow, the Calgary Tower, and lit windows down to the street. */
export function drawSkyline(): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = 1600
  canvas.height = 1000
  const g = canvas.getContext('2d')
  if (!g) return canvas
  const random = seeded(403)
  const pick = () => LIGHTS[Math.floor(random() * LIGHTS.length)] ?? LIGHTS[0]

  const sky = g.createLinearGradient(0, 0, 0, 900)
  sky.addColorStop(0, '#0c2025')
  sky.addColorStop(0.55, '#27474b')
  sky.addColorStop(1, '#3d6c68')
  g.fillStyle = sky
  g.fillRect(0, 0, 1600, 1000)

  const windows = (x: number, y: number, w: number, h: number, cw: number, ch: number, lit: number) => {
    for (let wy = y + ch; wy < y + h - ch; wy += ch * 1.7) {
      const busy = random() < 0.3 ? 2 : 1
      for (let wx = x + cw * 0.6; wx < x + w - cw; wx += cw * 1.5) {
        const on = random() < lit * busy
        g.globalAlpha = on ? 0.45 + random() * 0.55 : 1
        g.fillStyle = on ? pick() : '#10272a'
        g.fillRect(wx, wy, cw, ch)
      }
    }
    g.globalAlpha = 1
  }
  const tower = (x: number, top: number, w: number, color: string, cw: number, ch: number, lit: number) => {
    g.fillStyle = color
    g.fillRect(x, top, w, 1000 - top)
    windows(x, top, w, 900 - top, cw, ch, lit)
  }

  // Far towers.
  for (let x = 330; x < 1330; x += 50 + random() * 40) tower(x, 430 + random() * 210, 55 + random() * 50, '#122a2e', 6, 7, 0.24)

  // The Bow: a tall crescent with a diagonal steel grid.
  g.save()
  g.beginPath()
  g.moveTo(560, 1000)
  g.lineTo(560, 380)
  g.quadraticCurveTo(650, 318, 742, 362)
  g.lineTo(742, 1000)
  g.clip()
  g.fillStyle = '#0a171a'
  g.fillRect(540, 300, 220, 700)
  windows(560, 330, 190, 600, 9, 9, 0.32)
  g.strokeStyle = '#4d7f78'
  g.lineWidth = 4
  for (let y = 260; y < 1000; y += 104) {
    g.beginPath()
    g.moveTo(560, y)
    g.lineTo(651, y + 104)
    g.lineTo(742, y)
    g.moveTo(560, y + 104)
    g.lineTo(651, y)
    g.lineTo(742, y + 104)
    g.stroke()
  }
  g.restore()

  // The Calgary Tower.
  g.fillStyle = '#0a1518'
  g.beginPath()
  g.moveTo(893, 1000)
  g.lineTo(904, 440)
  g.lineTo(926, 440)
  g.lineTo(937, 1000)
  g.fill()
  g.beginPath()
  g.moveTo(866, 398)
  g.lineTo(964, 398)
  g.lineTo(946, 446)
  g.lineTo(884, 446)
  g.fill()
  g.fillRect(880, 372, 70, 28)
  g.fillRect(912, 296, 6, 80)
  g.fillStyle = '#ff8126'
  g.fillRect(870, 404, 90, 9)
  g.fillStyle = '#ff2a35'
  g.fillRect(908, 290, 14, 14)
  g.fillStyle = '#c8ffd9'
  g.fillRect(884, 382, 62, 7)

  tower(770, 600, 92, '#0b181b', 9, 10, 0.34)
  tower(976, 520, 128, '#0b181b', 11, 12, 0.3)

  // Close buildings, left and right.
  tower(-20, 330, 250, '#081316', 26, 34, 0.34)
  tower(238, 452, 215, '#0a171a', 20, 24, 0.36)
  tower(1130, 420, 190, '#091518', 18, 22, 0.32)
  tower(1330, 318, 300, '#081316', 28, 36, 0.36)

  // The street: trees, headlights and wet pavement.
  g.fillStyle = '#0a1719'
  g.fillRect(0, 860, 1600, 140)
  for (let i = 0; i < 420; i++) {
    g.globalAlpha = 0.25 + random() * 0.6
    g.fillStyle = random() < 0.55 ? '#2c6b4d' : pick()
    const size = 6 + random() * 18
    g.fillRect(random() * 1600, 780 + random() ** 0.6 * 210, size * 1.6, size * 0.6)
  }
  g.globalAlpha = 1
  return canvas
}
