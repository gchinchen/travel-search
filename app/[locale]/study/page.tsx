import Link from 'next/link'
import prisma from '@/lib/prisma'
import { setRequestLocale } from 'next-intl/server'
import { getTranslations } from 'next-intl/server'
import { studyPrograms } from '@/lib/data'

export function generateStaticParams() {
  return [{ locale: 'ja' }, { locale: 'zh' }, { locale: 'en' }]
}

async function getStudyAbroadList(page: number = 1, limit: number = 20) {
  try {
    const skip = (page - 1) * limit
    const [items, total] = await Promise.all([
      prisma.studyAbroad.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.studyAbroad.count(),
    ])
    return { items, total, page, limit }
  } catch {
    const start = (page - 1) * limit
    const items = studyPrograms.slice(start, start + limit).map(p => ({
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
    return { items, total: studyPrograms.length, page, limit }
  }
}

export default async function StudyPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ page?: string; location?: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  
  const page = parseInt((await searchParams).page || '1', 10)
  const { items, total, limit } = await getStudyAbroadList(page)
  const t = await getTranslations('study')

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">🎓 {t('title')}</h1>

      <div className="bg-white rounded-lg p-4 mb-6 shadow-sm">
        <div className="flex flex-wrap gap-4">
          <select className="border border-gray-300 rounded px-3 py-2 text-sm">
            <option value="">{t('filters.allRegions')}</option>
            <option value="東京">{t('filters.tokyo')}</option>
            <option value="大阪">{t('filters.osaka')}</option>
            <option value="京都">{t('filters.kyoto')}</option>
            <option value="名古屋">{t('filters.nagoya')}</option>
            <option value="福岡">{t('filters.fukuoka')}</option>
          </select>
          <select className="border border-gray-300 rounded px-3 py-2 text-sm">
            <option value="">{t('filters.allDuration')}</option>
            <option value="3ヶ月">{t('filters.under3months')}</option>
            <option value="6ヶ月">{t('filters.under6months')}</option>
            <option value="1年">{t('filters.under1year')}</option>
          </select>
          <select className="border border-gray-300 rounded px-3 py-2 text-sm">
            <option value="">{t('filters.allBudget')}</option>
            <option value="50">{t('filters.under50')}</option>
            <option value="100">{t('filters.under100')}</option>
            <option value="150">{t('filters.under150')}</option>
          </select>
        </div>
      </div>

      {items.length > 0 ? (
        <>
          <div className="space-y-4">
            {items.map((item) => (
              <Link
                key={item.id}
                href={`/${locale}/study/${item.id}`}
                className="block bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex gap-4">
                  {item.imageUrl && (
                    <img 
                      src={item.imageUrl} 
                      alt={item.schoolName}
                      className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                    />
                  )}
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{item.schoolName}</h3>
                    <p className="text-sm text-gray-600 mt-1">{item.programName}</p>
                    <div className="flex flex-wrap gap-2 mt-2 text-xs text-gray-500">
                      <span className="bg-gray-100 px-2 py-1 rounded">{item.location}</span>
                      <span className="bg-gray-100 px-2 py-1 rounded">{item.duration}</span>
                      {item.tuition && (
                        <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded">
                          ¥{item.tuition.toLocaleString()}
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
                  href={`/${locale}/study?page=${page - 1}`}
                  className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
                >
                  {t('pagination.prev')}
                </Link>
              )}
              <span className="px-4 py-2 text-gray-600">
                {page} / {Math.ceil(total / limit)}
              </span>
              {page < Math.ceil(total / limit) && (
                <Link
                  href={`/${locale}/study?page=${page + 1}`}
                  className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
                >
                  {t('pagination.next')}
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