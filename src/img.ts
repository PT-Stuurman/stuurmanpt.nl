/** Photo sources. Portraits come in 640, 1200 (and for some 1800) px wide WebP. */
const base = import.meta.env.BASE_URL

export const photo = (name: string, widths: number[] = [640, 1200]) => ({
  src: `${base}img/jaap-${name}-${widths[widths.length - 1] >= 1200 ? 1200 : widths[0]}.webp`,
  srcSet: widths.map((w) => `${base}img/jaap-${name}-${w}.webp ${w}w`).join(', '),
})

export const wide = (name: string) => `${base}img/jaap-${name}-wide.webp`
