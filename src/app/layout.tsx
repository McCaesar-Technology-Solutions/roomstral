import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import { DemoRequestProvider } from '@/components/demo-request'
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
    icon: [
      { url: '/icons/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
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
        <DemoRequestProvider>
        <a
          href="#main"
          className="skip-link focus-ring inline-flex min-h-11 items-center rounded-2xl bg-brand px-4 text-sm font-semibold text-white"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex-1 scroll-mt-20 outline-none">
          {children}
        </main>
        <SiteFooter />
        </DemoRequestProvider>
      </body>
    </html>
  )
}
