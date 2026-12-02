import { RampHeadline } from '../components/RampHeadline'
import { ButtonLink } from '../components/Button'
import { copy } from '../content'

/** Desktop only: strong / stronger / strongest on sage. */
export function Poster() {
  const p = copy.poster
  return (
    <section aria-label="strong, stronger, strongest" className="hidden bg-sage lg:block">
      <div className="px-page mx-auto max-w-[1440px] py-16">
        <p className="label flex justify-between text-[20px]">
          {p.top.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </p>
        <div className="mt-20 grid grid-cols-12 items-center gap-6">
          <div className="col-span-3">
            <ButtonLink href="#intake" variant="dark">
              book your intro
            </ButtonLink>
          </div>
          <div className="col-span-8 col-start-5 space-y-2">
            {p.lines.map((l, i) => (
              <RampHeadline key={l} as="p" text={l} from={100 + i * 200} to={900} className="text-[clamp(96px,10vw,150px)]" />
            ))}
          </div>
        </div>
        <p className="font-display mt-20 text-right text-[32px]" style={{ fontWeight: 300 }}>
          {p.bottom}
        </p>
      </div>
    </section>
  )
}
