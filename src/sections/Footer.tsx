import { LogoStacked } from '../components/Logo'
import { ArrowIcon } from '../components/ArrowIcon'
import { contact } from '../content'

export function Footer() {
  return (
    <footer className="on-dark bg-black text-white">
      <div className="px-page pb-safe mx-auto grid max-w-[1440px] gap-10 pt-14 lg:grid-cols-12 lg:gap-6 lg:pb-10 lg:pt-20">
        <LogoStacked className="h-auto w-[120px] lg:col-span-4 lg:w-[180px]" />
        <div className="text-[14px] lg:col-span-3 lg:col-start-7">
          <p className="eyebrow mb-3">contact</p>
          <ul className="space-y-1">
            <li>
              <a href={`mailto:${contact.email}`} className="inline-flex min-h-[32px] items-center hover:underline">
                {contact.email}
              </a>
            </li>
            <li>
              <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[32px] items-center hover:underline">
                {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[32px] items-center hover:underline">
                {contact.instagram}
              </a>
            </li>
          </ul>
        </div>
        <div className="text-[14px] lg:col-span-2">
          <p className="eyebrow mb-3">studio</p>
          <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="block hover:underline">
            {contact.studio}
            <br />
            {contact.street}
            <br />
            {contact.city}
          </a>
          <a href="#intake" className="mt-3 inline-flex min-h-[32px] items-center text-sage hover:underline">
            book your intro <ArrowIcon />
          </a>
        </div>
        <p className="text-[12px] text-white/55 lg:col-span-12 lg:mt-10 lg:border-t lg:border-white/15 lg:pt-6">
          © {new Date().getFullYear()} Stuurman PT. All rights reserved · KVK {contact.kvk} · {contact.city} · Photography: Sunny Jagesar
        </p>
      </div>
    </footer>
  )
}
