# 0004. shadcn/uiの採用

**日付**: 2026-01-02
**ステータス**: 承認済み

## コンテキスト

UIコンポーネントライブラリとして以下を検討：
- shadcn/ui
- Material-UI (MUI)
- Chakra UI
- Ant Design
- カスタムコンポーネントのみ（ライブラリなし）

要件：
- カスタマイズ性
- モダンなデザイン
- アクセシビリティ
- Tailwind CSSとの親和性
- バンドルサイズ

## 決定内容

**shadcn/uiを採用する**

## 理由

### 1. コピー&ペーストアプローチ
```bash
# npm経由でインストールするのではなく、コードをコピー
npx shadcn-ui@latest add button

# → components/ui/button.tsx が生成される
```

**メリット**:
- ✅ 完全にカスタマイズ可能（自分のコードになる）
- ✅ 依存関係が最小限
- ✅ ライブラリのバージョンに縛られない
- ✅ 必要なコンポーネントのみ追加

### 2. Tailwind CSSベース
shadcn/uiはTailwind CSSで構築されている：
```tsx
// shadcn/uiのButton
<Button className="bg-primary hover:bg-primary/90">
  Click me
</Button>

// 既存のTailwindクラスと完全に統合
<Button className="mt-4 w-full">
  Full width button
</Button>
```

### 3. Radix UI基盤
- **アクセシビリティ**: ARIA属性が適切に設定
- **キーボード操作**: 標準に準拠
- **フォーカス管理**: 適切なフォーカストラップ
- **WAI-ARIA**: アクセシビリティ標準に準拠

### 4. モダンなデザイン
- 洗練されたUIコンポーネント
- アニメーション対応（class-variance-authority使用）
- ダークモード対応

### 5. TypeScript完全サポート
```typescript
// 型安全なprops
import { Button } from "@/components/ui/button"

<Button
  variant="outline"    // ✅ 型チェック
  size="lg"           // ✅ 型チェック
  disabled={false}    // ✅ 型チェック
>
  Click
</Button>
```

### 6. ゼロランタイムコスト
- CSS-in-JSではないため、JSランタイムコストなし
- Tailwind CSSなのでビルド時に最適化
- 必要なコンポーネントのみバンドル

### 7. 学習価値
- コンポーネントのコードを読んで学べる
- Radix UIの使い方を学べる
- ベストプラクティスを学べる

## 結果

### ポジティブ
- ✅ 完全なカスタマイズ性
- ✅ Tailwind CSSとの完璧な統合
- ✅ アクセシビリティ標準準拠
- ✅ モダンで洗練されたデザイン
- ✅ 軽量（必要なものだけ）
- ✅ TypeScript完全サポート

### トレードオフ
- ⚠️ 自分でコードを管理する必要がある
- ⚠️ アップデートは手動（再コピーが必要）
- ⚠️ コンポーネント数が少ない（MUIなどと比較）

### 対策
- **管理負担**: 小規模プロジェクトなので問題なし
- **アップデート**: 必要に応じて個別にアップデート
- **コンポーネント不足**: 必要なら自作で補完

## 代替案

### Material-UI (MUI)
- **メリット**: コンポーネント数が豊富、成熟、エコシステム
- **デメリット**:
  - Material Designに縛られる
  - バンドルサイズが大きい
  - カスタマイズが複雑
  - Tailwindとの統合が難しい
- **結論**: オーバースペック、デザインの自由度が低い

### Chakra UI
- **メリット**: 使いやすい、アクセシビリティ重視、テーマ機能
- **デメリット**:
  - CSS-in-JS（Emotionベース）
  - ランタイムコスト
  - Tailwindとの併用が困難
- **結論**: Next.js App Router + RSCとの相性が悪い

### Ant Design
- **メリット**: 企業向け、豊富なコンポーネント
- **デメリット**:
  - Ant Designスタイルに縛られる
  - カスタマイズが困難
  - 大きなバンドルサイズ
- **結論**: 個人サイトには不向き

### カスタムコンポーネントのみ
- **メリット**: 完全な自由、軽量
- **デメリット**:
  - アクセシビリティの実装が困難
  - 時間がかかる
  - バグが発生しやすい
- **結論**: アクセシビリティを考慮すると非効率

## 使用コンポーネント（予定）

初期フェーズで使用予定：
- Button
- Card
- Input
- Textarea
- Form
- Navigation Menu

将来的に追加検討：
- Dialog
- Toast
- Dropdown Menu
- Tabs

## 参考資料

- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [Radix UI](https://www.radix-ui.com/)
- [class-variance-authority](https://cva.style/docs)
