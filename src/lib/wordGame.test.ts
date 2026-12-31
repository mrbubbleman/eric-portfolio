import { readFileSync } from 'node:fs'
import { expect, test, vi } from 'vitest'
import { answers } from '../data/answers'
import { letterMarks, pickAnswer, readWords, score } from './wordGame'

const marks = (guess: string, answer: string) => score(guess, answer).map((mark) => mark[0]).join('')

test('marks letters as right, near or absent', () => {
  expect(marks('crane', 'crane')).toBe('rrrrr')
  expect(marks('react', 'crane')).toBe('nnrna')
  expect(marks('build', 'crane')).toBe('aaaaa')
})

test('marks a repeated letter only as often as the answer has it', () => {
  expect(marks('level', 'hello')).toBe('nraan')
  expect(marks('eerie', 'crane')).toBe('aanar')
  expect(marks('allow', 'label')).toBe('nnnaa')
})

test('the keyboard keeps the best mark for each letter', () => {
  const best = letterMarks(['react', 'crane', 'eerie'], 'crane')
  expect(best.get('e')).toBe('right')
  expect(best.get('t')).toBe('absent')
  expect(best.has('z')).toBe(false)
})

test('every answer is a different word that can be guessed', () => {
  const words = readWords(readFileSync('src/assets/words.txt', 'utf8'))
  expect(words.size).toBe(8636)
  expect(answers.filter((word) => !words.has(word))).toEqual([])
  expect(new Set(answers).size).toBe(answers.length)
})

test('never picks the same answer twice in a row', () => {
  vi.spyOn(Math, 'random').mockReturnValue(0)
  expect(pickAnswer(answers[0])).toBe(answers[1])
  vi.restoreAllMocks()
})
