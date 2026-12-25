import { useSyncExternalStore } from 'react'
import { modeFor, type Mode } from '../lib/layout'

const subscribe = (onChange: () => void) => {
  window.addEventListener('resize', onChange)
  return () => window.removeEventListener('resize', onChange)
}

export const useMode = (): Mode => useSyncExternalStore(subscribe, () => modeFor(window.innerWidth))
