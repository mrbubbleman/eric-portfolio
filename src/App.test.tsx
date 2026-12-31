import { act, cleanup, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { routes } from './App'
import { answers } from './data/answers'
import { jobs } from './data/jobs'
import { projects } from './data/projects'

class Observer {
  observe() {}
  unobserve() {}
  disconnect() {}
}

// Browser features that jsdom lacks.
beforeEach(() => {
  vi.stubGlobal('CSS', { escape: (value: string) => value })
  vi.stubGlobal('IntersectionObserver', Observer)
  vi.stubGlobal('ResizeObserver', Observer)
  vi.stubGlobal('scrollTo', () => {})
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
  vi.stubGlobal('fetch', () => Promise.reject(new Error('offline')))
  Element.prototype.scrollIntoView = () => {}
  Element.prototype.scrollTo = () => {}
  HTMLCanvasElement.prototype.getContext = () => null
  HTMLDialogElement.prototype.showModal = function () { this.open = true }
  HTMLDialogElement.prototype.close = function () { this.open = false }
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

async function visit(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  const view = await act(async () => render(<RouterProvider router={router} />))
  return { router, ...view }
}

test('home links to every project and job', async () => {
  const { container } = await visit('/')
  for (const { id } of projects) expect(container.querySelector(`a[href="/work/${id}"]`), id).toBeTruthy()
  for (const { id } of jobs) expect(container.querySelector(`a[href="/about#${id}"]`), id).toBeTruthy()
})

test('a card opens its sheet, and closing it returns home', async () => {
  const { router } = await visit('/')
  await userEvent.click(screen.getByRole('link', { name: /Forkpoint/ }))
  const sheet = await screen.findByRole('dialog', { name: 'Forkpoint' })
  expect(document.title).toBe('Forkpoint | Eric Lee')
  await userEvent.click(within(sheet).getByRole('button', { name: 'Close' }))
  await waitFor(() => expect(router.state.location.pathname).toBe('/'))
})

test('a shared project link opens directly, with its screenshots', async () => {
  await visit('/work/regulars')
  const sheet = await screen.findByRole('dialog', { name: 'Regulars' })
  expect(within(sheet).getAllByRole('img')).toHaveLength(3)
  expect(within(sheet).getByRole('link', { name: 'View on GitHub' }).getAttribute('href')).toBe('https://github.com/mrbubbleman/regulars')
})

test('about has a target for every job, and skills show where they were used', async () => {
  const { container } = await visit('/about')
  await screen.findByRole('heading', { name: 'Hey, I’m Eric Lee' })
  for (const { id } of jobs) expect(container.querySelector(`#${id}`), id).toBeTruthy()
  await userEvent.click(screen.getByRole('button', { name: 'C++' }))
  const heading = await screen.findByRole('heading', { name: 'Where I’ve used C++' })
  expect(within(heading.parentElement!).getByRole('link', { name: 'Forkpoint' }).getAttribute('href')).toBe('/work/forkpoint')
})

test('unknown addresses offer a way back', async () => {
  await visit('/nope')
  expect(screen.getByRole('link', { name: 'See my work' })).toBeTruthy()
})

test('the word game rejects made-up words, marks guesses and can be won', async () => {
  vi.spyOn(Math, 'random').mockReturnValue(0)
  await visit('/')
  const keys = within(screen.getByRole('group', { name: 'Keyboard' }))
  const board = within(screen.getByRole('group', { name: 'Your guesses' }))
  const enter = async (word: string) => {
    for (const letter of word) await userEvent.click(keys.getByRole('button', { name: new RegExp(`^${letter}(,|$)`) }))
    await userEvent.click(keys.getByRole('button', { name: 'Enter' }))
  }
  await enter('zzzzz')
  await screen.findByText(/isn’t in the word list/)
  for (let i = 0; i < 5; i++) await userEvent.click(keys.getByRole('button', { name: 'Delete' }))

  // jsdom has no layout, and typing only counts while the game is on screen.
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 500, window.innerHeight))
  await userEvent.keyboard('beach{Enter}')
  await board.findByRole('img', { name: 'A, wrong spot' })
  await enter(answers[0]!)
  await screen.findByText(/Two tries/)
  await userEvent.click(screen.getByRole('button', { name: 'New word' }))
  expect(board.getAllByRole('img', { name: 'Empty' })).toHaveLength(30)
  vi.restoreAllMocks()
})
