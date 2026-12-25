/** A project cover, or a labelled placeholder when there is no file for it. */
export default function Cover({ src, alt, className }: { src?: string; alt: string; className: string }) {
  if (src) return <img src={src} alt={alt} className={className} />
  return (
    <span
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      className={`${className} grid! place-items-center overflow-hidden border-dashed border-hair! bg-tray text-center text-caption text-soft`}
    >
      Placeholder: cover
    </span>
  )
}
