import Link from 'next/link'
import { DemoCta } from '@/components/demo-cta'
import { nav, site } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight">
            {site.name}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/65">{site.tagline}</p>
          <div className="mt-6">
            <DemoCta variant="ghost" />
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">Explore</p>
          <ul className="mt-4 space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="focus-ring text-sm text-white/80 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">Contact</p>
          <a
            href={`mailto:${site.contactEmail}`}
            className="focus-ring mt-4 block text-sm text-white/80 hover:text-white"
          >
            {site.contactEmail}
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-white/40 sm:px-8">
          © {new Date().getFullYear()} {site.name}. Demo data is sample-only — not a live hotel.
        </p>
      </div>
    </footer>
  )
}
