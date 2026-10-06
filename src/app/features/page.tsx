import type { Metadata } from 'next'
import Image from 'next/image'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Features',
  description: `See the front desk, reservations, billing, housekeeping, payroll, and guest stay screens in ${site.name}.`,
}

const band = ['bg-[#e5f3ef]', 'bg-[#f7f9f8]', 'bg-[#d3ebe6]'] as const

const scenes = [
  {
    title: 'The front desk, this morning',
    body: 'Occupancy, arrivals, and what still needs a person.',
    src: '/features/front-desk.jpg',
    alt: 'Reception dashboard with occupancy, in-house guests, arrivals, and today’s front desk counts',
    width: 1440,
    height: 900,
  },
  {
    title: 'Who is in which room',
    body: 'The next three weeks, room by room.',
    src: '/features/reservations.jpg',
    alt: 'Reservations occupancy timeline with stays blocked across rooms',
    width: 1440,
    height: 900,
  },
  {
    title: 'What has been collected',
    body: 'Invoices, partial payments, and what is still open.',
    src: '/features/billing.jpg',
    alt: 'Billing screen with revenue totals and an invoice list',
    width: 1440,
    height: 900,
  },
  {
    title: 'Rooms that still need a clean',
    body: 'A board for to-do, in progress, and done.',
    src: '/features/housekeeping.jpg',
    alt: 'Housekeeping board with rooms in to-do and in progress',
    width: 1440,
    height: 900,
  },
  {
    title: 'The levy, ready to file',
    body: 'Stay tax for the month, with what is still pending.',
    src: '/features/tax.jpg',
    alt: 'GRA tax reports with filing deadlines and monthly history',
    width: 1440,
    height: 900,
  },
  {
    title: 'Pay for the people who ran the house',
    body: 'A draft pay run with SSNIT and take-home.',
    src: '/features/payroll.jpg',
    alt: 'Payroll overview with period totals, SSNIT, and pay-run actions',
    width: 1440,
    height: 900,
  },
  {
    title: 'The door, from the desk',
    body: 'Unlock a lobby or a room when the guest is in house.',
    src: '/features/access.jpg',
    alt: 'Access screen with door unlock controls and a successful badge provision',
    width: 1440,
    height: 900,
  },
]

export default function FeaturesPage() {
  return (
    <div>
      <div className="mx-auto max-w-6xl px-5 pb-12 pt-16 sm:px-8 sm:pb-16 sm:pt-24">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Features</p>
      <h1 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
        The house, on screen.
      </h1>
      <p className="mt-5 max-w-xl text-lg text-ink-soft">
        These are the screens a team actually works in — front desk through the guest’s own stay.
      </p>
      </div>

      <div>
        {scenes.map((scene, index) => (
          <section
            key={scene.src}
            className={band[index % band.length]}
          >
            <div className="mx-auto grid max-w-6xl items-center gap-6 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[minmax(14rem,0.7fr)_minmax(0,1.3fr)] lg:gap-12">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{scene.title}</h2>
              <p className="mt-2 max-w-sm text-ink-soft">{scene.body}</p>
            </div>
            <figure className="overflow-hidden rounded-2xl bg-black p-2 shadow-[0_24px_50px_rgba(7,87,91,0.16)] sm:p-2.5">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-brand-mist">
                <Image
                  src={scene.src}
                  alt={scene.alt}
                  width={scene.width}
                  height={scene.height}
                  sizes="(min-width: 896px) 56rem, 100vw"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </figure>
            </div>
          </section>
        ))}

        <section className={band[scenes.length % band.length]}>
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[minmax(14rem,0.7fr)_minmax(0,1.3fr)] lg:gap-12">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              What the guest sees
            </h2>
            <p className="mt-2 max-w-sm text-ink-soft">
              Housekeeping, a problem in the room, and a message to the desk — from their phone, without a staff login.
            </p>
          </div>
          <figure className="mx-auto w-[15.5rem] justify-self-end rounded-[2.2rem] bg-black p-2.5 shadow-[0_24px_50px_rgba(7,87,91,0.18)] lg:mx-0">
            <div className="overflow-hidden rounded-[1.7rem] bg-brand-mist">
              <Image
                src="/features/guest.jpg"
                alt="Guest stay screen with housekeeping, issue, and message actions for room 101"
                width={390}
                height={844}
                sizes="280px"
                className="h-auto w-full"
              />
            </div>
          </figure>
        </div>
        </section>
      </div>
    </div>
  )
}
