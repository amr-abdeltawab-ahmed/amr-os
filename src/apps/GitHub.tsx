import { ArrowUpRight, FolderGit2 } from 'lucide-react'
import EmptyState from '../components/ui/EmptyState'
import { contact, profile, projects } from '../content'
import { useWindows } from '../store/windows'

const repositories = projects.filter((p) => p.github)

export default function GitHub() {
  const openProject = useWindows((s) => s.openProject)
  const { github } = contact
  if (!github)
    return (
      <div className="scroll h-full overflow-auto bg-screen text-screen-ink">
        <EmptyState className="p-6 text-center font-serif text-subhead italic">No GitHub profile is linked.</EmptyState>
      </div>
    )
  return (
    <div className="scroll h-full overflow-auto bg-screen text-screen-ink">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-gold p-5 @2xl:px-7 @2xl:py-6">
        <div>
          <h3 className="headline m-0 text-title">{profile.name}</h3>
          <p className="m-0 mt-1 font-mono text-ui text-gold">@{github.user}</p>
        </div>
        <a className="key" href={github.url} target="_blank" rel="noreferrer">
          Open profile <ArrowUpRight size={17} />
        </a>
      </header>
      <ul className="m-0 list-none p-0">
        {repositories.map((p) => (
          <li key={p.id} className="grid grid-cols-[28px_1fr] gap-x-3 border-b border-screen-hair p-5 @2xl:px-7">
            <FolderGit2 size={22} className="mt-0.5 text-gold" />
            <div>
              <a href={p.github} target="_blank" rel="noreferrer" className="font-mono text-lead font-medium break-all text-on-accent underline decoration-gold decoration-2 underline-offset-4">
                {p.github!.split('/').filter(Boolean).pop()}
              </a>
              <p className="m-0 mt-1.5 text-base leading-normal">{p.summary}</p>
              {p.tech.length > 0 && <p className="m-0 mt-2 text-ui text-screen-soft">{p.tech.join(', ')}</p>}
              <button
                type="button"
                onClick={() => openProject(p.id)}
                className="mt-2 min-h-9 border-0 bg-transparent p-0 text-ui text-screen-ink underline decoration-gold decoration-2 underline-offset-4 hover:text-gold pointer-coarse:min-h-11"
              >
                Read the project notes
              </button>
            </div>
          </li>
        ))}
      </ul>
      {repositories.length === 0 && <EmptyState>No repositories are linked yet.</EmptyState>}
      {repositories.length > 0 && github.note && <p className="m-0 p-5 text-ui text-screen-soft @2xl:px-7">{github.note}</p>}
    </div>
  )
}
