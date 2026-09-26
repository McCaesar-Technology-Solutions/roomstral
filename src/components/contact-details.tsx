import { site } from '@/lib/site'

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path
        d="M8.5 4.5h2l1.2 3.2-1.6 1a11 11 0 0 0 5.2 5.2l1-1.6 3.2 1.2v2A2 2 0 0 1 17.5 17 13 13 0 0 1 7 6.5a2 2 0 0 1 1.5-2Z"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="M4 7l8 6 8-6" strokeLinejoin="round" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" strokeLinejoin="round" />
      <circle cx="12" cy="11" r="2" />
    </svg>
  )
}

export function ContactDetails({
  tone = 'light',
  layout = 'row',
}: {
  tone?: 'light' | 'on-brand'
  layout?: 'row' | 'stack'
}) {
  const onBrand = tone === 'on-brand'
  const iconClass = onBrand
    ? 'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white'
    : 'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-mist text-brand'
  const linkClass = onBrand
    ? 'focus-ring on-brand font-medium text-white/90 hover:text-white'
    : 'focus-ring font-medium text-brand hover:text-brand-deep'
  const listClass =
    layout === 'row' ? 'grid gap-3 md:grid-cols-3' : 'flex flex-col gap-5'

  return (
    <ul className={listClass}>
      <li className="flex items-start gap-3">
        <span className={iconClass}>
          <PhoneIcon />
        </span>
        <span className="min-w-0 pt-0.5 text-sm leading-relaxed">
          <a className={linkClass} href={site.phones[0].href}>
            {site.phones[0].label}
          </a>
          <span className={onBrand ? 'text-white/50' : 'text-ink-soft'}> / </span>
          <a className={linkClass} href={site.phones[1].href}>
            {site.phones[1].label}
          </a>
        </span>
      </li>
      <li className="flex items-start gap-3">
        <span className={iconClass}>
          <MailIcon />
        </span>
        <a className={`${linkClass} min-w-0 break-all pt-2 text-sm`} href={`mailto:${site.contactEmail}`}>
          {site.contactEmail}
        </a>
      </li>
      <li className="flex items-start gap-3">
        <span className={iconClass}>
          <PinIcon />
        </span>
        <a
          className={`${linkClass} min-w-0 pt-0.5 text-sm leading-relaxed`}
          href={site.addressHref}
        >
          {site.address}
        </a>
      </li>
    </ul>
  )
}
