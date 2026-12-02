import React, { useState } from 'react';
import {
  Check,
  Copy,
  Github,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Contact({ t }) {
  const [copiedField, setCopiedField] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const copyValue = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(''), 1800);
    } catch {
      // ignore clipboard denial
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `[Portfolio] Tin nhắn mới từ ${formData.name}`,
        }),
      });

      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const directGmailLink = `${PROFILE.gmailComposeUrl}&su=${encodeURIComponent(
    `${t.directSubjectPrefix} ${formData.name || t.directDefaultSender}`
  )}&body=${encodeURIComponent(formData.message || '')}`;

  return (
    <section id="contact" className="relative z-10 mx-auto max-w-6xl px-6 py-16">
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
        {/* Left: Contact Info */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-5">
          <h3 className="mb-6 text-lg font-bold text-slate-900 dark:text-white">
            {t.infoTitle}
          </h3>

          <div className="space-y-4">
            {/* Email */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-rose-200/70 bg-rose-50/60 p-3.5 dark:border-pink-400/20 dark:bg-plum-800/60">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-rose-600 shadow-sm dark:bg-plum-950 dark:text-pink-400">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {t.emailLabel}
                  </p>
                  <a
                    href={PROFILE.gmailComposeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="block truncate text-sm font-semibold text-slate-900 hover:text-rose-600 dark:text-white dark:hover:text-pink-300"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyValue('email', PROFILE.email)}
                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 shadow-sm hover:text-rose-600 dark:bg-plum-950 dark:text-pink-200"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-500" />
                    {t.copiedLabel}
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    {t.copyLabel}
                  </>
                )}
              </button>
            </div>

            {/* Phone / Zalo */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-rose-200/70 bg-rose-50/60 p-3.5 dark:border-pink-400/20 dark:bg-plum-800/60">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-rose-600 shadow-sm dark:bg-plum-950 dark:text-pink-400">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {t.phoneLabel}
                  </p>
                  <a
                    href={PROFILE.phoneHref}
                    className="text-sm font-semibold text-slate-900 hover:text-rose-600 dark:text-white dark:hover:text-pink-300"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyValue('phone', PROFILE.phone)}
                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 shadow-sm hover:text-rose-600 dark:bg-plum-950 dark:text-pink-200"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-500" />
                    {t.copiedLabel}
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    {t.copyLabel}
                  </>
                )}
              </button>
            </div>

            {/* Address */}
            <div className="flex items-center gap-3 rounded-2xl border border-rose-200/70 bg-rose-50/60 p-3.5 dark:border-pink-400/20 dark:bg-plum-800/60">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-rose-600 shadow-sm dark:bg-plum-950 dark:text-pink-400">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {t.addressLabel}
                </p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {t.addressValue}
                </p>
              </div>
            </div>
          </div>

          {/* Social Grid */}
          <div className="mt-6">
            <p className="mb-3 font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t.followLabel}
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-rose-200/80 bg-white/85 px-3 py-2.5 font-mono text-xs font-semibold text-slate-700 transition hover:border-rose-400 hover:text-rose-600 dark:border-pink-400/20 dark:bg-plum-800/70 dark:text-pink-100 dark:hover:border-pink-400"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={PROFILE.zaloUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-rose-200/80 bg-white/85 px-3 py-2.5 font-mono text-xs font-semibold text-slate-700 transition hover:border-rose-400 hover:text-rose-600 dark:border-pink-400/20 dark:bg-plum-800/70 dark:text-pink-100 dark:hover:border-pink-400"
              >
                Zalo
              </a>
              <a
                href={PROFILE.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-rose-200/80 bg-white/85 px-3 py-2.5 font-mono text-xs font-semibold text-slate-700 transition hover:border-rose-400 hover:text-rose-600 dark:border-pink-400/20 dark:bg-plum-800/70 dark:text-pink-100 dark:hover:border-pink-400"
              >
                Facebook
              </a>
              <a
                href={PROFILE.gmailComposeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-rose-200/80 bg-white/85 px-3 py-2.5 font-mono text-xs font-semibold text-slate-700 transition hover:border-rose-400 hover:text-rose-600 dark:border-pink-400/20 dark:bg-plum-800/70 dark:text-pink-100 dark:hover:border-pink-400"
              >
                <Mail className="h-4 w-4" />
                Gmail
              </a>
            </div>
          </div>
        </div>

        {/* Right: Send a Message Form */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7">
          <h3 className="mb-6 text-lg font-bold text-slate-900 dark:text-white">
            {t.formTitle}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-mono text-xs font-medium text-slate-700 dark:text-pink-200">
                  {t.nameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={t.namePlaceholder}
                  className="w-full rounded-2xl border border-rose-200/80 bg-white/90 px-4 py-3 font-mono text-sm text-slate-900 outline-none transition focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 dark:border-pink-400/20 dark:bg-plum-950/70 dark:text-white dark:focus:border-pink-400"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-xs font-medium text-slate-700 dark:text-pink-200">
                  {t.emailInputLabel}
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder={t.emailPlaceholder}
                  className="w-full rounded-2xl border border-rose-200/80 bg-white/90 px-4 py-3 font-mono text-sm text-slate-900 outline-none transition focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 dark:border-pink-400/20 dark:bg-plum-950/70 dark:text-white dark:focus:border-pink-400"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-xs font-medium text-slate-700 dark:text-pink-200">
                {t.messageLabel}
              </label>
              <textarea
                rows={5}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder={t.messagePlaceholder}
                className="w-full resize-none rounded-2xl border border-rose-200/80 bg-white/90 px-4 py-3 font-mono text-sm text-slate-900 outline-none transition focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 dark:border-pink-400/20 dark:bg-plum-950/70 dark:text-white dark:focus:border-pink-400"
              />
            </div>

            {status === 'success' && (
              <div className="rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
                {t.successMsg}
              </div>
            )}

            {status === 'error' && (
              <div className="rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300">
                {t.errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-rose-600 via-pink-500 to-violet-600 px-6 py-3.5 font-mono text-sm font-semibold text-white shadow-lg shadow-rose-500/25 transition hover:-translate-y-0.5 hover:shadow-rose-500/35 disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {status === 'sending' ? t.submittingBtn : t.submitBtn}
            </button>

            <div className="text-center">
              <a
                href={directGmailLink}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs font-medium text-rose-600 hover:underline dark:text-pink-400"
              >
                {t.directGmailBtn}
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
