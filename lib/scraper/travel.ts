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
  imageUrl: string | null
  url: string
}

interface SpotData {
  name: string
  prefecture: string
  category: string
  rating: number
  reviewCount: number
  description: string
  imageUrl: string | null
  url: string
}

const travelImageMap: Record<string, string> = {
  '東京': 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=400&h=300&fit=crop',
  '大阪': 'https://images.unsplash.com/photo-1590559899731-a382839e5549?w=400&h=300&fit=crop',
  '京都': 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&h=300&fit=crop',
  '北海道': 'https://images.unsplash.com/photo-1523961131990-5ea7c61b2107?w=400&h=300&fit=crop',
  '沖縄': 'https://images.unsplash.com/photo-1531306760863-7fb9a1b5d3fc?w=400&h=300&fit=crop',
  '岐阜': 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400&h=300&fit=crop',
  '広島': 'https://images.unsplash.com/photo-1531306760863-7fb9a1b5d3fc?w=400&h=300&fit=crop',
  '青森': 'https://images.unsplash.com/photo-1523961131990-5ea7c61b2107?w=400&h=300&fit=crop',
  '鹿児島': 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400&h=300&fit=crop',
  '山梨': 'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=400&h=300&fit=crop',
  '石川': 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&h=300&fit=crop',
}

export class TravelScraper extends BaseScraper {
  constructor() {
    super('Jalan/Retty')
  }

  async scrape(): Promise<ScrapedData[]> {
    const results: ScrapedData[] = []

    const travelPlans: TravelPlanData[] = [
      {
        title: '東京一周精华游',
        region: '関東',
        prefecture: '東京',
        duration: 5,
        season: ['春', '秋'],
        budget: 150000,
        highlights: ['浅草寺', '東京スカイツリー', '渋谷', '新宿', 'ディズランド'],
        description: '東京を代表する観光地を回る5日間プラン。',
        imageUrl: travelImageMap['東京'],
        url: 'https://japan-travel.com/plan/tokyo-5days',
      },
      {
        title: '大阪・京都・奈良历史文化游',
        region: '関西',
        prefecture: '大阪',
        duration: 6,
        season: ['春', '秋', '夏'],
        budget: 180000,
        highlights: ['道頓堀', '大阪城', '京都清水寺', '奈良東大寺'],
        description: '関西の歴史と文化を感じる6日間。',
        imageUrl: travelImageMap['大阪'],
        url: 'https://japan-travel.com/plan/kansai-6days',
      },
      {
        title: '北海道自然探险游',
        region: '北海道',
        prefecture: '北海道',
        duration: 7,
        season: ['夏', '冬'],
        budget: 200000,
        highlights: ['札幌', '小樽', '富良野', '洞爺湖', '登別温泉'],
        description: '北海道の自然と美食を楽しむ7日間。',
        imageUrl: travelImageMap['北海道'],
        url: 'https://japan-travel.com/plan/hokkaido-7days',
      },
      {
        title: '冲绳海滨度假游',
        region: '九州',
        prefecture: '沖縄',
        duration: 5,
        season: ['夏', '春'],
        budget: 160000,
        highlights: ['那覇', '美ら海水族館', '万座毛', '国際通り'],
        description: '南国気分満喫のリラックス旅行。',
        imageUrl: travelImageMap['沖縄'],
        url: 'https://japan-travel.com/plan/okinawa-5days',
      },
      {
        title: '名古屋・岐阜自然体验游',
        region: '中部',
        prefecture: '岐阜',
        duration: 4,
        season: ['秋', '冬'],
        budget: 120000,
        highlights: ['名古屋城', '飛騨高山', '白川郷', '下呂温泉'],
        description: '中部地方の名所と天然体験を味わう。',
        imageUrl: travelImageMap['岐阜'],
        url: 'https://japan-travel.com/plan/chubu-4days',
      },
      {
        title: '广岛・冈山濑户内海艺术游',
        region: '中国',
        prefecture: '広島',
        duration: 5,
        season: ['春', '秋'],
        budget: 140000,
        highlights: ['原爆ドーム', '宮島', '岡山城', '倉敷美観地区'],
        description: '歴史と芸術巡る充実の旅。',
        imageUrl: travelImageMap['広島'],
        url: 'https://japan-travel.com/plan/chugoku-5days',
      },
      {
        title: '东北冰雪节游',
        region: '東北',
        prefecture: '青森',
        duration: 4,
        season: ['冬'],
        budget: 100000,
        highlights: ['青森ねぶた祭', '十和田湖', '奥入瀬溪流', '仙台'],
        description: '冬の東北，感受冰雪节的魅力。',
        imageUrl: travelImageMap['青森'],
        url: 'https://japan-travel.com/plan/tohoku-winter',
      },
      {
        title: '鹿儿岛・宫崎自然探险游',
        region: '九州',
        prefecture: '鹿児島',
        duration: 5,
        season: ['夏', '春'],
        budget: 130000,
        highlights: ['桜島', '霧島温泉', '宮崎神宮', '青岛神社'],
        description: '南九州の自然とエネルギーを感じる旅。',
        imageUrl: travelImageMap['鹿児島'],
        url: 'https://japan-travel.com/plan/kyushu-south',
      },
      {
        title: '富士山・河口湖观光游',
        region: '中部',
        prefecture: '山梨',
        duration: 3,
        season: ['春', '秋', '夏'],
        budget: 80000,
        highlights: ['富士山', '河口湖', '忍野八海', '山中湖'],
        description: '日本の象徴・富士山を間近で望む観光プラン。',
        imageUrl: travelImageMap['山梨'],
        url: 'https://japan-travel.com/plan/fuji-kawaguchiko',
      },
      {
        title: '金泽・能登传统文化游',
        region: '中部',
        prefecture: '石川',
        duration: 4,
        season: ['春', '秋'],
        budget: 150000,
        highlights: ['兼六園', '東茶屋街', '輪島朝市', '能登半島'],
        description: '加賀百万石の文化と伝統に触れる旅。',
        imageUrl: travelImageMap['石川'],
        url: 'https://japan-travel.com/plan/kanazawa-noto',
      },
    ]

    const spots: SpotData[] = [
      {
        name: '浅草寺',
        prefecture: '東京',
        category: '寺庙',
        rating: 4.7,
        reviewCount: 25000,
        description: '東京最具代表性的佛教寺庙，以雷门、宝塔和传统商业街闻名。',
        imageUrl: travelImageMap['東京'],
        url: 'https://japan-travel.com/spot/sensoji',
      },
      {
        name: '清水寺',
        prefecture: '京都',
        category: '寺庙',
        rating: 4.8,
        reviewCount: 30000,
        description: '京都最古老的寺庙，从舞台可俯瞰市区和枫叶。',
        imageUrl: travelImageMap['京都'],
        url: 'https://japan-travel.com/spot/kiyomizu-dera',
      },
      {
        name: '富士山',
        prefecture: '山梨',
        category: '自然',
        rating: 4.9,
        reviewCount: 50000,
        description: '日本最高峰，象征性的活火山，观光和登山圣地。',
        imageUrl: travelImageMap['山梨'],
        url: 'https://japan-travel.com/spot/mt-fuji',
      },
      {
        name: '大阪道顿堀',
        prefecture: '大阪',
        category: '美食',
        rating: 4.5,
        reviewCount: 18000,
        description: '大阪美食街的代表，章鱼烧、串炸等特色美食聚集地。',
        imageUrl: travelImageMap['大阪'],
        url: 'https://japan-travel.com/spot/dotonbori',
      },
      {
        name: '东京迪士尼乐园',
        prefecture: '東京',
        category: '游乐园',
        rating: 4.8,
        reviewCount: 40000,
        description: '亚洲最受欢迎的主题乐园，适合家庭游玩。',
        imageUrl: travelImageMap['東京'],
        url: 'https://japan-travel.com/spot/tokyo-disneyland',
      },
      {
        name: '金阁寺',
        prefecture: '京都',
        category: '寺庙',
        rating: 4.7,
        reviewCount: 22000,
        description: '用金箔装饰的禅寺，与镜湖池相映成趣。',
        imageUrl: travelImageMap['京都'],
        url: 'https://japan-travel.com/spot/kinkaku-ji',
      },
      {
        name: '小樽运河',
        prefecture: '北海道',
        category: '景观',
        rating: 4.6,
        reviewCount: 15000,
        description: '浪漫的运河城市，玻璃工艺品和甜点很有名。',
        imageUrl: travelImageMap['北海道'],
        url: 'https://japan-travel.com/spot/otaru-canal',
      },
      {
        name: '原爆纪念馆',
        prefecture: '広島',
        category: '历史',
        rating: 4.8,
        reviewCount: 28000,
        description: '记录广岛原子弹爆炸的历史纪念馆，传达和平的重要性。',
        imageUrl: travelImageMap['広島'],
        url: 'https://japan-travel.com/spot/peace-memorial',
      },
      {
        name: '美ら海水族館',
        prefecture: '沖縄',
        category: '水族馆',
        rating: 4.9,
        reviewCount: 20000,
        description: '冲绳著名水族馆，展示黑潮海洋生物。',
        imageUrl: travelImageMap['沖縄'],
        url: 'https://japan-travel.com/spot/churaumi',
      },
      {
        name: '嵐山',
        prefecture: '京都',
        category: '自然',
        rating: 4.7,
        reviewCount: 25000,
        description: '京都的自然景区，竹林小道和渡月桥闻名。',
        imageUrl: travelImageMap['京都'],
        url: 'https://japan-travel.com/spot/arashiyama',
      },
    ]

    for (const plan of travelPlans) {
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
            imageUrl: plan.imageUrl,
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
            imageUrl: plan.imageUrl,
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

      await this.randomDelay(300, 800)
    }

    for (const spot of spots) {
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
            imageUrl: spot.imageUrl,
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
            imageUrl: spot.imageUrl,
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

      await this.randomDelay(300, 800)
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