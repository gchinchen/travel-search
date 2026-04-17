import cron from 'node-cron'
import { runStudyScraper } from './study'
import { runTravelScraper } from './travel'

interface ScraperResult {
  scraper: string
  status: 'success' | 'error'
  scraped: number
  timestamp: Date
  error?: string
}

const results: ScraperResult[] = []

async function runAllScrapers() {
  console.log('Starting scraper job...')
  const timestamp = new Date()

  try {
    const studyResult = await runStudyScraper()
    results.push({
      scraper: 'StudyInJapan',
      status: 'success',
      scraped: studyResult.scraped,
      timestamp,
    })
    console.log(`Study scraper: ${studyResult.scraped} items`)
  } catch (error) {
    console.error('Study scraper error:', error)
    results.push({
      scraper: 'StudyInJapan',
      status: 'error',
      scraped: 0,
      timestamp,
      error: String(error),
    })
  }

  try {
    const travelResult = await runTravelScraper()
    results.push({
      scraper: 'Travel',
      status: 'success',
      scraped: travelResult.scraped,
      timestamp,
    })
    console.log(`Travel scraper: ${travelResult.scraped} items`)
  } catch (error) {
    console.error('Travel scraper error:', error)
    results.push({
      scraper: 'Travel',
      status: 'error',
      scraped: 0,
      timestamp,
      error: String(error),
    })
  }

  if (results.length > 100) {
    results.splice(0, results.length - 100)
  }
}

export function startScheduler() {
  cron.schedule('0 0 * * *', () => {
    runAllScrapers()
  })

  console.log('Scheduler started: runs daily at midnight')
}

export function getScraperHistory() {
  return results.slice(-20).reverse()
}

export async function triggerManualScrape() {
  await runAllScrapers()
  return results.slice(-2)
}