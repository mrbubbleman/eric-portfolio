import { useEffect } from 'react'

const siteTitle = 'Eric Lee YYC Portfolio'

/** Names the browser tab for a page, and restores the site title on leaving it. */
export function useTitle(page: string) {
  useEffect(() => {
    document.title = `${page} | Eric Lee`
    return () => {
      document.title = siteTitle
    }
  }, [page])
}
