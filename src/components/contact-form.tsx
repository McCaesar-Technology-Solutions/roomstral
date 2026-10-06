'use client'

import { useState, type FormEvent } from 'react'
import { site } from '@/lib/site'

export function ContactForm() {
  const [sent, setSent] = useState(false)

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const property = String(data.get('property') || '').trim()
    const message = String(data.get('message') || '').trim()

    const text = encodeURIComponent(
      [
        'Roomtral enquiry',
        `Name: ${name}`,
        `Email: ${email}`,
        `Property: ${property || '—'}`,
        '',
        message,
      ].join('\n'),
    )
    window.open(`https://wa.me/${site.whatsapp}?text=${text}`, '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  if (sent) {
    return (
      <div className="rounded-2xl bg-brand-mist p-8 sm:p-10">
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-brand-deep">
          WhatsApp should open with your message
        </h2>
        <p className="mt-3 text-sm text-ink-soft">
          The text is filled in. Press send there. If WhatsApp does not open,{' '}
          <a
            className="font-medium text-brand underline"
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            message us on WhatsApp
          </a>
          .
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl bg-white p-8 shadow-[0_16px_40px_rgba(7,87,91,0.12)] sm:p-10"
    >
      <div className="grid gap-5">
        <Field label="Name" name="name" required autoComplete="name" />
        <Field label="Email" name="email" type="email" required autoComplete="email" />
        <Field label="Property / company" name="property" autoComplete="organization" />
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">Message</span>
          <textarea
            name="message"
            required
            rows={5}
            className="focus-ring mt-2 w-full resize-y rounded-2xl bg-chalk px-4 py-3 text-sm text-ink outline-none ring-1 ring-transparent transition placeholder:text-ink-soft/50 focus:bg-white focus:ring-brand/30"
            placeholder="How many rooms, what you run today, what you want to try…"
          />
        </label>
      </div>
      <button
        type="submit"
          className="focus-ring mt-8 inline-flex w-full items-center justify-center rounded-2xl bg-brand px-5 py-3.5 text-sm font-semibold !text-white shadow-[0_10px_28px_rgba(7,87,91,0.22)] transition hover:bg-brand-deep active:translate-y-px sm:w-auto"
      >
        Continue on WhatsApp
      </button>
    </form>
  )
}

function Field({
  label,
  name,
  type = 'text',
  required,
  autoComplete,
}: {
  label: string
  name: string
  type?: string
  required?: boolean
  autoComplete?: string
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="focus-ring mt-2 w-full rounded-2xl bg-chalk px-4 py-3 text-sm text-ink outline-none ring-1 ring-transparent transition placeholder:text-ink-soft/50 focus:bg-white focus:ring-brand/30"
      />
    </label>
  )
}
