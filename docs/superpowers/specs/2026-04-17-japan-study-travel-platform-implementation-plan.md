# 実装計画書

**プロジェクト**: 日本留学・旅行情報プラットフォーム  
**作成日**: 2026-04-17

---

## フェーズ概要

| フェーズ | 内容 | 期間 |
|---------|------|------|
| Phase 1 | 基盤構築 | 1-2日 |
| Phase 2 | データ収集 | 2-3日 |
| Phase 3 | UI実装 | 3-4日 |
| Phase 4 | 分析機能 | 2-3日 |
| Phase 5 | 多言語対応 | 1-2日 |

**合計**: 約9-14日

---

## Phase 1: 基盤構築

### タスク一覧

#### 1.1 Next.jsプロジェクト初期化

```
1.1.1 Next.jsプロジェクト作成
   - npx create-next-app@latest travel-search
   - TypeScript選択
   - Tailwind CSS選択
   - App Router選択

1.1.2 必要パッケージインストール
   - npm install prisma @prisma/client
   - npm install puppeteer cheerio node-cron
   - npm install chart.js react-chartjs-2
   - npm install @heroicons/react
```

#### 1.2 PostgreSQL + Prismaセットアップ

```
1.2.1 PostgreSQLインストール（未 설치の場合）
   - Docker使用: docker run -d -e POSTGRES_PASSWORD=password -p 5432:5432 postgres

1.2.2 Prisma初期化
   - npx prisma init

1.2.3 schema.prisma定義
   - StudyAbroadモデル作成
   - TravelPlanモデル作成
   - Spotモデル作成
   - Reviewモデル作成

1.2.4 マイグレーション実行
   - npx prisma migrate dev --name init
```

#### 1.3 プロジェクト構造作成

```
1.3.1 ディレクトリ構造
   /app
     /api
       /study
       /travel
       /analytics
       /scraper
     /study
     /travel
     /analytics
     /search
   /components
     /ui
     /layout
   /lib
     prisma.ts
     scraper.ts
   /types
```

---

## Phase 2: データ収集

### タスク一覧

#### 2.1 スクレイパー基盤実装

```
2.1.1 基本スクレイパークラス作成
   - BaseScraper抽象クラス
   - URL取得・HTML取得メソッド

2.1.2 Cheerio用パーサー作成
   - 静的ページ用パーサー

2.1.3 Puppeteer用パーサー作成
   - 動的ページ用パーサー
```

#### 2.2 留学情報スクレイパー

```
2.2.1 StudyInJapanスクレイパー作成
   - 学校リスト取得
   - 学校詳細取得
   -  програм名・費用取得

2.2.2 データ保存機能
   - Prisma経由でDB保存
   - 重複チェック（URLベース）
```

#### 2.3 旅行情報スクレイパー

```
2.3.1 旅行プランスクレイパー作成
   - じゃらんからプラン取得
   - カテゴリ・予算取得

2.3.2 観光スポットスクレイパー作成
   - Rettyからレストラン取得
   - TripAdvisorからスポット取得
```

#### 2.4 Cronjob設定

```
2.4.1 スケジューラー設定
   - node-cronで每日0時に実行
   - 留学情報の更新
   - 旅行情報の更新
```

---

## Phase 3: UI実装

### タスク一覧

#### 3.1 基本コンポーネント

```
3.1.1 レイアウトコンポーネント
   - Header作成
   - BottomNav作成（モバイル用）
   - Footer作成

3.1.2 UIコンポーネント
   - Button
   - Card
   - Input
   - Select
   - Badge
```

#### 3.2 ホーム画面

```
3.2.1 人気ランキング表示
   - 留学ランキング上位5件
   - 旅行プランランキング上位5件

3.2.2 最新情報セクション
   - 新着留学情報
   - 新着旅行情報
```

#### 3.3 留学画面

```
3.3.1 学校リスト表示
   - カード形式的リスト
   - ページネーション

3.3.2 フィルター機能
   - 地域フィルター
   - 期間フィルター
   - 予算フィルター

3.3.3 学校詳細ページ
   - 学校情報表示
   - レビュ一覧
   - 比較ボタン
```

#### 3.4 旅行画面

```
3.4.1 プランリスト表示
   - カード形式的リスト
   - 期間・予算表示

3.4.2 スポットリスト表示
   - カテゴリ別表示
   - 評価表示

3.4.3 フィルター機能
```

#### 3.5 検索画面

```
3.5.1 キーワード検索
   - 全文検索機能

3.5.2 フィルターUI
   - 高度なフィルターUI
```

---

## Phase 4: 分析機能

### タスク一覧

#### 4.1 比較機能

```
4.1.1 費用比較機能
   - 留学費用比較（棒グラフ）
   - 旅行費用比較（棒グラフ）

4.1.2 期間別比較
   - 留学期間別性价比
   - 旅行日数別性价比
```

#### 4.2 ランキング機能

```
4.2.1 地域ランキング
   - 留学人気地域（棒グラフ）
   - 旅行人気地域（棒グラフ）

4.2.2 評価ランキング
   - スポット評価ランキング
```

#### 4.3 季節分析

```
4.3.1 季節別おすすめ表示
   - 春・夏・秋・冬のおすすめ
   - ベストシーズン表示
```

#### 4.4 チャート実装

```
4.4.1 Chart.js導入
   - 棒グラフ
   - 折れ線グラフ
   - 円グラフ
```

---

## Phase 5: 多言語対応

### タスク一覧

#### 5.1 i18n基盤

```
5.1.1 next-intlセットアップ
   - npm install next-intl

5.1.2  localeファイル作成
   - /messages/ja.json
   - /messages/zh.json
   - /messages/en.json
```

#### 5.2 翻訳作業

```
5.2.1 UI翻訳
   - ナビゲーション
   - ボタン
   - ラベル

5.2.2 データ翻訳
   - 地域は держать 多言語
   - カテゴリは держать 多言語
```

#### 5.3 言語切り替え

```
5.3.1 言語切り替えUI
   - ヘッダーに言語切り替え

5.3.2 URL設定
   - /ja/...
   - /zh/...
   - /en/...
```

---

## 技術詳細

### データフロー

```
[Web Sites] --> [Scraper] --> [PostgreSQL] --> [API] --> [UI]
                      |
                      v
              [Cronjob: 每日0時]
```

### 重要なファイル

| ファイル | 説明 |
|---------|------|
| prisma/schema.prisma | DBスキーマ |
| lib/prisma.ts | Prismaクライアント |
| lib/scraper/base.ts | スクレイパー基底クラス |
| app/api/study/route.ts | 留学API |
| app/api/travel/route.ts | 旅行API |
| components/BottomNav.tsx | モバイルナビ |

### 環境変数

```
DATABASE_URL=postgresql://user:password@localhost:5432/travel_search
SCRAPER_INTERVAL=0 0 * * * *
```

---

## 並列化可能なタスク

### 並列実行可能

- 複数スクレイパー開発（留学・旅行を同时進行）
- UIコンポーネント複数同時作成
- 多言語翻訳（3言語同时進行）

### 順序依存

- Phase 1 → Phase 2（DB必須）
- Phase 2 → Phase 3（データ必須）
- Phase 3 → Phase 4（UI必須）

---

## リスクと対策

| リスク | 対策 |
|-------|------|
| スクレイピング失敗 | エラーログ・再試行机制 |
| データ不整合 | バリデーション強化 |
| パフォーマンス | キャッシュ・ページネーション |
|  القانون違反 | robots.txt確認・間隔控制 |