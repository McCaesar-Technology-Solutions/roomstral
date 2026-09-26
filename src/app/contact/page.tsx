import type { Metadata } from 'next'
import { ContactForm } from '@/components/contact-form'
import { DemoCta } from '@/components/demo-cta'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: `Talk to the ${site.name} team about a demo, a pilot, or running your property on the system.`,
}

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-14 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Contact</p>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
          Tell us about your property.
        </h1>
        <p className="mt-5 max-w-md text-lg text-ink-soft">
          Whether you want a walkthrough, a pilot, or a dedicated deployment — leave a note and we
          will get back to you.
        </p>

        <div className="mt-10 space-y-4 text-sm">
          <p>
            <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft/70">
              Email
            </span>
            <a
              href={`mailto:${site.contactEmail}`}
              className="focus-ring mt-1 inline-block font-medium text-brand"
            >
              {site.contactEmail}
            </a>
          </p>
          <div className="pt-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft/70">
              Prefer to look first?
            </p>
            <div className="mt-3">
              <DemoCta label="Open the interactive demo" />
            </div>
          </div>
        </div>
      </div>

      <ContactForm />
    </div>
  )
}
