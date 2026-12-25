import { create } from 'zustand'
import { career } from '../content'
import { appById, type AppId } from '../data/apps'
import { fit, place, readViewport, type Rect } from '../lib/layout'

export interface WindowState extends Rect {
  id: AppId
  z: number
  minimized: boolean
  maximized: boolean
}
interface WindowStore {
  windows: WindowState[]
  topZ: number
  /** Selection inside Projects.app and Experience.app, so other apps can link into them. */
  projectId: string | null
  recordId: string
  open: (id: AppId) => void
  openProject: (id: string | null) => void
  openRecord: (id: string) => void
  selectProject: (id: string | null) => void
  selectRecord: (id: string) => void
  close: (id: AppId) => void
  focus: (id: AppId) => void
  minimize: (id: AppId) => void
  minimizeAll: () => void
  toggleMaximize: (id: AppId) => void
  /** Taskbar click: restore, focus, or minimize the window that is already in front. */
  toggle: (id: AppId) => void
  setBounds: (id: AppId, rect: Partial<Rect>) => void
  fitAll: () => void
}

export const useWindows = create<WindowStore>()((set, get) => {
  const patch = (id: AppId, change: Partial<WindowState>) =>
    set((s) => ({ windows: s.windows.map((w) => (w.id === id ? { ...w, ...change } : w)) }))
  const raise = (id: AppId, change: Partial<WindowState> = {}) => {
    const z = get().topZ + 1
    set({ topZ: z })
    patch(id, { ...change, z })
  }

  return {
    windows: [],
    topZ: 1,
    projectId: null,
    recordId: career[0]?.id ?? '',
    open: (id) => {
      const { windows, topZ } = get()
      if (windows.some((w) => w.id === id)) return raise(id, { minimized: false })
      const rect = place(appById[id], windows.length, readViewport())
      set({ topZ: topZ + 1, windows: [...windows, { id, ...rect, z: topZ + 1, minimized: false, maximized: false }] })
    },
    openProject: (projectId) => {
      set({ projectId })
      get().open('projects')
    },
    openRecord: (recordId) => {
      set({ recordId })
      get().open('experience')
    },
    selectProject: (projectId) => set({ projectId }),
    selectRecord: (recordId) => set({ recordId }),
    close: (id) => set((s) => ({ windows: s.windows.filter((w) => w.id !== id) })),
    focus: (id) => {
      if (activeId(get()) !== id) raise(id)
    },
    minimize: (id) => patch(id, { minimized: true }),
    minimizeAll: () => set((s) => ({ windows: s.windows.map((w) => ({ ...w, minimized: true })) })),
    toggleMaximize: (id) => {
      const win = get().windows.find((w) => w.id === id)
      if (win) raise(id, { maximized: !win.maximized })
    },
    toggle: (id) => (activeId(get()) === id ? patch(id, { minimized: true }) : raise(id, { minimized: false })),
    setBounds: (id, rect) => patch(id, rect),
    fitAll: () => set((s) => ({ windows: s.windows.map((w) => ({ ...w, ...fit(w, readViewport()) })) })),
  }
})

/** The front-most window that is not minimized. */
export function activeId(s: Pick<WindowStore, 'windows'>): AppId | null {
  const shown = s.windows.filter((w) => !w.minimized)
  return shown.length ? shown.reduce((a, b) => (b.z > a.z ? b : a)).id : null
}
