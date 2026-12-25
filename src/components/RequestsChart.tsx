import { Suspense, use, useState, type KeyboardEvent } from 'react'
import { requestHistory, savedHistory, type RequestHistory } from '../lib/requests311'

const longMonth = new Intl.DateTimeFormat('en-CA', { month: 'long', year: 'numeric', timeZone: 'UTC' })
const shortMonth = new Intl.DateTimeFormat('en-CA', { month: 'short', timeZone: 'UTC' })
const count = new Intl.NumberFormat('en-CA')
const asDate = (month: string) => new Date(`${month}-01T00:00:00Z`)

/** Shows the saved counts at once, then swaps in live ones when Open Calgary answers. */
export default function RequestsChart() {
  return (
    <Suspense fallback={<Chart history={savedHistory} />}>
      <LiveChart />
    </Suspense>
  )
}

function LiveChart() {
  return <Chart history={use(requestHistory())} />
}

export function Chart({ history: { months, source } }: { history: RequestHistory }) {
  const max = Math.max(...months.map((m) => m.requests))
  const busiest = months.findIndex((m) => m.requests === max)
  const [picked, setPicked] = useState<number | null>(null)
  const active = picked ?? busiest
  const shown = months[active]
  if (!shown) return null

  const onKeyDown = (event: KeyboardEvent) => {
    const last = months.length - 1
    const moves: Partial<Record<string, number>> = {
      ArrowLeft: active - 1, ArrowDown: active - 1, ArrowRight: active + 1, ArrowUp: active + 1, Home: 0, End: last,
    }
    const next = moves[event.key]
    if (next === undefined) return
    event.preventDefault()
    setPicked(Math.min(last, Math.max(0, next)))
  }

  const label = longMonth.format(asDate(shown.month))
  const value = count.format(shown.requests)

  return (
    <figure>
      <p className="font-semibold">311 requests per month</p>
      <p className="mt-1 text-muted">
        <span className="text-2xl font-semibold text-ink">{value}</span> in {label}
        {picked === null && ', the busiest month'}
      </p>
      <div
        role="slider"
        tabIndex={0}
        aria-label="Month"
        aria-valuemin={1}
        aria-valuemax={months.length}
        aria-valuenow={active + 1}
        aria-valuetext={`${label}: ${value} requests`}
        onKeyDown={onKeyDown}
        onPointerLeave={() => setPicked(null)}
        onBlur={() => setPicked(null)}
        className="mt-4 flex touch-pan-y rounded-sm"
      >
        {months.map(({ month, requests }, i) => (
          <div
            key={month}
            onPointerEnter={() => setPicked(i)}
            onPointerDown={() => setPicked(i)}
            className="flex-1"
          >
            <div className="flex h-44 items-end border-b border-line px-px sm:px-1">
              <div
                className={`w-full rounded-t-sm bg-accent ${i === active ? '' : 'opacity-45'}`}
                style={{ height: `${(requests / max) * 100}%` }}
              />
            </div>
            <span className="mt-1.5 block text-center text-xs text-muted sm:text-sm">
              <span className="sm:hidden">{shortMonth.format(asDate(month)).slice(0, 1)}</span>
              <span className="hidden sm:inline">{shortMonth.format(asDate(month)).slice(0, 3)}</span>
            </span>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-sm text-muted">
        {source === 'live' ? 'Queried just now from' : 'Saved in December 2026 from'}{' '}
        <a className="link" href="https://data.calgary.ca/d/iahh-g8bj">Open Calgary</a>, the pipeline’s data source.
      </figcaption>
      <details className="mt-2 text-sm">
        <summary className="w-fit cursor-pointer text-muted hover:text-ink">Show as a table</summary>
        <table className="mt-2 tabular-nums">
          <thead className="sr-only">
            <tr><th scope="col">Month</th><th scope="col">Requests</th></tr>
          </thead>
          <tbody>
            {months.map(({ month, requests }) => (
              <tr key={month}>
                <th scope="row" className="py-0.5 pr-8 text-left font-normal">{longMonth.format(asDate(month))}</th>
                <td className="text-right">{count.format(requests)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  )
}
