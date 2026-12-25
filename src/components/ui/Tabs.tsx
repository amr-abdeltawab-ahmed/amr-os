interface Props<T extends string> {
  label: string
  tabs: { id: T; name: string }[]
  value: T
  /** Id of the tabpanel. Each tab's id is `${panelId}-${tab.id}`. */
  panelId: string
  onChange: (id: T) => void
}

/** Folder tabs, sitting on the rule of whatever is below them. */
export default function Tabs<T extends string>({ label, tabs, value, panelId, onChange }: Props<T>) {
  return (
    <div role="tablist" aria-label={label} className="flex items-end gap-1">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          id={`${panelId}-${tab.id}`}
          aria-controls={panelId}
          aria-selected={tab.id === value}
          tabIndex={tab.id === value ? 0 : -1}
          onClick={() => onChange(tab.id)}
          onKeyDown={(e) => {
            const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
            if (!step) return
            const next = (tabs.findIndex((t) => t.id === value) + step + tabs.length) % tabs.length
            onChange(tabs[next].id)
            ;(e.currentTarget.parentElement?.children[next] as HTMLElement).focus()
          }}
          className={`h-10 rounded-t-lg border-2 border-b-0 border-line px-3 text-ui font-medium whitespace-nowrap transition-colors @lg:px-4 ${
            tab.id === value ? 'bg-accent text-on-accent' : 'bg-inset text-ink hover:bg-paper'
          }`}
        >
          {tab.name}
        </button>
      ))}
    </div>
  )
}
