export interface MonthCount {
  /** YYYY-MM */
  month: string
  requests: number
}

export interface RequestHistory {
  source: 'live' | 'saved'
  months: readonly MonthCount[]
}

const API_URL = 'https://data.calgary.ca/resource/iahh-g8bj.json'

/** Real counts from the same query, saved 25 December 2026. Shown until live data arrives. */
export const savedHistory: RequestHistory = {
  source: 'saved',
  months: [
    { month: '2025-12', requests: 33604 },
    { month: '2026-01', requests: 35683 },
    { month: '2026-02', requests: 31179 },
    { month: '2026-03', requests: 35864 },
    { month: '2026-04', requests: 41053 },
    { month: '2026-05', requests: 47879 },
    { month: '2026-06', requests: 54739 },
    { month: '2026-07', requests: 53015 },
    { month: '2026-08', requests: 45311 },
    { month: '2026-09', requests: 41015 },
    { month: '2026-10', requests: 37352 },
    { month: '2026-11', requests: 37489 },
  ],
}

/** The last 12 complete months: `from` is included, `to` is not. */
export function lastTwelveMonths(today: Date) {
  const firstOf = (monthsAgo: number) =>
    new Date(Date.UTC(today.getFullYear(), today.getMonth() - monthsAgo, 1)).toISOString().slice(0, 10)
  return { from: firstOf(12), to: firstOf(0) }
}

/** Checks the response at runtime, since the API's shape is outside our control. */
export function parseMonths(body: unknown): MonthCount[] {
  if (!Array.isArray(body)) throw new Error('Expected a list of months')
  return body.map((row: unknown) => {
    if (typeof row !== 'object' || row === null || !('month' in row) || !('requests' in row)) {
      throw new Error('Expected each row to have a month and a request count')
    }
    const month = String(row.month).slice(0, 7)
    const requests = Number(row.requests)
    if (!/^\d{4}-\d{2}$/.test(month) || !Number.isFinite(requests)) throw new Error('Unreadable row')
    return { month, requests }
  })
}

async function fetchHistory(): Promise<RequestHistory> {
  const { from, to } = lastTwelveMonths(new Date())
  const query = new URLSearchParams({
    $select: 'date_trunc_ym(requested_date) as month, count(*) as requests',
    $where: `requested_date >= '${from}T00:00:00' AND requested_date < '${to}T00:00:00'`,
    $group: 'month',
    $order: 'month',
  })
  try {
    const response = await fetch(`${API_URL}?${query}`, { signal: AbortSignal.timeout(20_000) })
    if (!response.ok) throw new Error(`Open Calgary answered ${response.status}`)
    const months = parseMonths(await response.json())
    return months.length === 12 ? { source: 'live', months } : savedHistory
  } catch {
    return savedHistory
  }
}

let request: Promise<RequestHistory> | undefined

/** One shared request per visit. It never rejects, so the chart always has data. */
export function requestHistory() {
  return (request ??= fetchHistory())
}
