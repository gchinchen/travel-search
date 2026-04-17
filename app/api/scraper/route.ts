import { NextResponse } from 'next/server'
import { triggerManualScrape, getScraperHistory } from '@/lib/scraper/scheduler'

export async function POST() {
  try {
    const results = await triggerManualScrape()
    return NextResponse.json({
      success: true,
      results,
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to run scraper', details: String(error) },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const history = getScraperHistory()
    return NextResponse.json({
      history,
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to get scraper history', details: String(error) },
      { status: 500 }
    )
  }
}