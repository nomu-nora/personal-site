# Claude.md - プロジェクトコンテキストとガイドライン

このファイルは、Claude Codeがこのプロジェクトを理解し、一貫性のある開発を行うための重要なコンテキストを提供します。

## プロジェクト概要

### 目的
このプロジェクトは二重の目的を持っています：

1. **個人ポートフォリオサイトの構築**
   - プロフェッショナルな個人サイトの制作
   - プロジェクト紹介、スキルセット、コンタクト機能を提供

2. **開発ワークフローの確立と学習**
   - Claude Code（MCP、スキル、エージェント）を活用した開発フローの構築
   - 再現可能な開発パターンの確立
   - 他のプロジェクトにも転用可能なベストプラクティスの蓄積

### プロジェクトビジョン
- **品質**: 高品質でメンテナブルなコード
- **学習**: 開発プロセスそのものが学習教材となる
- **再利用**: 他プロジェクトへの転用を前提とした設計
- **ドキュメント**: 決定事項と理由を明確に記録

## 技術スタック

### コア技術
- **フレームワーク**: Next.js 14+ (App Router)
  - バージョン: 14.2.23+
  - 公式ドキュメント: https://nextjs.org/docs
  - 理由: モダンなReactフレームワーク、SSG/SSR対応、優れた開発体験
- **言語**: TypeScript
  - バージョン: 5.x
  - 公式ドキュメント: https://www.typescriptlang.org/docs/
  - 理由: 型安全性、開発体験向上、バグの早期発見
- **ライブラリ**: React
  - バージョン: 18.3.1+
  - 公式ドキュメント: https://react.dev/
  - 理由: Next.jsの基盤、コンポーネントベース開発
- **スタイリング**: Tailwind CSS
  - バージョン: 3.4.17+
  - 公式ドキュメント: https://tailwindcss.com/docs
  - 理由: ユーティリティファースト、高速開発、一貫性のあるデザイン
- **UIライブラリ**: shadcn/ui
  - バージョン: 最新（コピー&ペースト方式）
  - 公式ドキュメント: https://ui.shadcn.com/
  - 理由: コピー&カスタマイズ可能、Tailwindベース、モダンなコンポーネント

### 開発環境
- **Node.js**: 18.17+ 推奨
- **パッケージマネージャー**: npm
- **エディタ**: VSCode / Cursor 推奨

### デプロイ・インフラ
- **ホスティング**: Vercel
  - 公式ドキュメント: https://vercel.com/docs
  - 理由: Next.jsとの親和性、簡単なCI/CD、無料枠が充実

### ドキュメント参照の重要性
⚠️ **常に最新の公式ドキュメントを確認すること**
- 古いバージョンのドキュメントや非公式の情報源に依存しない
- 実装前に該当するAPIや機能の公式ドキュメントを確認
- 不明点は公式ドキュメント → GitHub Issues の順で確認

## 開発原則

### 1. ドキュメントファースト
- **すべての決定を記録する**
  - 技術選定の理由を `docs/decisions/` に記録（ADR形式）
  - 開発状況を `docs/development/` に記録
  - 問題と解決策を `docs/troubleshooting/` に記録

### 2. 段階的な開発
- **いきなり実装しない**
  1. 要件の明確化
  2. 設計とプランニング
  3. 実装
  4. レビューと改善
  5. ドキュメント更新

### 3. コードの品質
- **シンプルさを優先**
  - 過度な抽象化を避ける
  - YAGNI (You Aren't Gonna Need It) 原則
  - 3回繰り返すまで抽象化しない
- **型安全性**
  - `any` の使用を避ける
  - 適切な型定義を行う

### 4. 一貫性
- **命名規則**
  - コンポーネント: PascalCase (`ProjectCard.tsx`)
  - ファイル/フォルダ: kebab-case または PascalCase
  - 変数/関数: camelCase
  - 定数: UPPER_SNAKE_CASE
- **ファイル構成**
  - 1ファイル1責務
  - 関連するファイルは同じディレクトリに

## ファイル・フォルダ構成ルール

### ディレクトリ構造
```
personal-site/
├── .claude/              # Claude Code設定（自動生成）
├── docs/                 # プロジェクトドキュメント
│   ├── decisions/       # ADR (Architecture Decision Records)
│   ├── development/     # 開発状況・進捗
│   └── troubleshooting/ # 問題と解決策
├── app/                 # Next.js App Router
│   ├── (routes)/       # ルート定義
│   └── api/            # API Routes
├── components/          # Reactコンポーネント
│   ├── ui/             # shadcn/uiコンポーネント
│   ├── layout/         # レイアウト（Header, Footer等）
│   ├── sections/       # ページセクション
│   └── common/         # 共通コンポーネント
├── lib/                 # ユーティリティ関数
├── data/                # 静的データ（JSON等）
├── public/              # 静的アセット
├── styles/              # グローバルスタイル
├── types/               # TypeScript型定義
└── [設定ファイル群]
```

### コンポーネント配置ルール
- **ui/**: shadcn/uiから追加されたコンポーネント（基本的に編集しない）
- **layout/**: ページ全体で共有するレイアウトコンポーネント
- **sections/**: ページ内の大きなセクション（Hero, About等）
- **common/**: 複数箇所で使われる小さなコンポーネント

## コーディング規約

### TypeScript
```typescript
// ✅ Good: 明示的な型定義
interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
}

export function ProjectCard({ title, description, technologies }: ProjectCardProps) {
  // ...
}

// ❌ Bad: any の使用
function ProjectCard(props: any) {
  // ...
}
```

### React/Next.js
- **Server Componentsを優先**
  - クライアントコンポーネントは必要な場合のみ `'use client'`
- **Props の型定義を明示**
- **デフォルトエクスポートを使用** (Next.js App Routerのページ)

### Tailwind CSS
```tsx
// ✅ Good: 意味のあるクラスのグルーピング
<div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-md">

// ❌ Bad: 過度に長いクラス名（コンポーネント分割を検討）
<div className="flex items-center justify-between p-4 mb-2 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 dark:border-gray-700...">
```

## Git運用ルール

### ブランチ戦略
- **main**: 本番相当のコード（デプロイ可能な状態）
- **feature/[機能名]**: 新機能開発
- **fix/[修正内容]**: バグ修正
- **docs/[ドキュメント名]**: ドキュメント更新

### コミットメッセージ
Conventional Commits形式を採用
```
<type>(<scope>): <subject>

<body>

<footer>
```

**Type:**
- `feat`: 新機能
- `fix`: バグ修正
- `docs`: ドキュメント
- `style`: コードフォーマット
- `refactor`: リファクタリング
- `test`: テスト追加・修正
- `chore`: ビルド・補助ツール

**例:**
```
feat(components): add Hero section component

- Create Hero component with animation
- Add responsive design support
- Integrate with Tailwind CSS

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
```

## Claude Code使用時のガイドライン

### プロンプト原則
1. **具体的な指示**
   - 「リファクタリングして」ではなく「ProjectCard.tsxをServer Componentに変換して」
2. **コンテキストの共有**
   - 関連ファイルを事前に読み込む
   - 設計ドキュメントを参照する
3. **段階的な実装**
   - 大きな変更は小さなステップに分割

### 実装前の確認事項
- [ ] 関連するドキュメント（DESIGN.md, ADR等）を確認したか
- [ ] 既存のコードパターンに従っているか
- [ ] 型定義は適切か
- [ ] テストは必要か（必要な場合、実装方針は？）

### 実装後の確認事項
- [ ] コードレビュー（可能であれば）
- [ ] ビルドエラーがないか (`npm run build`)
- [ ] Lintエラーがないか (`npm run lint`)
- [ ] ドキュメント更新が必要か
- [ ] 開発状況ログの更新

## データ管理

### プロジェクト情報
- **場所**: `data/projects.json`
- **型定義**: `types/index.ts` の `Project` interface
- **画像**: `public/images/projects/`

### 環境変数
- **開発**: `.env.local` (Gitにコミットしない)
- **本番**: Vercelの環境変数設定
- **必要な変数**: `docs/development/environment.md` に記載

## パフォーマンス・最適化

### 画像最適化
- Next.js `<Image>` コンポーネントを使用
- WebP形式を優先
- 適切なサイズの画像を用意

### バンドルサイズ
- 不要な依存関係を避ける
- Dynamic Importを活用（必要に応じて）

## アクセシビリティ

- セマンティックHTMLを使用
- 適切なARIA属性
- キーボード操作対応
- カラーコントラスト確保

## セキュリティ

- 環境変数の適切な管理
- XSS対策（React/Next.jsのデフォルト機能を活用）
- フォーム送信時のバリデーション
- APIキーの漏洩防止

## トラブルシューティング

問題が発生した場合：
1. `docs/troubleshooting/` を確認
2. 該当する問題がない場合、新規ドキュメント作成
3. 問題、原因、解決策を記録

## プロジェクト固有のルール

### このプロジェクト特有の制約
- **学習目的**: 過度に複雑にしない、段階的に機能追加
- **ドキュメント重視**: コードだけでなく、プロセスも記録
- **再利用性**: 他プロジェクトへの転用を意識

### 優先順位
1. ドキュメントとプロセスの確立
2. 基本機能の実装
3. 拡張機能の追加
4. 最適化・改善

## 参考リンク

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Conventional Commits](https://www.conventionalcommits.org/)

---

**重要**: このファイルは生きたドキュメントです。プロジェクトの進化に応じて更新してください。

**最終更新**: 2026-01-02
**バージョン**: 1.0
