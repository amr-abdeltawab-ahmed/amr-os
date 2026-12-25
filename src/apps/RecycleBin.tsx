import { FileX2 } from 'lucide-react'
import EmptyState from '../components/ui/EmptyState'
import { recycleBin as files } from '../content'
import { notify } from '../store/notifications'

export default function RecycleBin() {
  return (
    <div className="scroll h-full overflow-auto p-4">
      {files.length === 0 && <EmptyState>The bin is empty.</EmptyState>}
      {files.length > 0 && (
        <p className="m-0 mb-3 px-1 text-soft">
          {files.length} {files.length === 1 ? 'item' : 'items'}, deleted on purpose.
        </p>
      )}
      <ul className={`m-0 list-none border-line p-0 ${files.length ? 'border-t-2' : ''}`}>
        {files.map((f) => (
          <li key={f.name} className="flex items-center gap-3 border-b border-hair px-1 py-2.5">
            <FileX2 size={22} className="shrink-0 text-soft" />
            <span className="min-w-0 flex-1">
              <span className="block truncate font-mono text-ui">{f.name}</span>
              <span className="block text-ui text-soft">{f.reason}</span>
            </span>
            <button type="button" className="key min-h-9 px-3" onClick={() => notify('Restore declined', `${f.name} is happier here.`, 'error')}>
              Restore
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
