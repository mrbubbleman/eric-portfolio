import { useEffect, useEffectEvent, useMemo, useRef, useState, type CSSProperties } from 'react'
import { LENGTH, letterMarks, pickAnswer, readWords, score, TRIES } from '../lib/wordGame'

const rows = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']
const praise = ['First try!', 'Two tries. Brilliant.', 'Three tries. Great.', 'Four tries. Nice.', 'Five tries. Solid.', 'Got it on the last try.']
const spoken = { right: 'right spot', near: 'wrong spot', absent: 'not in the word' }

let words: ReadonlySet<string> | undefined
const loadWords = async () => (words ??= readWords((await import('../assets/words.txt?raw')).default))

/** Guess a five-letter word in six tries, with the keys on screen or a real keyboard. */
export function WordGame() {
  const root = useRef<HTMLDivElement>(null)
  const [answer, setAnswer] = useState(() => pickAnswer())
  const [guesses, setGuesses] = useState<readonly string[]>([])
  const [draft, setDraft] = useState('')
  const [note, setNote] = useState('')
  const [shakes, setShakes] = useState(0)

  const won = guesses.at(-1) === answer
  const over = won || guesses.length === TRIES
  const known = useMemo(() => letterMarks(guesses, answer), [guesses, answer])

  const refuse = (reason: string) => {
    setNote(reason)
    setShakes((n) => n + 1)
  }

  const submit = async () => {
    if (draft.length < LENGTH) return refuse('That needs five letters.')
    // If the list can't load, any five letters will do.
    const list = await loadWords().catch(() => undefined)
    if (list && !list.has(draft)) return refuse(`“${draft}” isn’t in the word list.`)
    if (guesses.includes(draft)) return refuse(`You already tried “${draft}”.`)
    setGuesses([...guesses, draft])
    setDraft('')
    setNote('')
  }

  const press = (key: string) => {
    if (over) return
    if (key === 'enter') return void submit()
    setNote('')
    if (key === 'backspace') setDraft((text) => text.slice(0, -1))
    else setDraft((text) => (text.length < LENGTH ? text + key : text))
    void loadWords().catch(() => undefined)
  }

  const restart = () => {
    setAnswer(pickAnswer(answer))
    setGuesses([])
    setDraft('')
    setNote('')
  }

  // Typing works while the board is on screen, unless you are typing somewhere else.
  const onKey = useEffectEvent((event: KeyboardEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey || over) return
    const key = event.key.toLowerCase()
    if (!/^([a-z]|enter|backspace)$/.test(key)) return
    const target = event.target instanceof Element ? event.target : document.body
    if (target.closest('input, textarea, select, [contenteditable]') || document.querySelector('dialog[open]')) return
    if (key === 'enter' && target.closest('a, button')) return
    const box = root.current?.getBoundingClientRect()
    if (!box || box.top > window.innerHeight * 0.6 || box.bottom < window.innerHeight * 0.4) return
    event.preventDefault()
    if (key !== 'enter' || !event.repeat) press(key)
  })
  useEffect(() => {
    const listen = (event: KeyboardEvent) => onKey(event)
    window.addEventListener('keydown', listen)
    return () => window.removeEventListener('keydown', listen)
  }, [])

  const last = guesses.at(-1)
  const result = won ? praise[guesses.length - 1] : `The word was “${answer}”.`

  return (
    <div ref={root} className="word">
      <div className="word-board" role="group" aria-label="Your guesses">
        {Array.from({ length: TRIES }, (_, row) => {
          const guess = guesses[row]
          const typing = row === guesses.length && !over
          const text = guess ?? (typing ? draft : '')
          const marks = guess && score(guess, answer)
          return (
            <div key={typing ? `${row}-${shakes}` : row} className="word-row" data-shake={typing && note !== ''}>
              {Array.from({ length: LENGTH }, (_, i) => {
                const letter = text[i]
                const mark = marks ? marks[i] : undefined
                return (
                  <span
                    key={i}
                    className="word-tile"
                    data-mark={mark}
                    data-filled={letter !== undefined}
                    style={{ '--i': i } as CSSProperties}
                    role="img"
                    aria-label={letter ? `${letter.toUpperCase()}${mark ? `, ${spoken[mark]}` : ''}` : 'Empty'}
                  >{letter}</span>
                )
              })}
            </div>
          )
        })}
      </div>

      <div className="word-status">
        <p role="status" data-late={over}>
          {over ? result : note}
          {last && !note && (
            <span className="sr-only"> {score(last, answer).map((mark, i) => `${last[i]!.toUpperCase()}, ${spoken[mark]}`).join('. ')}.</span>
          )}
        </p>
        {over && <button type="button" className="pill-button" onClick={restart}>New word</button>}
      </div>

      <div className="word-keys" role="group" aria-label="Keyboard">
        {rows.map((row, i) => (
          <div key={row}>
            {i === 2 && <Key wide label="Enter" onPress={() => press('enter')} />}
            {[...row].map((letter) => <Key key={letter} label={letter} mark={known.get(letter)} onPress={() => press(letter)} />)}
            {i === 2 && <Key wide label="Delete" onPress={() => press('backspace')} />}
          </div>
        ))}
      </div>
    </div>
  )
}

function Key({ label, mark, wide = false, onPress }: { label: string; mark?: keyof typeof spoken | undefined; wide?: boolean; onPress: () => void }) {
  return (
    <button
      type="button"
      data-mark={mark}
      data-wide={wide}
      aria-label={mark ? `${label}, ${spoken[mark]}` : label}
      // Keeps focus where it was, so Enter on a real keyboard still submits the guess.
      onPointerDown={(event) => event.preventDefault()}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onPress}
    >{label}</button>
  )
}
