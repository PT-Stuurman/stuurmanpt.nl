import { RampHeadline } from '../components/RampHeadline'
import { ButtonLink } from '../components/Button'
import { copy } from '../content'
import { Stories } from './Stories'

/** The one visual break: strong / stronger / strongest on sage. */
export function Poster() {
  const p = copy.poster
  return (
    <section aria-label="strong, stronger, strongest: client stories" className="bg-sage">
      <div className="px-page mx-auto max-w-[1440px] py-12 lg:py-16">
        <p className="label flex flex-wrap justify-between gap-x-4 text-[15px] lg:text-[20px]">
          {p.top.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </p>
        <div className="mt-10 flex flex-col-reverse gap-8 lg:mt-20 lg:grid lg:grid-cols-12 lg:items-center lg:gap-6">
          <div className="lg:col-span-3">
            <ButtonLink href="#intake" variant="dark" full className="lg:w-auto">
              book your intro
            </ButtonLink>
          </div>
          <div className="space-y-2 lg:col-span-8 lg:col-start-5">
            {p.lines.map((l, i) => (
              <RampHeadline key={l} as="p" text={l} from={100 + i * 200} to={900} className="text-[clamp(60px,17vw,96px)] lg:text-[clamp(96px,10vw,150px)]" />
            ))}
          </div>
        </div>
        <p className="font-display mt-10 text-[22px] lg:mt-20 lg:text-right lg:text-[32px]" style={{ fontWeight: 300 }}>
          {p.bottom}
        </p>
        <Stories />
      </div>
    </section>
  )
}
