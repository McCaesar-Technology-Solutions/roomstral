import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { site } from '@/lib/site'
import './globals.css'

/** Brand Identity Book §07 — Plus Jakarta Sans for software, web and marketing */
const plusJakarta = Plus_Jakarta_Sans({
  variable: '--font-body',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
})

export const metadata: Metadata = {
  title: {
    default: `${site.displayName} — ${site.tagline}`,
    template: `%s · ${site.displayName}`,
  },
  description: site.description,
  icons: {
    icon: site.logoSrc,
  },
  openGraph: {
    title: site.displayName,
    description: site.description,
    type: 'website',
    images: [{ url: site.logoSrc, alt: site.displayName }],
  },
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-paper font-sans text-ink">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}
