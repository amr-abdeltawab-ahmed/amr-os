import { Moon, MonitorDown, Sun } from 'lucide-react'
import { motion, useIsPresent } from 'motion/react'
import { useEffect, useRef, type FocusEvent, type KeyboardEvent } from 'react'
import { featuredProjects, profile, site } from '../../content'
import { apps } from '../../data/apps'
import { usePreferences } from '../../store/preferences'
import { useWindows } from '../../store/windows'

export default function StartMenu({ onClose }: { onClose: () => void }) {
  const { open, openProject, minimizeAll } = useWindows()
  const { theme, set } = usePreferences()
  const menu = useRef<HTMLElement>(null)
  const present = useIsPresent()
  const buttons = () => [...menu.current!.querySelectorAll('button')]
  const trigger = () => document.querySelector<HTMLElement>('[data-panel-trigger="start"]')

  useEffect(() => {
    if (present) menu.current?.querySelector('button')?.focus({ preventScroll: true })
  }, [present])

  const onKeyDown = (e: KeyboardEvent) => {
    const items = buttons()
    const at = items.indexOf(e.target as HTMLButtonElement)
    // The menu is last on the page, so tabbing off either end returns to Start.
    if (e.key === 'Tab' && at === (e.shiftKey ? 0 : items.length - 1)) {
      e.preventDefault()
      trigger()?.focus()
      return onClose()
    }
    const next = {
      ArrowDown: (at + 1) % items.length,
      ArrowUp: (at - 1 + items.length) % items.length,
      Home: 0,
      End: items.length - 1,
    }[e.key]
    if (next === undefined) return
    e.preventDefault()
    items[next]?.focus()
  }
  /** Focus moved elsewhere on the page. The Start button toggles the menu itself. */
  const onBlur = (e: FocusEvent) => {
    const to = e.relatedTarget
    if (to && to !== trigger() && !e.currentTarget.contains(to)) onClose()
  }
  const run = (action: () => void) => () => {
    action()
    onClose()
  }
  const item = 'flex min-h-10 w-full items-center gap-3 rounded-md border-0 bg-transparent px-2.5 text-left text-ui text-ink hover:bg-accent hover:text-on-accent'

  return (
    <motion.section
      ref={menu}
      inert={!present}
      onKeyDown={onKeyDown}
      onBlur={onBlur}
      aria-label="Start menu"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.14 }}
      className="grain absolute bottom-[62px] left-3 z-[5001] flex max-h-[calc(100%-76px)] w-[min(620px,calc(100%-24px))] overflow-hidden rounded-lg border-[2.5px] border-line bg-paper shadow-window"
    >
      <div className="flex w-16 shrink-0 items-end justify-center bg-accent pb-5 text-on-accent">
        <span className="wordmark rotate-180 text-5xl [writing-mode:vertical-rl]">{site.name}</span>
      </div>
      <div className="scroll grid min-w-0 flex-1 grid-cols-[1fr_1.1fr] overflow-auto">
        <div className="border-r border-hair p-3">
          {apps.map((app) => (
            <button key={app.id} type="button" className={item} onClick={run(() => open(app.id))}>
              <img src={app.icon} alt="" className="icon-panel" width={26} height={26} />
              {app.name}
            </button>
          ))}
        </div>
        <div className="flex flex-col p-4">
          <p className="headline m-0 text-head">{profile.name}</p>
          <p className="m-0 mt-1 text-soft">
            {profile.title}, {profile.location}
          </p>
          {featuredProjects.length > 0 && <h3 className="m-0 mt-4 border-b-2 border-gold pb-1 text-ui font-semibold">Featured projects</h3>}
          <div className="-mx-2.5 mt-1">
            {featuredProjects.map((p) => (
              <button key={p.id} type="button" className={item} onClick={run(() => openProject(p.id))}>
                {p.name}
              </button>
            ))}
          </div>
          <div className="mt-auto grid gap-2 pt-4">
            <button
              type="button"
              className="key px-2"
              onClick={() => set({ theme: theme === 'dark' ? 'light' : 'dark' })}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />} {theme === 'dark' ? 'Light theme' : 'Dark theme'}
            </button>
            <button type="button" className="key px-2" onClick={run(minimizeAll)}>
              <MonitorDown size={17} /> Show desktop
            </button>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
