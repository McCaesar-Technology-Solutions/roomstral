export const site = {
  /** Logo / compact chrome — lowercase per identity book */
  name: 'roomtral',
  /** Running text — title case */
  displayName: 'Roomtral',
  tagline: 'Every stay. Simply managed.',
  descriptor: 'Hotel & Apartment Management Software',
  endorsement: 'A product of McCaesar Technology Solutions.',
  description:
    'Roomtral is hotel and apartment management software for property owners, managers, reception teams and finance staff — reservations, guests, rooms, billing and reporting in one place.',
  demoUrl:
    process.env.NEXT_PUBLIC_DEMO_URL?.trim() || 'https://roomstral-demo.vercel.app/?fresh=1',
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || 'info@mccaesartechnology.com',
  phones: [
    { label: '+233 59 290 2976', href: 'tel:+233592902976' },
    { label: '+233 50 087 0961', href: 'tel:+233500870961' },
  ],
  address: 'GJ 45 Star Avenue Opposite Ga North Municipal Hospital, Achimota, Greater Accra',
  addressHref: 'https://www.mccaesartechnology.com/#',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP?.trim() || '',
  logoSrc: '/logo.png',
  colors: {
    brand: '#07575B',
    offWhite: '#F7F9F8',
    charcoal: '#202B2D',
    mint: '#E5F3EF',
  },
} as const

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/features', label: 'Features' },
  { href: '/contact', label: 'Contact' },
] as const
