/** E and L as pixel blocks. */
export function Logo({ className = 'size-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="currentColor" aria-hidden="true">
      <path d="M1 2h9v3.4H1zM1 8.3h3.4v3.4H1zM5.4 8.3H10v3.4H5.4zM1 14.6h9V18H1zM12 2h3.4v11.6H12zM12 14.6h7V18h-7z" />
    </svg>
  )
}
