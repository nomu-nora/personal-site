# トラブルシューティングガイド

このディレクトリには、開発中に遭遇した問題と解決策を記録します。

## なぜトラブルシューティングを記録するか

- 同じ問題に再度遭遇した時に素早く解決できる
- チームメンバーや将来の自分が参考にできる
- 問題解決のプロセスを学習できる
- よくある問題のナレッジベース

## 記録形式

各トラブルシューティングドキュメントは以下の形式で記録：

```markdown
# [問題のタイトル]

**日付**: YYYY-MM-DD
**カテゴリ**: [ビルド / 開発環境 / デプロイ / パフォーマンス / その他]
**重要度**: [高 / 中 / 低]

## 症状

具体的に何が起こったか、エラーメッセージ等

## 環境

- OS:
- Node.js:
- npm:
- その他関連情報

## 原因

問題の根本原因

## 解決策

ステップバイステップの解決方法

## 予防策

同じ問題を防ぐ方法

## 参考リンク

- 関連ドキュメント
- Stack Overflow等
```

## よくある問題（FAQ）

### 開発環境

#### Q: `npm run dev` が起動しない
**解決策**:
1. ポートが使用されていないか確認: `lsof -i :3000`
2. node_modulesを再インストール: `rm -rf node_modules && npm install`
3. キャッシュクリア: `rm -rf .next`

#### Q: TypeScriptのエラーが消えない
**解決策**:
1. VSCodeのTS Serverを再起動: Cmd+Shift+P → "TypeScript: Restart TS Server"
2. `npx tsc --noEmit` で型チェック実行
3. `tsconfig.json` の設定を確認

### ビルド

#### Q: `npm run build` が失敗する
**解決策**:
1. Lintエラーを確認: `npm run lint`
2. TypeScriptエラーを確認: `npx tsc --noEmit`
3. 依存関係を確認: `npm install`

### スタイリング

#### Q: Tailwindのクラスが効かない
**解決策**:
1. `tailwind.config.ts` の `content` パスを確認
2. 開発サーバーを再起動
3. `globals.css` で `@tailwind` ディレクティブが読み込まれているか確認

### Git

#### Q: `.env.local` をコミットしてしまった
**解決策**:
```bash
# 最新コミットから削除
git rm --cached .env.local
git commit --amend

# GitHubなどにpush済みの場合は履歴から完全削除が必要
# 注意: 機密情報が漏洩した場合はキーを無効化・再発行
```

## 未解決の問題

現在未解決の問題はありません。

問題が発生した場合、このセクションに記録してください。

## トラブルシューティングドキュメント一覧

現在ドキュメントはありません。

問題が発生したら、以下の形式でファイルを作成：
- ファイル名: `[日付]-[問題のタイトル].md`
- 例: `2026-01-02-build-error-typescript.md`

## 外部リソース

### 公式ドキュメント
- [Next.js Troubleshooting](https://nextjs.org/docs/messages)
- [TypeScript FAQ](https://www.typescriptlang.org/docs/handbook/2/faq.html)
- [Tailwind CSS Troubleshooting](https://tailwindcss.com/docs/installation#troubleshooting)

### コミュニティ
- [Next.js GitHub Discussions](https://github.com/vercel/next.js/discussions)
- [Stack Overflow - Next.js](https://stackoverflow.com/questions/tagged/next.js)
- [Tailwind CSS Discord](https://tailwindcss.com/discord)

## 更新方法

1. 問題に遭遇したら、症状・原因・解決策を記録
2. 新規ファイル作成: `docs/troubleshooting/[日付]-[タイトル].md`
3. このREADMEの一覧に追加
4. コミット: `docs: add troubleshooting for [問題]`

---

**最終更新**: 2026-01-02
