import { expect, test } from 'vitest'
import { evidenceFor, parseSkill } from './evidence'

test('lists jobs before projects', () => {
  expect(evidenceFor('SQL').map((e) => e.href)).toEqual(['/about#city-student', '/about#dell', '/work/calgary-311'])
})

test('accepts only known skills that have evidence', () => {
  expect(parseSkill('C++')).toBe('C++')
  expect(parseSkill('Vue.js')).toBeNull()
  expect(parseSkill('<script>')).toBeNull()
  expect(parseSkill(null)).toBeNull()
})
