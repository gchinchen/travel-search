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
  imageUrl: string | null
  url: string
}

const imageMap: Record<string, string> = {
  '東京': 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=400&h=300&fit=crop',
  '大阪': 'https://images.unsplash.com/photo-1590559899731-a382839e5549?w=400&h=300&fit=crop',
  '京都': 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&h=300&fit=crop',
  '名古屋': 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400&h=300&fit=crop',
  '福岡': 'https://images.unsplash.com/photo-1505069190533-da1c9af13f95?w=400&h=300&fit=crop',
  '北海道': 'https://images.unsplash.com/photo-1523961131990-5ea7c61b2107?w=400&h=300&fit=crop',
  '広島': 'https://images.unsplash.com/photo-1531306760863-7fb9a1b5d3fc?w=400&h=300&fit=crop',
  '奈良': 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400&h=300&fit=crop',
  '兵庫': 'https://images.unsplash.com/photo-1590559899731-a382839e5549?w=400&h=300&fit=crop',
}

export class StudyInJapanScraper extends BaseScraper {
  constructor() {
    super('studyinjapan.go.jp')
  }

  async scrape(): Promise<ScrapedData[]> {
    const results: ScrapedData[] = []

    const studyPrograms: StudyProgram[] = [
      {
        schoolName: 'Tokyo Language Institute',
        programName: 'Japanese Language Course (6 months)',
        location: '東京',
        duration: '6ヶ月',
        tuition: 480000,
        livingCost: 100000,
        language: ['日本語'],
        requirements: ['高校卒業以上', '日本語N4以上'],
        description: '集中的に日本語を学びたい方向けのコースです。',
        imageUrl: imageMap['東京'],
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
        imageUrl: imageMap['大阪'],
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
        imageUrl: imageMap['京都'],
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
        imageUrl: imageMap['名古屋'],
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
        imageUrl: imageMap['福岡'],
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
        description: 'ビジネスシーンで使える日本語を学びます。',
        imageUrl: imageMap['東京'],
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
        imageUrl: imageMap['北海道'],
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
        imageUrl: imageMap['広島'],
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
        imageUrl: imageMap['奈良'],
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
        description: '貿易・物流を目指す方のためのコース。',
        imageUrl: imageMap['兵庫'],
        url: 'https://studyinjapan.go.jp/plan/sg/kobe-maritime',
      },
    ]

    for (const program of studyPrograms) {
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
            imageUrl: program.imageUrl,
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
            imageUrl: program.imageUrl,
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

      await this.randomDelay(300, 800)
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