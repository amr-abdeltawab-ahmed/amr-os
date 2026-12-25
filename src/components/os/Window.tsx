import { Copy, Minus, Square, X } from 'lucide-react'
import { motion, useIsPresent } from 'motion/react'
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { Rnd } from 'react-rnd'
import AppView from '../../apps/AppView'
import { appById, type AppId } from '../../data/apps'
import { fit, readViewport, TASKBAR } from '../../lib/layout'
import { activeId, useWindows, type WindowState } from '../../store/windows'

const STEP = 24
const arrows: Record<string, [number, number]> = {
  ArrowLeft: [-STEP, 0],
  ArrowRight: [STEP, 0],
  ArrowUp: [0, -STEP],
  ArrowDown: [0, STEP],
}

function Control({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="no-drag grid size-7 place-items-center rounded border-2 border-on-gold bg-on-accent p-0 text-on-gold transition-colors hover:bg-gold"
    >
      {children}
    </button>
  )
}

/** Where a window goes when minimized: onto its own taskbar button. */
function toTaskbar(id: AppId) {
  const task = document.querySelector(`[data-task="${id}"]`)?.getBoundingClientRect()
  const frame = document.querySelector(`[data-window="${id}"]`)?.parentElement?.getBoundingClientRect()
  const hidden = { opacity: 0, scale: 0.2, transitionEnd: { display: 'none' } }
  if (!task || !frame) return { ...hidden, y: 130 }
  return {
    ...hidden,
    x: task.left + task.width / 2 - (frame.left + frame.width / 2),
    y: task.top + task.height / 2 - (frame.top + frame.height / 2),
  }
}

const variants = {
  hidden: { opacity: 0, scale: 0.95, x: 0, y: 14 },
  shown: { opacity: 1, scale: 1, x: 0, y: 0, display: 'flex' },
  minimized: toTaskbar,
  closed: { opacity: 0, scale: 0.96, transition: { duration: 0.12 } },
}

export default function Window({ win }: { win: WindowState }) {
  const { focus, close, minimize, toggleMaximize, setBounds } = useWindows()
  const active = useWindows((s) => activeId(s) === win.id)
  const [moving, setMoving] = useState(false)
  const present = useIsPresent()
  const app = appById[win.id]
  const { maximized, minimized, z } = win
  const minWidth = Math.min(360, win.w)
  const minHeight = Math.min(280, win.h)
  const section = useRef<HTMLElement>(null)
  const hint = useId()

  // Opened, restored or raised: bring keyboard focus along, unless it is already inside.
  useEffect(() => {
    if (!active) return
    // Two frames: a restored window is still display: none until Motion has run.
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        const node = section.current
        if (node && !node.contains(document.activeElement)) node.focus({ preventScroll: true })
      })
    })
    return () => cancelAnimationFrame(frame)
  }, [active, z])

  /** Keys on the title bar: arrows move, Shift+arrows resize, Enter maximizes. */
  const onTitleKey = (e: KeyboardEvent) => {
    if (e.target !== e.currentTarget) return
    if (e.key === 'Enter') return toggleMaximize(win.id)
    if (!Object.hasOwn(arrows, e.key)) return
    e.preventDefault()
    if (maximized) return
    const [dx, dy] = arrows[e.key]
    const next = e.shiftKey
      ? { ...win, w: Math.max(minWidth, win.w + dx), h: Math.max(minHeight, win.h + dy) }
      : { ...win, x: win.x + dx, y: win.y + dy }
    setBounds(win.id, fit(next, readViewport()))
  }

  return (
    <Rnd
      bounds="parent"
      dragHandleClassName="window-handle"
      cancel=".no-drag"
      minWidth={minWidth}
      minHeight={minHeight}
      size={maximized ? { width: '100%', height: '100%' } : { width: win.w, height: win.h }}
      position={maximized ? { x: 0, y: 0 } : { x: win.x, y: win.y }}
      disableDragging={maximized}
      enableResizing={!maximized && !minimized}
      onDragStart={() => setMoving(true)}
      onDragStop={(_, d) => {
        setMoving(false)
        setBounds(win.id, { x: d.x, y: d.y })
      }}
      onResizeStart={() => {
        setMoving(true)
        focus(win.id)
      }}
      onResizeStop={(_, __, el, ___, position) => {
        setMoving(false)
        setBounds(win.id, { w: el.offsetWidth, h: el.offsetHeight, ...position })
      }}
      className={moving ? '' : 'transition-[transform,width,height] duration-200 ease-out'}
      style={{ zIndex: win.z, pointerEvents: minimized || !present ? 'none' : undefined }}
    >
      <motion.section
        ref={section}
        tabIndex={-1}
        onFocusCapture={() => present && focus(win.id)}
        aria-label={app.windowTitle}
        inert={minimized}
        data-active={active}
        onPointerDownCapture={() => focus(win.id)}
        data-window={win.id}
        custom={win.id}
        variants={variants}
        initial="hidden"
        animate={minimized ? 'minimized' : 'shown'}
        exit="closed"
        transition={{ duration: 0.2, ease: [0.2, 0.8, 0.3, 1] }}
        className={`grain h-full flex-col overflow-hidden outline-none! border-line bg-paper ${
          maximized ? 'border-0' : 'rounded-lg border-[2.5px] shadow-window'
        }`}
      >
        <header
          role="group"
          tabIndex={0}
          aria-label={`${app.name} title bar`}
          aria-describedby={hint}
          onKeyDown={onTitleKey}
          onDoubleClick={() => toggleMaximize(win.id)}
          className={`window-handle focus-visible:-outline-offset-4! flex h-11 shrink-0 touch-none items-center gap-2.5 border-b-[2.5px] border-line pr-2.5 pl-3 select-none ${
            maximized ? '' : 'cursor-grab active:cursor-grabbing'
          } ${active ? 'bg-accent text-on-accent shadow-[inset_0_-2.5px_0_var(--color-brass)]' : 'bg-inset text-soft'}`}
        >
          <span id={hint} className="sr-only">Arrow keys move the window, Shift with arrows resizes it, Enter maximizes.</span>
          <img src={app.icon} alt="" className="icon-lift" width={24} height={24} draggable={false} />
          <h2 className="m-0 flex-1 truncate text-ui font-medium">{app.windowTitle}</h2>
          <div className="no-drag flex gap-1.5" onDoubleClick={(e) => e.stopPropagation()}>
            <Control label={`Minimize ${app.name}`} onClick={() => minimize(win.id)}>
              <Minus size={15} strokeWidth={3} />
            </Control>
            <Control
              label={`${maximized ? 'Restore' : 'Maximize'} ${app.name}`}
              onClick={() => toggleMaximize(win.id)}
            >
              {maximized ? <Copy size={13} strokeWidth={3} /> : <Square size={13} strokeWidth={3} />}
            </Control>
            <Control label={`Close ${app.name}`} onClick={() => close(win.id)}>
              <X size={16} strokeWidth={3} />
            </Control>
          </div>
        </header>
        <div className="@container min-h-0 flex-1" style={{ maxHeight: `calc(100dvh - ${TASKBAR}px)` }}>
          <AppView id={win.id} />
        </div>
      </motion.section>
    </Rnd>
  )
}
