
import React, { useState } from 'react';
import { DesignTheme } from './types';
import { THEMES, SERVICES, CASE_STUDIES } from './constants';
import ThemeSwitcher from './components/ThemeSwitcher';
import AIDemo from './components/AIDemo';

const App: React.FC = () => {
  const [currentTheme, setCurrentTheme] = useState<DesignTheme>(DesignTheme.MIDNIGHT);
  const theme = THEMES[currentTheme];

  return (
    <div className={`min-h-screen transition-colors duration-500 ${theme.bg} ${theme.text}`}>
      {/* Navigation */}
      <nav className={`sticky top-0 z-40 w-full border-b backdrop-blur-md ${theme.border} bg-opacity-70 ${theme.bg}`}>
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-lg ${theme.primary} flex items-center justify-center text-white font-bold`}>
              A
            </div>
            <span className="font-bold text-xl tracking-tight">AI Efficiency <span className="font-light opacity-60">Engineers</span></span>
          </div>
          <div className="hidden md:flex gap-8 items-center text-sm font-medium">
            <a href="#services" className="hover:opacity-60 transition-opacity">Services</a>
            <a href="#works" className="hover:opacity-60 transition-opacity">Works</a>
            <a href="#demo" className="hover:opacity-60 transition-opacity">AI Demo</a>
            <a href="#contact" className={`px-5 py-2 rounded-full border ${theme.border} hover:${theme.primary} hover:text-white transition-all`}>Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="max-w-6xl mx-auto px-6 py-20 md:py-32">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-8">
            中小企業の『時間』を<br />
            <span className={theme.accent}>AIで創出する。</span>
          </h1>
          <p className={`text-lg md:text-xl ${theme.textMuted} mb-12 leading-relaxed`}>
            AI効率化ツール開発を専門とするエンジニアによる個人ポートフォリオ。
            複雑な業務をシンプルに、属人化した作業を自動に。
            貴社の成長を加速させる最適なソリューションを提供します。
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contact" className={`px-8 py-4 rounded-xl font-bold text-center ${theme.primary} text-white hover:shadow-lg transition-all`}>
              無料で相談する
            </a>
            <a href="#works" className={`px-8 py-4 rounded-xl font-bold text-center border ${theme.border} hover:${theme.surface} transition-all`}>
              実績を見る
            </a>
          </div>
        </div>
      </header>

      {/* Services Section */}
      <section id="services" className={`py-24 ${theme.surface}`}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-4">業務効率化ソリューション</h2>
            <div className={`w-20 h-1 ${theme.primary} opacity-50`}></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {SERVICES.map((s) => (
              <div key={s.id} className={`p-8 rounded-2xl border ${theme.border} ${theme.bg} hover:translate-y-[-4px] transition-all`}>
                <div className="text-4xl mb-6">{s.icon}</div>
                <h3 className="text-xl font-bold mb-4">{s.title}</h3>
                <p className={`${theme.textMuted} leading-relaxed`}>{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">その課題、AIで解けるか？</h2>
          <p className={`${theme.textMuted} mb-8`}>
            具体的な提案をご希望ですか？AIコンサルタントによる簡易診断をお試しください。
          </p>
          <AIDemo theme={theme} designName={currentTheme} />
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="works" className={`py-24 ${theme.surface}`}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-4">開発実績</h2>
            <div className={`w-20 h-1 ${theme.primary} opacity-50`}></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {CASE_STUDIES.map((c) => (
              <div key={c.id} className="group cursor-pointer">
                <div className="overflow-hidden rounded-2xl mb-4">
                  <img 
                    src={c.imageUrl} 
                    alt={c.title} 
                    className="w-full aspect-[4/3] object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className={`text-xs font-bold uppercase mb-2 ${theme.accent}`}>{c.category}</div>
                <h3 className="text-lg font-bold mb-2">{c.title}</h3>
                <p className={`text-sm font-medium ${theme.primary} bg-opacity-10 inline-block px-2 py-1 rounded`}>
                  {c.result}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="max-w-3xl mx-auto px-6">
          <div className={`p-10 md:p-16 rounded-3xl border ${theme.border} ${theme.surface} text-center`}>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">新しい効率化の形を、<br />共に作りましょう。</h2>
            <p className={`${theme.textMuted} mb-12`}>
              技術的な質問から具体的な開発相談まで、お気軽にお問い合わせください。<br className="hidden md:block" />
              通常、24時間以内に返信いたします。
            </p>
            <form className="space-y-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="メールアドレス" 
                className={`w-full p-4 rounded-xl border ${theme.border} ${theme.bg} outline-none focus:border-indigo-500`}
              />
              <textarea 
                placeholder="ご相談内容" 
                rows={4}
                className={`w-full p-4 rounded-xl border ${theme.border} ${theme.bg} outline-none focus:border-indigo-500`}
              ></textarea>
              <button className={`w-full py-4 rounded-xl font-bold ${theme.primary} text-white hover:opacity-90 transition-all`}>
                メッセージを送信
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-12 border-t ${theme.border} text-center ${theme.textMuted} text-sm`}>
        <div className="max-w-6xl mx-auto px-6">
          <p>© 2024 AI Efficiency Solutions. Built for excellence.</p>
        </div>
      </footer>

      <ThemeSwitcher currentTheme={currentTheme} setTheme={setCurrentTheme} />
    </div>
  );
};

export default App;
