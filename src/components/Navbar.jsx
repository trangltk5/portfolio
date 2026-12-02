import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Navbar({ navItems, activeSection, lang, setLang, theme, toggleTheme }) {
  return (
    <header className="sticky top-4 z-40 mx-auto max-w-5xl px-4">
      <nav className="glass-card flex items-center justify-between rounded-full px-4 py-2.5 sm:px-6">
        {/* Signature brand mark */}
        <a
          href="#top"
          aria-label="Go to homepage"
          className="flex items-center gap-2.5 pr-2 transition-transform hover:scale-[1.02]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-violet-500 font-mono text-xs font-bold text-white shadow-sm">
            TT
          </span>
          <span className="font-signature text-2xl font-bold tracking-wide text-slate-900 dark:text-rose-50">
            {PROFILE.signature}
          </span>
        </a>

        {/* Navigation links */}
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-rose-500 to-violet-500 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-rose-500/10 hover:text-rose-600 dark:text-slate-300 dark:hover:bg-pink-400/10 dark:hover:text-pink-300'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Language & Theme toggles */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')}
            className="rounded-full border border-rose-200/80 bg-white/80 px-3 py-1 font-mono text-xs font-semibold text-slate-700 transition hover:border-rose-400 hover:text-rose-600 dark:border-pink-400/25 dark:bg-plum-800/80 dark:text-pink-100 dark:hover:border-pink-400"
            title="Switch language"
          >
            <span className={lang === 'vi' ? 'text-rose-600 dark:text-pink-400' : 'opacity-50'}>
              VI
            </span>
            <span className="mx-1 opacity-40">/</span>
            <span className={lang === 'en' ? 'text-rose-600 dark:text-pink-400' : 'opacity-50'}>
              EN
            </span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-rose-200/80 bg-white/80 text-slate-700 transition hover:border-rose-400 hover:text-rose-600 dark:border-pink-400/25 dark:bg-plum-800/80 dark:text-pink-200 dark:hover:border-pink-400"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </nav>
    </header>
  );
}
