'use client'

import Link from 'next/link'
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react'
import { site } from '@/lib/site'

const DemoRequestContext = createContext<(() => void) | null>(null)

export function DemoRequestProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('request') === '1') setOpen(true)
  }, [])

  return (
    <DemoRequestContext.Provider value={() => setOpen(true)}>
      {children}
      <DemoRequestDialog open={open} onClose={() => setOpen(false)} />
    </DemoRequestContext.Provider>
  )
}

export function DemoCta({
  className = '',
  variant = 'primary',
  label = 'Request a demo',
  onOpen,
}: {
  className?: string
  variant?: 'primary' | 'ghost' | 'dark' | 'inverse'
  label?: string
  onOpen?: () => void
}) {
  const openRequest = useContext(DemoRequestContext)
  const base =
    'focus-ring inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold tracking-wide transition duration-200 active:translate-y-px'

  const styles =
    variant === 'primary'
      ? 'bg-brand !text-white shadow-[0_10px_28px_rgba(7,87,91,0.22)] hover:bg-brand-deep'
      : variant === 'dark'
        ? 'bg-ink !text-white hover:bg-ink/90'
        : variant === 'inverse'
          ? 'bg-paper !text-brand shadow-[0_10px_28px_rgba(5,30,32,0.28)] hover:bg-white'
          : 'bg-white/10 !text-white ring-1 ring-white/25 hover:bg-white/15'

  return (
    <button
      type="button"
      className={`${base} ${styles} ${className}`.trim()}
      onClick={() => {
        onOpen?.()
        openRequest?.()
      }}
    >
      {label}
      <span aria-hidden className="text-base leading-none">
        →
      </span>
    </button>
  )
}

function DemoRequestDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') || '').trim()
    const company = String(data.get('company') || '').trim()
    const email = String(data.get('email') || '').trim()
    const phone = String(data.get('phone') || '').trim()
    const message = String(data.get('message') || '').trim()
    const text = encodeURIComponent(
      [
        'Roomtral demo request',
        `Name: ${name}`,
        `Company: ${company}`,
        `Business email: ${email}`,
        `Telephone: ${phone}`,
        'Agreed to the MSA Schedule and Privacy Policy: yes',
        '',
        message || '(No message)',
      ].join('\n'),
    )
    window.open(`https://wa.me/${site.whatsapp}?text=${text}`, '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="fixed inset-0 z-50 m-auto h-fit w-[min(100%-1.5rem,32rem)] max-h-[min(92dvh,44rem)] overflow-y-auto rounded-3xl border-none bg-paper p-0 text-ink shadow-[0_24px_60px_rgba(5,30,32,0.28)] backdrop:bg-[rgba(5,30,32,0.45)]"
      onClose={() => {
        setSent(false)
        onClose()
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current?.close()
      }}
    >
      <div className="px-5 py-6 sm:px-7 sm:py-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id={titleId} className="text-2xl font-semibold tracking-tight text-ink">
              Let&apos;s get you set up
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Enter your details below. One of our team will be in touch to get you started.
            </p>
          </div>
          <button
            type="button"
            className="focus-ring inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-2xl text-ink-soft hover:bg-white hover:text-ink"
            aria-label="Close"
            onClick={() => dialogRef.current?.close()}
          >
            <span aria-hidden className="text-xl leading-none">
              ×
            </span>
          </button>
        </div>

        {sent ? (
          <p className="mt-6 rounded-2xl bg-brand-mist px-4 py-4 text-sm leading-relaxed text-brand-deep">
            WhatsApp should open with this request ready to send. If it does not,{' '}
            <a
              className="font-semibold underline"
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              message us on WhatsApp
            </a>
            .
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
            <Field label="Name" name="name" required autoComplete="name" />
            <Field label="Company Name" name="company" required autoComplete="organization" />
            <Field label="Business Email" name="email" type="email" required autoComplete="email" />
            <Field label="Telephone Number" name="phone" type="tel" required autoComplete="tel" />
            <label className="block">
              <span className="text-sm font-medium text-ink">Message</span>
              <textarea
                name="message"
                rows={4}
                className="focus-ring mt-1.5 w-full resize-y rounded-2xl bg-white px-4 py-3 text-sm text-ink outline-none placeholder:text-ink-soft/50"
                placeholder="Tell us about the property"
              />
            </label>
            <label className="flex items-start gap-3 text-sm leading-relaxed text-ink">
              <input name="agree" type="checkbox" required className="mt-1 h-4 w-4 accent-brand" />
              <span>
                I agree to the{' '}
                <Link href="/legal/msa" className="font-semibold text-brand underline" target="_blank">
                  MSA Schedule
                </Link>{' '}
                and{' '}
                <Link
                  href="/legal/privacy"
                  className="font-semibold text-brand underline"
                  target="_blank"
                >
                  Privacy Policy
                </Link>
              </span>
            </label>
            <button
              type="submit"
              className="focus-ring mt-1 inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-2xl bg-brand px-5 py-3 text-sm font-semibold !text-white shadow-[0_10px_28px_rgba(7,87,91,0.22)] transition hover:bg-brand-deep"
            >
              Continue on WhatsApp
            </button>
          </form>
        )}
      </div>
    </dialog>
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
      <span className="text-sm font-medium text-ink">
        {label}
        {required ? (
          <>
            {' '}
            <span aria-hidden>*</span>
          </>
        ) : null}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="focus-ring mt-1.5 w-full rounded-2xl bg-white px-4 py-3 text-sm text-ink outline-none"
      />
    </label>
  )
}
