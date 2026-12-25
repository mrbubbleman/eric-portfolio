// @vitest-environment node
import { readFile } from 'node:fs/promises'
import { expect, test, vi } from 'vitest'
import { loadEngine } from './forkpoint'

test('the engine runs, stays on the ice, and responds to input', async () => {
  const wasm = await readFile('src/assets/forkpoint.wasm')
  vi.stubGlobal('fetch', async () => new Response(wasm, { headers: { 'content-type': 'application/wasm' } }))
  const engine = await loadEngine()
  engine.start(7)
  const me = engine.controlled()
  const before = engine.body(me)
  for (let i = 0; i < 30; i++) engine.tick({ x: -1, y: 0, action: null })
  expect(me).toBeGreaterThan(0)
  expect(engine.body(me).x).toBeLessThan(before.x)
  for (let i = 0; i < 3600; i++) engine.tick(null)
  for (let i = 0; i < 13; i++) {
    expect(Math.abs(engine.body(i).x)).toBeLessThanOrEqual(30)
    expect(Math.abs(engine.body(i).y)).toBeLessThanOrEqual(13)
  }
})
