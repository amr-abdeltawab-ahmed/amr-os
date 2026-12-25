import { useState } from 'react'
import EmptyState from '../components/ui/EmptyState'
import { career, featuredSkill, projects, skillGroups } from '../content'
import { useWindows } from '../store/windows'

const all = skillGroups.flatMap((g) => g.skills)
const initial = featuredSkill && all.includes(featuredSkill) ? featuredSkill : (all[0] ?? '')

/** Where a skill shows up in the career records and projects. */
function usesOf(skill: string): { label: string; projectId?: string; recordId?: string }[] {
  return [
    ...career.filter((r) => r.tech.includes(skill)).map((r) => ({ label: r.organisation, recordId: r.id })),
    ...projects.filter((p) => p.tech.includes(skill)).map((p) => ({ label: p.name, projectId: p.id })),
  ]
}

/** Laid out like a printer's type case: each category is a compartment, each skill a sort. */
export default function Skills() {
  const [picked, setPicked] = useState(initial)
  const { openProject, openRecord } = useWindows()
  const uses = usesOf(picked)

  if (!all.length) return <EmptyState className="p-6 text-center font-serif text-subhead italic">No skills listed yet.</EmptyState>

  return (
    <div className="flex h-full flex-col">
      <div className="scroll min-h-0 flex-1 overflow-auto p-4 @2xl:p-5">
        <div className="grid gap-[3px] overflow-hidden rounded-md border-[3px] border-[#5e3517] bg-[#8a5530] @xl:grid-cols-4">
          {skillGroups.map((g) => (
            <section
              key={g.name}
              className={`bg-tray px-3.5 pt-3 pb-3.5 shadow-[inset_3px_4px_0_var(--inset)] ${
                g.size === 'small' ? '' : '@xl:col-span-2'
              }`}
            >
              <h3 className="m-0 mb-2.5 font-serif text-subhead leading-none font-bold italic">{g.name}</h3>
              <div className="flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={s === picked}
                    onClick={() => setPicked(s)}
                    className={`sort ${s === picked ? 'picked' : ''}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
      <div aria-live="polite" className="flex min-h-[72px] flex-wrap items-center gap-x-4 gap-y-2 border-t-2 border-line px-5 py-3">
        <span className="headline text-head">{picked}</span>
        {uses.length ? (
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-ui">
            <span className="text-soft">used in</span>
            {uses.map((u) => (
              <button
                key={u.projectId ?? u.recordId}
                type="button"
                className="link min-h-8 border-0 bg-transparent p-0"
                onClick={() => (u.projectId ? openProject(u.projectId) : openRecord(u.recordId!))}
              >
                {u.label}
              </button>
            ))}
          </span>
        ) : (
          <span className="text-ui text-soft">Part of my toolkit, not tied to a project listed here.</span>
        )}
      </div>
    </div>
  )
}
