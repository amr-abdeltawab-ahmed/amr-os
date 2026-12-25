import { create } from 'zustand'

export interface Notice {
  id: number
  title: string
  text: string
  tone: 'info' | 'success' | 'error'
}
interface NotificationStore {
  /** Everything received this session, newest first. */
  log: Notice[]
  /** Ids currently shown as toasts. */
  visible: number[]
  unread: number
  dismiss: (id: number) => void
  markRead: () => void
  clear: () => void
}

export const useNotifications = create<NotificationStore>()((set) => ({
  log: [],
  visible: [],
  unread: 0,
  dismiss: (id) => set((s) => ({ visible: s.visible.filter((v) => v !== id) })),
  markRead: () => set({ unread: 0, visible: [] }),
  clear: () => set({ log: [], visible: [], unread: 0 }),
}))

let nextId = 1
export function notify(title: string, text: string, tone: Notice['tone'] = 'info') {
  const notice = { id: nextId++, title, text, tone }
  useNotifications.setState((s) => ({
    log: [notice, ...s.log].slice(0, 20),
    visible: [...s.visible, notice.id].slice(-3),
    unread: s.unread + 1,
  }))
}
