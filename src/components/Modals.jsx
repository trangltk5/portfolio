import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Download,
  ExternalLink,
  Github,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function CvModal({ open, onClose, t }) {
  const [fullscreen, setFullscreen] = useState(false);
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t.cvTitle}
        className={`flex flex-col overflow-hidden rounded-3xl border border-rose-200/80 bg-white/95 shadow-2xl backdrop-blur-md transition-all dark:border-pink-400/20 dark:bg-plum-900/95 ${
          fullscreen ? 'h-[95vh] w-[96vw]' : 'h-[86vh] w-full max-w-4xl'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rose-200/60 px-5 py-3.5 dark:border-pink-400/15">
          <h3 className="font-bold text-slate-900 dark:text-white">{t.cvTitle}</h3>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={PROFILE.cvViewUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-white/90 px-3 py-1 font-mono text-xs font-medium text-slate-700 hover:text-rose-600 dark:border-pink-400/20 dark:bg-plum-800 dark:text-pink-100"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              {t.openDrive}
            </a>
            <a
              href={PROFILE.cvDownloadUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-rose-600 to-violet-600 px-3 py-1 font-mono text-xs font-semibold text-white"
            >
              <Download className="h-3.5 w-3.5" />
              {t.download}
            </a>
            <button
              type="button"
              onClick={() => setFullscreen((f) => !f)}
              className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-white/90 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-pink-400/20 dark:bg-plum-800 dark:text-pink-100"
            >
              {fullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.close}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-rose-100 text-rose-700 hover:bg-rose-200 dark:bg-pink-500/20 dark:text-pink-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-slate-100 dark:bg-plum-950">
          <iframe
            src={PROFILE.cvPreviewUrl}
            title="CV Preview"
            className="h-full w-full border-0"
            allow="autoplay"
          />
        </div>
      </div>
    </div>
  );
}

export function CertificateModal({ open, onClose, t }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t.certTitle}
        className="w-full max-w-lg rounded-3xl border border-rose-200/80 bg-white/95 p-6 shadow-2xl backdrop-blur-md dark:border-pink-400/20 dark:bg-plum-900/95 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-rose-200/60 pb-3 dark:border-pink-400/15">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-rose-600 dark:text-pink-400" />
            <h3 className="font-bold text-slate-900 dark:text-white">{t.certTitle}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-rose-100 text-rose-700 dark:bg-pink-500/20 dark:text-pink-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div className="rounded-2xl border border-rose-200/80 bg-gradient-to-br from-rose-50 to-violet-50 p-5 dark:border-pink-400/20 dark:from-plum-800 dark:to-purple-950/60">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {t.certVerified}
              </span>
              <span className="font-serif text-2xl font-bold italic text-rose-600 dark:text-pink-300">
                {t.certScore}
              </span>
            </div>
            <h4 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
              {t.certIssuer}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {t.certNote}
            </p>
          </div>

          <div className="rounded-2xl border border-rose-200/70 bg-white/80 p-4 dark:border-pink-400/20 dark:bg-plum-800/50">
            <p className="font-mono text-[11px] uppercase tracking-wider text-rose-600 dark:text-pink-400">
              {t.eduLabel}
            </p>
            <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">{t.eduSchool}</p>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">{t.eduMajor}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectDetailModal({ project, onClose, t }) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-rose-200/80 bg-white/95 p-6 shadow-2xl backdrop-blur-md dark:border-pink-400/20 dark:bg-plum-900/95 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-rose-200/60 pb-4 dark:border-pink-400/15">
          <div>
            <p className="font-mono text-xs font-semibold text-rose-600 dark:text-pink-400">
              {t.projectModalTitle}
            </p>
            <h3 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
              {project.title}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">{project.tagline}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-700 dark:bg-pink-500/20 dark:text-pink-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {project.screenshots && (
          <div className="mt-5 grid grid-cols-3 gap-3">
            {project.screenshots.map((shot) => (
              <div
                key={shot.label}
                className="overflow-hidden rounded-2xl border border-rose-200/80 bg-white p-1.5 shadow-sm dark:border-pink-400/20 dark:bg-plum-950"
              >
                <img
                  src={shot.src}
                  alt={shot.label}
                  className="h-48 w-full rounded-xl object-cover object-top"
                />
                <p className="mt-1.5 text-center font-mono text-[10px] font-medium text-slate-600 dark:text-pink-200">
                  {shot.label}
                </p>
              </div>
            ))}
          </div>
        )}

        <p className="mt-5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
          {project.description}
        </p>

        <ul className="mt-4 space-y-2">
          {project.highlights.map((hl, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
            >
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-rose-500 to-violet-500" />
              <span>{hl}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-rose-200/80 bg-rose-50/70 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:border-pink-400/20 dark:bg-plum-800/70 dark:text-pink-200"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-violet-600 px-5 py-2.5 font-mono text-xs font-semibold text-white shadow-md"
          >
            <Github className="h-4 w-4" />
            {t.viewRepo}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
