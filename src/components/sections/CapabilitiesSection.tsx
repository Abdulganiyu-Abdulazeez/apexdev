'use client';

import React from 'react';
import { Layers, Cpu, Zap, Activity, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { capabilities } from '@/data/portfolioData';

export default function CapabilitiesSection() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-indigo-600 dark:text-emerald-400" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />;
      case 'Activity':
        return <Activity className="w-5 h-5 text-amber-600 dark:text-amber-400" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      default:
        return <Layers className="w-5 h-5 text-indigo-600 dark:text-emerald-400" />;
    }
  };

  return (
    <section id="capabilities" className="py-24 border-t border-slate-200 dark:border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <div className="font-mono text-xs text-indigo-600 dark:text-emerald-400 flex items-center gap-2 mb-2 font-semibold">
            <span className="text-slate-400 dark:text-zinc-600">04 //</span>
            <span>WHAT I BUILD</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black font-display text-slate-900 dark:text-white tracking-tight uppercase">
            SERVICES &amp; DEVELOPMENT CAPABILITIES
          </h2>
          <p className="font-mono text-xs sm:text-sm text-slate-600 dark:text-zinc-400 mt-2">
            Full-stack web development, responsive user interfaces, 3D WebGL experiences, and API integrations.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {capabilities.map((cap) => (
            <div
              key={cap.id}
              className="p-7 rounded-3xl border border-slate-200/90 dark:border-zinc-800/90 bg-white/85 dark:bg-zinc-950/70 backdrop-blur-md relative overflow-hidden group hover:border-indigo-400 dark:hover:border-emerald-500/50 transition-all flex flex-col justify-between shadow-xs dark:shadow-xl"
            >
              <div>
                {/* Header Row */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200 dark:border-zinc-800/80">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-2xl bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 group-hover:border-indigo-400/40 dark:group-hover:border-emerald-500/40 transition-colors">
                      {getIcon(cap.iconName)}
                    </div>
                    <div>
                      <span className="font-mono text-xs text-indigo-600 dark:text-emerald-400 font-bold">{cap.code}</span>
                      <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white tracking-wide">
                        {cap.title}
                      </h3>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-indigo-700 dark:text-cyan-400 px-3 py-1 rounded-lg bg-indigo-50 dark:bg-cyan-950/40 border border-indigo-200 dark:border-cyan-800/50 font-bold">
                    {cap.metric}
                  </span>
                </div>

                <p className="text-sm text-slate-700 dark:text-zinc-300 leading-relaxed font-sans mb-6">
                  {cap.description}
                </p>

                {/* Deliverables Checklist */}
                <div className="space-y-2 mb-6">
                  <div className="font-mono text-[10px] text-slate-500 dark:text-zinc-500 tracking-wider uppercase font-bold">
                    CORE DELIVERABLES:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {cap.deliverables.map((deliv, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 font-mono text-xs text-slate-800 dark:text-zinc-300 bg-slate-100/70 dark:bg-zinc-900/40 p-2.5 rounded-xl border border-slate-200/80 dark:border-zinc-800/60"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span className="leading-snug">{deliv}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Tag */}
              <div className="pt-4 border-t border-slate-200 dark:border-zinc-800/80 flex items-center justify-between font-mono text-xs text-slate-500 dark:text-zinc-500">
                <span className="flex items-center gap-1.5 text-indigo-700 dark:text-emerald-400/90 font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>PRODUCTION READY CODE</span>
                </span>
                <span className="text-slate-400 dark:text-zinc-600">TESTED &amp; MAINTAINABLE</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
