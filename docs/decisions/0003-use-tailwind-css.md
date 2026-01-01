# 0003. Tailwind CSSの採用

**日付**: 2026-01-02
**ステータス**: 承認済み

## コンテキスト

スタイリング手法として以下を検討：
- Tailwind CSS
- CSS Modules
- Styled Components (CSS-in-JS)
- Emotion (CSS-in-JS)
- プレーンCSS/Sass

要件：
- 高速な開発
- 一貫性のあるデザイン
- レスポンシブ対応
- ダークモード対応（将来）
- パフォーマンス

## 決定内容

**Tailwind CSSを採用する**

## 理由

### 1. ユーティリティファーストの開発速度
```tsx
// Tailwind: HTMLとスタイルが一体
<div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-md">
  <h2 className="text-xl font-bold">Title</h2>
</div>

// vs CSS Modules: 別ファイルが必要
<div className={styles.container}>
  <h2 className={styles.title}>Title</h2>
</div>
```

### 2. デザインシステムが組み込み済み
- **カラーパレット**: 一貫した色使い
- **スペーシング**: 8px基準のスケール
- **タイポグラフィ**: プリセットされたフォントサイズ
- **ブレークポイント**: レスポンシブ対応が容易

```tsx
// レスポンシブが簡単
<div className="text-sm md:text-base lg:text-lg">
  Responsive text
</div>
```

### 3. パフォーマンス
- **PurgeCSS統合**: 未使用のスタイルを自動削除
- **最小限のCSS**: プロダクションビルドで数KB
- **ランタイムコストなし**: CSS-in-JSと違いJSランタイム不要

### 4. エコシステム
- **shadcn/ui**: Tailwindベース
- **豊富なプラグイン**: Typography, Forms等
- **大規模コミュニティ**: 情報が豊富

### 5. メンテナンス性
- **一貫性**: デザイントークンで統一
- **命名不要**: クラス名を考える必要がない
- **スコープ問題なし**: グローバルCSSの衝突がない

### 6. 学習曲線
- **直感的**: HTMLを見ればスタイルがわかる
- **補完が効く**: エディタ拡張で自動補完
- **業界標準**: 多くのプロジェクトで採用

## 結果

### ポジティブ
- ✅ 高速な開発
- ✅ 一貫性のあるデザイン
- ✅ レスポンシブが容易
- ✅ パフォーマンスが高い
- ✅ メンテナンスしやすい

### トレードオフ
- ⚠️ クラス名が長くなる場合がある
- ⚠️ HTMLが肥大化する可能性
- ⚠️ カスタムデザインの場合、設定が必要
- ⚠️ 学習が必要（ユーティリティクラスの暗記）

### 対策
- **長いクラス名**: コンポーネント化で対応
- **HTML肥大化**: 適切な粒度でコンポーネント分割
- **カスタムデザイン**: `tailwind.config.ts` で拡張

## 代替案

### CSS Modules
- **メリット**: スコープ付きCSS、慣れたCSS記法
- **デメリット**: ファイル分割、命名が必要、一貫性の維持が手動
- **結論**: Tailwindの方が高速で一貫性がある

### Styled Components
- **メリット**: CSS-in-JS、動的スタイル、テーマ機能
- **デメリット**: ランタイムコスト、SSR設定が複雑、バンドルサイズ増加
- **結論**: Next.js App RouterとRSCでは相性が悪い

### Emotion
- **メリット**: Styled Componentsより軽量、柔軟
- **デメリット**: 同様にランタイムコスト、設定が必要
- **結論**: Tailwindの方がシンプルで高速

### プレーンCSS/Sass
- **メリット**: シンプル、学習不要
- **デメリット**: スコープ問題、一貫性の維持が困難、デザインシステムなし
- **結論**: 規模が大きくなると保守が困難

## 設定方針

### カスタムテーマ
```typescript
// tailwind.config.ts
export default {
  theme: {
    extend: {
      colors: {
        primary: {...},
        secondary: {...},
      },
    },
  },
}
```

### クラスの整理
長いクラス名は `cn()` ユーティリティで管理：
```typescript
import { cn } from "@/lib/utils"

<div className={cn(
  "flex items-center justify-between",
  "p-4 bg-white rounded-lg shadow-md",
  isActive && "border-2 border-blue-500"
)}>
```

## 参考資料

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Tailwind CSS Best Practices](https://tailwindcss.com/docs/reusing-styles)
