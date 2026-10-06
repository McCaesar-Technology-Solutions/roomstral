'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { BrandMark } from '@/components/brand-mark'
import { DemoCta } from '@/components/demo-request'
import { nav } from '@/lib/site'

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const onHome = pathname === '/'
  const onTeal = onHome && !scrolled && !open

  useEffect(() => {
    const onScroll = () => {
      if (pathname === '/') {
        setScrolled(window.scrollY > window.innerHeight - 64)
        return
      }
      setScrolled(window.scrollY > 8)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pathname])

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        onTeal
          ? 'border-b border-transparent bg-brand'
          : 'border-b border-line/70 bg-paper/90 backdrop-blur-md'
      }`}
    >
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <BrandMark
          priority
          className={onTeal ? 'brightness-0 invert' : ''}
          linkClassName={onTeal ? 'on-brand' : ''}
        />

        <nav
          className={`absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full px-2 backdrop-blur-md md:flex ${
            onTeal
              ? 'border border-white/25 bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]'
              : 'border border-white/70 bg-white/55 shadow-[0_8px_24px_rgba(7,87,91,0.08)]'
          }`}
          aria-label="Primary"
        >
          {nav.map((item) => {
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`focus-ring relative inline-flex min-h-11 items-center px-3 text-sm font-medium transition-colors duration-200 ${
                  onTeal ? 'on-brand' : ''
                } ${
                  onTeal
                    ? active
                      ? 'text-white'
                      : 'text-white/80 hover:text-white'
                    : active
                      ? 'text-brand'
                      : 'text-ink-soft hover:text-brand'
                }`}
              >
                {item.label}
                {active ? (
                  <span
                    aria-hidden
                    className={`absolute bottom-1.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full ${
                      onTeal ? 'bg-white' : 'bg-brand'
                    }`}
                  />
                ) : null}
              </Link>
            )
          })}
        </nav>

        <div className="hidden md:block">
          <DemoCta
            variant={onTeal ? 'inverse' : 'primary'}
            className={`min-h-11 ${onTeal ? 'on-brand' : ''}`}
          />
        </div>

        <button
          type="button"
          className={`focus-ring inline-flex min-h-11 min-w-11 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl md:hidden ${
            onTeal ? 'on-brand text-white' : 'text-ink'
          }`}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="block h-0.5 w-5 bg-current" />
          <span className="block h-0.5 w-5 bg-current" />
        </button>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-line bg-paper px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? 'page' : undefined}
                onClick={() => setOpen(false)}
                className={`focus-ring flex min-h-11 items-center rounded-2xl px-3 text-base font-medium transition-colors duration-200 ${
                  pathname === item.href
                    ? 'bg-white text-brand'
                    : 'text-ink hover:bg-white hover:text-brand'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <DemoCta className="mt-2 w-full" onOpen={() => setOpen(false)} />
          </nav>
        </div>
      ) : null}
    </header>
  )
}
