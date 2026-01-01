# Personal Portfolio Site - 設計ドキュメント

## プロジェクト概要
個人ポートフォリオサイトの制作を通じて、MCP、スキル、エージェントの活用方法を学ぶ。
他のアプリ制作にも転用できる開発ワークフローを確立する。

## 技術スタック

### コア技術
- **フレームワーク**: Next.js 14+ (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **UIコンポーネント**: shadcn/ui
- **デプロイ**: Vercel

### 開発ツール
- **パッケージマネージャー**: npm / pnpm / yarn (選択)
- **リンター**: ESLint
- **フォーマッター**: Prettier
- **Git**: バージョン管理

## フォルダ構成

```
personal-site/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # ルートレイアウト
│   ├── page.tsx             # ホームページ
│   ├── projects/            # プロジェクト一覧ページ
│   │   ├── page.tsx
│   │   └── [slug]/          # 個別プロジェクト詳細
│   │       └── page.tsx
│   ├── contact/             # コンタクトページ
│   │   └── page.tsx
│   └── api/                 # API Routes (将来的にフォーム送信用)
│       └── contact/
│           └── route.ts
├── components/              # Reactコンポーネント
│   ├── ui/                  # shadcn/uiコンポーネント
│   ├── layout/              # レイアウトコンポーネント
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── Navigation.tsx
│   ├── sections/            # ページセクション
│   │   ├── Hero.tsx
│   │   ├── ProjectCard.tsx
│   │   └── ContactForm.tsx
│   └── common/              # 共通コンポーネント
├── lib/                     # ユーティリティ関数
│   └── utils.ts
├── data/                    # 静的データ
│   └── projects.json        # プロジェクト情報
├── public/                  # 静的ファイル
│   ├── images/
│   └── icons/
├── styles/                  # グローバルスタイル
│   └── globals.css
├── types/                   # TypeScript型定義
│   └── index.ts
├── .gitignore
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
├── DESIGN.md               # このファイル
└── README.md
```

## ページ構成

### 1. ホームページ (`/`)
- **目的**: 第一印象、自己紹介、スキルセット
- **セクション**:
  - Hero: 名前、肩書き、簡単な紹介
  - About: 詳細な自己紹介
  - Skills: 技術スタック・スキル
  - Featured Projects: 注目プロジェクト3-4件
  - CTA: コンタクトへの誘導

### 2. プロジェクト一覧ページ (`/projects`)
- **目的**: 全プロジェクトの展示
- **セクション**:
  - プロジェクトグリッド/リスト
  - フィルタリング機能（技術スタック別など、将来実装）
  - 各プロジェクトカード: サムネイル、タイトル、概要、使用技術

### 3. プロジェクト詳細ページ (`/projects/[slug]`)
- **目的**: 個別プロジェクトの詳細説明
- **セクション**:
  - プロジェクト概要
  - デモリンク、GitHubリンク
  - スクリーンショット/画像
  - 技術的な詳細
  - 課題と解決策

### 4. コンタクトページ (`/contact`)
- **目的**: 問い合わせ窓口
- **セクション**:
  - コンタクトフォーム（名前、メール、メッセージ）
  - SNSリンク
  - メールアドレス表示

## データ構造

### プロジェクト情報 (`data/projects.json`)

```json
[
  {
    "id": "project-1",
    "slug": "project-name",
    "title": "プロジェクト名",
    "description": "プロジェクトの短い説明",
    "longDescription": "詳細な説明...",
    "image": "/images/projects/project-1.jpg",
    "images": [
      "/images/projects/project-1-1.jpg",
      "/images/projects/project-1-2.jpg"
    ],
    "technologies": ["Next.js", "TypeScript", "Tailwind CSS"],
    "demoUrl": "https://demo.example.com",
    "githubUrl": "https://github.com/username/project",
    "featured": true,
    "date": "2024-01"
  }
]
```

### TypeScript型定義 (`types/index.ts`)

```typescript
export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  images: string[];
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
  date: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}
```

## コンポーネント設計

### レイアウトコンポーネント

#### Header
- ロゴ/名前
- ナビゲーションメニュー
- レスポンシブ対応（モバイルメニュー）

#### Navigation
- Home, Projects, Contact へのリンク
- アクティブ状態の表示

#### Footer
- SNSリンク
- コピーライト
- 簡単な自己紹介

### セクションコンポーネント

#### Hero
- 名前、肩書き
- 簡単な紹介文
- CTAボタン

#### ProjectCard
- プロジェクト画像
- タイトル
- 短い説明
- 使用技術タグ
- 詳細へのリンク

#### ContactForm
- フォーム入力フィールド（名前、メール、メッセージ）
- バリデーション
- 送信ボタン
- 送信状態の表示

## スタイリング方針

### Tailwind CSS設定
- カスタムカラーパレット
- タイポグラフィ設定
- ブレークポイント
- アニメーション

### デザインシステム
- **カラー**: プライマリ、セカンダリ、アクセント、ニュートラル
- **タイポグラフィ**: 見出し（H1-H6）、本文、キャプション
- **スペーシング**: 一貫したマージン・パディング
- **コンポーネント**: ボタン、カード、フォーム要素の統一感

## 開発ワークフロー

### フェーズ1: セットアップ
1. Next.jsプロジェクト初期化
2. 依存関係インストール（Tailwind CSS, shadcn/ui等）
3. フォルダ構成作成
4. 基本設定ファイル作成

### フェーズ2: 基本実装
1. レイアウトコンポーネント作成
2. ホームページ実装
3. プロジェクト一覧ページ実装
4. プロジェクト詳細ページ実装

### フェーズ3: 機能実装
1. コンタクトフォームUI実装
2. プロジェクトデータ統合
3. レスポンシブ対応

### フェーズ4: 拡張・最適化
1. アニメーション追加
2. SEO最適化
3. パフォーマンス最適化
4. アクセシビリティ改善

### フェーズ5: デプロイ
1. Gitリポジトリ作成
2. Vercelにデプロイ
3. カスタムドメイン設定（オプション）

## MCP/スキル/エージェント活用ポイント

- **コード生成**: コンポーネントの雛形作成
- **リファクタリング**: コード品質向上
- **デバッグ**: 問題解決
- **設計レビュー**: アーキテクチャの改善提案
- **ドキュメント生成**: README、コメント作成

## 今後の拡張可能性

- ブログ機能（MDX）
- ダークモード切り替え
- 多言語対応（i18n）
- アニメーション強化（Framer Motion）
- CMS統合（Contentful, Sanityなど）
- アナリティクス（Google Analytics, Vercel Analytics）
- 検索機能（Algolia）

---

**最終更新**: 2026-01-02
**バージョン**: 1.0
