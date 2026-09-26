import type { Metadata } from 'next'
import { Nunito, Plus_Jakarta_Sans } from 'next/font/google'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { site } from '@/lib/site'
import './globals.css'

/** Rounded geometric — matches roomtral wordmark feel */
const brand = Nunito({
  variable: '--font-brand',
  subsets: ['latin'],
  weight: ['700', '800'],
})

const display = Nunito({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['600', '700', '800'],
})

const body = Plus_Jakarta_Sans({
  variable: '--font-body',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  icons: {
    icon: site.logoSrc,
  },
  openGraph: {
    title: site.name,
    description: site.description,
    type: 'website',
    images: [{ url: site.logoSrc, alt: site.name }],
  },
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${brand.variable} ${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}
