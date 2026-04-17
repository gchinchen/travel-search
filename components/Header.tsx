'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'

export default function Header({ locale }: { locale: string }) {
  const pathname = usePathname()
  const router = useRouter()

  const locales = [
    { code: 'ja', label: '日本語' },
    { code: 'zh', label: '中文' },
    { code: 'en', label: 'English' },
  ]

  const switchLocale = (newLocale: string) => {
    const segments = pathname.split('/')
    segments[1] = newLocale
    router.push(segments.join('/'))
  }

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href={`/${locale}`} className="text-xl font-bold text-blue-600">
          Japan Info
        </Link>
        <div className="flex gap-2">
          <select
            value={locale}
            onChange={(e) => switchLocale(e.target.value)}
            className="text-sm border border-gray-300 rounded px-2 py-1"
          >
            {locales.map((loc) => (
              <option key={loc.code} value={loc.code}>
                {loc.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  )
}