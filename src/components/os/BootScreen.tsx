import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { site } from '../../content'
import { usePreferences } from '../../store/preferences'

const calm = () =>
  usePreferences.getState().reducedMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Under a second, skippable, and absent when motion is reduced. */
export default function BootScreen() {
  const [booting, setBooting] = useState(() => !calm())

  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {booting && (
        <motion.button
          type="button"
          aria-label="Skip startup"
          onClick={() => setBooting(false)}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="grain absolute inset-0 z-[9999] grid place-items-center border-0 bg-paper text-ink"
        >
          <span className="flex flex-col items-center text-center">
            <span className="wordmark text-[88px]">{site.name}</span>
            <span className="mt-7 block h-3 w-56 overflow-hidden rounded-sm border-2 border-line">
              <motion.span
                className="block h-full origin-left bg-gold"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
              />
            </span>
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
