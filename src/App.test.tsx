import { act, cleanup, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { routes } from './App'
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

test('automating a finding on the skyline shows what replaced it', async () => {
  await visit('/')
  await userEvent.click(screen.getByRole('button', { name: 'Automate: 12,000 forms by hand' }))
  expect(screen.getByRole('button', { name: 'A Python service reads them now' })).toBeTruthy()
  // The next one opens by itself.
  expect(screen.getByRole('button', { name: '3-month backlog' }).getAttribute('aria-expanded')).toBe('true')
})

test('a card opens its sheet, and closing it returns home', async () => {
  const { router } = await visit('/')
  await userEvent.click(screen.getByRole('link', { name: /Forkpoint/ }))
  const sheet = await screen.findByRole('dialog', { name: 'Forkpoint' })
  expect(document.title).toBe('Forkpoint | Eric Lee')
  await userEvent.click(within(sheet).getByRole('button', { name: 'Close' }))
  await waitFor(() => expect(router.state.location.pathname).toBe('/'))
})

test('a shared 311 link opens directly, with a chart that works offline and by keyboard', async () => {
  await visit('/work/calgary-311')
  const chart = await screen.findByRole('slider')
  expect(await screen.findByText(/Saved in December 2026/)).toBeTruthy()
  expect(chart.getAttribute('aria-valuetext')).toBe('June 2026: 54,739 requests')
  await act(async () => screen.getByRole('slider').focus())
  await userEvent.keyboard('{ArrowRight}')
  expect(screen.getByRole('slider').getAttribute('aria-valuetext')).toBe('July 2026: 53,015 requests')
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
