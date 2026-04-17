'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">🔍 検索</h1>

      <form onSubmit={handleSearch} className="mb-8">
        <div className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="キーワードを検索..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-3 text-lg"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700"
          >
            検索
          </button>
        </div>
      </form>

      <div className="bg-white rounded-lg p-6 shadow-sm">
        <h2 className="font-semibold text-gray-900 mb-4">詳細な条件で絞り込み</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              カテゴリ
            </label>
            <div className="flex flex-wrap gap-2">
              <label className="flex items-center gap-2">
                <input type="radio" name="category" value="study" className="text-blue-600" />
                <span>留学</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="category" value="travel" className="text-blue-600" />
                <span>旅行</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="category" value="spot" className="text-blue-600" />
                <span>スポット</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              地域
            </label>
            <select className="w-full border border-gray-300 rounded px-3 py-2">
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
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              予算範囲
            </label>
            <div className="grid grid-cols-2 gap-4">
              <input
                type="number"
                placeholder="最小金額"
                className="border border-gray-300 rounded px-3 py-2"
              />
              <input
                type="number"
                placeholder="最大金額"
                className="border border-gray-300 rounded px-3 py-2"
              />
            </div>
          </div>

          <button className="w-full bg-gray-600 text-white py-3 rounded-lg font-medium hover:bg-gray-700">
            条件で検索する
          </button>
        </div>
      </div>
    </div>
  )
}