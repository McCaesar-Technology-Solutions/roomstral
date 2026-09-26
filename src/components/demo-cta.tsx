import Link from 'next/link'
import { site } from '@/lib/site'

function demoEntryUrl() {
  try {
    const url = new URL(site.demoUrl)
    url.searchParams.set('fresh', '1')
    return url.toString()
  } catch {
    return 'https://roomstral-demo.vercel.app/?fresh=1'
  }
}

export function DemoCta({
  className = '',
  variant = 'primary',
  label = 'Try the demo',
}: {
  className?: string
  variant?: 'primary' | 'ghost' | 'dark' | 'inverse'
  label?: string
}) {
  const base =
    'focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold tracking-wide transition duration-200 active:translate-y-px'

  const styles =
    variant === 'primary'
      ? 'bg-brand !text-white shadow-[0_10px_28px_rgba(7,87,91,0.22)] hover:bg-brand-deep'
      : variant === 'dark'
        ? 'bg-ink !text-white hover:bg-ink/90'
        : variant === 'inverse'
          ? 'bg-paper !text-brand shadow-[0_10px_28px_rgba(5,30,32,0.28)] hover:bg-white'
          : 'bg-white/10 !text-white ring-1 ring-white/25 hover:bg-white/15'

  return (
    <a
      href={demoEntryUrl()}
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
