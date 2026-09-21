'use client';

import React, { useState } from 'react';
import { ExternalLink, Globe, Lock, Layers, Maximize2 } from 'lucide-react';

interface Props {
  title: string;
  liveUrl: string;
  screenshots: string[];
  logoUrl?: string;
}

export default function ProjectScreenshotsGallery({
  title,
  liveUrl,
  screenshots,
  logoUrl,
}: Props) {
  const [activeIdx, setActiveIdx] = useState(0);

  if (!screenshots || screenshots.length === 0) return null;

  const currentImage = screenshots[activeIdx] || screenshots[0];

  return (
    <section className="mb-16 border-t border-slate-200 dark:border-zinc-800/80 pt-10">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="font-mono text-xs text-indigo-600 dark:text-emerald-400 flex items-center gap-2 mb-1 font-semibold">
            <Globe className="w-3.5 h-3.5" />
            <span>VISUAL INTERFACE PREVIEW</span>
            {screenshots.length > 1 && (
              <span className="text-slate-400 dark:text-zinc-600">
                ({activeIdx + 1} of {screenshots.length} Screens)
              </span>
            )}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-display uppercase tracking-wide text-slate-900 dark:text-white">
            APPLICATION SCREENSHOT &amp; UI SHOWCASE
          </h2>
        </div>

        <div className="flex items-center gap-3">
          {screenshots.length > 1 && (
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 font-mono text-xs">
              {screenshots.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIdx(i)}
                  className={`px-3 py-1 rounded-lg font-bold transition-all ${
                    activeIdx === i
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Screen 0{i + 1}
                </button>
              ))}
            </div>
          )}

          <a
            href={liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-indigo-600 dark:text-cyan-400 hover:underline px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-cyan-950/40 border border-indigo-200 dark:border-cyan-800/50"
          >
            <span>Visit Live Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Browser Chassis Mockup */}
      <div className="rounded-3xl border border-slate-300 dark:border-zinc-800 bg-slate-900 dark:bg-zinc-950 shadow-2xl overflow-hidden group">
        {/* Browser Window Bar */}
        <div className="px-4 py-3 bg-slate-800/90 dark:bg-zinc-900/90 border-b border-slate-700 dark:border-zinc-800 flex items-center justify-between font-mono text-xs text-slate-400 select-none">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-rose-500/90 inline-block" />
            <span className="h-3 w-3 rounded-full bg-amber-500/90 inline-block" />
            <span className="h-3 w-3 rounded-full bg-emerald-500/90 inline-block" />
            {logoUrl && (
              <span className="ml-2 flex items-center gap-1.5 text-slate-300 text-[11px] font-sans font-medium">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={logoUrl} alt="" className="h-3.5 w-3.5 object-contain" />
                <span>{title}</span>
              </span>
            )}
          </div>

          {/* URL Bar */}
          <div className="flex items-center gap-2 px-4 py-1 rounded-xl bg-slate-950/60 border border-slate-700/60 dark:border-zinc-800 text-[11px] text-slate-300 max-w-md w-full justify-center">
            <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
            <span className="truncate">{liveUrl}</span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 text-[10px] text-emerald-400 font-bold">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>200 OK</span>
          </div>
        </div>

        {/* Preview Image Container */}
        <div className="relative w-full max-h-[640px] overflow-hidden bg-slate-950 flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={currentImage}
            src={currentImage}
            alt={`${title} screenshot`}
            className="w-full h-auto object-cover object-top transition-all duration-500 group-hover:scale-[1.01]"
          />
        </div>
      </div>
    </section>
  );
}
