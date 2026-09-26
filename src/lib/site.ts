export const site = {
  name: 'Roomstral',
  tagline: 'Property management that stays out of the way',
  description:
    'Roomstral helps hospitality operators run front desk, billing, staff, and guest stays in one place — without the chaos of spreadsheets and chat threads.',
  demoUrl: process.env.NEXT_PUBLIC_DEMO_URL?.trim() || 'http://localhost:3001',
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || 'hello@roomstral.com',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP?.trim() || '',
} as const

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/features', label: 'Features' },
  { href: '/contact', label: 'Contact' },
] as const
