import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import prisma from '@/lib/prisma'
import { setRequestLocale } from 'next-intl/server'
import { studyPrograms, travelPlans } from '@/lib/data'

export function generateStaticParams() {
  return [{ locale: 'ja' }, { locale: 'zh' }, { locale: 'en' }]
}

async function getStudyAbroadList() {
  try {
    return await prisma.studyAbroad.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
    })
  } catch {
    return studyPrograms.slice(0, 5).map(p => ({
      id: p.id,
      schoolName: p.schoolName,
      programName: p.programName,
      location: p.location,
      duration: p.duration,
      tuition: p.tuition,
      livingCost: p.livingCost,
      language: p.language,
      requirements: p.requirements,
      description: p.description,
      imageUrl: p.imageUrl,
      sourceUrl: p.sourceUrl,
      sourceSite: '',
      scrapedAt: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }))
  }
}

async function getTravelPlanList() {
  try {
    return await prisma.travelPlan.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
    })
  } catch {
    return travelPlans.slice(0, 5).map(p => ({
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
  }
}

export default async function Home({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  
  const [studyAbroadList, travelPlanList] = await Promise.all([
    getStudyAbroadList(),
    getTravelPlanList(),
  ])

  const t = await getTranslations('home')

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <section className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {t('welcome')}
        </h1>
        <p className="text-gray-600">
          {t('description')}
        </p>
      </section>

      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            🎓 {t('studyRanking')}
          </h2>
          <Link href={`/${locale}/study`} className="text-sm text-blue-600 hover:underline">
            {t('viewAll')} →
          </Link>
        </div>
        
        {studyAbroadList.length > 0 ? (
          <div className="space-y-3">
            {studyAbroadList.map((item, index) => (
              <Link
                key={item.id}
                href={`/${locale}/study/${item.id}`}
                className="block bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-3">
                  {item.imageUrl && (
                    <img 
                      src={item.imageUrl} 
                      alt={item.schoolName}
                      className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-2">
                      <span className="text-lg font-bold text-blue-600 flex-shrink-0">
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="font-medium text-gray-900 truncate">{item.schoolName}</h3>
                        <p className="text-sm text-gray-600 truncate">{item.programName}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {item.location} · {item.duration}
                          {item.tuition && ` · ¥${item.tuition.toLocaleString()}`}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg p-8 text-center text-gray-500">
            <p>留学情報がありません</p>
          </div>
        )}
      </section>

      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            ✈️ {t('travelRanking')}
          </h2>
          <Link href={`/${locale}/travel`} className="text-sm text-blue-600 hover:underline">
            {t('viewAll')} →
          </Link>
        </div>
        
        {travelPlanList.length > 0 ? (
          <div className="space-y-3">
            {travelPlanList.map((item, index) => (
              <Link
                key={item.id}
                href={`/${locale}/travel/${item.id}`}
                className="block bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-3">
                  {item.imageUrl && (
                    <img 
                      src={item.imageUrl} 
                      alt={item.title}
                      className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-2">
                      <span className="text-lg font-bold text-green-600 flex-shrink-0">
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="font-medium text-gray-900 truncate">{item.title}</h3>
                        <p className="text-sm text-gray-600 truncate">{item.prefecture}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {item.duration}日間
                          {item.budget && ` · ¥${item.budget.toLocaleString()}`}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg p-8 text-center text-gray-500">
            <p>旅行プランがありません</p>
          </div>
        )}
      </section>

      <section>
        <div className="grid grid-cols-2 gap-4">
          <Link
            href={`/${locale}/analytics`}
            className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg p-4 text-center"
          >
            <div className="font-semibold">📊 {t('quickLinks.analytics')}</div>
            <div className="text-xs opacity-80 mt-1">{t('quickLinks.analyticsDesc')}</div>
          </Link>
          <Link
            href={`/${locale}/search`}
            className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg p-4 text-center"
          >
            <div className="font-semibold">🔍 {t('quickLinks.search')}</div>
            <div className="text-xs opacity-80 mt-1">{t('quickLinks.searchDesc')}</div>
          </Link>
        </div>
      </section>
    </div>
  )
}