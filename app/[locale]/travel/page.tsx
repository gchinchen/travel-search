import Link from 'next/link'
import prisma from '@/lib/prisma'
import { setRequestLocale } from 'next-intl/server'
import { getTranslations } from 'next-intl/server'
import { travelPlans } from '@/lib/data'

export function generateStaticParams() {
  return [{ locale: 'ja' }, { locale: 'zh' }, { locale: 'en' }]
}

async function getTravelPlanList(page: number = 1, limit: number = 20) {
  try {
    const skip = (page - 1) * limit
    const [items, total] = await Promise.all([
      prisma.travelPlan.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.travelPlan.count(),
    ])
    return { items, total, page, limit }
  } catch {
    const start = (page - 1) * limit
    const items = travelPlans.slice(start, start + limit).map(p => ({
      id: p.id,
      title: p.title,
      region: p.region,
      prefecture: p.prefecture,
      duration: p.duration,
      season: p.season,
      budget: p.budget,
      highlights: p.highlights,
      description: p.description,
      imageUrl: p.imageUrl,
      sourceUrl: p.sourceUrl,
      sourceSite: '',
      scrapedAt: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }))
    return { items, total: travelPlans.length, page, limit }
  }
}

export default async function TravelPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ page?: string; region?: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  
  const page = parseInt((await searchParams).page || '1', 10)
  const { items, total, limit } = await getTravelPlanList(page)
  const t = await getTranslations('travel')

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">✈️ {t('title')}</h1>

      <div className="bg-white rounded-lg p-4 mb-6 shadow-sm">
        <div className="flex flex-wrap gap-4">
          <select className="border border-gray-300 rounded px-3 py-2 text-sm">
            <option value="">{t('filters.allRegions')}</option>
            <option value="北海道">{t('filters.hokkaido')}</option>
            <option value="東北">{t('filters.tohoku')}</option>
            <option value="関東">{t('filters.kanto')}</option>
            <option value="中部">{t('filters.chubu')}</option>
            <option value="関西">{t('filters.kansai')}</option>
            <option value="中国">{t('filters.chugoku')}</option>
            <option value="四国">{t('filters.shikoku')}</option>
            <option value="九州">{t('filters.kyushu')}</option>
          </select>
          <select className="border border-gray-300 rounded px-3 py-2 text-sm">
            <option value="">{t('filters.allDays')}</option>
            <option value="1">{t('filters.day1')}</option>
            <option value="3">{t('filters.days2to3')}</option>
            <option value="5">{t('filters.days4to5')}</option>
            <option value="7">{t('filters.weekPlus')}</option>
          </select>
          <select className="border border-gray-300 rounded px-3 py-2 text-sm">
            <option value="">{t('filters.allBudget')}</option>
          </select>
        </div>
      </div>

      {items.length > 0 ? (
        <>
          <div className="space-y-4">
            {items.map((item) => (
              <Link
                key={item.id}
                href={`/${locale}/travel/${item.id}`}
                className="block bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex gap-4">
                  {item.imageUrl && (
                    <img 
                      src={item.imageUrl} 
                      alt={item.title}
                      className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                    />
                  )}
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{item.prefecture}</p>
                    <div className="flex flex-wrap gap-2 mt-2 text-xs text-gray-500">
                      <span className="bg-gray-100 px-2 py-1 rounded">{item.duration}日間</span>
                      {item.budget && (
                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded">
                          ¥{item.budget.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {total > limit && (
            <div className="flex justify-center gap-2 mt-6">
              {page > 1 && (
                <Link
                  href={`/${locale}/travel?page=${page - 1}`}
                  className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
                >
                  前へ
                </Link>
              )}
              <span className="px-4 py-2 text-gray-600">
                {page} / {Math.ceil(total / limit)}
              </span>
              {page < Math.ceil(total / limit) && (
                <Link
                  href={`/${locale}/travel?page=${page + 1}`}
                  className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
                >
                  次へ
                </Link>
              )}
            </div>
          )}
        </>
      ) : (
        <div className="bg-white rounded-lg p-8 text-center text-gray-500">
          <p>{t('noData')}</p>
        </div>
      )}
    </div>
  )
}