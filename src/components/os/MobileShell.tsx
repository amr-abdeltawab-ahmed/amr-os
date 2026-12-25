import { ChevronLeft, House } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import AppView from '../../apps/AppView'
import { profile } from '../../content'
import { appById, apps, type AppId } from '../../data/apps'
import { activeId, useWindows } from '../../store/windows'
import ViewSwitch from './ViewSwitch'

const dock: AppId[] = ['projects', 'experience', 'resume', 'contact']
/** An opening app takes focus. Module level, so it runs once per app. */
const takeFocus = (node: HTMLElement | null) => node?.focus({ preventScroll: true })

/** Phone layout: a home screen, one full-screen app at a time, and a dock. */
export default function MobileShell() {
  const { open, openProject, minimizeAll } = useWindows()
  const active = useWindows(activeId)
  const app = active && appById[active]
  const dockItem = 'flex h-full flex-1 flex-col items-center justify-center gap-0.5 border-0 bg-transparent p-0 text-xs font-medium text-ink'

  return (
    <div className="absolute inset-0 flex flex-col">
      <main className="relative min-h-0 flex-1">
        <div inert={!!app} className="scroll absolute inset-0 overflow-y-auto px-5 pt-[232px] pb-6">
          <section className="grain rounded-lg border-[2.5px] border-line bg-paper p-4 shadow-window">
            <h2 className="headline m-0 text-head">{profile.mobile.greeting}</h2>
            <p className="m-0 mt-2 text-ui leading-normal">{profile.mobile.intro}</p>
            <div className="mt-3 flex gap-2">
              <button type="button" className="key key-primary min-h-11 flex-1 px-2" onClick={() => { openProject(null) }}>
                View projects
              </button>
              <button type="button" className="key min-h-11 flex-1 px-2" onClick={() => open('about')}>
                About me
              </button>
            </div>
            <ViewSwitch className="mt-3 flex!" />
          </section>
          <nav aria-label="Applications" className="mt-5 grid grid-cols-4 gap-x-1 gap-y-4">
            {apps
              .filter((a) => !dock.includes(a.id) && a.id !== 'bin')
              .concat(appById.bin)
              .map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => open(a.id)}
                  className="flex flex-col items-center gap-1.5 border-0 bg-transparent p-0 transition-transform duration-100 active:scale-95"
                >
                  <img src={a.icon} alt="" className="icon-wall" width={54} height={54} />
                  <span className="rounded border-[1.5px] border-line bg-paper px-1.5 text-caption font-medium text-ink">
                    {a.short}
                  </span>
                </button>
              ))}
          </nav>
        </div>
        <AnimatePresence>
          {app && (
            <motion.section
              key={app.id}
              ref={takeFocus}
              tabIndex={-1}
              aria-label={app.name}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.18 }}
              className="grain absolute inset-0 flex flex-col bg-paper outline-none!"
            >
              <header className="flex h-14 shrink-0 items-center gap-2 border-b-[2.5px] border-line bg-accent pr-4 text-on-accent shadow-[inset_0_-2.5px_0_var(--color-brass)]">
                <button
                  type="button"
                  onClick={minimizeAll}
                  className="flex h-full items-center gap-0.5 border-0 bg-transparent pr-2 pl-2.5 text-base text-on-accent"
                >
                  <ChevronLeft size={24} /> Home
                </button>
                <h2 className="m-0 flex-1 truncate text-right text-base font-medium">{app.name}</h2>
                <img src={app.icon} alt="" className="icon-lift" width={26} height={26} />
              </header>
              <div className="@container min-h-0 flex-1">
                <AppView id={app.id} />
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>
      <nav
        aria-label={`${profile.name}, main sections`}
        className="grain flex h-[76px] shrink-0 border-t-[2.5px] border-line bg-tray px-1 pb-[env(safe-area-inset-bottom)]"
      >
        <button type="button" className={dockItem} aria-current={!app ? 'page' : undefined} onClick={minimizeAll}>
          <House size={32} strokeWidth={2.2} fill={app ? 'none' : 'var(--color-gold)'} />
          Home
        </button>
        {dock.map((id) => (
          <button
            key={id}
            type="button"
            className={dockItem}
            aria-current={active === id ? 'page' : undefined}
            onClick={() => (id === 'projects' ? openProject(null) : open(id))}
          >
            <img src={appById[id].icon} alt="" className="icon-panel" width={32} height={32} />
            <span className={active === id ? 'border-b-2 border-ink' : 'border-b-2 border-transparent'}>
              {appById[id].short}
            </span>
          </button>
        ))}
      </nav>
    </div>
  )
}
