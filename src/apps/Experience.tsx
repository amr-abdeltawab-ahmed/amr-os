import type { ReactNode } from 'react'
import EmptyState from '../components/ui/EmptyState'
import { career, type CareerRecord } from '../content'
import { formatPeriod, monthIndex } from '../lib/dates'
import { useWindows } from '../store/windows'

/** Records that can be drawn: a readable start date. */
const dated = career.filter((r) => Number.isFinite(monthIndex(r.start)))
const start = Math.min(...dated.map((r) => monthIndex(r.start)))
const years = (end: number) => {
  const marks = []
  for (let y = Math.ceil(start / 12); y * 12 < end; y++) marks.push(y)
  return marks
}

/** Greedy lanes: in order of start, each period takes the first lane already free. */
function assignLanes(periods: { id: string; from: number; to: number }[]): Record<string, number> {
  const freeFrom: number[] = []
  const lanes: Record<string, number> = {}
  for (const { id, from, to } of [...periods].sort((a, b) => a.from - b.from)) {
    const free = freeFrom.findIndex((month) => month <= from)
    const lane = free < 0 ? freeFrom.length : free
    freeFrom[lane] = to
    lanes[id] = lane
  }
  return lanes
}

function Timeline({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  const now = new Date()
  const present = now.getFullYear() * 12 + now.getMonth() + 1
  const until = (r: CareerRecord) => (r.end && monthIndex(r.end) + 1) || present
  const end = Math.max(present, start + 1, ...dated.map(until))
  // Awards are moments rather than periods, so they are not drawn.
  const bars = dated.filter((r) => r.kind !== 'Award')
  const lanes = assignLanes(bars.map((r) => ({ id: r.id, from: monthIndex(r.start), to: r.end ? until(r) : Infinity })))
  const height = 38 + Math.max(2, ...Object.values(lanes).map((lane) => lane + 1)) * 42
  const at = (month: number) => ((month - start) / (end - start)) * 100
  return (
    <div className="relative hidden shrink-0 border-b-2 border-line bg-tray @2xl:block" style={{ height }}>
      <div className="absolute inset-x-6 inset-y-0">
        {years(end).map((y) => (
          <span key={y} className="absolute inset-y-0 border-l border-hair pt-1 pl-1.5 text-caption text-soft" style={{ left: `${at(y * 12)}%` }}>
            {y}
          </span>
        ))}
        {[...bars].reverse().map((r) => {
          const from = monthIndex(r.start)
          const to = r.end ? until(r) : end
          return (
            <button
              key={r.id}
              type="button"
              title={`${r.organisation}, ${formatPeriod(r.start, r.end)}`}
              aria-label={`Show ${r.organisation}`}
              aria-pressed={r.id === selected}
              onClick={() => onSelect(r.id)}
              className={`absolute h-8 truncate rounded border-2 border-line px-1.5 text-left text-caption leading-none font-medium transition-colors ${
                r.id === selected ? 'picked z-10' : `text-ink hover:bg-inset ${r.kind === 'Education' ? 'bg-lavender' : 'bg-key'}`
              }`}
              style={{ left: `${at(from)}%`, width: `${Math.max(0, at(to) - at(from))}%`, top: 30 + lanes[r.id] * 42 }}
            >
              {r.organisation}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid border-b border-hair py-2.5 @xl:grid-cols-[128px_1fr]">
      <dt className="text-ui text-soft">{label}</dt>
      <dd className="m-0">{children}</dd>
    </div>
  )
}

function RecordSheet({ record: r }: { record: CareerRecord }) {
  return (
    <article className="relative text-base leading-normal">
      {!r.end && (
        <span className="absolute top-1 right-0 -rotate-6 rounded border-[2.5px] border-danger px-2.5 py-0.5 font-mono text-lead font-medium text-danger">
          Current
        </span>
      )}
      <h3 className="headline m-0 pr-28 text-title @2xl:text-display">{r.organisation}</h3>
      <dl className="mt-4 mb-0 border-t-2 border-line">
        <Row label={r.kind === 'Employment' ? 'Role' : r.kind}>
          <span className="font-semibold">{r.role}</span>
        </Row>
        <Row label={r.kind === 'Education' ? 'Faculty' : 'Type'}>{r.type}</Row>
        <Row label="Period">{formatPeriod(r.start, r.end)}</Row>
        {r.duties.length > 0 && (
          <Row label={r.kind === 'Employment' ? 'Duties' : 'Notes'}>
            <ul className="m-0 list-none space-y-1.5 p-0">{r.duties.map((d) => <li key={d}>{d}</li>)}</ul>
          </Row>
        )}
        {r.achievement && (
          <Row label="Achievement">
            <span className="font-serif text-subhead leading-snug font-semibold italic">{r.achievement}</span>
          </Row>
        )}
        {r.tech.length > 0 && (
          <Row label="Technologies">
            <span className="flex flex-wrap gap-1.5">{r.tech.map((t) => <span key={t} className="tag">{t}</span>)}</span>
          </Row>
        )}
      </dl>
    </article>
  )
}

export default function Experience() {
  const { recordId, selectRecord } = useWindows()
  const record = career.find((r) => r.id === recordId) ?? career[0]
  if (!record) return <EmptyState className="p-6 text-center font-serif text-subhead italic">No records to show yet.</EmptyState>
  return (
    <div className="flex h-full flex-col">
      {dated.some((r) => r.kind !== 'Award') && <Timeline selected={record.id} onSelect={selectRecord} />}
      <div className="flex min-h-0 flex-1 flex-col @2xl:flex-row">
        <nav
          aria-label="Records"
          className="scroll flex shrink-0 gap-2 overflow-x-auto border-b-2 border-line bg-tray p-3 @2xl:w-60 @2xl:flex-col @2xl:gap-1 @2xl:overflow-y-auto @2xl:border-r-2 @2xl:border-b-0"
        >
          {career.map((r) => (
            <button
              key={r.id}
              type="button"
              aria-current={r.id === record.id ? 'true' : undefined}
              onClick={() => selectRecord(r.id)}
              className={`shrink-0 rounded-md border-2 px-3 py-2 text-left text-ink ${
                r.id === record.id ? 'border-line bg-paper shadow-plate' : 'border-transparent bg-transparent hover:bg-inset'
              }`}
            >
              <span className="block font-semibold whitespace-nowrap @2xl:whitespace-normal">{r.organisation}</span>
              <span className="block text-caption whitespace-nowrap text-soft">{formatPeriod(r.start, r.end)}</span>
            </button>
          ))}
        </nav>
        <div className="scroll min-h-0 min-w-0 flex-1 overflow-auto p-5 @2xl:p-7">
          <RecordSheet record={record} />
        </div>
      </div>
    </div>
  )
}
