# 0002. TypeScriptの採用

**日付**: 2026-01-02
**ステータス**: 承認済み

## コンテキスト

開発言語として、JavaScriptまたはTypeScriptのどちらを採用するか決定する必要があった。

ポートフォリオサイトは比較的小規模だが：
- 型安全性による開発体験の向上
- コードの可読性とメンテナンス性
- 将来的な拡張性
- 学習とスキルアップの観点

## 決定内容

**TypeScriptを採用する**

## 理由

### 1. 型安全性
```typescript
// TypeScript: コンパイル時にエラー検出
interface Project {
  title: string;
  description: string;
}

function displayProject(project: Project) {
  console.log(project.title); // ✅ 安全
  console.log(project.price); // ❌ エラー: プロパティが存在しない
}

// JavaScript: 実行時までエラーがわからない
```

### 2. 優れた開発体験
- **IntelliSense**: エディタの自動補完が強力
- **リファクタリング**: 型情報を元に安全にリネーム・移動
- **ドキュメント**: 型定義自体がドキュメントになる

### 3. バグの早期発見
- コンパイル時に多くのバグを検出
- null/undefined関連のエラーを防ぐ
- typo（タイプミス）を防ぐ

### 4. エコシステムとの親和性
- Next.js: TypeScript完全サポート
- shadcn/ui: TypeScriptで書かれている
- 多くのライブラリが型定義を提供

### 5. スキルアップ
- TypeScriptは業界標準になりつつある
- 学習投資の価値が高い
- 他プロジェクトへの転用可能性

### 6. コードの可読性
```typescript
// 型定義から構造が明確
interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

// vs JavaScript（構造が不明確）
const formData = {
  name: "",
  email: "",
  message: ""
}
```

## 結果

### ポジティブ
- ✅ 型安全なコード
- ✅ 優れた開発体験（IntelliSense）
- ✅ バグの早期発見
- ✅ リファクタリングが容易
- ✅ ドキュメント性の向上

### トレードオフ
- ⚠️ 学習コスト（型システムの理解が必要）
- ⚠️ ビルド時間のわずかな増加
- ⚠️ 型定義の記述が必要

## 代替案

### JavaScript
- **メリット**: シンプル、学習コスト低い、セットアップ不要
- **デメリット**: 型安全性なし、大規模化すると保守が困難
- **結論**: 小規模でも型安全性のメリットが大きい

### JSDoc + JavaScript
- **メリット**: JavaScriptのまま型チェック可能
- **デメリット**: TypeScriptほど厳密ではない、記述が冗長
- **結論**: 中途半端、TypeScriptの方が優れている

## 設定方針

### strictモードを有効化
```json
{
  "compilerOptions": {
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true
  }
}
```

最大限の型安全性を得るため、厳格な設定を採用。

### anyの使用を避ける
- 型が不明な場合は `unknown` を使用
- 段階的に型を絞り込む (Type Narrowing)

## 参考資料

- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [TypeScript Deep Dive](https://basarat.gitbook.io/typescript/)
