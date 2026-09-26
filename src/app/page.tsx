import Image from 'next/image'
import Link from 'next/link'
import { DemoCta } from '@/components/demo-cta'

const pains = [
  {
    title: 'Front desk lives in chat threads',
    body: 'Arrivals, room moves, and payment notes scatter across WhatsApp. Nobody has one source of truth when a guest is at the counter.',
  },
  {
    title: 'Money and tax are afterthoughts',
    body: 'Invoices, partial payments, and levies get reconciled at month-end, or not at all, while the desk is already onto the next check-in.',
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
    body: 'Stay invoices, partial payments, and outstanding balances live in one ledger, ready for owner review and reporting.',
  },
  {
    label: 'People',
    title: 'Every role sees what they need',
    body: 'Owner, manager, receptionist, technician, and guest each get a focused surface, not a shared spreadsheet with too many columns.',
  },
]

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="floor-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:pt-16">
          <div>
            <h1 className="max-w-xl font-[family-name:var(--font-display)] text-[2.65rem] font-extrabold leading-[1.08] tracking-tight text-ink sm:text-6xl">
              Your property,
              <span className="block text-brand">clearly managed.</span>
            </h1>
            <p className="mt-5 max-w-[40ch] text-base leading-relaxed text-ink-soft sm:text-lg">
              Owners and staff keep reservations, guests, rooms, billing, and reporting in one place.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <DemoCta />
              <Link
                href="/features"
                className="focus-ring inline-flex items-center rounded-2xl px-5 py-3 text-sm font-semibold text-ink-soft ring-1 ring-line transition hover:bg-white hover:text-ink active:translate-y-px"
              >
                See features
              </Link>
            </div>
          </div>

          <div className="reveal reveal-delay-4 relative mx-auto w-full max-w-md lg:mx-0 lg:justify-self-end">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(7,87,91,0.22)]">
              <Image
                src="/front-desk.jpg"
                alt="Receptionist checking the guest book at a hotel front desk"
                fill
                priority
                sizes="(min-width: 1024px) 28rem, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <h2 className="max-w-2xl font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Properties grow. The tools around them usually do not.
        </h2>
        <ul className="mt-14 grid w-full gap-y-12 md:grid-cols-12 md:gap-x-10">
          {pains.map((item, i) => (
            <li
              key={item.title}
              className={
                i === 0
                  ? 'md:col-span-7'
                  : i === 1
                    ? 'md:col-span-5 md:mt-20'
                    : 'md:col-span-6 md:col-start-4'
              }
            >
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {item.title}
              </h3>
              <p className="mt-3 max-w-[42ch] text-base leading-relaxed text-ink-soft">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-line bg-chalk/60">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <h2 className="max-w-2xl font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight sm:text-4xl">
            One system for the people who actually run the house.
          </h2>
          <div className="mt-14">
            {pillars.map((item) => (
              <article key={item.label} className="grid gap-2 py-8 md:grid-cols-[8rem_1fr] md:gap-10 md:py-10">
                <p className="text-base font-semibold text-brand">{item.label}</p>
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-[62ch] text-ink-soft">{item.body}</p>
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
    </>
  )
}
