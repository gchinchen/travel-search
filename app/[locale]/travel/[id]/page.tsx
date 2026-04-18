import prisma from '@/lib/prisma'
import { setRequestLocale } from 'next-intl/server'
import { getTranslations } from 'next-intl/server'
import Link from 'next/link'
import { notFound } from 'next/navigation'

interface Props {
  params: Promise<{ locale: string; id: string }>
}

export async function generateStaticParams() {
  return [{ locale: 'ja' }, { locale: 'zh' }, { locale: 'en' }]
}

async function getTravelPlan(id: string) {
  try {
    return await prisma.travelPlan.findUnique({
      where: { id },
    })
  } catch {
    return null
  }
}

export default async function TravelDetailPage({ params }: Props) {
  const { locale, id } = await params
  setRequestLocale(locale)
  
  const plan = await getTravelPlan(id)
  if (!plan) {
    notFound()
  }
  
  const t = await getTranslations('travel')

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <Link 
        href={`/${locale}/travel`}
        className="text-blue-600 hover:underline mb-4 inline-block"
      >
        ← {t('title')}に戻る
      </Link>

      {plan.imageUrl && (
        <img 
          src={plan.imageUrl} 
          alt={plan.title}
          className="w-full h-64 object-cover rounded-lg mb-6"
        />
      )}

      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        {plan.title}
      </h1>
      <p className="text-lg text-gray-600 mb-6">{plan.prefecture}</p>

      <div className="bg-white rounded-lg p-6 shadow-sm space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <span className="text-sm text-gray-500">地域</span>
            <p className="font-medium">{plan.region}</p>
          </div>
          <div>
            <span className="text-sm text-gray-500">日程</span>
            <p className="font-medium">{plan.duration}日間</p>
          </div>
          {plan.budget && (
            <div>
              <span className="text-sm text-gray-500">予算</span>
              <p className="font-medium">¥{plan.budget.toLocaleString()}</p>
            </div>
          )}
        </div>

        {plan.season && plan.season.length > 0 && (
          <div>
            <span className="text-sm text-gray-500">おすすめシーズン</span>
            <div className="flex gap-2 mt-1">
              {plan.season.map(season => (
                <span key={season} className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm">
                  {season}
                </span>
              ))}
            </div>
          </div>
        )}

        {plan.highlights && plan.highlights.length > 0 && (
          <div>
            <span className="text-sm text-gray-500">ハイライト</span>
            <div className="flex flex-wrap gap-2 mt-1">
              {plan.highlights.map(h => (
                <span key={h} className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-sm">
                  {h}
                </span>
              ))}
            </div>
          </div>
        )}

        {plan.description && (
          <div>
            <span className="text-sm text-gray-500">説明</span>
            <p className="mt-1">{plan.description}</p>
          </div>
        )}

        {plan.sourceUrl && (
          <div>
            <span className="text-sm text-gray-500">出典</span>
            <a 
              href={plan.sourceUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline block mt-1"
            >
              {plan.sourceSite}
            </a>
          </div>
        )}
      </div>
    </div>
  )
}