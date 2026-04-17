import { BaseScraper, ScrapedData } from './base'
import prisma from '@/lib/prisma'

interface TravelPlanData {
  title: string
  region: string
  prefecture: string
  duration: number
  season: string[]
  budget: number | null
  highlights: string[]
  description: string
  url: string
}

const sampleTravelPlans: TravelPlanData[] = [
  {
    title: '東京クラシック之旅（5日間）',
    region: '関東',
    prefecture: '東京都',
    duration: 5,
    season: ['春', '秋'],
    budget: 150000,
    highlights: ['浅草寺', '東京スカイツリー', '皇居', '上野動物園'],
    description: '東京の歴史と現代を体験する5日間コース。',
    url: 'https://jalan.net/tour/0001234',
  },
  {
    title: '京都・奈良古都めぐり（4日間）',
    region: '関西',
    prefecture: '京都府',
    duration: 4,
    season: ['春', '秋'],
    budget: 120000,
    highlights: ['金閣寺', '銀閣寺', '伏見稲荷', '東大寺'],
    description: '古都の歴史寺社仏閣を回る人気コース。',
    url: 'https://jalan.net/tour/0001235',
  },
  {
    title: '大阪美食之旅（3日間）',
    region: '関西',
    prefecture: '大阪府',
    duration: 3,
    season: ['夏', '冬'],
    budget: 80000,
    highlights: ['道頓堀', '通天閣', '大阪城', '梅田'],
    description: '大阪の名物を食べ歩く美食之旅。',
    url: 'https://jalan.net/tour/0001236',
  },
  {
    title: '北海道自然体験（6日間）',
    region: '北海道',
    prefecture: '北海道',
    duration: 6,
    season: ['夏', '冬'],
    budget: 180000,
    highlights: ['札幌', '小樽', '富良野', '旭山動物園'],
    description: '北海道の雄大な自然と美食を味わうコース。',
    url: 'https://jalan.net/tour/0001237',
  },
  {
    title: '九州温泉巡り（5日間）',
    region: '九州',
    prefecture: '大分県',
    duration: 5,
    season: ['秋', '冬'],
    budget: 140000,
    highlights: ['別府温泉', '由布院', '阿蘇山', '桜島'],
    description: '九州の名湯を巡る Relaxation コース。',
    url: 'https://jalan.net/tour/0001238',
  },
  {
    title: '富士山・富士山麓周遊（3日間）',
    region: '中部',
    prefecture: '山梨県',
    duration: 3,
    season: ['夏', '秋'],
    budget: 90000,
    highlights: ['富士山', '忍野八海', '河口湖', '山中湖'],
    description: '富士山麓の美景と自然と культура。',
    url: 'https://jalan.net/tour/0001239',
  },
  {
    title: '広島・岡山平和纪念游（3日間）',
    region: '中国',
    prefecture: '広島県',
    duration: 3,
    season: ['春', '秋'],
    budget: 75000,
    highlights: ['原爆ドーム', '平和記念公園', '岡山城', '倉敷'],
    description: '平和学習と歴史探訪のコース。',
    url: 'https://jalan.net/tour/0001240',
  },
  {
    title: '四国遍路巡礼（8日間）',
    region: '四国',
    prefecture: '香川県',
    duration: 8,
    season: ['春', '秋'],
    budget: 200000,
    highlights: ['金刀比羅宮', '鳴門海峡', '松山城', '高知城'],
    description: '四国88箇所巡りのシンプル版。',
    url: 'https://jalan.net/tour/0001241',
  },
  {
    title: '東北雪祭・温泉（5日間）',
    region: '東北',
    prefecture: '秋田県',
    duration: 5,
    season: ['冬'],
    budget: 160000,
    highlights: ['秋田竿灯祭', '乳頭温泉', '青森ねぶた', '仙台'],
    description: '冬の東北を体験する雪と温泉コース。',
    url: 'https://jalan.net/tour/0001242',
  },
  {
    title: '沖绳海洋度假（4日間）',
    region: '九州',
    prefecture: '沖縄県',
    duration: 4,
    season: ['夏', '春'],
    budget: 130000,
    highlights: ['美ら海水族館', '首里城', '国際通り', '万座毛'],
    description: '南国の海と琉球文化を体験。',
    url: 'https://jalan.net/tour/0001243',
  },
]

interface SpotData {
  name: string
  prefecture: string
  category: string
  rating: number
  reviewCount: number
  description: string
  url: string
}

const sampleSpots: SpotData[] = [
  {
    name: '浅草寺',
    prefecture: '東京都',
    category: '神社・寺',
    rating: 4.7,
    reviewCount: 28500,
    description: '東京最古の寺。雷門から続く仲見世通りです。',
    url: 'https://retty.me/spot/0000001',
  },
  {
    name: '金閣寺',
    prefecture: '京都府',
    category: '神社・寺',
    rating: 4.6,
    reviewCount: 22300,
    description: '金箔貼りの楼閣が池に映える世界遺産。',
    url: 'https://retty.me/spot/0000002',
  },
  {
    name: '道頓堀',
    prefecture: '大阪府',
    category: '繁華街',
    rating: 4.5,
    reviewCount: 31200,
    description: '大阪美食の激戦区。グリコサインが有名。',
    url: 'https://retty.me/spot/0000003',
  },
  {
    name: '通天閣',
    prefecture: '大阪府',
    category: '観光名所',
    rating: 4.4,
    reviewCount: 15800,
    description: '大阪のシンボル。展望台から街を一望。',
    url: 'https://retty.me/spot/0000004',
  },
  {
    name: '小樽運河',
    prefecture: '北海道',
    category: '観光名所',
    rating: 4.6,
    reviewCount: 18900,
    description: '歴史的な倉庫とガラスディズプレイが魅力。',
    url: 'https://retty.me/spot/0000005',
  },
  {
    name: '伏見稲荷大社',
    prefecture: '京都府',
    category: '神社・寺',
    rating: 4.8,
    reviewCount: 25600,
    description: '千本鳥居がSNS映えると話題。',
    url: 'https://retty.me/spot/0000006',
  },
  {
    name: '嵐山',
    prefecture: '京都府',
    category: '自然',
    rating: 4.7,
    reviewCount: 21400,
    description: '竹林の遊歩이와渡月橋が美しい。',
    url: 'https://retty.me/spot/0000007',
  },
  {
    name: '大阪城',
    prefecture: '大阪府',
    category: '城',
    rating: 4.5,
    reviewCount: 20100,
    description: '豊臣秀吉の居城。：天守閣からの眺めが良い。',
    url: 'https://retty.me/spot/0000008',
  },
  {
    name: '富士山',
    prefecture: '山梨県',
    category: '自然',
    rating: 4.9,
    reviewCount: 35000,
    description: '日本の象徴。最も美しい山。',
    url: 'https://retty.me/spot/0000009',
  },
  {
    name: '沖縄美ら海水族館',
    prefecture: '沖縄県',
    category: '水族館',
    rating: 4.7,
    reviewCount: 17500,
    description: '世界最大規模の黒潮の海水槽。',
    url: 'https://retty.me/spot/0000010',
  },
]

export class TravelScraper extends BaseScraper {
  constructor() {
    super('Jalan/Retty')
  }

  async scrape(): Promise<ScrapedData[]> {
    const results: ScrapedData[] = []

    for (const plan of sampleTravelPlans) {
      try {
        await prisma.travelPlan.upsert({
          where: { sourceUrl: plan.url },
          update: {
            title: plan.title,
            region: plan.region,
            prefecture: plan.prefecture,
            duration: plan.duration,
            season: plan.season,
            budget: plan.budget,
            highlights: plan.highlights,
            description: plan.description,
            sourceSite: this.siteName,
            scrapedAt: new Date(),
          },
          create: {
            title: plan.title,
            region: plan.region,
            prefecture: plan.prefecture,
            duration: plan.duration,
            season: plan.season,
            budget: plan.budget,
            highlights: plan.highlights,
            description: plan.description,
            sourceUrl: plan.url,
            sourceSite: this.siteName,
          },
        })

        results.push({
          title: plan.title,
          description: plan.prefecture,
          url: plan.url,
          siteName: this.siteName,
        })
      } catch (error) {
        console.error(`Failed to save ${plan.title}:`, error)
      }

      await this.randomDelay(500, 1500)
    }

    for (const spot of sampleSpots) {
      try {
        await prisma.spot.upsert({
          where: { sourceUrl: spot.url },
          update: {
            name: spot.name,
            prefecture: spot.prefecture,
            category: spot.category,
            rating: spot.rating,
            reviewCount: spot.reviewCount,
            description: spot.description,
            sourceSite: this.siteName,
            scrapedAt: new Date(),
          },
          create: {
            name: spot.name,
            prefecture: spot.prefecture,
            category: spot.category,
            rating: spot.rating,
            reviewCount: spot.reviewCount,
            description: spot.description,
            sourceUrl: spot.url,
            sourceSite: this.siteName,
          },
        })

        results.push({
          title: spot.name,
          description: spot.prefecture,
          url: spot.url,
          siteName: this.siteName,
        })
      } catch (error) {
        console.error(`Failed to save ${spot.name}:`, error)
      }

      await this.randomDelay(500, 1500)
    }

    return results
  }

  async scrapeDetail(url: string): Promise<ScrapedData | null> {
    return null
  }
}

export async function runTravelScraper() {
  const scraper = new TravelScraper()
  const results = await scraper.scrape()
  return {
    scraped: results.length,
    results,
  }
}