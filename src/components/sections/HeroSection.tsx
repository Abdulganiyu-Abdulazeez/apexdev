'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowDown,
  Send,
  Cpu,
  Copy,
  Check,
  FileText,
  Sparkles,
  Gamepad2,
  Layers,
  Code2,
} from 'lucide-react';
import { telemetryMetrics, personalBio, RESUME_DOCS_URL } from '@/data/portfolioData';

export default function HeroSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalBio.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background Radial Glow Elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[380px] bg-indigo-500/10 dark:bg-indigo-500/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[450px] h-[320px] bg-emerald-500/10 dark:bg-emerald-500/10 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Status Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/80 dark:bg-zinc-900/90 border border-indigo-200 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-400 font-mono text-xs mb-8 shadow-xs backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="font-bold tracking-wide">SOFTWARE ENGINEER</span>
          <span className="text-slate-300 dark:text-zinc-600">|</span>
          <span className="text-slate-700 dark:text-zinc-300 font-normal">
            {personalBio.name.toUpperCase()}
          </span>
        </div>

        {/* Main Headline Block */}
        <div className="max-w-4xl space-y-6">
          <div className="font-mono text-xs sm:text-sm text-indigo-600 dark:text-cyan-400 tracking-wider font-bold uppercase flex items-center gap-2">
            <Cpu className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
            <span>FULL-STACK WEB DEVELOPMENT &amp; MODERN UI ARCHITECTURE</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black font-display tracking-tight text-slate-900 dark:text-white leading-[1.06]">
            CRAFTING{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-500 to-emerald-500 dark:from-indigo-400 dark:via-cyan-300 dark:to-emerald-400">
              FAST, SCALABLE
            </span>{' '}
            WEB PLATFORMS &amp; DIGITAL EXPERIENCES
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-300 font-sans leading-relaxed max-w-2xl">
            Transforming complex ideas into pixel-perfect, high-performance end to end web applications and seamless digital experiences.
          </p>
        </div>

        {/* Action Triggers */}
        <div className="mt-10 flex flex-wrap items-center gap-3.5">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-mono text-xs sm:text-sm font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25 transition-all hover:scale-[1.02] active:scale-[0.98] group"
          >
            <Gamepad2 className="w-4 h-4" />
            <span>VIEW PROJECTS</span>
            <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </Link>

          <Link
            href="/#stacks"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-mono text-xs sm:text-sm font-semibold border border-slate-300 dark:border-zinc-700 bg-white/80 dark:bg-zinc-900/80 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-800 dark:text-zinc-200 transition-all shadow-xs"
          >
            <Layers className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>TECH STACKS</span>
          </Link>

          <a
            href={RESUME_DOCS_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-mono text-xs sm:text-sm font-semibold border border-slate-300 dark:border-zinc-700 bg-white/80 dark:bg-zinc-900/80 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-800 dark:text-zinc-200 transition-all shadow-xs"
            title="View Resume on Google Docs"
          >
            <FileText className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
            <span>VIEW RESUME</span>
          </a>

          {/* 1-Click Copy Email */}
          <button
            onClick={copyEmail}
            className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl font-mono text-xs text-slate-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-emerald-400 bg-white/60 dark:bg-zinc-950/60 border border-slate-200 dark:border-zinc-800 hover:border-indigo-300 dark:hover:border-emerald-800/60 transition-all shadow-xs"
            title="Copy direct email"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">COPIED TO CLIPBOARD</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-400 dark:text-zinc-500" />
                <span>COPY EMAIL</span>
              </>
            )}
          </button>
        </div>

        {/* 4-Metric Telemetry Deck */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4">
          {telemetryMetrics.map((item, idx) => (
            <div
              key={idx}
              className="relative p-4 sm:p-5 rounded-2xl border border-slate-200/90 dark:border-zinc-800/90 bg-white/80 dark:bg-zinc-950/70 backdrop-blur-md overflow-hidden group hover:border-indigo-400 dark:hover:border-emerald-500/40 transition-all shadow-xs dark:shadow-lg"
            >
              <div className="font-mono text-[10px] sm:text-xs text-slate-500 dark:text-zinc-400 mb-1 flex items-center justify-between">
                <span>{item.label}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
              </div>

              <div className="text-2xl sm:text-3xl font-black font-mono text-indigo-600 dark:text-emerald-400 tracking-tight">
                {item.value}
              </div>

              <div className="mt-1 font-mono text-[9px] text-slate-500 dark:text-zinc-500 tracking-wider">
                [{item.sublabel}]
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
