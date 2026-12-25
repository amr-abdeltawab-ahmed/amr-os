import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
  /** Optional key or link offered below the message. */
  action?: ReactNode
  className?: string
}

/** One plain sentence where content would be. */
export default function EmptyState({ children, action, className = 'py-10 text-center font-serif text-subhead italic' }: Props) {
  if (!action) return <p className={`m-0 ${className}`}>{children}</p>
  return (
    <div className={className}>
      <p className="m-0 mb-4">{children}</p>
      <div className="font-sans not-italic">{action}</div>
    </div>
  )
}
