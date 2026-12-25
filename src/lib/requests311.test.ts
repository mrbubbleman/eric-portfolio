import { expect, test } from 'vitest'
import { lastTwelveMonths, parseMonths } from './requests311'

test('covers the last 12 complete months across a year boundary', () => {
  expect(lastTwelveMonths(new Date(2027, 0, 31))).toEqual({ from: '2026-01-01', to: '2027-01-01' })
  expect(lastTwelveMonths(new Date(2026, 11, 25))).toEqual({ from: '2025-12-01', to: '2026-12-01' })
})

test('reads the API format', () => {
  expect(parseMonths([{ month: '2026-06-01T00:00:00.000', requests: '54739' }])).toEqual([
    { month: '2026-06', requests: 54739 },
  ])
})

test('rejects unexpected responses', () => {
  expect(() => parseMonths({ error: true })).toThrow()
  expect(() => parseMonths([{ month: '2026-06' }])).toThrow()
  expect(() => parseMonths([{ month: 'soon', requests: '1' }])).toThrow()
})
