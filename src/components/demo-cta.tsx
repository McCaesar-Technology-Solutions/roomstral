import Link from 'next/link'
import { site } from '@/lib/site'

export function DemoCta({
  className = '',
  variant = 'primary',
  label = 'Try the demo',
}: {
  className?: string
  variant?: 'primary' | 'ghost' | 'dark'
  label?: string
}) {
  const base =
    'focus-ring inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold tracking-wide transition duration-200'

  const styles =
    variant === 'primary'
      ? 'bg-brand text-white shadow-[0_10px_28px_rgba(32,80,88,0.28)] hover:bg-brand-deep hover:-translate-y-0.5'
      : variant === 'dark'
        ? 'bg-ink text-white hover:bg-ink/90'
        : 'bg-white/10 text-white ring-1 ring-white/25 hover:bg-white/15'

  return (
    <a
      href={site.demoUrl}
      className={`${base} ${styles} ${className}`.trim()}
      rel="noopener noreferrer"
    >
      {label}
      <span aria-hidden className="text-base leading-none">
        →
      </span>
    </a>
  )
}

export function TextLink({
  href,
  children,
  className = '',
}: {
  href: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <Link href={href} className={`focus-ring ${className}`.trim()}>
      {children}
    </Link>
  )
}
