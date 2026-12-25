import { Briefcase, FileText, FolderOpen, Mail } from 'lucide-react'
import { portrait, profile } from '../content'
import { wallpapers } from '../data/appearance'
import { usePreferences } from '../store/preferences'
import { useWindows } from '../store/windows'

/** The photo, or a view of the Giza pyramids until there is one. */
function Portrait() {
  const theme = usePreferences((s) => s.theme)
  if (portrait)
    return <img src={portrait} alt={`Portrait of ${profile.name}`} className="size-full object-cover" />
  return (
    <div
      aria-hidden="true"
      className="size-full bg-size-[480px_300px] bg-position-[-345px_-103px] @lg:bg-size-[960px_600px] @lg:bg-position-[-700px_-205px]"
      style={{ backgroundImage: `url("${wallpapers[theme === 'dark' ? 'night' : 'khamsin'].src}")`, imageRendering: 'pixelated' }}
    />
  )
}

export default function About() {
  const { open, openProject } = useWindows()
  return (
    <article className="scroll h-full overflow-auto p-5 @2xl:px-6 @2xl:pt-5 @2xl:pb-2">
      <div className="grid gap-5 @lg:grid-cols-[210px_1fr] @2xl:grid-cols-[218px_1fr] @2xl:gap-7">
        <figure className="m-0 grid grid-cols-[132px_1fr] items-end gap-4 @lg:block">
          <div className="aspect-[4/5] overflow-hidden rounded-md border-2 border-line">
            <Portrait />
          </div>
          <figcaption className="font-serif text-base leading-snug text-soft italic @lg:mt-2.5">
            {profile.title}, {profile.location}
          </figcaption>
        </figure>
        <div className="min-w-0 wrap-break-word">
          <h3 className="headline m-0 text-title @2xl:text-display">
            Hello, I’m
            <br />
            {profile.name}.
          </h3>
          <div className="mt-3 h-[3px] bg-gold" />
          <p className="mt-3.5 mb-0 text-lead leading-[1.55] first-letter:float-left first-letter:mt-1 first-letter:mr-2 first-letter:font-serif first-letter:text-[56px] first-letter:leading-[0.78] first-letter:font-bold">
            {profile.intro}
          </p>
          <p className="mt-3 mb-0 text-base leading-normal text-soft">{profile.bio}</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 @lg:grid-cols-4">
        <button type="button" className="key key-primary" onClick={() => openProject(null)}>
          <FolderOpen size={17} /> Projects
        </button>
        <button type="button" className="key" onClick={() => open('experience')}>
          <Briefcase size={17} /> Experience
        </button>
        <button type="button" className="key" onClick={() => open('resume')}>
          <FileText size={17} /> Resume
        </button>
        <button type="button" className="key" onClick={() => open('contact')}>
          <Mail size={17} /> Contact
        </button>
      </div>
      {profile.expertise.length > 0 && (
        <dl className="mt-5 mb-0 grid border-t-2 border-line @lg:grid-cols-3">
          {profile.expertise.map((area) => (
            <div
              key={area.title}
              className="border-hair pt-3 pb-2 not-first:border-t @lg:px-4 @lg:first:pl-0 @lg:not-first:border-t-0 @lg:not-first:border-l"
            >
              <dt className="font-serif text-subhead font-bold italic">{area.title}</dt>
              <dd className="m-0 text-ui leading-snug text-soft">{area.text}</dd>
            </div>
          ))}
        </dl>
      )}
    </article>
  )
}
