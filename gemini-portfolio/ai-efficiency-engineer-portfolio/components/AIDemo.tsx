
import React, { useState } from 'react';
import { DesignTheme, ThemeColors } from '../types';
import { getAIAssessment } from '../services/geminiService';

interface AIDemoProps {
  theme: ThemeColors;
  designName: DesignTheme;
}

const AIDemo: React.FC<AIDemoProps> = ({ theme, designName }) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ toolName: string; benefit: string; description: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true);
    try {
      const data = await getAIAssessment(input);
      setResult(data);
    } catch (error) {
      alert("AI分析に失敗しました。");
    } finally {
      setLoading(false);
    }
  };

  const isMinimal = designName === DesignTheme.MINIMAL;

  return (
    <div className={`mt-12 p-8 rounded-2xl ${theme.surface} border ${theme.border} shadow-lg transition-all`}>
      <h3 className={`text-xl font-bold mb-4 ${theme.text}`}>効率化シミュレーター <span className="text-xs font-normal opacity-60 ml-2">Powered by Gemini</span></h3>
      <p className={`mb-6 text-sm ${theme.textMuted}`}>
        あなたのビジネスにおける「無駄」や「悩み」を入力してください。AIが即座に解決策を提案します。
      </p>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="例：毎月の請求書処理に3日かかっている、顧客からの問い合わせメールが多すぎて対応が遅れる..."
          className={`w-full p-4 rounded-xl outline-none border transition-colors ${theme.bg} ${theme.text} ${theme.border} focus:border-indigo-500`}
          rows={3}
        />
        <button
          disabled={loading || !input}
          className={`w-full py-3 rounded-xl font-semibold transition-all ${theme.primary} text-white disabled:opacity-50 hover:opacity-90 active:scale-[0.98]`}
        >
          {loading ? 'AIが分析中...' : 'AIに相談する'}
        </button>
      </form>

      {result && (
        <div className={`mt-8 p-6 rounded-xl border ${theme.border} animate-in fade-in slide-in-from-top-4 duration-500`}>
          <div className={`text-xs uppercase tracking-widest ${theme.accent} font-bold mb-2`}>AI Recommendation</div>
          <h4 className={`text-xl font-bold mb-2 ${theme.text}`}>{result.toolName}</h4>
          <div className={`inline-block px-3 py-1 rounded-full text-xs mb-4 ${theme.primary} text-white`}>
            {result.benefit}
          </div>
          <p className={`${theme.textMuted} text-sm leading-relaxed`}>{result.description}</p>
        </div>
      )}
    </div>
  );
};

export default AIDemo;
