import Link from 'next/link'
import prisma from '@/lib/prisma'

async function getStudyAbroadList() {
  try {
    return await prisma.studyAbroad.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
    })
  } catch {
    return []
  }
}

async function getTravelPlanList() {
  try {
    return await prisma.travelPlan.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
    })
  } catch {
    return []
  }
}

export default async function Home() {
  const [studyAbroadList, travelPlanList] = await Promise.all([
    getStudyAbroadList(),
    getTravelPlanList(),
  ])

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Welcome Section */}
      <section className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          日本留学・旅行情報へようこそ
        </h1>
        <p className="text-gray-600">
          ネット上から集めた留学・旅行情報を比較・分析できます
        </p>
      </section>

      {/* Study Abroad Ranking */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            🎓 人気留学ランキング
          </h2>
          <Link href="/study" className="text-sm text-blue-600 hover:underline">
            更多 →
          </Link>
        </div>
        
        {studyAbroadList.length > 0 ? (
          <div className="space-y-3">
            {studyAbroadList.map((item, index) => (
              <Link
                key={item.id}
                href={`/study/${item.id}`}
                className="block bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-3">
                  <span className="text-lg font-bold text-blue-600">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-medium text-gray-900">{item.schoolName}</h3>
                    <p className="text-sm text-gray-600">{item.programName}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {item.location} · {item.duration}
                      {item.tuition && ` · ¥${item.tuition.toLocaleString()}`}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg p-8 text-center text-gray-500">
            <p>まだ留学情報がありません</p>
            <p className="text-sm mt-2">データ収集中...</p>
          </div>
        )}
      </section>

      {/* Travel Plan Ranking */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            ✈️ 人気旅行プラン
          </h2>
          <Link href="/travel" className="text-sm text-blue-600 hover:underline">
            更多 →
          </Link>
        </div>
        
        {travelPlanList.length > 0 ? (
          <div className="space-y-3">
            {travelPlanList.map((item, index) => (
              <Link
                key={item.id}
                href={`/travel/${item.id}`}
                className="block bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-3">
                  <span className="text-lg font-bold text-green-600">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-medium text-gray-900">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.prefecture}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {item.duration}日間
                      {item.budget && ` · ¥${item.budget.toLocaleString()}`}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg p-8 text-center text-gray-500">
            <p>まだ旅行プランがありません</p>
            <p className="text-sm mt-2">データ収集中...</p>
          </div>
        )}
      </section>

      {/* Quick Links */}
      <section>
        <div className="grid grid-cols-2 gap-4">
          <Link
            href="/analytics"
            className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg p-4 text-center"
          >
            <div className="font-semibold">📊 分析を見る</div>
            <div className="text-xs opacity-80 mt-1">費用・地域・時期比較</div>
          </Link>
          <Link
            href="/search"
            className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg p-4 text-center"
          >
            <div className="font-semibold">🔍 検索する</div>
            <div className="text-xs opacity-80 mt-1">条件で絞り込み</div>
          </Link>
        </div>
      </section>
    </div>
  )
}