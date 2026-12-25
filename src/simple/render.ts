import type { CareerRecord, Portfolio, Project } from '../content/types.ts'
import { formatPeriod } from '../lib/dates.ts'

/** HTML that is already safe to print. Everything else is escaped. */
class Html {
  constructor(readonly value: string) {}
}
type Part = Html | string | undefined | null | false | Part[]

export const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
const print = (part: Part): string =>
  part instanceof Html ? part.value : Array.isArray(part) ? part.map(print).join('') : part ? escapeHtml(part) : ''
const html = (strings: TemplateStringsArray, ...parts: Part[]) =>
  new Html(strings.reduce((out, s, i) => out + print(parts[i - 1]) + s))

const link = (url: string, text: string) => html`<a class="link" href="${url}">${text}</a>`

/** A titled row of the page: the heading in the margin, the content beside it. */
const section = (id: string, title: string, content: Part) => html`
  <section aria-labelledby="${id}" class="grid gap-x-10 gap-y-5 border-t-2 border-line py-9 md:grid-cols-[180px_1fr] print:py-5">
    <h2 id="${id}" class="headline m-0 text-head">${title}</h2>
    <div class="min-w-0">${content}</div>
  </section>`

const record = (r: CareerRecord) => html`
  <li class="break-inside-avoid">
    <div class="flex flex-wrap items-baseline justify-between gap-x-6">
      <h3 class="m-0 text-lead font-semibold">${r.role}, ${r.organisation}</h3>
      <p class="m-0 text-ui text-soft tabular-nums">${formatPeriod(r.start, r.end)}</p>
    </div>
    <p class="m-0 text-ui text-soft">${r.type}</p>
    ${r.duties.length > 0 && html`<ul class="mt-2 mb-0 list-disc space-y-1 pl-5 marker:text-gold">${r.duties.map((d) => html`<li>${d}</li>`)}</ul>`}
    ${r.achievement && html`<p class="mt-2 mb-0">${r.achievement}</p>`}
    ${r.tech.length > 0 && html`<p class="mt-2 mb-0 text-ui text-soft">${r.tech.join(', ')}</p>`}
  </li>`

const project = (p: Project) => html`
  <li class="break-inside-avoid">
    <h3 class="m-0 font-serif text-subhead leading-tight font-bold">${p.name}</h3>
    <p class="mt-1.5 mb-0 leading-normal">${p.summary}</p>
    <p class="mt-1.5 mb-0 text-ui text-soft">${p.tech.join(', ')}</p>
    <p class="mt-1.5 mb-0 flex gap-4 text-ui">${p.demo && link(p.demo, `${p.name} demo`)}${p.github && link(p.github, `${p.name} on GitHub`)}</p>
  </li>`

/** The whole portfolio on one plain page: readable without JavaScript, and printable. */
export function renderSimple({ profile, contact, resume, projects, career, skillGroups }: Portfolio): string {
  const jobs = career.filter((r) => r.kind === 'Employment')
  const education = career.filter((r) => r.kind === 'Education')
  const awards = career.filter((r) => r.kind === 'Award')
  const records = (list: CareerRecord[]) => html`<ul class="m-0 list-none space-y-7 p-0">${list.map(record)}</ul>`
  const local = resume?.file?.startsWith('/')

  return print(html`
    <div class="mx-auto max-w-[960px] px-5 sm:px-8">
      <div class="flex justify-end pt-5 print:hidden">
        <nav aria-label="View" class="switch">
          <a href="/">Desktop</a>
          <a href="/simple/" aria-current="page">Simple</a>
        </nav>
      </div>
      <main>
        <header class="pt-10 pb-11 md:pt-14 print:py-4">
          <h1 class="headline m-0 text-[clamp(34px,10.5vw,76px)]">${profile.name}</h1>
          <p class="mt-3 mb-0 font-serif text-subhead text-soft italic">${profile.title}, ${profile.location}</p>
          <p class="mt-6 mb-0 max-w-[62ch] text-lead leading-[1.6]">${profile.intro}</p>
          <p class="mt-3 mb-0 max-w-[68ch] leading-[1.6] text-soft">${profile.bio}</p>
          <div class="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            ${resume?.file && html`<a class="key key-primary px-5 print:hidden" href="${resume.file}"${local && html` download="${resume.downloadName ?? ''}"`}>${local ? 'Download CV' : 'Open CV'}</a>`}
            ${link(`mailto:${contact.email}`, contact.email)}
            ${contact.linkedin && link(contact.linkedin.url, 'LinkedIn')}
            ${contact.github && link(contact.github.url, 'GitHub')}
          </div>
        </header>
        ${jobs.length > 0 && section('experience', 'Experience', records(jobs))}
        ${projects.length > 0 && section('projects', 'Projects', html`<ul class="m-0 grid list-none gap-x-10 gap-y-8 p-0 sm:grid-cols-2">${projects.map(project)}</ul>`)}
        ${skillGroups.length > 0 && section('skills', 'Skills', html`
          <dl class="m-0 space-y-3">${skillGroups.map((g) => html`
            <div class="gap-x-6 sm:grid sm:grid-cols-[150px_1fr]"><dt class="font-semibold">${g.name}</dt><dd class="m-0">${g.skills.join(', ')}</dd></div>`)}
          </dl>`)}
        ${education.length > 0 && section('education', 'Education', records(education))}
        ${awards.length > 0 && section('awards', 'Awards', records(awards))}
      </main>
    </div>`)
}
