import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Hero({ t, onOpenCv }) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const phrases = t.typingPhrases;

  useEffect(() => {
    setDisplayed('');
    setIsDeleting(false);
    setPhraseIdx(0);
  }, [phrases]);

  useEffect(() => {
    const current = phrases[phraseIdx % phrases.length];
    let timeout;

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length + 1));
      }, 60);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1700);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length - 1));
      }, 35);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setPhraseIdx((prev) => (prev + 1) % phrases.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, phraseIdx, phrases]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.open(PROFILE.gmailComposeUrl, '_blank');
    }
  };

  return (
    <section
      id="top"
      className="relative z-10 mx-auto max-w-6xl px-6 pb-14 pt-14 sm:pt-20 lg:pb-20"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left main column */}
        <div className="lg:col-span-7">
          {/* Availability badge */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-rose-300/70 bg-rose-50/90 px-3.5 py-1.5 font-mono text-xs font-medium text-rose-700 dark:border-pink-400/25 dark:bg-pink-500/10 dark:text-pink-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-rose-500 dark:bg-pink-400" />
            {t.availability}
          </div>

          {/* Editorial H1 */}
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            {t.greetingPrefix}{' '}
            <span className="block bg-gradient-to-r from-rose-600 via-pink-500 to-violet-600 bg-clip-text font-serif italic text-transparent dark:from-pink-300 dark:via-rose-400 dark:to-purple-400 sm:mt-1">
              {t.greetingHighlight}
            </span>
          </h1>

          {/* Typing role pill */}
          <div className="mt-5 inline-flex min-h-[38px] items-center gap-2.5 rounded-full border border-rose-200/80 bg-white/80 px-4 py-1.5 font-mono text-xs text-slate-700 shadow-sm dark:border-pink-400/20 dark:bg-plum-900/80 dark:text-pink-100 sm:text-sm">
            <Sparkles className="h-4 w-4 text-rose-500 dark:text-pink-400" />
            <span>{displayed}</span>
            <span className="inline-block h-4 w-1.5 animate-pulse bg-rose-500 dark:bg-pink-400" />
          </div>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            {t.subtitleLead}
          </p>

          {/* Primary action pills */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenCv}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-violet-600 px-5 py-2.5 font-mono text-sm font-semibold text-white shadow-md shadow-rose-500/20 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-rose-500/30"
            >
              <FileText className="h-4 w-4" />
              {t.cvBtn}
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/90 px-4 py-2.5 font-mono text-xs font-medium text-slate-700 shadow-sm transition hover:border-rose-400 hover:text-rose-600 dark:border-pink-400/25 dark:bg-plum-900/80 dark:text-pink-100 dark:hover:border-pink-400 sm:text-sm"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-4 w-4 text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400">
                    {t.copyEmailSuccess}
                  </span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-rose-500 dark:text-pink-400" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>
          </div>

          {/* Location & Socials bar */}
          <div className="mt-7 flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs">
              <MapPin className="h-4 w-4 text-rose-500 dark:text-pink-400" />
              {t.location}
            </span>
            <span className="h-4 w-px bg-rose-200 dark:bg-pink-400/20" />
            <div className="flex items-center gap-2">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-rose-200/80 bg-white/80 text-slate-700 transition hover:-translate-y-0.5 hover:border-rose-400 hover:text-rose-600 dark:border-pink-400/20 dark:bg-plum-900/80 dark:text-pink-100 dark:hover:border-pink-400"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.zaloUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Zalo"
                className="flex h-9 items-center justify-center rounded-full border border-rose-200/80 bg-white/80 px-3 font-mono text-xs font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-rose-400 hover:text-rose-600 dark:border-pink-400/20 dark:bg-plum-900/80 dark:text-pink-100 dark:hover:border-pink-400"
              >
                Zalo
              </a>
              <a
                href={PROFILE.facebookUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-9 items-center justify-center rounded-full border border-rose-200/80 bg-white/80 px-3 font-mono text-xs font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-rose-400 hover:text-rose-600 dark:border-pink-400/20 dark:bg-plum-900/80 dark:text-pink-100 dark:hover:border-pink-400"
              >
                Facebook
              </a>
              <a
                href={PROFILE.phoneHref}
                aria-label="Phone"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-rose-200/80 bg-white/80 text-slate-700 transition hover:-translate-y-0.5 hover:border-rose-400 hover:text-rose-600 dark:border-pink-400/20 dark:bg-plum-900/80 dark:text-pink-100 dark:hover:border-pink-400"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right visual card (editorial developer snapshot) */}
        <div className="lg:col-span-5">
          <div className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-7">
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-rose-400/25 to-violet-500/25 blur-2xl" />
            <div className="flex items-center justify-between border-b border-rose-200/60 pb-4 dark:border-pink-400/15">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-violet-600 font-serif text-xl font-bold italic text-white shadow-md">
                  T
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {PROFILE.fullName}
                  </p>
                  <p className="font-mono text-xs text-rose-600 dark:text-pink-400">
                    @trangltk5 · {PROFILE.birthYear}
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-rose-100 px-2.5 py-1 font-mono text-[11px] font-semibold text-rose-700 dark:bg-pink-500/15 dark:text-pink-300">
                {t.quickCardTitle}
              </span>
            </div>

            <div className="mt-5 space-y-3.5">
              {t.quickCardItems.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col gap-0.5 rounded-2xl bg-rose-50/70 px-4 py-2.5 dark:bg-plum-800/60"
                >
                  <span className="font-mono text-[11px] uppercase tracking-wider text-rose-600/80 dark:text-pink-300/80">
                    {row.label}
                  </span>
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {['Python', 'scikit-learn', 'Kotlin', 'Jetpack Compose', 'Java', 'C#', 'Figma'].map(
                (chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-rose-200/80 bg-white/80 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-pink-400/20 dark:bg-plum-950/60 dark:text-pink-200"
                  >
                    {chip}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
