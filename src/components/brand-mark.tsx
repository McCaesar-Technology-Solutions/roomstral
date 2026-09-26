import Image from 'next/image'
import Link from 'next/link'
import { site } from '@/lib/site'

export function BrandMark({
  href = '/',
  className = '',
  linkClassName = '',
  priority = false,
}: {
  href?: string | null
  className?: string
  linkClassName?: string
  priority?: boolean
}) {
  const img = (
    <Image
      src={site.logoSrc}
      alt={site.name}
      width={300}
      height={81}
      priority={priority}
      className={`h-9 w-auto sm:h-10 ${className}`.trim()}
    />
  )

  if (!href) return img

  return (
    <Link href={href} className={`focus-ring inline-flex min-h-11 items-center ${linkClassName}`.trim()}>
      {img}
    </Link>
  )
}
