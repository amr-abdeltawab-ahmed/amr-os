import { Download, ExternalLink, ZoomIn, ZoomOut } from 'lucide-react'
import { useState } from 'react'
import EmptyState from '../components/ui/EmptyState'
import { resume } from '../content'

const zooms = [75, 100, 125, 150, 200]

/** One page image, with its own loading and failure states. */
function Page({ src, alt, zoom }: { src: string; alt: string; zoom: number }) {
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading')
  if (state === 'failed')
    return (
      <EmptyState
        action={
          <button type="button" className="key" onClick={() => setState('loading')}>
            Try again
          </button>
        }
      >
        This page could not be shown.
      </EmptyState>
    )
  return (
    <>
      {state === 'loading' && <p role="status" className="m-0 py-10 text-center font-serif text-subhead italic">Loading page…</p>}
      <img
        src={src}
        alt={alt}
        onLoad={() => setState('ready')}
        onError={() => setState('failed')}
        style={{ width: `${zoom}%`, maxWidth: 'none' }}
        className={`mx-auto block border border-line bg-white shadow-plate ${state === 'loading' ? 'opacity-0' : ''}`}
      />
    </>
  )
}

/** Link to a CV hosted elsewhere. */
function OpenCv({ href }: { href: string }) {
  return (
    <a className="key key-primary px-3" href={href} target="_blank" rel="noreferrer">
      <ExternalLink size={18} /> Open CV
    </a>
  )
}

export default function Resume() {
  const [zoom, setZoom] = useState(100)
  if (!resume || (!resume.file && !resume.pages.length))
    return <EmptyState className="p-6 text-center font-serif text-subhead italic">No CV is available yet.</EmptyState>

  const { file, remote, pages, downloadName, alt } = resume
  if (file && remote && !pages.length)
    return (
      <EmptyState className="p-6 text-center font-serif text-subhead italic" action={<OpenCv href={file} />}>
        My CV is one click away.
      </EmptyState>
    )

  const step = (by: number) => setZoom(zooms[Math.max(0, Math.min(zooms.indexOf(zoom) + by, zooms.length - 1))])
  const tool = 'key min-h-10 px-2.5'
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 border-b-2 border-line bg-tray px-3 py-2">
        {pages.length > 0 && (
          <>
            <button type="button" aria-label="Zoom out" className={tool} disabled={zoom === zooms[0]} onClick={() => step(-1)}>
              <ZoomOut size={18} />
            </button>
            <span className="hidden w-12 text-center text-ui tabular-nums @min-[350px]:block">{zoom}%</span>
            <button type="button" aria-label="Zoom in" className={tool} disabled={zoom === zooms.at(-1)} onClick={() => step(1)}>
              <ZoomIn size={18} />
            </button>
          </>
        )}
        <span className="flex-1" />
        {file && remote && <OpenCv href={file} />}
        {file && !remote && (
          <>
            <a className={tool} href={file} target="_blank" rel="noreferrer" aria-label="Open the PDF in a new tab">
              <ExternalLink size={18} /> <span className="hidden @lg:inline">Open</span>
            </a>
            <a className="key key-primary px-3" href={file} download={downloadName}>
              <Download size={18} /> Download
            </a>
          </>
        )}
      </div>
      <div className="scroll min-h-0 flex-1 space-y-4 overflow-auto bg-inset p-4 @2xl:p-6" tabIndex={0} aria-label="Resume page">
        {pages.length ? (
          pages.map((src, i) => <Page key={src} src={src} alt={i ? `${alt} (page ${i + 1})` : alt} zoom={zoom} />)
        ) : (
          <EmptyState>No preview here. Open or download the PDF above.</EmptyState>
        )}
      </div>
    </div>
  )
}
