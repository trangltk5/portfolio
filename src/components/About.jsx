import React from 'react';
import { Code2, Cpu, HeartHandshake, Sparkles } from 'lucide-react';

const ICON_MAP = {
  sparkles: Sparkles,
  code: Code2,
  cpu: Cpu,
  heart: HeartHandshake,
};

export function About({ t }) {
  return (
    <section id="about" className="relative z-10 mx-auto max-w-6xl px-6 py-16">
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

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Journey */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-6">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
            <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-rose-500 to-violet-500" />
            {t.journeyTitle}
          </h3>
          <div className="space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            {t.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>

        {/* Right: 2x2 How I Work */}
        <div className="lg:col-span-6">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
            <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-violet-500 to-rose-500" />
            {t.principlesTitle}
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {t.principles.map((item) => {
              const Icon = ICON_MAP[item.icon] || Sparkles;
              return (
                <div
                  key={item.title}
                  className="glass-card group rounded-2xl p-5 transition duration-300 hover:-translate-y-1"
                >
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500/15 to-violet-500/15 text-rose-600 transition group-hover:scale-110 dark:from-pink-400/20 dark:to-purple-400/20 dark:text-pink-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{item.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
