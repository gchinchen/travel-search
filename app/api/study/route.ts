import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { Prisma } from '@prisma/client'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1', 10)
    const limit = parseInt(searchParams.get('limit') || '20', 10)
    const location = searchParams.get('location')
    const minTuition = searchParams.get('minTuition')
    const maxTuition = searchParams.get('maxTuition')

    const skip = (page - 1) * limit

    const where: Prisma.StudyAbroadWhereInput = {}
    if (location) where.location = location
    if (minTuition) where.tuition = { gte: parseInt(minTuition) }
    if (maxTuition) {
      where.tuition = where.tuition
        ? { ...(where.tuition as object), lte: parseInt(maxTuition) }
        : { lte: parseInt(maxTuition) }
    }

    const [items, total] = await Promise.all([
      prisma.studyAbroad.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.studyAbroad.count({ where }),
    ])

    return NextResponse.json({
      data: items,
      total,
      page,
      limit,
    })
  } catch {
    return NextResponse.json(
      { error: 'Failed to fetch study abroad data' },
      { status: 500 }
    )
  }
}