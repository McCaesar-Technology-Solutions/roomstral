export const site = {
  name: 'roomtral',
  displayName: 'roomtral',
  tagline: 'Every stay. Simply managed.',
  description:
    'roomtral helps hospitality operators run front desk, billing, staff, and guest stays in one place — without the chaos of spreadsheets and chat threads.',
  demoUrl: process.env.NEXT_PUBLIC_DEMO_URL?.trim() || 'https://roomstral-demo.vercel.app',
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || 'hello@roomtral.com',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP?.trim() || '',
  logoSrc: '/logo.png',
} as const

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/features', label: 'Features' },
  { href: '/contact', label: 'Contact' },
] as const
