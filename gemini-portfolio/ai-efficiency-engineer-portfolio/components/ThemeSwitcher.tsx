
import React from 'react';
import { DesignTheme } from '../types';

interface ThemeSwitcherProps {
  currentTheme: DesignTheme;
  setTheme: (theme: DesignTheme) => void;
}

const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ currentTheme, setTheme }) => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex gap-2 bg-white/10 backdrop-blur-md p-2 rounded-full border border-white/20 shadow-xl">
      <button
        onClick={() => setTheme(DesignTheme.MIDNIGHT)}
        className={`w-10 h-10 rounded-full bg-slate-900 border-2 ${currentTheme === DesignTheme.MIDNIGHT ? 'border-indigo-500 scale-110' : 'border-transparent opacity-60 hover:opacity-100'} transition-all`}
        title="Midnight Tech"
      />
      <button
        onClick={() => setTheme(DesignTheme.TRUST)}
        className={`w-10 h-10 rounded-full bg-blue-100 border-2 ${currentTheme === DesignTheme.TRUST ? 'border-blue-600 scale-110' : 'border-transparent opacity-60 hover:opacity-100'} transition-all`}
        title="Corporate Trust"
      />
      <button
        onClick={() => setTheme(DesignTheme.MINIMAL)}
        className={`w-10 h-10 rounded-full bg-stone-100 border-2 ${currentTheme === DesignTheme.MINIMAL ? 'border-black scale-110' : 'border-transparent opacity-60 hover:opacity-100'} transition-all`}
        title="Minimalist"
      />
    </div>
  );
};

export default ThemeSwitcher;
