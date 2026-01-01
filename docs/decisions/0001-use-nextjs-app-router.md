# 0001. Next.js App Routerの採用

**日付**: 2026-01-02
**ステータス**: 承認済み

## コンテキスト

個人ポートフォリオサイトを構築するにあたり、Reactベースのフレームワークを選定する必要があった。候補として以下を検討：
- Next.js (Pages Router)
- Next.js (App Router)
- Vite + React Router
- Astro
- Remix

また、サイトの特性として：
- 静的コンテンツが中心（プロジェクト紹介、自己紹介）
- SEO対応が重要
- パフォーマンスとユーザー体験の両立
- 将来的なブログ機能追加の可能性

## 決定内容

**Next.js 14+ のApp Routerを採用する**

## 理由

### 1. React Server Components (RSC)のサポート
- デフォルトでサーバーコンポーネント、必要な箇所のみクライアントコンポーネント
- バンドルサイズの削減とパフォーマンス向上
- データフェッチの効率化

### 2. ファイルベースルーティング
- 直感的なルート定義
- レイアウトのネスト対応
- ローディング・エラー状態の統一的な管理

### 3. 優れたDX (Developer Experience)
- TypeScript完全サポート
- 高速なHMR
- 充実したドキュメント

### 4. SEO・パフォーマンス
- SSG (Static Site Generation) 標準対応
- 自動画像最適化
- フォント最適化
- メタデータAPI

### 5. エコシステム
- Vercelとの親和性（簡単なデプロイ）
- 豊富なコミュニティとライブラリ
- shadcn/uiなどモダンUIライブラリとの相性

### 6. 将来性
- Next.jsは継続的に進化
- App Routerが今後の標準
- Pages Routerからの移行パスもある

## 結果

### ポジティブ
- ✅ 高速なサイト（SSG活用）
- ✅ 優れたSEO
- ✅ モダンな開発体験
- ✅ スケーラビリティ（将来の機能追加に対応）

### トレードオフ
- ⚠️ App Routerは比較的新しく、学習コストがある
- ⚠️ Pages Routerに比べて情報が少ない場合がある
- ⚠️ フレームワーク依存度が高い

## 代替案

### Pages Router
- **メリット**: 成熟、情報が豊富、シンプル
- **デメリット**: RSC未対応、将来的に古くなる
- **結論**: 学習目的でモダンな方を選択

### Vite + React Router
- **メリット**: 軽量、柔軟性が高い
- **デメリット**: SSG/SSRを自分で実装、SEO対応が手間
- **結論**: ポートフォリオサイトにはNext.jsの方が適している

### Astro
- **メリット**: 超高速、マルチフレームワーク対応
- **デメリット**: Reactエコシステムから外れる、インタラクティブ性が限定的
- **結論**: React学習目的には合わない

### Remix
- **メリット**: モダン、ネストルーティング、優れたデータフェッチ
- **デメリット**: Next.jsより情報が少ない、エコシステムが小さい
- **結論**: Next.jsの方が安定していて情報が豊富

## 参考資料

- [Next.js App Router Documentation](https://nextjs.org/docs/app)
- [React Server Components](https://react.dev/blog/2023/03/22/react-labs-what-we-have-been-working-on-march-2023#react-server-components)
