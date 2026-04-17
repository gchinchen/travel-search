export interface StudyAbroad {
  id: string
  schoolName: string
  programName: string
  location: string
  duration: string
  tuition: number | null
  livingCost: number | null
  language: string[]
  requirements: string[]
  description: string | null
  sourceUrl: string
  sourceSite: string
  scrapedAt: Date
  createdAt: Date
  updatedAt: Date
}

export interface TravelPlan {
  id: string
  title: string
  region: string
  prefecture: string
  duration: number
  season: string[]
  budget: number | null
  highlights: string[]
  description: string | null
  sourceUrl: string
  sourceSite: string
  scrapedAt: Date
  createdAt: Date
  updatedAt: Date
}

export interface Spot {
  id: string
  name: string
  prefecture: string
  category: string
  rating: number | null
  reviewCount: number
  description: string | null
  sourceUrl: string
  sourceSite: string
  scrapedAt: Date
  createdAt: Date
  updatedAt: Date
}

export interface Review {
  id: string
  targetType: string
  targetId: string
  author: string | null
  rating: number | null
  content: string | null
  scrapedAt: Date
  createdAt: Date
}

export interface ApiResponse<T> {
  data: T
  error?: string
  total?: number
  page?: number
  limit?: number
}