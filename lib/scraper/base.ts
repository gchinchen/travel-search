import * as cheerio from 'cheerio'

export interface ScrapedData {
  title: string
  description?: string
  url: string
  siteName: string
  [key: string]: unknown
}

export abstract class BaseScraper {
  protected siteName: string

  constructor(siteName: string) {
    this.siteName = siteName
  }

  protected async fetchHtml(url: string): Promise<string> {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'ja,en-US;q=0.7,en;q=0.3',
      },
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch ${url}: ${response.status}`)
    }

    return response.text()
  }

  protected parseHtml(html: string) {
    return cheerio.load(html)
  }

  protected async wait(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms))
  }

  protected randomDelay(min: number = 1000, max: number = 3000): Promise<void> {
    const delay = Math.floor(Math.random() * (max - min + 1)) + min
    return this.wait(delay)
  }

  abstract scrape(): Promise<ScrapedData[]>
  abstract scrapeDetail(url: string): Promise<ScrapedData | null>
}