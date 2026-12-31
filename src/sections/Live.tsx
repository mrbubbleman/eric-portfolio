import { motion, useInView, useScroll, useTransform, type MotionValue } from 'motion/react'
import { Suspense, use, useRef, type CSSProperties } from 'react'
import { Logo } from '../components/Logo'
import { PlusButton } from '../components/PlusButton'
import { requestHistory, savedHistory, type RequestHistory } from '../lib/requests311'

const SLATS = 22
const KEYS = [14, 14, 14, 13, 12] as const

/** Window blinds that open onto a laptop showing the City's live 311 data. */
export function Live() {
  const track = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] })
  const near = useInView(track, { once: true, margin: '400px' })
  const copy = useTransform(scrollYProgress, [0.22, 0.42], [1, 0])
  const copyEvents = useTransform(copy, (v) => (v < 0.2 ? 'none' : 'auto'))
  const scale = useTransform(scrollYProgress, [0.3, 0.9], [1.25, 1])
  const y = useTransform(scrollYProgress, [0.3, 0.95], ['6%', '0%'])

  return (
    <section id="live" ref={track} className="live" data-cursor="calgary.requests();">
      <div className="live-view">
        <motion.div className="desk" style={{ scale, y }}>
          <div className="laptop">
            <div className="laptop-screen">
              {near && <Suspense fallback={<Dashboard history={savedHistory} />}><LiveDashboard /></Suspense>}
            </div>
            <div className="laptop-base" aria-hidden="true">
              {KEYS.map((count, row) => <div key={row}>{Array.from({ length: count }, (_, i) => <i key={i} />)}</div>)}
              <div><i /><i /><i /><i className="space" /><i /><i /><i /></div>
              <b />
            </div>
          </div>
        </motion.div>
        <div className="slats" aria-hidden="true">
          {Array.from({ length: SLATS }, (_, i) => <Slat key={i} index={i} progress={scrollYProgress} />)}
        </div>
        <motion.div className="live-copy" style={{ opacity: copy, pointerEvents: copyEvents }}>
          <h2 className="display">What Calgary<br />calls 311 about</h2>
          <p>My pipeline downloads the City’s public service requests, checks them 13 ways, and shows which services fall behind. If one check fails, nothing is published.</p>
          <div className="mt-8"><PlusButton to="/work/calgary-311">Open the project</PlusButton></div>
        </motion.div>
      </div>
    </section>
  )
}

function Slat({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const start = 0.2 + ((SLATS - index) / SLATS) * 0.22
  const scaleY = useTransform(progress, [start, start + 0.26], [1, 0])
  return <motion.i style={{ scaleY }} />
}

const LiveDashboard = () => <Dashboard history={use(requestHistory())} />
const count = new Intl.NumberFormat('en-CA')
const month = new Intl.DateTimeFormat('en-CA', { month: 'short', timeZone: 'UTC' })
const name = (value: string) => month.format(new Date(`${value}-01T00:00:00Z`)).slice(0, 3)

function Dashboard({ history: { months, source } }: { history: RequestHistory }) {
  const max = Math.max(...months.map((m) => m.requests))
  const total = months.reduce((sum, m) => sum + m.requests, 0)
  const busiest = months.find((m) => m.requests === max)
  const latest = months.at(-1)
  const line = months.map((m, i) => `${(i / Math.max(1, months.length - 1)) * 100},${38 - (m.requests / max) * 34}`).join(' ')
  return (
    <div className="dash">
      <div className="dash-top"><Logo className="size-4" /><b>Calgary 311</b><span data-live={source === 'live'}>{source === 'live' ? 'Live from Open Calgary' : 'Saved counts'}</span></div>
      <div className="dash-stat"><span>Requests in 12 months</span><b>{count.format(total)}</b></div>
      <div className="dash-stat dash-hot"><span>Busiest month</span><b>{busiest ? name(busiest.month) : ''}</b></div>
      <div className="dash-stat"><span>{latest ? name(latest.month) : ''}</span><b>{latest ? count.format(latest.requests) : ''}</b></div>
      <div className="dash-line">
        <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
          <polygon points={`0,40 ${line} 100,40`} /><polyline points={line} vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <div className="dash-bars" aria-hidden="true">
        {months.map((m) => <div key={m.month}><i style={{ '--share': m.requests / max } as CSSProperties} /><span>{name(m.month)}</span></div>)}
      </div>
    </div>
  )
}
