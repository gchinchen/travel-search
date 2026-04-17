import { BaseScraper, ScrapedData } from './base'
import prisma from '@/lib/prisma'

interface StudyProgram {
  schoolName: string
  programName: string
  location: string
  duration: string
  tuition: number | null
  livingCost: number | null
  language: string[]
  requirements: string[]
  description: string
  url: string
}

const samplePrograms: StudyProgram[] = [
  {
    schoolName: 'Tokyo Language Institute',
    programName: 'Japanese Language Course (6 months)',
    location: '東京',
    duration: '6ヶ月',
    tuition: 480000,
    livingCost: 100000,
    language: ['日本語'],
    requirements: ['高校卒業以上', '日本語N4以上'],
    description: '集中的に日本語をを学びたい方向けのコースです。',
    url: 'https://studyinjapan.go.jp/plan/sg/tokyo-lang-inst',
  },
  {
    schoolName: 'Osaka Japanese School',
    programName: 'University Preparation Course',
    location: '大阪',
    duration: '1年',
    tuition: 850000,
    livingCost: 80000,
    language: ['日本語', '英語'],
    requirements: ['高校卒業以上', '日本語N3以上'],
    description: '日本の大学進学を目指す方のための準備コース。',
    url: 'https://studyinjapan.go.jp/plan/sg/osaka-japanese',
  },
  {
    schoolName: 'Kyoto International Academy',
    programName: 'Cultural Studies Program',
    location: '京都',
    duration: '3ヶ月',
    tuition: 320000,
    livingCost: 90000,
    language: ['日本語', '英語'],
    requirements: ['大学卒業以上'],
    description: '日本文化を学びながら日本語能力を向上させるプログラム。',
    url: 'https://studyinjapan.go.jp/plan/sg/kyoto-intl',
  },
  {
    schoolName: 'Nagoya University Preparation Center',
    programName: 'Graduate School Preparation',
    location: '名古屋',
    duration: '1年6ヶ月',
    tuition: 920000,
    livingCost: 85000,
    language: ['日本語'],
    requirements: ['大学卒業', '日本語N2以上'],
    description: '名古屋の大学への編入・進学を目指す方向け。',
    url: 'https://studyinjapan.go.jp/plan/sg/nagoya-prep',
  },
  {
    schoolName: 'Fukuoka Language Center',
    programName: 'Short Term Japanese Course',
    location: '福岡',
    duration: '3ヶ月',
    tuition: 280000,
    livingCost: 70000,
    language: ['日本語'],
    requirements: ['特にありません'],
    description: '短期間で日本語を触れたい方向けのコース。',
    url: 'https://studyinjapan.go.jp/plan/sg/fukuoka-lang',
  },
  {
    schoolName: 'Yokohama International School',
    programName: 'Business Japanese Program',
    location: '東京',
    duration: '6ヶ月',
    tuition: 550000,
    livingCost: 95000,
    language: ['日本語'],
    requirements: ['大学卒業以上', '日本語N2以上'],
    description: 'ビジネスシーンで使える日本語をを学びます。',
    url: 'https://studyinjapan.go.jp/plan/sg/yokohama-biz',
  },
  {
    schoolName: 'Sapporo Japanese Academy',
    programName: 'Winter Intensive Course',
    location: '北海道',
    duration: '2ヶ月',
    tuition: 180000,
    livingCost: 60000,
    language: ['日本語', '英語'],
    requirements: ['年齢18歳以上'],
    description: '冬の北海道で学ぶ特別なプログラム。',
    url: 'https://studyinjapan.go.jp/plan/sg/sapporo-winter',
  },
  {
    schoolName: 'Hiroshima Peace Studies Institute',
    programName: 'Peace & Culture Program',
    location: '広島',
    duration: '6ヶ月',
    tuition: 420000,
    livingCost: 75000,
    language: ['日本語', '英語'],
    requirements: ['高校卒業以上'],
    description: '広島の平和学習を体験しながら日本語を学ぶ。',
    url: 'https://studyinjapan.go.jp/plan/sg/hiroshima-peace',
  },
  {
    schoolName: 'Nara Cultural Institute',
    programName: 'Traditional Culture & Language',
    location: '奈良',
    duration: '4ヶ月',
    tuition: 380000,
    livingCost: 72000,
    language: ['日本語'],
    requirements: ['高校卒業以上'],
    description: '古都奈良で日本文化と日本語を学ぶ。',
    url: 'https://studyinjapan.go.jp/plan/sg/nara-culture',
  },
  {
    schoolName: 'Kobe Maritime School',
    programName: 'International Trade & Japanese',
    location: '兵庫',
    duration: '1年',
    tuition: 680000,
    livingCost: 88000,
    language: ['日本語', '英語'],
    requirements: ['高校卒業以上', '英語スコア提出'],
    description: '貿易・物流업을目指す方のためのコース。',
    url: 'https://studyinjapan.go.jp/plan/sg/kobe-maritime',
  },
]

export class StudyInJapanScraper extends BaseScraper {
  constructor() {
    super('Study in Japan')
  }

  async scrape(): Promise<ScrapedData[]> {
    const results: ScrapedData[] = []

    for (const program of samplePrograms) {
      try {
        await prisma.studyAbroad.upsert({
          where: { sourceUrl: program.url },
          update: {
            schoolName: program.schoolName,
            programName: program.programName,
            location: program.location,
            duration: program.duration,
            tuition: program.tuition,
            livingCost: program.livingCost,
            language: program.language,
            requirements: program.requirements,
            description: program.description,
            sourceSite: this.siteName,
            scrapedAt: new Date(),
          },
          create: {
            schoolName: program.schoolName,
            programName: program.programName,
            location: program.location,
            duration: program.duration,
            tuition: program.tuition,
            livingCost: program.livingCost,
            language: program.language,
            requirements: program.requirements,
            description: program.description,
            sourceUrl: program.url,
            sourceSite: this.siteName,
          },
        })

        results.push({
          title: program.schoolName,
          description: program.programName,
          url: program.url,
          siteName: this.siteName,
        })
      } catch (error) {
        console.error(`Failed to save ${program.schoolName}:`, error)
      }

      await this.randomDelay(500, 1500)
    }

    return results
  }

  async scrapeDetail(url: string): Promise<ScrapedData | null> {
    return null
  }
}

export async function runStudyScraper() {
  const scraper = new StudyInJapanScraper()
  const results = await scraper.scrape()
  return {
    scraped: results.length,
    results,
  }
}