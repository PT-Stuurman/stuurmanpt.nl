import type { ElementType } from 'react'

type Props = {
  text: string
  as?: ElementType
  className?: string
  /** Lightest and heaviest weight. Defaults to the full ramp, Thin to Black. */
  from?: number
  to?: number
  /** Letters rise in one by one on load (hero). */
  animate?: boolean
}

/** Every letter gets stronger: Archivo weight ramps from 100 to 900 across the line. */
export function RampHeadline({ text, as: Tag = 'h2', className = '', from = 100, to = 900, animate = false }: Props) {
  const letters = text.replace(/\s/g, '').length
  let i = 0
  const weight = () => {
    const t = letters > 1 ? i / (letters - 1) : 1
    i++
    return Math.round((from + (to - from) * t) / 100) * 100
  }
  const words = text.split(' ')
  return (
    <Tag aria-label={text} className={`font-display leading-[0.92] tracking-[-0.02em] ${className}`}>
      {words.map((word, w) => (
        <span key={w} aria-hidden="true">
          <span className="inline-block whitespace-nowrap">
            {[...word].map((ch, c) => (
              <span key={c} className={animate ? 'letter-in' : undefined} style={{ fontWeight: weight(), ...(animate ? { animationDelay: `${150 + i * 35}ms` } : {}) }}>
                {ch}
              </span>
            ))}
          </span>
          {w < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </Tag>
  )
}
