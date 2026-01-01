# 環境設定・環境変数

## 開発環境

### 必須ソフトウェア

| ソフトウェア | バージョン | 確認コマンド |
|-------------|-----------|-------------|
| Node.js | 18.17+ | `node --version` |
| npm | 9+ | `npm --version` |
| Git | 最新 | `git --version` |

### 推奨ツール

- **エディタ**: VSCode, Cursor, WebStorm等
- **ブラウザ**: Chrome (開発者ツール), Firefox
- **ターミナル**: iTerm2 (macOS), Windows Terminal等

### VSCode拡張機能（推奨）

```json
{
  "recommendations": [
    "bradlc.vscode-tailwindcss",
    "esbenp.prettier-vscode",
    "dbaeumer.vscode-eslint",
    "ms-vscode.vscode-typescript-next",
    "usernamehw.errorlens"
  ]
}
```

## プロジェクトセットアップ

### 初回セットアップ

```bash
# リポジトリクローン（まだGitリポジトリ化していない場合はスキップ）
git clone <repository-url>
cd personal-site

# 依存関係インストール
npm install

# 開発サーバー起動
npm run dev
```

ブラウザで http://localhost:3000 にアクセス

### 利用可能なコマンド

```bash
# 開発サーバー起動
npm run dev

# プロダクションビルド
npm run build

# プロダクションサーバー起動（ビルド後）
npm start

# Lintチェック
npm run lint

# Lint自動修正
npm run lint -- --fix
```

## 環境変数

### 開発環境 (.env.local)

プロジェクトルートに `.env.local` ファイルを作成（Gitにはコミットしない）

```bash
# .env.local

# サイト設定
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME="Your Portfolio"

# コンタクトフォーム（実装時に追加）
# Resend使用の場合
# RESEND_API_KEY=re_xxxxxxxxxxxx
# RESEND_FROM_EMAIL=onboarding@resend.dev
# RESEND_TO_EMAIL=your-email@example.com

# EmailJS使用の場合
# NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_xxxxxxx
# NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xxxxxxx
# NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxx

# アナリティクス（オプション）
# NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

### 本番環境（Vercel）

Vercelダッシュボードで設定：
1. Project Settings → Environment Variables
2. 本番用の値を設定

必要な環境変数：
- コンタクトフォーム関連
- アナリティクス関連（オプション）

### 環境変数の命名規則

- **NEXT_PUBLIC_**: クライアント側でアクセス可能（公開OK）
- **なし**: サーバー側のみ（秘密情報）

⚠️ **注意**: API キーなど秘密情報は `NEXT_PUBLIC_` を付けない

## ポート設定

デフォルト: `3000`

変更する場合:
```bash
# package.jsonのdevスクリプトを変更
"dev": "next dev -p 3001"
```

または環境変数:
```bash
PORT=3001 npm run dev
```

## 依存関係

### 主要な依存関係

現在の主要パッケージ:
```json
{
  "dependencies": {
    "next": "^14.2.23",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "clsx": "^2.1.1",
    "tailwind-merge": "^3.4.0"
  },
  "devDependencies": {
    "typescript": "^5",
    "@types/react": "^18",
    "@types/node": "^22",
    "tailwindcss": "^3.4.17",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.49",
    "eslint": "^8",
    "eslint-config-next": "^14.2.23"
  }
}
```

### 今後追加予定

- shadcn/ui関連
  - `@radix-ui/*`: UIプリミティブ
  - `class-variance-authority`: スタイルバリアント管理
  - `lucide-react`: アイコン
- フォーム関連（実装時）
  - `react-hook-form`: フォーム管理
  - `zod`: バリデーション
- その他（必要に応じて）
  - `framer-motion`: アニメーション
  - `gray-matter`: MDX解析
  - `next-themes`: ダークモード

## トラブルシューティング

### ポートが既に使用されている

```bash
# プロセスを確認
lsof -i :3000

# プロセスを終了
kill -9 <PID>

# または別のポートを使用
PORT=3001 npm run dev
```

### node_modules関連のエラー

```bash
# node_modulesを削除して再インストール
rm -rf node_modules package-lock.json
npm install
```

### キャッシュクリア

```bash
# Next.jsキャッシュクリア
rm -rf .next

# 再ビルド
npm run build
```

### TypeScriptエラー

```bash
# 型チェック
npx tsc --noEmit

# VSCodeを再起動
# Cmd+Shift+P → "TypeScript: Restart TS Server"
```

## セキュリティ

### .env.localの管理

⚠️ **絶対にコミットしない**
- `.gitignore` に `.env*.local` が含まれているか確認
- 機密情報は環境変数で管理

### 環境変数のサンプル

`.env.example` を作成（値は含めず、キーのみ）：
```bash
# .env.example
NEXT_PUBLIC_SITE_URL=
RESEND_API_KEY=
```

チーム開発の場合、これをコミット。

## 更新履歴

- 2026-01-02: 初版作成
