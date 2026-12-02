import React from 'react';
import { AlarmClock, BookOpen, BrainCircuit, Eye, Github, Smartphone } from 'lucide-react';

function ProjectVisual({ project }) {
  if (project.id === 'ml') {
    return (
      <div className="relative flex h-52 w-full flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-rose-950 via-plum-900 to-violet-950 p-5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white/10 px-2.5 py-1 font-mono text-[11px] text-pink-200">
            <BrainCircuit className="h-3.5 w-3.5 shrink-0 text-pink-300" />
            scikit-learn · ID3 vs k-NN
          </span>
          <span className="whitespace-nowrap font-mono text-[11px] text-purple-200/80">
            80/20 Stratified
          </span>
        </div>

        <div className="space-y-3">
          <div>
            <div className="mb-1 flex justify-between font-mono text-[11px]">
              <span className="text-pink-100">Iris · k-NN (k=3)</span>
              <span className="font-semibold text-pink-300">100.00%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-full rounded-full bg-gradient-to-r from-pink-400 to-rose-400" />
            </div>
          </div>
          <div>
            <div className="mb-1 flex justify-between font-mono text-[11px]">
              <span className="text-purple-100">Wine · Decision Tree (ID3)</span>
              <span className="font-semibold text-purple-300">97.22%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[97%] rounded-full bg-gradient-to-r from-violet-400 to-purple-300" />
            </div>
          </div>
          <div>
            <div className="mb-1 flex justify-between font-mono text-[11px]">
              <span className="text-slate-300">Iris · Decision Tree (ID3)</span>
              <span className="font-semibold text-rose-200">93.33%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[93%] rounded-full bg-rose-300/80" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'phone') {
    return (
      <div className="relative flex h-52 w-full items-center justify-center gap-4 overflow-hidden rounded-2xl bg-gradient-to-br from-rose-100 via-pink-50 to-violet-100 px-4 pt-4 dark:from-plum-800 dark:via-plum-900 dark:to-purple-950">
        <div className="flex w-28 translate-y-2 flex-col items-center overflow-hidden rounded-t-2xl border-2 border-slate-800/80 bg-white shadow-xl">
          <img
            src="./screenshots/contacts-list.png"
            alt="Phone Mobile Contacts Screen"
            className="h-44 w-full object-cover object-top"
          />
        </div>
        <div className="flex w-28 -translate-y-1 flex-col items-center overflow-hidden rounded-t-2xl border-2 border-rose-500/60 bg-white shadow-xl">
          <img
            src="./screenshots/contact-detail.png"
            alt="Phone Mobile Contact Detail Screen"
            className="h-44 w-full object-cover object-top"
          />
        </div>
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-rose-600 shadow-sm dark:bg-plum-950/80 dark:text-pink-300">
          <Smartphone className="h-3 w-3" />
          Figma UI · Compose
        </span>
      </div>
    );
  }

  if (project.id === 'alarm') {
    return (
      <div className="relative flex h-52 w-full flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-violet-950 via-plum-900 to-rose-900 p-5 text-white">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 font-mono text-[11px] text-rose-200">
            <AlarmClock className="h-3.5 w-3.5 text-rose-300" />
            Foreground Service · BootReceiver
          </span>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-mono text-3xl font-bold tracking-tight text-white">06:30</p>
            <p className="mt-0.5 font-mono text-[11px] text-pink-200/80">
              MON · TUE · WED · THU · FRI
            </p>
          </div>
          <div className="rounded-2xl border border-pink-300/25 bg-white/10 px-3.5 py-2.5 text-center backdrop-blur-sm">
            <p className="font-mono text-[10px] uppercase tracking-wider text-pink-200">
              Dismiss Challenge
            </p>
            <p className="mt-0.5 font-mono text-sm font-bold text-white">7 × 18 = ?</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-52 w-full flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-amber-50 via-rose-50 to-pink-100 p-5 text-slate-900 dark:from-plum-800 dark:via-plum-900 dark:to-rose-950 dark:text-white">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-rose-700 dark:bg-pink-400/15 dark:text-pink-300">
          <BookOpen className="h-3.5 w-3.5" />
          ASP.NET WebForms · C#
        </span>
        <span className="rounded-full bg-white/80 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-600 dark:bg-white/10 dark:text-pink-100">
          User & Admin
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {['Catalog & Search', 'Shopping Cart', 'Order Admin'].map((box) => (
          <div
            key={box}
            className="rounded-xl border border-rose-200/80 bg-white/85 p-3 text-center shadow-sm dark:border-pink-400/20 dark:bg-plum-950/60"
          >
            <div className="mx-auto mb-1.5 h-2 w-8 rounded-full bg-gradient-to-r from-rose-400 to-violet-400" />
            <p className="font-mono text-[10px] font-semibold leading-tight">{box}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Projects({ t, onSelectProject }) {
  return (
    <section id="projects" className="relative z-10 mx-auto max-w-6xl px-6 py-16">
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

      <div className="grid gap-7 md:grid-cols-2">
        {t.items.map((project) => (
          <article
            key={project.id}
            className="glass-card group flex flex-col overflow-hidden rounded-3xl p-5 transition duration-300 hover:-translate-y-1"
          >
            <ProjectVisual project={project} />

            <div className="mt-5 flex flex-1 flex-col">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{project.title}</h3>
              <p className="mt-0.5 font-mono text-xs font-medium text-rose-600 dark:text-pink-400">
                {project.tagline}
              </p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-rose-200/70 bg-rose-50/70 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:border-pink-400/20 dark:bg-plum-800/70 dark:text-pink-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-3 border-t border-rose-200/50 pt-4 dark:border-pink-400/15">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-violet-600 px-4 py-2 font-mono text-xs font-semibold text-white shadow-sm transition hover:opacity-95"
                >
                  <Eye className="h-3.5 w-3.5" />
                  {t.detailsBtn}
                </button>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-rose-300/80 bg-white/90 px-4 py-2 font-mono text-xs font-semibold text-slate-800 transition hover:border-rose-500 hover:text-rose-600 dark:border-pink-400/25 dark:bg-plum-800/80 dark:text-pink-100 dark:hover:border-pink-400"
                >
                  <Github className="h-3.5 w-3.5" />
                  {t.codeBtn}
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
