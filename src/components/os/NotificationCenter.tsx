import { motion } from 'motion/react'
import { useRef } from 'react'
import EmptyState from '../ui/EmptyState'
import { useNotifications } from '../../store/notifications'

export default function NotificationCenter() {
  const { log, clear } = useNotifications()
  const panel = useRef<HTMLElement>(null)
  return (
    <motion.section
      ref={panel}
      tabIndex={-1}
      aria-label="Notifications"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.14 }}
      className="grain scroll outline-none! absolute right-3 bottom-[62px] z-[5001] max-h-[60%] w-[340px] overflow-auto rounded-lg border-[2.5px] border-line bg-paper p-4 shadow-window"
    >
      <div className="flex items-center justify-between border-b-2 border-gold pb-2">
        <h2 className="headline m-0 text-head">Notifications</h2>
        {log.length > 0 && (
          <button type="button" className="link min-h-8 border-0 bg-transparent p-0 text-caption" onClick={() => {
              // The key disappears with the log, so keep focus in the panel.
              panel.current?.focus()
              clear()
            }}
          >
            Clear all
          </button>
        )}
      </div>
      {log.length === 0 && <EmptyState className="pt-4 text-soft">Nothing new. Your inbox is as tidy as the desktop.</EmptyState>}
      {log.map((n) => (
        <div key={n.id} className="border-b border-hair py-3 last:border-0 last:pb-0">
          <p className="m-0 font-semibold">{n.title}</p>
          <p className="m-0 text-ui text-soft">{n.text}</p>
        </div>
      ))}
    </motion.section>
  )
}
