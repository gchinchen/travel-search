import Link from 'next/link'
import prisma from '@/lib/prisma'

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
    return { items: [], total: 0, page, limit }
  }
}

export default async function StudyPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; location?: string }>
}) {
  const params = await searchParams
  const page = parseInt(params.page || '1', 10)
  const location = params.location || ''
  
  const { items, total, limit } = await getStudyAbroadList(page)

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">🎓 留学情報</h1>

      {/* Filters */}
      <div className="bg-white rounded-lg p-4 mb-6 shadow-sm">
        <div className="flex flex-wrap gap-4">
          <select className="border border-gray-300 rounded px-3 py-2 text-sm">
            <option value="">すべての地域</option>
            <option value="東京">東京</option>
            <option value="大阪">大阪</option>
            <option value="京都">京都</option>
            <option value="名古屋">名古屋</option>
            <option value="福岡">福岡</option>
          </select>
          <select className="border border-gray-300 rounded px-3 py-2 text-sm">
            <option value="">すべての期間</option>
            <option value="3ヶ月">3ヶ月以内</option>
            <option value="6ヶ月">6ヶ月以内</option>
            <option value="1年">1年以内</option>
            <option value="1年以上">1年以上</option>
          </select>
          <select className="border border-gray-300 rounded px-3 py-2 text-sm">
            <option value="">すべての予算</option>
            <option value="50万">50万円以下</option>
            <option value="100万">100万円以下</option>
            <option value="150万">150万円以下</option>
            <option value="150万以上">150万円以上</option>
          </select>
        </div>
      </div>

      {/* Results */}
      {items.length > 0 ? (
        <>
          <div className="space-y-4">
            {items.map((item) => (
              <Link
                key={item.id}
                href={`/study/${item.id}`}
                className="block bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
              >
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
                {item.language && item.language.length > 0 && (
                  <div className="flex gap-1 mt-2">
                    {item.language.map((lang) => (
                      <span key={lang} className="text-xs text-gray-400">
                        {lang}
                      </span>
                    ))}
                  </div>
                )}
              </Link>
            ))}
          </div>

          {/* Pagination */}
          {total > limit && (
            <div className="flex justify-center gap-2 mt-6">
              {page > 1 && (
                <Link
                  href={`/study?page=${page - 1}`}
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
                  href={`/study?page=${page + 1}`}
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
          <p>留学情報がありません</p>
          <p className="text-sm mt-2">データ収集中...</p>
        </div>
      )}
    </div>
  )
}