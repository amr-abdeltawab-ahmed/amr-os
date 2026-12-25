import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { accents, wallpapers, type AccentId, type WallpaperId } from '../data/appearance'

interface Preferences {
  theme: 'light' | 'dark'
  /** auto follows the theme. */
  wallpaper: WallpaperId | 'auto'
  accent: AccentId
  reducedMotion: boolean
}
interface PreferencesStore extends Preferences {
  set: (patch: Partial<Preferences>) => void
  reset: () => void
}

const defaults: Preferences = { theme: 'light', wallpaper: 'auto', accent: 'plum', reducedMotion: false }

/** Stored values may be old or hand-edited: anything unknown falls back to its default. */
function sanitise(stored: unknown): Preferences {
  const s = (stored ?? {}) as Partial<Record<keyof Preferences, unknown>>
  const known = (list: object, value: unknown) => typeof value === 'string' && Object.hasOwn(list, value)
  return {
    theme: s.theme === 'dark' ? 'dark' : defaults.theme,
    wallpaper: known(wallpapers, s.wallpaper) ? (s.wallpaper as WallpaperId) : defaults.wallpaper,
    accent: known(accents, s.accent) ? (s.accent as AccentId) : defaults.accent,
    reducedMotion: typeof s.reducedMotion === 'boolean' ? s.reducedMotion : defaults.reducedMotion,
  }
}

export const usePreferences = create<PreferencesStore>()(
  persist(
    (set) => ({
      ...defaults,
      set: (patch) => set(patch),
      reset: () => set(defaults),
    }),
    {
      name: 'amros-preferences',
      storage: createJSONStorage(() => localStorage),
      merge: (stored, current) => ({ ...current, ...sanitise(stored) }),
    },
  ),
)

export const resolveWallpaper = (p: Preferences): WallpaperId =>
  p.wallpaper !== 'auto' ? p.wallpaper : p.theme === 'dark' ? 'night' : 'dusk'
