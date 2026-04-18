'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useParams, useSearchParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import Link from 'next/link'

interface SearchResult {
  id: string
  type: 'study' | 'travel'
  title: string
  description: string
  location?: string
  region?: string
  imageUrl: string | null
}

function SearchResults() {
  const t = useTranslations('search')
  const router = useRouter()
  const params = useParams()
  const searchParams = useSearchParams()
  const locale = params.locale as string || 'ja'
  
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  const [category, setCategory] = useState<string>('')
  const [region, setRegion] = useState<string>('')
  const [minBudget, setMinBudget] = useState<string>('')
  const [maxBudget, setMaxBudget] = useState<string>('')

  const searchQuery = searchParams.get('q') || ''

  useEffect(() => {
    if (searchQuery) {
      setQuery(searchQuery)
      performSearch(searchQuery)
    }
  }, [searchQuery])

  const performSearch = async (q: string, filters?: { category?: string, region?: string, minBudget?: string, maxBudget?: string }) => {
    setLoading(true)
    setSearched(true)
    try {
      const params = new URLSearchParams()
      params.set('q', q)
      if (filters?.category) params.set('category', filters.category)
      if (filters?.region) params.set('region', filters.region)
      if (filters?.minBudget) params.set('minBudget', filters.minBudget)
      if (filters?.maxBudget) params.set('maxBudget', filters.maxBudget)
      
      const res = await fetch(`/api/search?${params.toString()}`)
      const data = await res.json()
      setResults(data.results || [])
    } catch (error) {
      console.error('Search error:', error)
      setResults([])
    }
    setLoading(false)
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/${locale}/search?q=${encodeURIComponent(query)}`)
    }
  }

  const handleFilterSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setSearched(true)
    performSearch(query, { category, region, minBudget, maxBudget })
  }

  const clearSearch = () => {
    setQuery('')
    setResults([])
    setSearched(false)
    setCategory('')
    setRegion('')
    setMinBudget('')
    setMaxBudget('')
    router.push(`/${locale}/search`)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">🔍 {t('title')}</h1>

      <form onSubmit={handleSearch} className="mb-6">
        <div className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('placeholder')}
            className="flex-1 border border-gray-300 rounded-lg px-4 py-3"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700"
          >
            {t('button')}
          </button>
          {searched && (
            <button
              type="button"
              onClick={clearSearch}
              className="bg-gray-500 text-white px-4 py-3 rounded-lg font-medium hover:bg-gray-600"
            >
              ✕
            </button>
          )}
        </div>
      </form>

      <div className="bg-white rounded-lg p-4 mb-6 shadow-sm">
        <h2 className="font-semibold text-gray-900 mb-3 text-sm">{t('advancedFilter')}</h2>
        
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              {t('filters.category')}
            </label>
            <div className="flex flex-wrap gap-3">
              <label className="flex items-center gap-1 text-sm">
                <input 
                  type="radio" 
                  name="category" 
                  value="" 
                  checked={category === ''}
                  onChange={(e) => setCategory(e.target.value)}
                  className="text-blue-600" 
                />
                <span>すべて</span>
              </label>
              <label className="flex items-center gap-1 text-sm">
                <input 
                  type="radio" 
                  name="category" 
                  value="study" 
                  checked={category === 'study'}
                  onChange={(e) => setCategory(e.target.value)}
                  className="text-blue-600" 
                />
                <span>{t('filters.study')}</span>
              </label>
              <label className="flex items-center gap-1 text-sm">
                <input 
                  type="radio" 
                  name="category" 
                  value="travel" 
                  checked={category === 'travel'}
                  onChange={(e) => setCategory(e.target.value)}
                  className="text-blue-600" 
                />
                <span>{t('filters.travel')}</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              {t('filters.region')}
            </label>
            <select 
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
            >
              <option value="">すべての地域</option>
              <option value="北海道">{t('filters.hokkaido')}</option>
              <option value="東北">{t('filters.tohoku')}</option>
              <option value="関東">{t('filters.kanto')}</option>
              <option value="中部">{t('filters.chubu')}</option>
              <option value="関西">{t('filters.kansai')}</option>
              <option value="中国">{t('filters.chugoku')}</option>
              <option value="四国">{t('filters.shikoku')}</option>
              <option value="九州">{t('filters.kyushu')}</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              {t('filters.budget')}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                value={minBudget}
                onChange={(e) => setMinBudget(e.target.value)}
                placeholder={t('filters.minBudget')}
                className="border border-gray-300 rounded px-3 py-2 text-sm"
              />
              <input
                type="number"
                value={maxBudget}
                onChange={(e) => setMaxBudget(e.target.value)}
                placeholder={t('filters.maxBudget')}
                className="border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>
          </div>

          <button 
            onClick={handleFilterSearch}
            className="w-full bg-gray-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-gray-700"
          >
            {t('submitFilter')}
          </button>
        </div>
      </div>

      {loading && (
        <div className="text-center py-8 text-gray-500">
          {t('loading')}
        </div>
      )}

      {searched && !loading && results.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          {t('noData')}
        </div>
      )}

      {results.length > 0 && (
        <div className="space-y-4">
          {results.map((item) => (
            <Link
              key={item.id}
              href={item.type === 'study' 
                ? `/${locale}/study/${item.id}` 
                : `/${locale}/travel/${item.id}`}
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
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs px-2 py-1 rounded ${
                      item.type === 'study' 
                        ? 'bg-blue-100 text-blue-700' 
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {item.type === 'study' ? t('filters.study') : t('filters.travel')}
                    </span>
                    {item.location && (
                      <span className="text-xs text-gray-500">{item.location}</span>
                    )}
                    {item.region && (
                      <span className="text-xs text-gray-500">{item.region}</span>
                    )}
                  </div>
                  <h3 className="font-semibold text-gray-900">{item.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="text-center py-8">Loading...</div>}>
      <SearchResults />
    </Suspense>
  )
}