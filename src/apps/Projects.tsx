import { Search } from 'lucide-react'
import { useId, useState } from 'react'
import Cover from '../components/ui/Cover'
import EmptyState from '../components/ui/EmptyState'
import Tabs from '../components/ui/Tabs'
import { featuredProjects, projects, type Project } from '../content'
import { useWindows } from '../store/windows'
import ProjectDetails from './ProjectDetails'

type Tab = 'featured' | 'all' | 'stack'
const tabs: { id: Tab; name: string }[] = [
  { id: 'featured', name: 'Featured' },
  { id: 'all', name: 'All projects' },
  { id: 'stack', name: 'Tech stack' },
]
const categories = ['Everything', ...new Set(projects.map((p) => p.category))]
const technologies = [...new Set(projects.flatMap((p) => p.tech))].sort((a, b) => a.localeCompare(b))

interface ListProps {
  items: Project[]
  onOpen: (id: string) => void
}

/** The stack as a sentence: quieter than a row of labels, and nothing looks clickable that is not. */
function Stack({ tech, max }: { tech: string[]; max: number }) {
  const more = tech.length - max
  return (
    <span className="block text-ui leading-snug text-soft">
      {tech.slice(0, max).join(', ')}
      {more > 0 && ` and ${more} more`}
    </span>
  )
}

/** Front page: one lead story, the rest beside it. */
function FrontPage({ items, onOpen }: ListProps) {
  const [lead, ...rest] = items
  if (!lead) return <EmptyState>No projects to show yet.</EmptyState>
  return (
    <div className={`grid gap-6 ${rest.length ? '@2xl:grid-cols-[1.45fr_1fr]' : ''}`}>
      <button type="button" onClick={() => onOpen(lead.id)} className="group self-start border-0 bg-transparent p-0 text-left text-ink">
        <Cover src={lead.cover} alt={lead.coverAlt} className="block aspect-[8/4.7] w-full rounded-md border-2 border-line object-cover" />
        <span className="headline mt-3 block text-title decoration-gold decoration-[3px] underline-offset-4 group-hover:underline">{lead.name}</span>
        <span className="mt-2 mb-3 block text-base leading-normal">{lead.summary}</span>
        <Stack tech={lead.tech} max={5} />
        <span className="mt-3 block text-caption text-soft">{lead.status}</span>
      </button>
      {rest.length > 0 && (
        <div className="grid gap-5 border-hair @lg:grid-cols-2 @2xl:grid-cols-1 @2xl:border-l @2xl:pl-6">
          {rest.map((p) => (
            <button key={p.id} type="button" onClick={() => onOpen(p.id)} className="group self-start border-0 bg-transparent p-0 text-left text-ink">
              <Cover src={p.cover} alt={p.coverAlt} className="block aspect-[8/3.3] w-full rounded-md border-2 border-line object-cover" />
              <span className="mt-2 block font-serif text-subhead leading-tight font-bold decoration-gold decoration-2 underline-offset-4 group-hover:underline">{p.name}</span>
              <span className="mt-1 mb-2 block text-ui leading-snug text-soft">{p.summary}</span>
              <Stack tech={p.tech} max={3} />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

/** Catalogue rows, like a detailed file listing. */
function Catalogue({ items, onOpen }: ListProps) {
  if (!items.length)
    return <EmptyState>{projects.length ? 'No projects match. Try another word or filter.' : 'No projects to show yet.'}</EmptyState>
  return (
    <ul className="m-0 list-none border-t-2 border-line p-0">
      {items.map((p) => (
        <li key={p.id} className="border-b border-hair">
          <button
            type="button"
            onClick={() => onOpen(p.id)}
            className="group grid w-full grid-cols-[88px_1fr] items-center gap-4 border-0 bg-transparent px-1 py-3 text-left text-ink hover:bg-tray @2xl:grid-cols-[116px_1fr_210px]"
          >
            <Cover src={p.cover} alt="" className="aspect-[4/3] w-full rounded border-2 border-line object-cover" />
            <span>
              <span className="block font-serif text-subhead leading-tight font-bold decoration-gold decoration-2 underline-offset-4 group-hover:underline">{p.name}</span>
              <span className="mt-1 block text-ui leading-snug text-soft">{p.summary}</span>
              <span className="mt-1 block text-caption">{p.category}, {p.status}</span>
            </span>
            <span className="col-span-2 @2xl:col-span-1"><Stack tech={p.tech} max={4} /></span>
          </button>
        </li>
      ))}
    </ul>
  )
}

function Filters({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div role="group" aria-label={label} className="mb-5 flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={o === value}
          onClick={() => onChange(o)}
          className={`min-h-9 rounded-md border-2 border-line px-3 text-caption font-medium transition-colors pointer-coarse:min-h-11 ${o === value ? 'picked' : 'bg-paper text-ink hover:bg-inset'}`}
        >
          {o}
        </button>
      ))}
    </div>
  )
}

export default function Projects() {
  const { projectId, selectProject } = useWindows()
  const [tab, setTab] = useState<Tab>('featured')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(categories[0])
  const [tech, setTech] = useState(technologies[0] ?? '')
  const panelId = useId()

  const project = projects.find((p) => p.id === projectId)
  if (project) return <ProjectDetails key={project.id} project={project} onBack={() => selectProject(null)} />

  const term = query.trim().toLowerCase()
  const matches = projects.filter((p) => {
    if (term) return [p.name, p.summary, p.category, ...p.tech].join(' ').toLowerCase().includes(term)
    if (tab === 'stack') return p.tech.includes(tech)
    return category === categories[0] || p.category === category
  })

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-wrap-reverse items-start justify-between gap-x-4 border-b-2 border-line bg-tray px-4 pt-3 @2xl:px-6">
        <Tabs
          label="Project views"
          panelId={panelId}
          tabs={tabs}
          value={tab}
          onChange={(t) => {
            setTab(t)
            setQuery('')
          }}
        />
        <label className="relative mb-2.5 w-full @xl:w-60">
          <span className="sr-only">Search projects</span>
          <Search size={17} className="absolute top-3 left-3" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search projects" className="field h-10 pl-9" />
        </label>
      </div>
      <div id={panelId} role="tabpanel" aria-labelledby={`${panelId}-${tab}`} className="scroll min-h-0 flex-1 overflow-auto p-4 @2xl:p-6">
        {term ? (
          <Catalogue items={matches} onOpen={selectProject} />
        ) : tab === 'featured' ? (
          <FrontPage items={featuredProjects} onOpen={selectProject} />
        ) : (
          <>
            {tab === 'all' ? (
              <Filters label="Category" options={categories} value={category} onChange={setCategory} />
            ) : (
              <Filters label="Technology" options={technologies} value={tech} onChange={setTech} />
            )}
            <Catalogue items={matches} onOpen={selectProject} />
          </>
        )}
      </div>
    </div>
  )
}
