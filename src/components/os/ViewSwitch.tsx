/** Between the desktop and the plain page. Real links: the plain page is its own document. */
export default function ViewSwitch({ className = '' }: { className?: string }) {
  return (
    <nav aria-label="View" className={`switch ${className}`}>
      <a href="/" aria-current="page" onClick={(e) => e.preventDefault()}>Desktop</a>
      <a href="/simple/">Simple</a>
    </nav>
  )
}
