import type { Frame, LiveTexture } from './Shader'

/** Remembers where the pointer has been, on a coarse grid that cools down over time. */
export class Trail {
  private heat = new Float32Array(0)
  private texture: LiveTexture = { data: new Uint8Array(0), width: 0, height: 0 }
  private pointer: { x: number; y: number } | null = null

  private readonly cell: number
  private readonly reach: number
  private readonly cooling: number

  /** `cell` and `reach` are in CSS pixels. A higher `cooling` fades faster. */
  constructor(cell: number, reach: number, cooling: number) {
    this.cell = cell
    this.reach = reach
    this.cooling = cooling
  }

  /** `x` and `y` are CSS pixels from the canvas's top left corner. */
  move(x: number, y: number) {
    this.pointer = { x, y }
  }
  leave() {
    this.pointer = null
  }

  read({ width, height, delta }: Frame): LiveTexture {
    const columns = Math.max(1, Math.ceil(width / this.cell))
    const rows = Math.max(1, Math.ceil(height / this.cell))
    if (columns !== this.texture.width || rows !== this.texture.height) {
      this.heat = new Float32Array(columns * rows)
      this.texture = { data: new Uint8Array(columns * rows), width: columns, height: rows }
    }
    const fade = Math.exp(-delta * this.cooling)
    for (let i = 0; i < this.heat.length; i++) {
      let heat = (this.heat[i] ?? 0) * fade
      if (this.pointer) {
        const dx = ((i % columns) + 0.5) * this.cell - this.pointer.x
        const dy = (Math.floor(i / columns) + 0.5) * this.cell - this.pointer.y
        heat = Math.max(heat, 1 - Math.hypot(dx, dy) / this.reach)
      }
      this.heat[i] = heat
      this.texture.data[i] = heat * 255
    }
    return this.texture
  }
}
