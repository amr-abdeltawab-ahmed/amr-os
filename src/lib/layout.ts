import type { AppMeta } from '../data/apps'

export const TASKBAR = 54
const ICON_COLUMN = 176
const MASTHEAD = 262
/** Just below the wordmark, so a window never cuts it in half when there is room. */
const WORDMARK = 168
const GAP = 12

export interface Rect { x: number; y: number; w: number; h: number }
export interface Viewport { w: number; h: number }
export type Mode = 'mobile' | 'tablet' | 'desktop'

export const modeFor = (width: number): Mode => (width < 700 ? 'mobile' : width < 1100 ? 'tablet' : 'desktop')
export const readViewport = (): Viewport => ({ w: window.innerWidth, h: window.innerHeight })

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, Math.max(min, max)))

/** Keep a window fully inside the desktop, shrinking it if the screen is too small. */
export function fit(rect: Rect, view: Viewport): Rect {
  const deskH = view.h - TASKBAR
  const w = Math.min(rect.w, view.w - GAP * 2)
  const h = Math.min(rect.h, deskH - GAP * 2)
  return { w, h, x: clamp(rect.x, 0, view.w - w), y: clamp(rect.y, 0, deskH - h) }
}

/** First position for a window: About sits under the masthead, the rest cascade from the right. */
export function place(app: AppMeta, openCount: number, view: Viewport): Rect {
  const step = (openCount % 6) * 30
  if (modeFor(view.w) !== 'desktop') {
    const w = Math.min(app.size.w, view.w - GAP * 2)
    return fit({ ...app.size, w, x: (view.w - w) / 2, y: 440 + step }, view)
  }
  if (app.id === 'about') return fit({ ...app.size, x: ICON_COLUMN, y: MASTHEAD }, view)
  return fit({ ...app.size, x: view.w - app.size.w - 36 - step, y: WORDMARK + step }, view)
}
