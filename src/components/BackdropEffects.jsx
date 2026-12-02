import React from 'react';

const PARTICLES = [
  { left: '8%', size: 5, duration: '15s', delay: '0s', opacity: 0.45 },
  { left: '19%', size: 4, duration: '19s', delay: '3s', opacity: 0.35 },
  { left: '31%', size: 6, duration: '22s', delay: '1.5s', opacity: 0.4 },
  { left: '44%', size: 4, duration: '17s', delay: '5s', opacity: 0.3 },
  { left: '58%', size: 5, duration: '21s', delay: '2s', opacity: 0.45 },
  { left: '71%', size: 4, duration: '16s', delay: '4s', opacity: 0.35 },
  { left: '83%', size: 6, duration: '23s', delay: '0.8s', opacity: 0.4 },
  { left: '92%', size: 4, duration: '18s', delay: '6s', opacity: 0.3 },
];

export function BackdropEffects() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Soft dot matrix */}
      <div className="bg-soft-dots absolute inset-0 opacity-75" />

      {/* Pastel aurora blobs */}
      <div
        className="animate-pulse-glow absolute -top-36 -left-24 h-[460px] w-[460px] rounded-full blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(244,63,117,0.20) 0%, rgba(192,132,252,0.12) 55%, transparent 75%)',
        }}
      />
      <div
        className="animate-pulse-glow absolute top-1/3 -right-28 h-[420px] w-[420px] rounded-full blur-[110px]"
        style={{
          animationDelay: '2s',
          background:
            'radial-gradient(circle, rgba(167,139,250,0.18) 0%, rgba(251,113,150,0.12) 55%, transparent 75%)',
        }}
      />
      <div
        className="animate-pulse-glow absolute -bottom-32 left-1/3 h-[380px] w-[380px] rounded-full blur-[110px]"
        style={{
          animationDelay: '3.5s',
          background:
            'radial-gradient(circle, rgba(251,146,60,0.12) 0%, rgba(244,63,117,0.12) 55%, transparent 75%)',
        }}
      />

      {/* Delicate floating shimmer particles */}
      {PARTICLES.map((p, idx) => (
        <span
          key={idx}
          className="animate-drift absolute rounded-full bg-rose-400/50 dark:bg-pink-300/40"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: p.duration,
            animationDelay: p.delay,
            opacity: p.opacity,
          }}
        />
      ))}
    </div>
  );
}

export function SectionDivider() {
  return (
    <div className="mx-auto my-6 flex max-w-5xl items-center justify-center gap-4 px-6 opacity-70">
      <span className="font-mono text-xs text-rose-400 dark:text-pink-400">✦</span>
      <div className="h-px flex-1 bg-gradient-to-r from-rose-300/60 via-violet-300/50 to-transparent dark:from-pink-500/35 dark:via-purple-400/25" />
      <span className="h-1.5 w-1.5 rounded-full bg-rose-400/70 dark:bg-pink-400/70" />
      <div className="h-px flex-1 bg-gradient-to-l from-rose-300/60 via-violet-300/50 to-transparent dark:from-pink-500/35 dark:via-purple-400/25" />
      <span className="font-mono text-xs text-rose-400 dark:text-pink-400">✦</span>
    </div>
  );
}
