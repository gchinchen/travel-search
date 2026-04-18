import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('q') || ''
  const category = searchParams.get('category') || ''
  const region = searchParams.get('region') || ''
  const minBudget = searchParams.get('minBudget')
  const maxBudget = searchParams.get('maxBudget')

  if (!query.trim() && !category && !region && !minBudget && !maxBudget) {
    return NextResponse.json({ results: [] })
  }

  try {
    const studyWhere: any = {}
    const travelWhere: any = {}

    if (query.trim()) {
      studyWhere.OR = [
        { schoolName: { contains: query, mode: 'insensitive' } },
        { programName: { contains: query, mode: 'insensitive' } },
        { location: { contains: query, mode: 'insensitive' } },
        { description: { contains: query, mode: 'insensitive' } },
      ]
      travelWhere.OR = [
        { title: { contains: query, mode: 'insensitive' } },
        { prefecture: { contains: query, mode: 'insensitive' } },
        { region: { contains: query, mode: 'insensitive' } },
        { description: { contains: query, mode: 'insensitive' } },
      ]
    }

    if (region) {
      travelWhere.region = region
      studyWhere.location = region
    }

    if (minBudget) {
      travelWhere.budget = { ...travelWhere.budget, gte: parseInt(minBudget) }
    }

    if (maxBudget) {
      travelWhere.budget = { ...travelWhere.budget, lte: parseInt(maxBudget) }
    }

    let studyResults: any[] = []
    let travelResults: any[] = []

    if (!category || category === 'study') {
      studyResults = await prisma.studyAbroad.findMany({
        where: studyWhere,
        take: 20,
      })
    }

    if (!category || category === 'travel') {
      travelResults = await prisma.travelPlan.findMany({
        where: travelWhere,
        take: 20,
      })
    }

    const results = [
      ...studyResults.map(item => ({
        id: item.id,
        type: 'study',
        title: item.schoolName,
        description: item.programName,
        location: item.location,
        imageUrl: item.imageUrl,
      })),
      ...travelResults.map(item => ({
        id: item.id,
        type: 'travel',
        title: item.title,
        description: item.prefecture,
        region: item.region,
        imageUrl: item.imageUrl,
      })),
    ]

    return NextResponse.json({ results })
  } catch (error) {
    console.error('Search error:', error)
    return NextResponse.json({ results: [] }, { status: 500 })
  }
}