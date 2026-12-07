import { RampHeadline } from '../components/RampHeadline'
import { ButtonLink } from '../components/Button'
import { copy } from '../content'
import { Stories } from './Stories'

/** The one visual break on sage: strong / stronger / strongest on the left, client stories on the right. */
export function Poster() {
  const p = copy.poster
  return (
    <section id="stories" aria-label="client stories: strong, stronger, strongest" className="anchor bg-sand">
      <div className="px-page mx-auto max-w-[1440px] py-14 lg:py-24">
        <Stories
          poster={
            <div className="reveal-me">
              <div className="space-y-1">
                {p.lines.map((l, i) => (
                  <RampHeadline key={l} as="p" text={l} from={100 + i * 200} to={900} className="text-[clamp(60px,17vw,96px)] lg:text-[clamp(64px,6vw,96px)]" />
                ))}
              </div>
              <ButtonLink href="#intake" variant="dark" full className="mt-8 lg:w-auto">
                book your intro
              </ButtonLink>
            </div>
          }
        />
      </div>
    </section>
  )
}
