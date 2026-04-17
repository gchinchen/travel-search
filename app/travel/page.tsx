import Link from 'next/link'
import prisma from '@/lib/prisma'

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
    return { items: [], total: 0, page, limit }
  }
}

export default async function TravelPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; region?: string }>
}) {
  const params = await searchParams
  const page = parseInt(params.page || '1', 10)
  
  const { items, total, limit } = await getTravelPlanList(page)

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">✈️ 旅行プラン</h1>

      <div className="bg-white rounded-lg p-4 mb-6 shadow-sm">
        <div className="flex flex-wrap gap-4">
          <select className="border border-gray-300 rounded px-3 py-2 text-sm">
            <option value="">すべての地域</option>
            <option value="北海道">北海道</option>
            <option value="東北">東北</option>
            <option value="関東">関東</option>
            <option value="中部">中部</option>
            <option value="関西">関西</option>
            <option value="中国">中国</option>
            <option value="四国">四国</option>
            <option value="九州">九州</option>
          </select>
          <select className="border border-gray-300 rounded px-3 py-2 text-sm">
            <option value="">すべての日数</option>
            <option value="1">1日</option>
            <option value="3">2-3日</option>
            <option value="5">4-5日</option>
            <option value="7">1週間以上</option>
          </select>
          <select className="border border-gray-300 rounded px-3 py-2 text-sm">
            <option value="">すべての予算</option>
            <option value="3万">3万円以下</option>
            <option value="5万">5万円以下</option>
            <option value="10万">10万円以下</option>
            <option value="10万以上">10万円以上</option>
          </select>
        </div>
      </div>

      {items.length > 0 ? (
        <>
          <div className="space-y-4">
            {items.map((item) => (
              <Link
                key={item.id}
                href={`/travel/${item.id}`}
                className="block bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
              >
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
                {item.season && item.season.length > 0 && (
                  <div className="flex gap-1 mt-2">
                    {item.season.map((s) => (
                      <span key={s} className="text-xs text-gray-400">
                        {s}
                      </span>
                    ))}
                  </div>
                )}
              </Link>
            ))}
          </div>

          {total > limit && (
            <div className="flex justify-center gap-2 mt-6">
              {page > 1 && (
                <Link
                  href={`/travel?page=${page - 1}`}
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
                  href={`/travel?page=${page + 1}`}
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
          <p>旅行プランがありません</p>
          <p className="text-sm mt-2">データ収集中...</p>
        </div>
      )}
    </div>
  )
}