import { AnimatePresence } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { apps } from '../../data/apps'
import { TASKBAR } from '../../lib/layout'
import { activeId, useWindows } from '../../store/windows'
import DesktopIcon from './DesktopIcon'
import NotificationCenter from './NotificationCenter'
import StartMenu from './StartMenu'
import Taskbar, { type Panel } from './Taskbar'
import Window from './Window'

const columnApps = apps.filter((a) => a.id !== 'bin')
const bin = apps.find((a) => a.id === 'bin')!

const focusTrigger = (panel: NonNullable<Panel>) =>
  document.querySelector<HTMLElement>(`[data-panel-trigger="${panel}"]`)?.focus()

export default function Desktop({ tablet }: { tablet: boolean }) {
  const [selected, setSelected] = useState<string | null>(null)
  const [panel, setPanel] = useState<Panel>(null)
  const windows = useWindows((s) => s.windows)
  const closePanel = () => setPanel(null)
  const active = useWindows(activeId)
  const previous = useRef(active)

  // The last window was closed or minimized: hand focus to the taskbar.
  useEffect(() => {
    const focused = document.activeElement
    if (previous.current && !active && (!focused || focused === document.body || focused.closest('[data-active]')))
      focusTrigger('start')
    previous.current = active
  }, [active])

  return (
    <div
      className="absolute inset-0 flex flex-col"
      onKeyDown={(e) => {
        if (e.key !== 'Escape' || !panel) return
        focusTrigger(panel)
        closePanel()
      }}
    >
      <main
        className="relative min-h-0 flex-1"
        onPointerDown={(e) => {
          closePanel()
          if (e.target === e.currentTarget) setSelected(null)
        }}
      >
        <nav
          aria-label="Desktop"
          className={`pointer-events-none absolute flex flex-wrap [&>*]:pointer-events-auto ${
            tablet ? 'inset-x-6 top-[232px] justify-center gap-y-2' : 'inset-y-3 left-4 flex-col content-start gap-x-1'
          }`}
        >
          {columnApps.map((app) => (
            <DesktopIcon key={app.id} app={app} selected={selected === app.id} onSelect={() => setSelected(app.id)} />
          ))}
        </nav>
        <div className={`absolute bottom-2 ${tablet ? 'right-2' : 'right-4'}`}>
          <DesktopIcon app={bin} selected={selected === 'bin'} onSelect={() => setSelected('bin')} />
        </div>
        <AnimatePresence>
          {windows.map((win) => (
            <Window key={win.id} win={win} />
          ))}
        </AnimatePresence>
      </main>
      <Taskbar height={TASKBAR} panel={panel} setPanel={setPanel} />
      <AnimatePresence>
        {panel === 'start' && <StartMenu key="start" onClose={closePanel} />}
        {panel === 'notices' && <NotificationCenter key="notices" />}
      </AnimatePresence>
    </div>
  )
}
