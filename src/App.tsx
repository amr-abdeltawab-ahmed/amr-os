import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import { MotionConfig } from 'motion/react'
import { useEffect, useRef, type CSSProperties } from 'react'
import BootScreen from './components/os/BootScreen'
import Desktop from './components/os/Desktop'
import MobileShell from './components/os/MobileShell'
import Toasts from './components/os/Toasts'
import Wallpaper from './components/os/Wallpaper'
import { site } from './content'
import { accents, wallpapers } from './data/appearance'
import { isAppId } from './data/apps'
import { useMode } from './hooks/useViewport'
import { modeFor } from './lib/layout'
import { notify } from './store/notifications'
import { resolveWallpaper, usePreferences } from './store/preferences'
import { useWindows } from './store/windows'

/** Opens the app named in the address (/#projects), or About on larger screens. */
function openFirstApp() {
  const { windows, open } = useWindows.getState()
  if (windows.length) return
  const target = window.location.hash.slice(1)
  if (isAppId(target)) open(target)
  else if (modeFor(window.innerWidth) !== 'mobile') open('about')
}

export default function App() {
  const { theme, accent, reducedMotion } = usePreferences()
  const wall = wallpapers[usePreferences(resolveWallpaper)].dark ? 'dark' : 'light'
  const mode = useMode()
  const started = useRef(false)

  useEffect(() => {
    if (started.current) return
    started.current = true
    openFirstApp()
    // Phones greet on the home screen; a toast there would only cover it.
    if (modeFor(window.innerWidth) !== 'mobile') setTimeout(() => notify(site.welcome.title, site.welcome.text), 1200)
  }, [])

  useEffect(() => {
    const fitAll = useWindows.getState().fitAll
    window.addEventListener('resize', fitAll)
    return () => window.removeEventListener('resize', fitAll)
  }, [])

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <div
        className={`os relative h-dvh overflow-hidden font-sans text-ink ${reducedMotion ? 'calm' : ''}`}
        data-theme={theme}
        data-wall={wall}
        style={{ '--accent': accents[accent].color } as CSSProperties}
      >
        <Wallpaper mobile={mode === 'mobile'} />
        {mode === 'mobile' ? <MobileShell /> : <Desktop tablet={mode === 'tablet'} />}
        <Toasts />
        <BootScreen />
        {/* These scripts exist only on Vercel, which sets this variable during its builds. */}
        {import.meta.env.VITE_VERCEL_ENV === 'production' && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </div>
    </MotionConfig>
  )
}
