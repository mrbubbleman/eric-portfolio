import { answers } from '../data/answers'

export const LENGTH = 5
export const TRIES = 6

/** `right` is the right letter in the right spot, `near` is in the word but elsewhere, `absent` is not in it. */
export type Mark = 'right' | 'near' | 'absent'

/** Marks a guess. A repeated letter is only marked as often as the answer has it. */
export function score(guess: string, answer: string): Mark[] {
  const spare = [...answer].filter((letter, i) => guess[i] !== letter)
  return [...guess].map((letter, i) => {
    if (answer[i] === letter) return 'right'
    const at = spare.indexOf(letter)
    if (at === -1) return 'absent'
    spare.splice(at, 1)
    return 'near'
  })
}

const rank: Record<Mark, number> = { absent: 0, near: 1, right: 2 }

/** The best mark each letter has earned so far, for the keyboard. */
export function letterMarks(guesses: readonly string[], answer: string): ReadonlyMap<string, Mark> {
  const best = new Map<string, Mark>()
  for (const guess of guesses) {
    score(guess, answer).forEach((mark, i) => {
      const letter = guess[i]!
      const before = best.get(letter)
      if (!before || rank[mark] > rank[before]) best.set(letter, mark)
    })
  }
  return best
}

/** A random answer, never the same one twice in a row. */
export function pickAnswer(previous?: string): string {
  const choices = answers.filter((word) => word !== previous)
  return choices[Math.floor(Math.random() * choices.length)]!
}

/** Splits the word list, which is stored as one long string of five-letter words. */
export function readWords(text: string): ReadonlySet<string> {
  return new Set(text.match(/[a-z]{5}/g))
}
