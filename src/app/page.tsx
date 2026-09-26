import Link from 'next/link'
import { BrandMark } from '@/components/brand-mark'
import { DemoCta } from '@/components/demo-cta'
import { site } from '@/lib/site'

const pains = [
  {
    title: 'Front desk lives in chat threads',
    body: 'Arrivals, room moves, and payment notes scatter across WhatsApp. Nobody has one source of truth when a guest is at the counter.',
  },
  {
    title: 'Money and tax are afterthoughts',
    body: 'Invoices, partial payments, and levies get reconciled at month-end — or not at all — while the desk is already onto the next check-in.',
  },
  {
    title: 'Staff cannot see the same property',
    body: 'Owners want portfolio view. Managers need ops. Reception needs arrivals. Technicians need jobs. Spreadsheets cannot serve all four.',
  },
]

const pillars = [
  {
    label: 'Desk',
    title: 'Check-in to checkout without losing the thread',
    body: 'Reservations, room status, and stay payments stay connected so the front desk can move guests through the day with confidence.',
  },
  {
    label: 'Money',
    title: 'Bills that match what was actually collected',
    body: 'Stay invoices, partial payments, and outstanding balances live in one ledger — ready for owner review and reporting.',
  },
  {
    label: 'People',
    title: 'Every role sees what they need',
    body: 'Owner, manager, receptionist, technician, and guest each get a focused surface — not a shared spreadsheet with too many columns.',
  },
]

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="floor-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <div className="reveal">
              <BrandMark href={null} className="!h-12 sm:!h-14" priority />
            </div>
            <p className="reveal reveal-delay-1 mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-brand">
              {site.descriptor}
            </p>
            <p className="reveal reveal-delay-1 mt-3 text-base font-normal text-ink-soft sm:text-lg">
              {site.tagline}
            </p>
            <h1 className="reveal reveal-delay-2 mt-5 max-w-xl font-[family-name:var(--font-display)] text-[2.65rem] font-extrabold leading-[1.08] tracking-tight text-ink sm:text-6xl">
              Your property,
              <span className="block text-brand">clearly managed.</span>
            </h1>
            <p className="reveal reveal-delay-3 mt-6 max-w-md text-base text-ink-soft sm:text-lg">
              {site.displayName} helps owners and staff stay organised across reservations, current
              guests, rooms, billing and reporting — without implying every task is automated.
            </p>
            <div className="reveal reveal-delay-4 mt-9 flex flex-wrap items-center gap-3">
              <DemoCta />
              <Link
                href="/features"
                className="focus-ring inline-flex items-center rounded-xl px-5 py-3 text-sm font-semibold text-ink-soft ring-1 ring-line transition hover:bg-white hover:text-ink"
              >
                See features
              </Link>
            </div>
          </div>

          <div className="reveal reveal-delay-4 relative mx-auto w-full max-w-md lg:mx-0 lg:justify-self-end">
            <div
              className="aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-brand shadow-[0_30px_80px_rgba(7,87,91,0.35)]"
              aria-hidden
            >
              <div className="flex h-full flex-col justify-between p-6 text-white sm:p-8">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-white/45">
                  <span>Today</span>
                  <span>Main house</span>
                </div>
                <div>
                  <p className="font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight sm:text-5xl">
                    8 arrivals
                  </p>
                  <p className="mt-2 text-sm text-white/60">3 check-outs · 2 rooms cleaning</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    ['101', 'In house'],
                    ['202', 'Arriving'],
                    ['201', 'Clean'],
                    ['102', 'Ready'],
                  ].map(([room, status]) => (
                    <div
                      key={room}
                      className="rounded-2xl bg-white/8 px-4 py-3 ring-1 ring-white/10 backdrop-blur-sm"
                    >
                      <p className="text-lg font-semibold">{room}</p>
                      <p className="text-xs text-white/55">{status}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-3 rounded-2xl bg-brand-mist px-4 py-3 text-sm font-medium text-brand-deep shadow-lg ring-1 ring-brand/15 sm:-left-6">
              Sample demo data — not a live hotel
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">The problem</p>
        <h2 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Properties grow. The tools around them usually do not.
        </h2>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {pains.map((item) => (
            <li
              key={item.title}
              className="rounded-3xl bg-white p-6 shadow-[0_12px_40px_rgba(10,10,10,0.06)]"
            >
              <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-line bg-chalk/60">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            What {site.name} does
          </p>
          <h2 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight sm:text-4xl">
            One system for the people who actually run the house.
          </h2>
          <div className="mt-14 space-y-0">
            {pillars.map((item, i) => (
              <article
                key={item.label}
                className={`grid gap-4 border-line py-10 md:grid-cols-[7rem_1fr] md:gap-10 ${
                  i < pillars.length - 1 ? 'border-b' : ''
                }`}
              >
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand">
                  {item.label}
                </p>
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-ink-soft">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10">
            <Link
              href="/features"
              className="focus-ring text-sm font-semibold text-brand hover:text-brand-deep"
            >
              Explore all features →
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="overflow-hidden rounded-[2rem] bg-brand px-8 py-12 text-white sm:px-14 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
            Interactive demo
          </p>
          <h2 className="mt-4 max-w-xl font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight sm:text-4xl">
            Walk the product as every role on the property.
          </h2>
          <p className="mt-4 max-w-lg text-white/70">
            Open the demo, pick Owner, Manager, Receptionist, Technician, or Guest, and click through
            real screens filled with sample data. Nothing is saved. Nothing touches a live hotel.
          </p>
          <div className="mt-8">
            <DemoCta variant="ghost" label="Enter the demo" />
          </div>
        </div>
      </section>
    </>
  )
}
