import { expect, test } from 'vitest'
import { evidenceFor, parseSkill } from './evidence'

test('lists jobs before projects', () => {
  expect(evidenceFor('SQL').map((e) => e.href)).toEqual(['/#city-student', '/#dell', '/work/regulars'])
})

test('accepts only known skills that have evidence', () => {
  expect(parseSkill('C++')).toBe('C++')
  expect(parseSkill('Vue.js')).toBeNull()
  expect(parseSkill('<script>')).toBeNull()
  expect(parseSkill(null)).toBeNull()
})
