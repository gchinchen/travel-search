'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { HomeIcon, AcademicCapIcon, GlobeAltIcon, ChartBarIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline'

export default function BottomNav() {
  const pathname = usePathname()
  const locale = pathname.split('/')[1] || 'ja'

  const navItems = [
    { href: `/${locale}/`, label: 'Home', icon: HomeIcon },
    { href: `/${locale}/study`, label: 'Study', icon: AcademicCapIcon },
    { href: `/${locale}/travel`, label: 'Travel', icon: GlobeAltIcon },
    { href: `/${locale}/analytics`, label: 'Analytics', icon: ChartBarIcon },
    { href: `/${locale}/search`, label: 'Search', icon: MagnifyingGlassIcon },
  ]

  const labels: Record<string, Record<string, string>> = {
    ja: { Home: 'ホーム', Study: '留学', Travel: '旅行', Analytics: '分析', Search: '検索' },
    zh: { Home: '首页', Study: '留学', Travel: '旅行', Analytics: '分析', Search: '搜索' },
    en: { Home: 'Home', Study: 'Study', Travel: 'Travel', Analytics: 'Analytics', Search: 'Search' },
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 md:hidden z-50">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== `/${locale}/` && pathname.startsWith(item.href))
          const labelKey = Object.keys(labels[locale]).find(k => navItems.find(n => n.label === k)) || 'Home'
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center flex-1 h-full ${
                isActive ? 'text-blue-600' : 'text-gray-500'
              }`}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-xs mt-1">{labels[locale][item.label] || item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}