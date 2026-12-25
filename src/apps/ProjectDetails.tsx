import { ArrowDown, ArrowLeft, ArrowRight, ExternalLink, GitBranch } from 'lucide-react'
import { Fragment, type ReactNode } from 'react'
import Cover from '../components/ui/Cover'
import type { Project } from '../content'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h4 className="m-0 mb-2 font-serif text-subhead font-bold italic">{title}</h4>
      {children}
    </section>
  )
}

const list = 'm-0 list-none space-y-2 p-0 [&>li]:relative [&>li]:pl-5 [&>li]:before:absolute [&>li]:before:top-[0.55em] [&>li]:before:left-0 [&>li]:before:size-2 [&>li]:before:bg-gold'

/* The word joiner in the title keeps names like E-Commerce on one line. */
export default function ProjectDetails({ project: p, onBack }: { project: Project; onBack: () => void }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 border-b-2 border-line bg-tray px-4 py-2 @2xl:px-6">
        <button type="button" className="key min-h-9 shrink-0 px-3 whitespace-nowrap" onClick={onBack}>
          <ArrowLeft size={17} /> All projects
        </button>
        <span className="text-ui leading-snug text-soft">{p.category}, {p.status}</span>
      </div>
      <article className="scroll min-h-0 flex-1 overflow-auto text-base leading-[1.55]">
        <div className="mx-auto max-w-[900px] space-y-8 p-5 @2xl:p-8">
          <header className="grid gap-5 @2xl:grid-cols-[1fr_320px] @2xl:items-center @2xl:gap-8">
            <Cover src={p.cover} alt={p.coverAlt} className="block aspect-[8/5] w-full rounded-md border-2 border-line object-cover @2xl:order-last" />
            <div>
              <h3 className="headline m-0 text-title @2xl:text-display">{p.name.replaceAll('-', '-\u2060')}</h3>
              <p className="m-0 mt-3 max-w-[62ch] font-serif text-subhead leading-[1.4]">{p.summary}</p>
              {(p.demo || p.github) && (
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  {p.demo && (
                    <a className="key key-primary" href={p.demo} target="_blank" rel="noreferrer">
                      <ExternalLink size={17} /> Live demo
                    </a>
                  )}
                  {p.github && (
                    <a className={`key ${p.demo ? '' : 'key-primary'}`} href={p.github} target="_blank" rel="noreferrer">
                      <GitBranch size={17} /> View on GitHub
                    </a>
                  )}
                </div>
              )}
            </div>
          </header>
          {(p.problem || p.idea) && (
            <div className="grid gap-6 border-y-2 border-line py-6 @xl:grid-cols-2 @xl:gap-8">
              {p.problem && <Section title="The problem"><p className="m-0">{p.problem}</p></Section>}
              {p.idea && <Section title="The idea"><p className="m-0">{p.idea}</p></Section>}
            </div>
          )}
          {(p.features.length > 0 || p.responsibilities.length > 0) && (
            <div className="grid gap-6 @xl:grid-cols-2 @xl:gap-8">
              {p.features.length > 0 && (
                <Section title="What it does">
                  <ul className={list}>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                </Section>
              )}
              {p.responsibilities.length > 0 && (
                <Section title="What I did">
                  <ul className={list}>{p.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul>
                </Section>
              )}
            </div>
          )}
          {p.architecture.length > 0 && (
            <Section title="How it fits together">
              <ol className="m-0 flex list-none flex-col items-stretch gap-1 p-0 @2xl:flex-row @2xl:items-center">
                {p.architecture.map((node, i) => (
                  <Fragment key={i}>
                    {i > 0 && (
                      <li aria-hidden="true" className="flex justify-center">
                        <ArrowDown size={20} className="@2xl:hidden" />
                        <ArrowRight size={20} className="hidden @2xl:block" />
                      </li>
                    )}
                    <li className="flex-1 rounded-md border-2 border-line bg-tray px-3 py-2.5 shadow-plate">
                      <span className="block font-semibold">{node.name}</span>
                      <span className="block text-caption leading-snug text-soft">{node.role}</span>
                    </li>
                  </Fragment>
                ))}
              </ol>
            </Section>
          )}
          {p.tech.length > 0 && (
            <Section title="Built with">
              <div className="flex flex-wrap gap-2">{p.tech.map((t) => <span key={t} className="tag">{t}</span>)}</div>
            </Section>
          )}
          {p.screenshots.length > 0 && (
            <Section title="Screenshots">
              <div className="grid gap-4 @lg:grid-cols-2">
                {p.screenshots.map((s) => (
                  <img key={s.src + s.alt} src={s.src} alt={s.alt} loading="lazy" className="w-full rounded-md border-2 border-line" />
                ))}
              </div>
            </Section>
          )}
        </div>
      </article>
    </div>
  )
}
