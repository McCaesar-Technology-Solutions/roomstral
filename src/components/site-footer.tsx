import Link from 'next/link'
import { BrandMark } from '@/components/brand-mark'
import { nav, site } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-brand text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="inline-block rounded-2xl bg-white px-3 py-2">
            <BrandMark href={null} className="!h-8" />
          </div>
          <p className="mt-4 max-w-sm text-sm font-normal leading-relaxed text-white/80">
            {site.tagline}
          </p>
          <p className="mt-2 max-w-sm text-sm text-white/80">{site.descriptor}</p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">Explore</p>
          <ul className="mt-4 space-y-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="focus-ring inline-flex min-h-11 items-center text-sm text-white/80 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">Contact</p>
          <a
            href={`mailto:${site.contactEmail}`}
            className="focus-ring mt-2 inline-flex min-h-11 items-center text-sm text-white/80 hover:text-white"
          >
            {site.contactEmail}
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-5 text-sm text-white/80 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} {site.displayName}. Demo data is sample-only, not a live
            hotel.
          </p>
          <p>{site.endorsement}</p>
        </div>
      </div>
    </footer>
  )
}
