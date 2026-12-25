import { lazy, Suspense, type ComponentType } from 'react'
import ErrorBoundary from '../components/ui/ErrorBoundary'
import type { AppId } from '../data/apps'

/** lazy() remembers a failed import, so those are tagged and retried with a page reload. */
const load = (loader: () => Promise<{ default: ComponentType }>) =>
  lazy(() =>
    loader().catch((cause: unknown) => {
      throw Object.assign(new Error('Could not load the app', { cause }), { name: 'LoadError' })
    }),
  )

const views: Record<AppId, ComponentType> = {
  about: load(() => import('./About')),
  projects: load(() => import('./Projects')),
  experience: load(() => import('./Experience')),
  skills: load(() => import('./Skills')),
  terminal: load(() => import('./Terminal')),
  github: load(() => import('./GitHub')),
  contact: load(() => import('./Contact')),
  resume: load(() => import('./Resume')),
  settings: load(() => import('./Settings')),
  bin: load(() => import('./RecycleBin')),
}

/** Reloads straight back into the same app. */
function reload(id: AppId) {
  window.history.replaceState(null, '', `#${id}`)
  window.location.reload()
}

/** Loads an app's content on first open. Windows know nothing about what is inside. */
export default function AppView({ id }: { id: AppId }) {
  const View = views[id]
  return (
    <ErrorBoundary key={id} onLoadError={() => reload(id)}>
      <Suspense fallback={<p className="p-6 font-serif text-subhead italic">Opening…</p>}>
        <View />
      </Suspense>
    </ErrorBoundary>
  )
}
