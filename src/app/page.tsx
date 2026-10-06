import Image from 'next/image'
import Link from 'next/link'
import { ContactDetails } from '@/components/contact-details'
import { site } from '@/lib/site'

function ProductShot({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="overflow-hidden rounded-2xl bg-black p-2 shadow-[0_24px_50px_rgba(7,87,91,0.16)] sm:p-2.5">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-brand-mist">
        <Image
          src={src}
          alt={alt}
          width={1440}
          height={900}
          sizes="(min-width: 896px) 56rem, 100vw"
          className="h-full w-full object-cover object-top"
        />
      </div>
    </figure>
  )
}

export default function HomePage() {
  return (
    <>
      <section className="sticky top-0 z-0 -mt-16 h-dvh overflow-hidden bg-brand pt-16 text-white">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <p className="absolute -left-10 top-[42%] text-[5rem] font-semibold leading-none tracking-tight text-white/[0.035] sm:text-[6.5rem]">
            202
          </p>
          <p className="absolute -right-12 top-[6%] text-[4.5rem] font-semibold leading-none tracking-tight text-white/[0.035] sm:text-[6rem]">
            105
          </p>
          <p className="absolute -bottom-4 right-[12%] text-[4.5rem] font-semibold leading-none tracking-tight text-white/[0.035] sm:text-[6rem]">
            310
          </p>
        </div>
        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-12 pt-12 sm:px-8 sm:pb-16 sm:pt-14">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Everything under control.
              <span className="block">Finally.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              Manage guests, rooms, billing, staff, maintenance, and more from one powerful platform.
            </p>
          </div>

          <figure className="relative mx-auto mt-10 w-full sm:mt-12">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-[18%] top-16 bottom-24 rounded-full bg-white/25 blur-2xl"
            />
            <div className="relative">
              <div className="rounded-2xl bg-black p-2.5 shadow-[0_0_28px_4px_rgba(255,255,255,0.2),0_0_48px_10px_rgba(229,243,239,0.22)] sm:p-3.5">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-brand-deep">
                  <Image
                    src="/your-desk.jpg"
                    alt="Roomtral reception dashboard showing occupancy, arrivals, and the front desk"
                    fill
                    priority
                    sizes="(min-width: 1024px) 72rem, 100vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <div aria-hidden className="relative z-0 mx-auto -mt-px h-10 w-20 bg-black" />
              <div aria-hidden className="relative z-0 mx-auto h-3.5 w-72 rounded-b-2xl bg-black shadow-[0_16px_30px_rgba(5,30,32,0.25)] sm:w-96" />

              <div className="hero-note hero-note--occupancy absolute top-0 left-[2%] z-10 hidden lg:block">
              <div className="w-[11.25rem] -translate-x-[72%] -translate-y-[68%] -rotate-2 rounded-[14px] border border-[rgba(229,243,239,0.7)] bg-[linear-gradient(168deg,rgba(229,243,239,0.95)_0%,rgba(247,249,248,0.98)_100%)] px-3.5 py-3 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_14px_32px_-12px_rgba(7,87,91,0.28)]">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[rgba(229,243,239,0.9)] text-brand shadow-[inset_0_0_0_1px_rgba(7,87,91,0.12)]">
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.25" aria-hidden>
                      <path d="M19 5L5 19" strokeLinecap="round" />
                      <circle cx="7.5" cy="7.5" r="2.5" />
                      <circle cx="16.5" cy="16.5" r="2.5" />
                    </svg>
                  </span>
                  <span className="text-[0.6875rem] font-medium text-ink-soft">Occupancy</span>
                </div>
                <p className="mt-2 text-[1.75rem] font-bold leading-none tracking-tight tabular-nums">25%</p>
                <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-[rgba(7,87,91,0.1)]">
                  <div className="h-full w-1/4 rounded-full bg-brand" />
                </div>
                <p className="mt-1.5 truncate text-[0.6875rem] text-ink-soft">1 of 4 rooms</p>
              </div>
              </div>

              <div className="hero-note hero-note--inhouse absolute top-[66%] -left-3 z-10 hidden lg:block">
              <div className="w-[11.25rem] -translate-x-[62%] rotate-1 rounded-[14px] border border-[rgba(45,143,133,0.28)] bg-[linear-gradient(168deg,#e5f4f2_0%,#ffffff_100%)] px-3.5 py-3 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_14px_32px_-12px_rgba(7,87,91,0.28)]">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[rgba(45,143,133,0.16)] text-[#1a6b63] shadow-[inset_0_0_0_1px_rgba(45,143,133,0.2)]">
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.25" aria-hidden>
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" strokeLinecap="round" />
                      <circle cx="9" cy="7" r="3.5" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" strokeLinecap="round" />
                      <path d="M16 3.13a3.5 3.5 0 0 1 0 6.74" strokeLinecap="round" />
                    </svg>
                  </span>
                  <span className="text-[0.6875rem] font-medium text-ink-soft">In house</span>
                </div>
                <p className="mt-2 text-[1.75rem] font-bold leading-none tracking-tight tabular-nums">1</p>
                <p className="mt-1.5 truncate text-[0.6875rem] text-ink-soft">Guests checked in</p>
              </div>
              </div>

              <div className="hero-note hero-note--arrivals absolute top-[34%] -right-1 z-10 hidden lg:block">
              <div className="w-[11.25rem] translate-x-[46%] -rotate-1 rounded-[14px] border border-[rgba(37,99,235,0.16)] bg-[linear-gradient(168deg,#e4edfc_0%,#ffffff_100%)] px-3.5 py-3 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_14px_32px_-12px_rgba(7,87,91,0.28)]">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[rgba(37,99,235,0.12)] text-[#1d4ed8] shadow-[inset_0_0_0_1px_rgba(37,99,235,0.16)]">
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.25" aria-hidden>
                      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" strokeLinecap="round" />
                      <path d="M10 12h8m0 0-3-3m3 3-3 3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="text-[0.6875rem] font-medium text-ink-soft">Arrivals</span>
                </div>
                <p className="mt-2 text-[1.75rem] font-bold leading-none tracking-tight tabular-nums">1</p>
                <p className="mt-1.5 truncate text-[0.6875rem] text-ink-soft">Checking in today</p>
              </div>
              </div>
            </div>
            <figcaption className="relative mt-6 text-center text-sm text-white/80">
              {site.endorsement}
            </figcaption>
          </figure>
        </div>
      </section>

      <div className="relative z-10 bg-paper shadow-[0_-28px_60px_rgba(5,30,32,0.22)]">
      <section className="bg-[#e5f3ef]">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[minmax(16rem,0.72fr)_minmax(0,1.28fr)] lg:gap-12">
        <div>
          <h2 className="max-w-[16ch] text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            See who is arriving, in house, and due out.
          </h2>
          <p className="mt-3 max-w-sm text-base text-ink-soft">
            Arrivals, departures, and unpaid stays sit on the desk.
          </p>
        </div>
        <ProductShot
          src="/features/front-desk.jpg"
          alt="Reception dashboard with occupancy, in-house guests, arrivals, and departures"
        />
      </div>
      </section>

      <section className="bg-[#f7f9f8]">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[minmax(16rem,0.72fr)_minmax(0,1.28fr)] lg:gap-12">
        <div>
          <h2 className="max-w-[14ch] text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            See what was paid and what is still due.
          </h2>
          <p className="mt-3 max-w-sm text-base text-ink-soft">
            The levy and the balance stay on the same invoice.
          </p>
        </div>
        <ProductShot
          src="/features/billing.jpg"
          alt="Billing screen with revenue totals and a partial invoice"
        />
      </div>
      </section>

      <section className="bg-[#d3ebe6]">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[minmax(16rem,0.72fr)_minmax(0,1.28fr)] lg:gap-12">
        <div>
          <h2 className="max-w-[14ch] text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Each person opens their own work.
          </h2>
          <p className="mt-3 max-w-sm text-base text-ink-soft">
            The owner sees the money. The guest sees their stay.
          </p>
          <Link
            href="/features"
            className="focus-ring mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-brand hover:text-brand-deep"
          >
            See the screens
          </Link>
        </div>
        <div className="grid items-end gap-4 sm:grid-cols-[minmax(0,1fr)_9.5rem] sm:gap-5">
          <figure>
            <ProductShot
              src="/features/payroll.jpg"
              alt="Owner payroll overview with period totals and pay-run actions"
            />
            <figcaption className="mt-3 text-sm font-semibold text-brand">Owner</figcaption>
          </figure>
          <figure>
            <div className="overflow-hidden rounded-[1.6rem] bg-black p-1.5 shadow-[0_24px_50px_rgba(7,87,91,0.18)]">
              <div className="overflow-hidden rounded-[1.25rem] bg-brand-mist">
                <Image
                  src="/features/guest.jpg"
                  alt="Guest stay screen with housekeeping, issue, and message actions"
                  width={390}
                  height={844}
                  sizes="152px"
                  className="h-auto w-full"
                />
              </div>
            </div>
            <figcaption className="mt-3 text-sm font-semibold text-brand">Guest</figcaption>
          </figure>
        </div>
      </div>
      </section>

      <section className="bg-[#f7f9f8]">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <h2 className="max-w-[22ch] text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Talk to McCaesar Technology Solutions.
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-soft">
          The company behind Roomtral. Call, email, or visit the office in Achimota.
        </p>
        <div className="mt-8 rounded-2xl bg-brand-mist p-5 sm:p-6">
          <ContactDetails />
        </div>
      </div>
      </section>

      </div>
    </>
  )
}
