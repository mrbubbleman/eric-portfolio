/** An E and an L sharing one baseline. It draws itself once when the site loads. */
export function Logo() {
  return (
    <svg viewBox="0 0 32 32" className="logo size-10" aria-hidden="true">
      <path pathLength={1} d="M15 7h-4a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h17" />
      <path pathLength={1} d="M4 16h11" />
      <path pathLength={1} d="M21 3v22" />
    </svg>
  )
}
