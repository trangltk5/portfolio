import React from 'react';
import { Award, ExternalLink } from 'lucide-react';

export function Experience({ t, onOpenCert }) {
  return (
    <section id="experience" className="relative z-10 mx-auto max-w-5xl px-6 py-16">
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

      {/* Vertical Timeline */}
      <div className="relative space-y-6 before:absolute before:bottom-3 before:left-4 before:top-3 before:w-0.5 before:bg-gradient-to-b before:from-rose-400 before:via-violet-400 before:to-rose-200 dark:before:from-pink-400 dark:before:via-purple-400 dark:before:to-plum-800 sm:before:left-6">
        {t.items.map((item, idx) => (
          <div key={idx} className="relative pl-12 sm:pl-16">
            {/* Timeline Node */}
            <span className="absolute left-2.5 top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-gradient-to-r from-rose-500 to-violet-500 ring-4 ring-rose-100 dark:ring-plum-950 sm:left-4.5" />

            <div className="glass-card rounded-3xl p-6 transition hover:-translate-y-0.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-rose-100/90 px-3 py-1 font-mono text-xs font-semibold text-rose-700 dark:bg-pink-500/15 dark:text-pink-300">
                  {item.period}
                </span>

                {item.hasCert && (
                  <button
                    type="button"
                    onClick={onOpenCert}
                    className="inline-flex items-center gap-1.5 rounded-full border border-rose-300/80 bg-white/90 px-3 py-1 font-mono text-xs font-semibold text-rose-600 transition hover:bg-rose-50 dark:border-pink-400/30 dark:bg-plum-800/80 dark:text-pink-300 dark:hover:bg-pink-500/20"
                  >
                    <Award className="h-3.5 w-3.5" />
                    {t.viewCertBtn}
                  </button>
                )}
              </div>

              <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                {item.role}
              </h3>

              {item.orgUrl ? (
                <a
                  href={item.orgUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-0.5 inline-flex items-center gap-1 text-sm font-semibold text-rose-600 hover:underline dark:text-pink-400"
                >
                  {item.org}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <p className="mt-0.5 text-sm font-semibold text-rose-600 dark:text-pink-400">
                  {item.org}
                </p>
              )}

              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-rose-200/70 bg-rose-50/70 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:border-pink-400/20 dark:bg-plum-800/70 dark:text-pink-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
