import Image from 'next/image'
import Link from 'next/link'
import { BrandMark } from '@/components/brand-mark'
import { ContactDetails } from '@/components/contact-details'
import { DemoCta } from '@/components/demo-request'
import { site } from '@/lib/site'

const stays = [
  { guest: 'Ama Mensah', room: '202', detail: '2 nights', status: 'Arriving' },
  { guest: 'Kwame Boateng', room: '105', detail: 'Paid in full', status: 'In house' },
  { guest: 'Efua Darko', room: '310', detail: 'Leaves at 11', status: 'Due out' },
  { guest: 'Yaw Owusu', room: '118', detail: 'GHS 480 open', status: 'Balance due' },
]

const billLines = [
  { label: 'Room 202, 2 nights', amount: 'GHS 1,600' },
  { label: 'Levy', amount: 'GHS 260' },
  { label: 'Collected at the desk', amount: 'GHS 1,240' },
]

const roles = [
  { role: 'Owner', line: 'The portfolio, the month, and payroll.' },
  { role: 'Manager', line: 'The day, the complaints, the draft pay.' },
  { role: 'Receptionist', line: 'The book, the check-in, the payment.' },
  { role: 'Technician', line: 'The repair. Not the invoice.' },
  { role: 'Guest', line: 'Chat, requests, and their own bill.' },
]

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
      <section className="mx-auto w-full max-w-6xl px-5 pb-8 pt-16 sm:px-8 sm:pt-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="max-w-[16ch] text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            WhatsApp is not the arrival list.
          </h2>
          <p className="text-sm text-ink-soft">Sample night</p>
        </div>
        <div className="mt-8 hidden grid-cols-[1.4fr_0.5fr_1fr_0.8fr] gap-4 px-5 text-sm text-ink-soft sm:grid">
          <span>Guest</span>
          <span>Room</span>
          <span>Note</span>
          <span>Status</span>
        </div>
        <ul className="mt-3 flex flex-col gap-2 sm:mt-2">
          {stays.map((stay) => (
            <li
              key={stay.room}
              className="grid gap-1 rounded-2xl bg-brand-mist px-5 py-4 sm:grid-cols-[1.4fr_0.5fr_1fr_0.8fr] sm:items-center sm:gap-4"
            >
              <span className="text-lg font-medium tracking-tight text-ink">{stay.guest}</span>
              <span className="text-base text-ink-soft sm:text-ink">{stay.room}</span>
              <span className="text-base text-ink-soft">{stay.detail}</span>
              <span className="text-sm font-semibold text-brand">{stay.status}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16 bg-brand text-white sm:mt-24">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="max-w-[14ch] text-3xl font-semibold tracking-tight sm:text-4xl">
              Partial payments and levies stay on the bill.
            </h2>
            <p className="mt-4 max-w-[36ch] text-base leading-relaxed text-white/80">
              What was collected and what is still due sit on the same invoice.
            </p>
          </div>
          <div className="rounded-2xl bg-paper p-6 text-ink shadow-[0_24px_60px_rgba(5,30,32,0.28)] sm:p-8">
            <p className="text-sm text-ink-soft">Sample bill · Ama Mensah</p>
            <ul className="mt-6 flex flex-col gap-4">
              {billLines.map((line) => (
                <li key={line.label} className="flex items-baseline justify-between gap-6 text-base">
                  <span className="text-ink-soft">{line.label}</span>
                  <span className="font-medium tabular-nums text-ink">{line.amount}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-baseline justify-between gap-6 rounded-2xl bg-brand-mist px-4 py-4">
              <span className="text-base font-medium text-ink">Still due</span>
              <span className="text-2xl font-semibold tabular-nums tracking-tight text-brand">GHS 620</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <h2 className="max-w-[18ch] text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          The owner and the technician do not share one sheet.
        </h2>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {roles.map((item) => (
            <li key={item.role} className="rounded-2xl bg-brand-mist p-5">
              <p className="text-sm font-semibold text-brand">{item.role}</p>
              <p className="mt-3 text-base leading-snug text-ink">{item.line}</p>
            </li>
          ))}
        </ul>
        <Link
          href="/features"
          className="focus-ring mt-8 inline-flex min-h-11 items-center text-sm font-semibold text-brand hover:text-brand-deep"
        >
          See features
        </Link>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 pb-4 sm:px-8">
        <h2 className="max-w-[22ch] text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Talk to McCaesar Technology Solutions.
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-soft">
          The company behind Roomtral. Call, email, or visit the office in Achimota.
        </p>
        <div className="mt-8 rounded-2xl bg-brand-mist p-5 sm:p-6">
          <ContactDetails />
        </div>
      </section>

      <section className="bg-brand-mist">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-5 py-16 sm:px-8 sm:py-20 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Open a sample hotel and walk the desk.
            </h2>
            <div className="mt-8">
              <DemoCta />
            </div>
          </div>
          <BrandMark href={null} className="!h-14 sm:!h-16" />
        </div>
      </section>
      </div>
    </>
  )
}
