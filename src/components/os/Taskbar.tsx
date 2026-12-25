import { Bell, Moon, Sun } from 'lucide-react'
import { appById } from '../../data/apps'
import { useClock } from '../../hooks/useClock'
import { useNotifications } from '../../store/notifications'
import { usePreferences } from '../../store/preferences'
import { activeId, useWindows } from '../../store/windows'
import ViewSwitch from './ViewSwitch'

export type Panel = 'start' | 'notices' | null

interface Props {
  height: number
  panel: Panel
  setPanel: (panel: Panel) => void
}

export default function Taskbar({ height, panel, setPanel }: Props) {
  const { windows, toggle } = useWindows()
  const active = useWindows(activeId)
  const { theme, set } = usePreferences()
  const { unread, markRead } = useNotifications()
  const now = useClock()
  const trayButton = 'relative grid size-10 place-items-center rounded-md border-0 bg-transparent p-0 text-ink hover:bg-inset'

  return (
    <footer
      style={{ height }}
      className="grain relative z-[5000] flex shrink-0 items-center gap-2 border-t-[2.5px] border-line bg-tray px-3"
    >
      <button
        type="button"
        data-panel-trigger="start"
        aria-expanded={panel === 'start'}
        onClick={() => setPanel(panel === 'start' ? null : 'start')}
        className="key key-primary min-w-28 px-3 font-semibold"
      >
        <svg width="22" height="20" viewBox="0 0 22 20" aria-hidden="true">
          <circle cx="15.500" cy="6" r="4.500" fill="#EBB54E" />
          <path d="M9 3L0 19h18z" fill="#FBF1DC" />
          <path d="M9 3l2 16h7z" fill="#BFA9CF" />
        </svg>
        Start
      </button>
      <span className="mx-1 h-7 w-0.5 bg-line" />
      <nav aria-label="Open applications" className="flex min-w-0 flex-1 gap-2">
        {windows.map((w) => {
          const app = appById[w.id]
          const isActive = active === w.id
          return (
            <button
              key={w.id}
              data-task={w.id}
              type="button"
              title={app.name}
              aria-label={`${app.name}${isActive ? ', active' : w.minimized ? ', minimized' : ''}`}
              onClick={() => {
                setPanel(null)
                toggle(w.id)
              }}
              className={`relative flex h-10 max-w-44 min-w-11 flex-1 items-center gap-2 rounded-md border-2 border-line px-2.5 transition-colors text-left text-caption font-medium text-ink ${
                isActive ? 'bg-paper shadow-[inset_0_-4px_0_var(--accent)]' : 'bg-inset hover:bg-paper'
              } ${w.minimized ? 'border-dashed' : ''}`}
            >
              <img src={app.icon} alt="" className="icon-panel" width={22} height={22} />
              <span className="truncate">{app.name}</span>
            </button>
          )
        })}
      </nav>
      <div className="flex items-center gap-1">
        <ViewSwitch className="mr-1" />
        <button
          type="button"
          className={trayButton}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          onClick={() => set({ theme: theme === 'dark' ? 'light' : 'dark' })}
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <span className="mx-1 h-7 w-0.5 bg-line" />
        <time dateTime={now.toISOString()} className="px-1 text-center text-caption leading-tight whitespace-nowrap tabular-nums">
          <span className="block font-medium">
            {now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
          </span>
          <span className="block text-caption text-soft">
            {now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </span>
        </time>
        <button
          type="button"
          className={trayButton}
          data-panel-trigger="notices"
          aria-expanded={panel === 'notices'}
          aria-label={`Notifications, ${unread} unread`}
          onClick={() => {
            setPanel(panel === 'notices' ? null : 'notices')
            markRead()
          }}
        >
          <Bell size={21} />
          {unread > 0 && (
            <span className="absolute top-0 right-0 grid h-[18px] min-w-[18px] place-items-center rounded-full border border-line bg-accent px-1 text-xs font-semibold text-on-accent">
              {unread}
            </span>
          )}
        </button>
      </div>
    </footer>
  )
}
