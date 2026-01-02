
import { DesignTheme, ThemeColors, Service, CaseStudy } from './types';

export const THEMES: Record<DesignTheme, ThemeColors> = {
  [DesignTheme.MIDNIGHT]: {
    bg: 'bg-slate-950',
    surface: 'bg-slate-900',
    text: 'text-slate-50',
    textMuted: 'text-slate-400',
    primary: 'bg-indigo-600',
    accent: 'text-indigo-400',
    border: 'border-slate-800'
  },
  [DesignTheme.TRUST]: {
    bg: 'bg-gray-50',
    surface: 'bg-white',
    text: 'text-slate-900',
    textMuted: 'text-slate-500',
    primary: 'bg-blue-600',
    accent: 'text-blue-700',
    border: 'border-gray-200'
  },
  [DesignTheme.MINIMAL]: {
    bg: 'bg-[#FAF9F6]',
    surface: 'bg-white',
    text: 'text-black',
    textMuted: 'text-stone-500',
    primary: 'bg-black',
    accent: 'text-black',
    border: 'border-black'
  }
};

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'AI自動化ワークフロー',
    description: '定型業務、請求書処理、データ入力作業をAIで自動化し、人的ミスをゼロにします。',
    icon: '⚡'
  },
  {
    id: 's2',
    title: 'カスタムAIチャットボット',
    description: '社内ナレッジや顧客対応を最適化する、貴社専用のインテリジェントなチャットUIを構築します。',
    icon: '💬'
  },
  {
    id: 's3',
    title: 'データ分析・可視化AI',
    description: '散らばったデータをAIが要約・分析。経営判断に必要なインサイトをリアルタイムで提供します。',
    icon: '📊'
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'c1',
    title: '不動産管理の自動応答システム',
    category: 'カスタマーサポート',
    result: '月間120時間の工数削減',
    imageUrl: 'https://picsum.photos/seed/realestate/600/400'
  },
  {
    id: 'c2',
    title: '製造業向け在庫予測AI',
    category: 'サプライチェーン',
    result: '在庫過不足率 15% 改善',
    imageUrl: 'https://picsum.photos/seed/factory/600/400'
  },
  {
    id: 'c3',
    title: '法務ドキュメント要約ツール',
    category: 'リーガルテック',
    result: '確認時間 70% 短縮',
    imageUrl: 'https://picsum.photos/seed/legal/600/400'
  }
];
