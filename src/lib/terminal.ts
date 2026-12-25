import { career, contact, profile, projects, resume, site, skillGroups } from '../content'
import { apps, isAppId, type AppId } from '../data/apps'
import { formatPeriod } from './dates'

export type Line =
  | { kind: 'input' | 'text' | 'error' | 'heading'; text: string }
  | { kind: 'row'; key: string; text: string }
  | { kind: 'link'; text: string; url: string }
  | { kind: 'neofetch' }

export interface TerminalResult {
  lines: Line[]
  open?: AppId
  theme?: 'light' | 'dark'
  clear?: boolean
}

const text = (value: string): Line => ({ kind: 'text', text: value })
const row = (key: string, value: string): Line => ({ kind: 'row', key, text: value })
const orNone = (lines: Line[], none: string) => (lines.length ? lines : [text(none)])

/** The machine name in the prompt. */
export const host = site.name.toLowerCase().replace(/\s+/g, '-')

const help: Record<string, string> = {
  help: 'Show available commands',
  whoami: `Display who is behind ${site.name}`,
  about: 'Read my introduction',
  projects: 'List my projects',
  experience: 'List where I have worked',
  skills: 'List my technical skills',
  ...(contact.github && { github: 'Find my repositories' }),
  contact: 'Get my contact details',
  resume: 'View my CV',
  open: 'Open an app, as in: open settings',
  theme: 'Switch theme: theme light, theme dark',
  neofetch: 'Show system information',
  clear: 'Clear the screen',
}

const commands: Record<string, (args: string[], ctx: { theme: string }) => TerminalResult> = {
  help: () => ({ lines: [{ kind: 'heading', text: 'Available commands' }, ...Object.entries(help).map(([k, v]) => row(k, v))] }),
  whoami: () => ({ lines: [text(`${profile.name}, ${profile.title}`), text(profile.tagline.join(' • '))] }),
  about: () => ({ open: 'about', lines: [text(profile.intro), text(profile.bio)] }),
  projects: () => ({
    open: 'projects',
    lines: orNone(projects.map((p) => row(p.id, p.summary)), 'No projects listed yet.'),
  }),
  experience: () => ({
    open: 'experience',
    lines: orNone(
      career
        .filter((r) => r.kind === 'Employment')
        .map((r) => row(r.organisation, `${r.role}, ${formatPeriod(r.start, r.end)}`)),
      'No jobs listed yet.',
    ),
  }),
  skills: () => ({
    open: 'skills',
    lines: orNone(skillGroups.map((g) => row(g.name, g.skills.join(', '))), 'No skills listed yet.'),
  }),
  github: () => ({
    open: 'github',
    lines: contact.github
      ? [{ kind: 'link', text: contact.github.url, url: contact.github.url }]
      : [text('No GitHub profile is linked.')],
  }),
  contact: () => ({
    open: 'contact',
    lines: [
      { kind: 'link', text: contact.email, url: `mailto:${contact.email}` },
      ...(contact.linkedin ? [{ kind: 'link' as const, text: contact.linkedin.label, url: contact.linkedin.url }] : []),
    ],
  }),
  resume: () => ({
    open: 'resume',
    lines: [text(resume?.file || resume?.pages.length ? 'Opening Resume.pdf' : 'No CV is available yet.')],
  }),
  open: ([target = '']) => {
    const id = target.toLowerCase().replace(/\.(exe|app|pdf)$/, '')
    return isAppId(id)
      ? { open: id, lines: [text(`Opening ${apps.find((a) => a.id === id)!.name}`)] }
      : { lines: [{ kind: 'error', text: `open: no app called "${target}". Try: ${apps.map((a) => a.id).join(', ')}` }] }
  },
  theme: ([choice], { theme }) => {
    if (choice === 'light' || choice === 'dark') return { theme: choice, lines: [text(`Theme set to ${choice}.`)] }
    return { lines: [text(`Current theme: ${theme}. Use "theme light" or "theme dark".`)] }
  },
  neofetch: () => ({ lines: [{ kind: 'neofetch' }] }),
  clear: () => ({ lines: [], clear: true }),
}

export const welcome: Line[] = [
  { kind: 'heading', text: `Welcome to ${site.name}, home of ${profile.name}.` },
  text('Type "help" to see what works here. Tab completes, arrows recall history.'),
]

export function runCommand(input: string, ctx: { theme: string }): TerminalResult {
  const [name = '', ...args] = input.trim().split(/\s+/)
  if (!name) return { lines: [] }
  const command = Object.hasOwn(commands, name.toLowerCase()) ? commands[name.toLowerCase()] : null
  if (command) return command(args, ctx)
  const guess = Object.keys(commands).find((c) => c[0] === name[0].toLowerCase())
  return {
    lines: [{ kind: 'error', text: `${name}: command not found. ${guess ? `Did you mean "${guess}"? ` : ''}Type "help" for the full list.` }],
  }
}

/** Completes the command name, or the argument of open and theme. */
export function complete(input: string): string {
  const [name, arg] = input.split(/\s+/)
  const pick = (options: string[], start: string) => options.filter((o) => o.startsWith(start.toLowerCase()))
  if (arg === undefined) {
    const hits = pick(Object.keys(commands), name)
    return hits.length === 1 ? `${hits[0]} ` : input
  }
  const hits = name === 'open' ? pick(apps.map((a) => a.id), arg) : name === 'theme' ? pick(['light', 'dark'], arg) : []
  return hits.length === 1 ? `${name} ${hits[0]}` : input
}
