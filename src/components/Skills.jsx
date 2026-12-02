import React from 'react';

const ACCENT_STYLES = {
  rose: 'border-rose-300/60 bg-rose-50/70 text-rose-700 dark:border-pink-400/20 dark:bg-pink-500/10 dark:text-pink-300',
  violet:
    'border-violet-300/60 bg-violet-50/70 text-violet-700 dark:border-purple-400/20 dark:bg-purple-500/10 dark:text-purple-300',
  amber:
    'border-amber-300/60 bg-amber-50/70 text-amber-700 dark:border-amber-400/20 dark:bg-amber-500/10 dark:text-amber-300',
};

export function Skills({ t }) {
  return (
    <section id="skills" className="relative z-10 mx-auto max-w-6xl px-6 py-16">
      <div className="mb-12 text-center">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-rose-600 dark:text-pink-400">
          {t.badge}
        </span>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          {t.titleStart}{' '}
          <span className="bg-gradient-to-r from-rose-600 to-violet-600 bg-clip-text font-serif italic text-transparent dark:from-pink-300 dark:to-purple-400">
            {t.titleHighlight}
          </span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
          {t.subtitle}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {t.categories.map((cat) => (
          <div key={cat.name} className="glass-card rounded-3xl p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{cat.name}</h3>
              <span
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                  ACCENT_STYLES[cat.accent] || ACCENT_STYLES.rose
                }`}
              >
                {cat.items.length}
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {cat.items.map((skill) => (
                <div
                  key={skill.name}
                  className="inline-flex items-center gap-2 rounded-2xl border border-rose-200/70 bg-white/85 px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-rose-400 dark:border-pink-400/20 dark:bg-plum-800/80 dark:text-pink-50 dark:hover:border-pink-400"
                >
                  <span className="text-sm">{skill.icon}</span>
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
