/** [ section     detail ] */
export function Eyebrow({ parts, className = '' }: { parts: string[]; className?: string }) {
  const [a, b] = parts
  return (
    <p className={`eyebrow flex gap-6 ${className}`}>
      <span>[ {a}</span>
      <span>{b} ]</span>
    </p>
  )
}
