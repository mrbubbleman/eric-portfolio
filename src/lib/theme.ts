import { useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark'

const systemDark = () => window.matchMedia('(prefers-color-scheme: dark)')
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  const query = systemDark()
  listeners.add(listener)
  query.addEventListener('change', listener)
  return () => {
    listeners.delete(listener)
    query.removeEventListener('change', listener)
  }
}

function currentTheme(): Theme {
  const chosen = document.documentElement.dataset.theme
  if (chosen === 'light' || chosen === 'dark') return chosen
  return systemDark().matches ? 'dark' : 'light'
}

function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  try {
    localStorage.setItem('theme', theme)
  } catch {
    // Storage can be blocked. The choice still applies until the page closes.
  }
  for (const listener of listeners) listener()
}

/** Follows the system until the visitor picks a theme. */
export function useTheme() {
  return [useSyncExternalStore(subscribe, currentTheme), setTheme] as const
}
