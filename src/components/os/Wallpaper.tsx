import { profile, site } from '../../content'
import { wallpapers } from '../../data/appearance'
import { useClock } from '../../hooks/useClock'
import { resolveWallpaper, usePreferences } from '../../store/preferences'

export default function Wallpaper({ mobile }: { mobile: boolean }) {
  const wallpaper = wallpapers[usePreferences(resolveWallpaper)]
  const today = useClock().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
  const rule = <span className="h-px flex-1 bg-current" />

  return (
    <div
      className="wallpaper absolute inset-0"
      style={{
        backgroundImage: `url("${wallpaper.src}")`,
        backgroundPositionX: mobile ? '80%' : undefined,
        color: wallpaper.dark ? '#F5EAD3' : '#231D2B',
      }}
    >
      <header
        className={`mx-auto flex w-[min(700px,88vw)] flex-col items-center text-center ${mobile ? 'pt-6' : 'pt-5'}`}
      >
        <p className="m-0 flex w-full items-center gap-3 text-caption whitespace-nowrap">
          {profile.location}
          {rule}
          {today}
        </p>
        <h1 className="wordmark m-0 mt-5 -mb-2 text-[clamp(76px,min(9.6vw,15vh),138px)]">{site.name}</h1>
        <p className="m-0 flex w-full items-center gap-4 font-serif text-[clamp(16px,1.7vw,24px)] font-semibold tracking-[0.2em] uppercase">
          {rule}
          {profile.name}
          {rule}
        </p>
        <p className="m-0 font-serif text-[clamp(22px,2vw,28px)] leading-tight italic">{profile.title}</p>
        {!mobile && (
          <p className="m-0 font-serif text-lead leading-tight italic">{profile.tagline.join('  •  ')}</p>
        )}
      </header>
    </div>
  )
}
