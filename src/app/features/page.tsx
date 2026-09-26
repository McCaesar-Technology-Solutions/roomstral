import type { Metadata } from 'next'
import { DemoCta } from '@/components/demo-cta'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Features',
  description: `Front desk, billing, housekeeping, guest portal, and role-based access — what ${site.name} covers for hospitality operators.`,
}

const features = [
  {
    title: 'Reservations & front desk',
    body: 'Create stays, check guests in and out, move rooms, extend nights, and keep arrivals visible for the day ahead.',
  },
  {
    title: 'Billing & payments',
    body: 'Stay invoices, partial collections, outstanding balances, and owner-facing money views — amounts computed on the server.',
  },
  {
    title: 'Tax & compliance reporting',
    body: 'Invoice levies and reporting surfaces owners can review without a second spreadsheet.',
  },
  {
    title: 'Housekeeping & maintenance',
    body: 'Task boards for cleaning and inspections, plus technician jobs for complaints and repairs with a clear handoff.',
  },
  {
    title: 'Guest portal',
    body: 'Guests open a stay link for chat, requests, invoices, and sign-off — no staff password required.',
  },
  {
    title: 'Multi-property for owners',
    body: 'Owners and managers switch between hotels in a portfolio. Reception and technicians stay focused on one house at a time.',
  },
  {
    title: 'Staff & payroll',
    body: 'Invite managers, receptionists, and technicians. Draft and approve pay runs with local payroll support.',
  },
  {
    title: 'Access control (optional)',
    body: 'On-site agent integration for property access devices — provision at check-in, revoke at checkout when you need it.',
  },
]

const roles = [
  { role: 'Owner', focus: 'Portfolio, revenue, payroll, reports, settings' },
  { role: 'Manager', focus: 'Day ops, discounts, complaints, payroll drafts' },
  { role: 'Receptionist', focus: 'Arrivals, check-in, payments, guest access' },
  { role: 'Technician', focus: 'Housekeeping claims and maintenance jobs' },
  { role: 'Guest', focus: 'Stay portal — chat, invoices, requests' },
]

export default function FeaturesPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Features</p>
      <h1 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
        Everything the house needs between the front door and the ledger.
      </h1>
      <p className="mt-5 max-w-2xl text-lg text-ink-soft">
        {site.name} is a full property management system for hospitality teams — not a booking widget
        bolted onto a spreadsheet.
      </p>

      <ul className="mt-16 grid gap-5 sm:grid-cols-2">
        {features.map((f) => (
          <li
            key={f.title}
            className="rounded-3xl bg-white p-7 shadow-[0_12px_40px_rgba(10,10,10,0.06)]"
          >
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink">
              {f.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">{f.body}</p>
          </li>
        ))}
      </ul>

      <section className="mt-24">
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight">
          Built around real roles
        </h2>
        <p className="mt-3 max-w-xl text-ink-soft">
          In the interactive demo you can sign in as any of these personas and walk their screens
          with sample data.
        </p>
        <ul className="mt-10 divide-y divide-line rounded-3xl bg-white shadow-[0_12px_40px_rgba(10,10,10,0.06)]">
          {roles.map((r) => (
            <li
              key={r.role}
              className="flex flex-col gap-1 px-6 py-5 sm:flex-row sm:items-baseline sm:gap-8"
            >
              <span className="w-36 shrink-0 text-sm font-semibold text-brand">{r.role}</span>
              <span className="text-sm text-ink-soft">{r.focus}</span>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <DemoCta label="Try it as any role" />
        </div>
      </section>
    </div>
  )
}
