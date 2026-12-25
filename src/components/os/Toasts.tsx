import { Bell, CircleCheck, TriangleAlert, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect } from 'react'
import { useNotifications, type Notice } from '../../store/notifications'

const icons = { info: Bell, success: CircleCheck, error: TriangleAlert }

function Toast({ notice }: { notice: Notice }) {
  const dismiss = useNotifications((s) => s.dismiss)
  const Icon = icons[notice.tone]

  useEffect(() => {
    const timer = setTimeout(() => dismiss(notice.id), 6000)
    return () => clearTimeout(timer)
  }, [dismiss, notice.id])

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 40 }}
      transition={{ duration: 0.2 }}
      className="grain pointer-events-auto flex items-start gap-3 rounded-lg border-[2.5px] border-line bg-paper py-2.5 pr-1.5 pl-3.5 shadow-window"
    >
      <Icon
        size={24}
        className="mt-1.5 shrink-0"
        fill={notice.tone === 'info' ? 'var(--color-gold)' : 'none'}
        color={notice.tone === 'success' ? 'var(--success)' : notice.tone === 'error' ? 'var(--danger)' : 'var(--ink)'}
      />
      <div className="min-w-0 flex-1 py-0.5">
        <p className="m-0 font-semibold">{notice.title}</p>
        <p className="m-0 text-ui leading-snug text-balance text-soft">{notice.text}</p>
      </div>
      <button
        type="button"
        aria-label={`Close notification: ${notice.title}`}
        onClick={() => dismiss(notice.id)}
        className="grid size-9 shrink-0 place-items-center rounded border-0 bg-transparent p-0 text-ink hover:bg-inset"
      >
        <X size={18} />
      </button>
    </motion.div>
  )
}

export default function Toasts() {
  const { log, visible } = useNotifications()
  return (
    <div
      role="status"
      className="pointer-events-none absolute right-4 bottom-[90px] left-4 z-[6000] flex flex-col gap-3 min-[700px]:bottom-[70px] min-[700px]:left-auto min-[700px]:w-[340px] min-[1400px]:top-4 min-[1400px]:bottom-auto"
    >
      <AnimatePresence>
        {log
          .filter((n) => visible.includes(n.id))
          .map((n) => (
            <Toast key={n.id} notice={n} />
          ))}
      </AnimatePresence>
    </div>
  )
}
