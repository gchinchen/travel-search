import prisma from '@/lib/prisma'
import { setRequestLocale } from 'next-intl/server'
import { getTranslations } from 'next-intl/server'

export function generateStaticParams() {
  return [{ locale: 'ja' }, { locale: 'zh' }, { locale: 'en' }]
}

async function getAnalyticsData() {
  try {
    const [studyCountByLocation, travelCountByRegion, avgTuitionByLocation, avgBudgetByRegion] = await Promise.all([
      prisma.studyAbroad.groupBy({
        by: ['location'],
        _count: { id: true },
        orderBy: { _count: { id: 'desc' } },
        take: 10,
      }),
      prisma.travelPlan.groupBy({
        by: ['region'],
        _count: { id: true },
        orderBy: { _count: { id: 'desc' } },
        take: 10,
      }),
      prisma.studyAbroad.groupBy({
        by: ['location'],
        _avg: { tuition: true },
        where: { tuition: { not: null } },
      }),
      prisma.travelPlan.groupBy({
        by: ['region'],
        _avg: { budget: true },
        where: { budget: { not: null } },
      }),
    ])

    return {
      studyCountByLocation,
      travelCountByRegion,
      avgTuitionByLocation,
      avgBudgetByRegion,
    }
  } catch {
    return {
      studyCountByLocation: [],
      travelCountByRegion: [],
      avgTuitionByLocation: [],
      avgBudgetByRegion: [],
    }
  }
}

export default async function AnalyticsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  
  const data = await getAnalyticsData()
  const t = await getTranslations('analytics')

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">📊 {t('title')}</h1>

      <div className="space-y-6">
        <div className="bg-white rounded-lg p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            {t('studyRanking')}
          </h2>
          {data.studyCountByLocation.length > 0 ? (
            <div className="space-y-2">
              {data.studyCountByLocation.map((item, index) => (
                <div key={item.location} className="flex items-center gap-3">
                  <span className="text-sm font-bold text-blue-600 w-6">
                    {index + 1}
                  </span>
                  <div className="flex-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-700">{item.location}</span>
                      <span className="text-gray-500">{item._count.id}件</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded mt-1 overflow-hidden">
                      <div
                        className="h-full bg-blue-500 rounded"
                        style={{
                          width: `${(item._count.id / data.studyCountByLocation[0]._count.id) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">{t('noData')}</p>
          )}
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            {t('travelRanking')}
          </h2>
          {data.travelCountByRegion.length > 0 ? (
            <div className="space-y-2">
              {data.travelCountByRegion.map((item, index) => (
                <div key={item.region} className="flex items-center gap-3">
                  <span className="text-sm font-bold text-green-600 w-6">
                    {index + 1}
                  </span>
                  <div className="flex-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-700">{item.region}</span>
                      <span className="text-gray-500">{item._count.id}件</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded mt-1 overflow-hidden">
                      <div
                        className="h-full bg-green-500 rounded"
                        style={{
                          width: `${(item._count.id / data.travelCountByRegion[0]._count.id) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">{t('noData')}</p>
          )}
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            {t('tuitionCompare')}
          </h2>
          {data.avgTuitionByLocation.length > 0 ? (
            <div className="space-y-2">
              {data.avgTuitionByLocation
                .filter((item) => item._avg.tuition !== null)
                .map((item) => (
                  <div key={item.location} className="flex items-center gap-3">
                    <span className="text-sm text-gray-700 w-20">{item.location}</span>
                    <div className="flex-1">
                      <div className="h-2 bg-gray-100 rounded overflow-hidden">
                        <div
                          className="h-full bg-purple-500 rounded"
                          style={{
                            width: `${((item._avg.tuition || 0) / (data.avgTuitionByLocation[0]._avg.tuition || 1)) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                    <span className="text-sm text-gray-600 w-24 text-right">
                      ¥{Math.round(item._avg.tuition || 0).toLocaleString()}
                    </span>
                  </div>
                ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">{t('noData')}</p>
          )}
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            {t('budgetCompare')}
          </h2>
          {data.avgBudgetByRegion.length > 0 ? (
            <div className="space-y-2">
              {data.avgBudgetByRegion
                .filter((item) => item._avg.budget !== null)
                .map((item) => (
                  <div key={item.region} className="flex items-center gap-3">
                    <span className="text-sm text-gray-700 w-20">{item.region}</span>
                    <div className="flex-1">
                      <div className="h-2 bg-gray-100 rounded overflow-hidden">
                        <div
                          className="h-full bg-orange-500 rounded"
                          style={{
                            width: `${((item._avg.budget || 0) / (data.avgBudgetByRegion[0]._avg.budget || 1)) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                    <span className="text-sm text-gray-600 w-24 text-right">
                      ¥{Math.round(item._avg.budget || 0).toLocaleString()}
                    </span>
                  </div>
                ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">{t('noData')}</p>
          )}
        </div>
      </div>
    </div>
  )
}