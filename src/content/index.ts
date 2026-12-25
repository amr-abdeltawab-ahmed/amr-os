import { portfolio } from './portfolio'
import type { Project } from './types'

export type { CareerRecord, Project } from './types'

const files = import.meta.glob<string>('./assets/*', { eager: true, query: '?url', import: 'default' })

const isRemote = (value: string) => /^https?:\/\//.test(value)

/**
 * URL for a content value: a full URL, a "/" path into public/, or a file name in ./assets.
 * undefined when there is nothing to show.
 */
function asset(value?: string | null) {
  if (!value) return undefined
  if (isRemote(value)) return value
  if (value.startsWith('/')) return import.meta.env.BASE_URL + value.slice(1)
  return files[`./assets/${value}`]
}

export const { site, profile, contact, career, skillGroups, featuredSkill, recycleBin } = portfolio

/** Projects with their file names turned into URLs. */
export const projects: Project[] = portfolio.projects.map((p) => ({
  ...p,
  cover: asset(p.cover),
  screenshots: p.screenshots.flatMap((s) => {
    const src = asset(s.src)
    return src ? [{ ...s, src }] : []
  }),
}))

const picked = projects.filter((p) => p.featured)
/** The front page and the Start menu: the featured projects, or all when none is marked. */
export const featuredProjects = picked.length ? picked : projects

export const portrait = asset(profile.portrait)

const cv = portfolio.resume?.file

export const resume = portfolio.resume && {
  file: asset(cv),
  /** Hosted elsewhere: browsers ignore `download` across origins, so it opens instead. */
  remote: !!cv && isRemote(cv),
  pages: (portfolio.resume.pages ?? []).flatMap((name) => asset(name) ?? []),
  downloadName: portfolio.resume.downloadName ?? cv?.split('/').pop(),
  alt: portfolio.resume.alt ?? `Resume of ${profile.name}`,
}

// Development only: catch editing mistakes early. Removed from production builds.
if (import.meta.env.DEV) {
  const warn = (message: string) => console.warn(`[content] ${message}`)

  const names = [
    profile.portrait,
    cv,
    ...(portfolio.resume?.pages ?? []),
    ...portfolio.projects.flatMap((p) => [p.cover, ...p.screenshots.map((s) => s.src)]),
  ]
  // The CV in public/ is checked by vite.config.ts, which can see the disk.
  for (const value of names) {
    if (!value) continue
    if (value.includes('://') && !isRemote(value)) warn(`not an http(s) URL: ${value}`)
    else if (!asset(value)) warn(`missing file in src/content/assets: ${value}`)
  }

  for (const [section, list] of Object.entries({ projects: portfolio.projects, career })) {
    const ids = list.map((item) => item.id)
    for (const id of new Set(ids.filter((id, i) => ids.indexOf(id) !== i))) warn(`duplicate id in ${section}: ${id}`)
  }

  for (const r of career)
    for (const date of [r.start, r.end])
      if (date !== undefined && !/^\d{4}-(0[1-9]|1[0-2])$/.test(date)) warn(`${r.id}: "${date}" is not a YYYY-MM date`)
}
