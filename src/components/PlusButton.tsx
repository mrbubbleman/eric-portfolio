import type { ReactNode } from 'react'
import { Link } from 'react-router'

const Box = ({ arrow }: { arrow?: boolean }) => (
  <span className="plus-box" aria-hidden="true">
    <svg viewBox="0 0 20 20"><path d={arrow ? 'M2 10h15M11.5 4.5 17 10l-5.5 5.5' : 'M10 1v18M1 10h18'} /></svg>
  </span>
)

/** A square and a label. On hover the square jumps to the other side as an arrow. */
export function PlusButton({ to, href, children }: { to?: string; href?: string; children: ReactNode }) {
  const content = <><Box /><span className="plus-label">{children}</span><Box arrow /></>
  return to
    ? <Link to={to} className="plus" preventScrollReset={to.startsWith('/work/')} state={to.startsWith('/work/') ? { fromHome: true } : undefined}>{content}</Link>
    : <a href={href} className="plus">{content}</a>
}
