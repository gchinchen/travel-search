import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { Prisma } from '@prisma/client'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1', 10)
    const limit = parseInt(searchParams.get('limit') || '20', 10)
    const region = searchParams.get('region')
    const minBudget = searchParams.get('minBudget')
    const maxBudget = searchParams.get('maxBudget')

    const skip = (page - 1) * limit

    const where: Prisma.TravelPlanWhereInput = {}
    if (region) where.region = region
    if (minBudget) where.budget = { gte: parseInt(minBudget) }
    if (maxBudget) {
      where.budget = where.budget
        ? { ...(where.budget as object), lte: parseInt(maxBudget) }
        : { lte: parseInt(maxBudget) }
    }

    const [items, total] = await Promise.all([
      prisma.travelPlan.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.travelPlan.count({ where }),
    ])

    return NextResponse.json({
      data: items,
      total,
      page,
      limit,
    })
  } catch {
    return NextResponse.json(
      { error: 'Failed to fetch travel data' },
      { status: 500 }
    )
  }
}