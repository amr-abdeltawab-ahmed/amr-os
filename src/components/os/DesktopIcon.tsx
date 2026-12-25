import { useRef } from 'react'
import type { AppMeta } from '../../data/apps'
import { useWindows } from '../../store/windows'

interface Props {
  app: AppMeta
  selected: boolean
  onSelect: () => void
}

/** Mouse: click selects, double-click opens. Touch and keyboard open straight away. */
export default function DesktopIcon({ app, selected, onSelect }: Props) {
  const open = useWindows((s) => s.open)
  const touch = useRef(false)

  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={`${app.name}, ${selected ? 'selected' : 'desktop icon'}`}
      onPointerDown={(e) => {
        touch.current = e.pointerType !== 'mouse'
      }}
      onClick={(e) => {
        onSelect()
        if (e.detail === 0 || touch.current) open(app.id)
      }}
      onDoubleClick={() => open(app.id)}
      className="group flex h-[clamp(64px,calc((100dvh-82px)/9),91px)] w-[122px] flex-col items-center justify-center gap-1 border-0 bg-transparent p-0"
    >
      <img
        src={app.icon}
        alt=""
        draggable={false}
        className={`icon-wall size-[calc(clamp(64px,calc((100dvh-82px)/9),91px)-37px)] transition-transform duration-150 group-hover:-translate-y-0.5`}
      />
      <span
        className={`rounded-md border-2 border-line px-2 py-px text-caption font-medium shadow-plate ${
          selected ? 'bg-accent text-on-accent' : 'bg-paper text-ink'
        }`}
      >
        {app.name}
      </span>
    </button>
  )
}
