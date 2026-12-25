import { Check } from 'lucide-react'
import type { ReactNode } from 'react'
import { site } from '../content'
import { accents, wallpapers, type AccentId, type WallpaperId } from '../data/appearance'
import { notify } from '../store/notifications'
import { resolveWallpaper, usePreferences } from '../store/preferences'

function Group({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className="grid gap-3 border-b border-hair py-5 first:pt-0 @lg:grid-cols-[150px_1fr] @lg:gap-6">
      <div>
        <h3 className="m-0 font-serif text-subhead leading-tight font-bold italic">{title}</h3>
        {note && <p className="m-0 mt-1 text-caption leading-snug text-soft">{note}</p>}
      </div>
      <div>{children}</div>
    </section>
  )
}

const frame = (on: boolean) =>
  `rounded-md border-2 p-1.5 text-left text-ui text-ink ${on ? 'border-line bg-gold/45 shadow-plate' : 'border-hair bg-transparent hover:border-line'}`

export default function Settings() {
  const prefs = usePreferences()
  const { set, reset } = prefs
  const current = resolveWallpaper(prefs)

  return (
    <div className="scroll h-full overflow-auto p-5 @2xl:p-6">
      <Group title="Theme">
        <div className="grid grid-cols-2 gap-3">
          {(['light', 'dark'] as const).map((t) => (
            <button key={t} type="button" aria-pressed={prefs.theme === t} className={frame(prefs.theme === t)} onClick={() => set({ theme: t })}>
              <span
                data-theme={t}
                className="os block h-20 rounded border-2 border-line bg-cover p-2"
                style={{ backgroundImage: `url("${wallpapers[t === 'dark' ? 'night' : 'dusk'].src}")`, imageRendering: 'pixelated' }}
              >
                <span className="block h-full w-3/5 overflow-hidden rounded-sm border-2 border-line bg-paper">
                  <span className="block h-3 bg-accent" />
                  <span className="mx-1.5 mt-2 block h-1 bg-ink" />
                  <span className="mx-1.5 mt-1 block h-1 w-1/2 bg-soft" />
                </span>
              </span>
              <span className="mt-1.5 block px-1 font-medium">{t === 'light' ? 'Light' : 'Dark'}</span>
            </button>
          ))}
        </div>
      </Group>
      <Group title="Wallpaper" note="Matches the theme until you pick one.">
        <div className="grid grid-cols-2 gap-3 @lg:grid-cols-4">
          {(Object.keys(wallpapers) as WallpaperId[]).map((id) => (
            <button key={id} type="button" aria-pressed={current === id} className={frame(current === id)} onClick={() => set({ wallpaper: id })}>
              <img src={wallpapers[id].src} alt="" className="block aspect-[4/3] w-full rounded-sm object-cover object-[80%_100%]" style={{ imageRendering: 'pixelated' }} />
              <span className="mt-1.5 block px-0.5 text-caption font-medium">{wallpapers[id].name}</span>
            </button>
          ))}
        </div>
      </Group>
      <Group title="Accent">
        <div className="flex flex-wrap gap-3">
          {(Object.keys(accents) as AccentId[]).map((id) => (
            <button key={id} type="button" aria-pressed={prefs.accent === id} onClick={() => set({ accent: id })} className={`flex min-h-11 items-center gap-2 pr-3 ${frame(prefs.accent === id)}`}>
              <span className="grid size-7 place-items-center rounded border-2 border-line text-on-accent" style={{ background: accents[id].color }}>
                {prefs.accent === id && <Check size={16} strokeWidth={3} />}
              </span>
              {accents[id].name}
            </button>
          ))}
        </div>
      </Group>
      <Group title="Motion">
        <label className="flex min-h-10 cursor-pointer items-center gap-3">
          <input type="checkbox" checked={prefs.reducedMotion} onChange={(e) => set({ reducedMotion: e.target.checked })} className="size-5 accent-(--accent)" />
          Reduce animations
        </label>
        <p className="m-0 text-caption text-soft">Your device’s own reduced-motion setting is always respected.</p>
      </Group>
      <div className="pt-5">
        <button
          type="button"
          className="key"
          onClick={() => {
            reset()
            notify('Preferences reset', `${site.name} is back to its defaults.`, 'success')
          }}
        >
          Reset preferences
        </button>
      </div>
    </div>
  )
}
