# Personal Portfolio Site

個人ポートフォリオサイト - Next.js, TypeScript, Tailwind CSSで構築

## 技術スタック

- **フレームワーク**: Next.js 14+ (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **UIコンポーネント**: shadcn/ui (予定)
- **デプロイ**: Vercel

## 機能

- ✅ ポートフォリオ/プロジェクト紹介
- ✅ コンタクトフォーム
- 🚧 レスポンシブデザイン
- 🚧 ダークモード対応 (将来)

## セットアップ

### 必要な環境

- Node.js 18.17以上
- npm / yarn / pnpm

### インストール

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開く

## プロジェクト構成

```
personal-site/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # ルートレイアウト
│   ├── page.tsx           # ホームページ
│   ├── projects/          # プロジェクト一覧
│   ├── contact/           # コンタクトページ
│   └── api/               # API Routes
├── components/            # Reactコンポーネント
│   ├── ui/               # shadcn/uiコンポーネント
│   ├── layout/           # レイアウトコンポーネント
│   ├── sections/         # ページセクション
│   └── common/           # 共通コンポーネント
├── lib/                  # ユーティリティ関数
├── data/                 # 静的データ (JSON)
├── public/               # 静的ファイル
├── styles/               # グローバルスタイル
└── types/                # TypeScript型定義
```

## 開発コマンド

```bash
# 開発サーバー起動
npm run dev

# プロダクションビルド
npm run build

# プロダクションサーバー起動
npm start

# Lintチェック
npm run lint
```

## 設計ドキュメント

詳細な設計については [DESIGN.md](./DESIGN.md) を参照してください。

## 開発ワークフロー

このプロジェクトは、Claude Code (MCP, スキル, エージェント) を活用した開発ワークフローの実験でもあります。

### 開発フェーズ

- [x] フェーズ1: セットアップと設計
- [ ] フェーズ2: 基本実装
- [ ] フェーズ3: 機能実装
- [ ] フェーズ4: 拡張・最適化
- [ ] フェーズ5: デプロイ

## ライセンス

MIT
