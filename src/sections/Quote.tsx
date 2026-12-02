import { copy } from '../content'

/** Desktop only. */
export function Quote() {
  return (
    <section aria-label="quote" className="on-dark relative hidden overflow-hidden bg-black text-white lg:block">
      <img src={`${import.meta.env.BASE_URL}img/quote.webp`} alt="" loading="lazy" className="photo h-[720px] w-[72%] object-cover object-[40%_30%]" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black" />
      <blockquote className="absolute right-12 top-1/2 max-w-[360px] -translate-y-1/2">
        <p className="font-display text-[32px] leading-[1.05]" style={{ fontWeight: 300 }}>
          {copy.quote}
        </p>
      </blockquote>
    </section>
  )
}
