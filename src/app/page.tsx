import Image from 'next/image'
import Link from 'next/link'
import { DemoCta } from '@/components/demo-cta'

const roles = [
  {
    label: 'Desk',
    title: 'WhatsApp is not the arrival list.',
    body: 'Room moves and payment notes stay on the stay, in front of the guest at the counter.',
    sample: 'Sample stay',
    entry: 'Ama Mensah, room 202, tonight',
  },
  {
    label: 'Money',
    title: 'Partial payments and levies stay on the bill.',
    body: 'What was collected and what is still due sit on the same invoice.',
    sample: 'Sample bill',
    entry: 'GHS 1,240 collected. GHS 620 still due.',
  },
  {
    label: 'People',
    title: 'The owner and the technician do not share one sheet.',
    body: 'Each person opens the page for their job. The stay is the same.',
    sample: 'Sample pages',
    entry: 'Owner, manager, receptionist, technician, guest',
  },
]

export default function HomePage() {
  return (
    <>
      <section className="mx-auto grid w-full max-w-6xl gap-10 px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:pt-16">
        <div>
          <h1 className="max-w-[12ch] pb-1 text-[2.75rem] font-extrabold leading-[1.15] tracking-tight text-ink sm:text-6xl">
            The guest book
            <span className="block">and the bill.</span>
          </h1>
          <p className="mt-5 max-w-[36ch] text-base leading-relaxed text-ink-soft sm:text-lg">
            Arrivals, levies, and each staff role stay on the same stay.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <DemoCta />
            <Link
              href="/features"
              className="focus-ring inline-flex min-h-11 items-center rounded-2xl px-5 py-3 text-sm font-semibold text-ink ring-1 ring-control transition hover:bg-white active:translate-y-px"
            >
              See features
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:justify-self-end">
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(7,87,91,0.22)]">
            <Image
              src="/front-desk.jpg"
              alt="Receptionist checking the guest book at a hotel front desk"
              fill
              priority
              sizes="(min-width: 1024px) 28rem, 100vw"
              className="object-cover object-[center_35%]"
            />
          </div>
        </div>
      </section>

      <section className="bg-brand-mist">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="flex flex-col gap-16 md:gap-20">
            {roles.map((role) => (
              <article
                key={role.label}
                className="grid w-full gap-3 md:grid-cols-[8rem_1fr] md:gap-12"
              >
                <p className="text-base font-semibold text-brand">{role.label}</p>
                <div>
                  <h2 className="max-w-[22ch] text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                    {role.title}
                  </h2>
                  <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-ink-soft">{role.body}</p>
                  <div className="mt-6 max-w-xl rounded-2xl bg-paper px-4 py-4">
                    <p className="text-sm text-ink-soft">{role.sample}</p>
                    <p className="mt-1 text-xl font-medium leading-snug tracking-tight text-ink">{role.entry}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-14 grid md:grid-cols-[8rem_1fr] md:gap-12">
            <div className="hidden md:block" aria-hidden />
            <Link
              href="/features"
              className="focus-ring inline-flex min-h-11 w-fit items-center text-sm font-semibold text-brand hover:text-brand-deep"
            >
              See features
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
