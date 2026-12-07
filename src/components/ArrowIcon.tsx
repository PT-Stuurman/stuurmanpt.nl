/** Inline SVG arrows: font glyphs like ↘ and ↓ show as empty boxes on some phones. */
type Dir = 'e' | 'w' | 's' | 'se' | 'chevron'
const rot: Record<Exclude<Dir, 'chevron'>, number> = { e: 0, se: 45, s: 90, w: 180 }

export function ArrowIcon({ dir = 'e', className = '', size = '0.9em' }: { dir?: Dir; className?: string; size?: string }) {
  if (dir === 'chevron')
    return (
      <svg aria-hidden="true" viewBox="0 0 16 16" width={size} height={size} className={`inline-block shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
        <path d="M6 3l5 5-5 5" />
      </svg>
    )
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" width={size} height={size} className={`inline-block shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square">
      <g transform={`rotate(${rot[dir]} 8 8)`}>
        <path d="M2 8h11M9 4l4 4-4 4" />
      </g>
    </svg>
  )
}
