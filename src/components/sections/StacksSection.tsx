'use client';

import React, { useState } from 'react';
import { Cpu, Layers, Server, Terminal, Filter, Binary } from 'lucide-react';
import { techStackQuadrants } from '@/data/portfolioData';

export default function StacksSection() {
  const [selectedQuadrant, setSelectedQuadrant] = useState<string | null>(null);

  const getQuadrantIcon = (code: string) => {
    switch (code) {
      case 'SEC_01':
        return <Layers className="w-4 h-4 text-indigo-600 dark:text-emerald-400" />;
      case 'SEC_02':
        return <Server className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />;
      case 'SEC_03':
        return <Binary className="w-4 h-4 text-amber-600 dark:text-amber-400" />;
      case 'SEC_04':
        return <Terminal className="w-4 h-4 text-violet-600 dark:text-violet-400" />;
      default:
        return <Cpu className="w-4 h-4 text-indigo-600 dark:text-emerald-400" />;
    }
  };

  return (
    <section id="stacks" className="py-24 border-t border-slate-200 dark:border-zinc-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="font-mono text-xs text-indigo-600 dark:text-emerald-400 flex items-center gap-2 mb-2 font-semibold">
              <span className="text-slate-400 dark:text-zinc-600">02 //</span>
              <span>TECHNICAL STACKS &amp; TOOLS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black font-display text-slate-900 dark:text-white tracking-tight uppercase">
              SKILLS &amp; TECHNOLOGIES
            </h2>
            <p className="font-mono text-xs sm:text-sm text-slate-600 dark:text-zinc-400 mt-1">
              Frameworks, libraries, databases, and problem-solving tools I use daily.
            </p>
          </div>

          {/* Sector Quick Filter */}
          <div className="flex items-center gap-2 font-mono text-xs flex-wrap">
            <span className="text-slate-500 dark:text-zinc-500 hidden sm:inline flex items-center gap-1 font-semibold">
              <Filter className="w-3.5 h-3.5" /> FILTER:
            </span>
            <button
              onClick={() => setSelectedQuadrant(null)}
              className={`px-3.5 py-1.5 rounded-xl border transition-all font-bold ${
                selectedQuadrant === null
                  ? 'bg-indigo-600 text-white border-indigo-600 dark:bg-emerald-500/20 dark:border-emerald-500 dark:text-emerald-400 shadow-xs'
                  : 'bg-white dark:bg-zinc-900/60 border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              ALL CATEGORIES
            </button>
            {techStackQuadrants.map((q) => (
              <button
                key={q.code}
                onClick={() => setSelectedQuadrant(selectedQuadrant === q.code ? null : q.code)}
                className={`px-3.5 py-1.5 rounded-xl border transition-all font-bold ${
                  selectedQuadrant === q.code
                    ? 'bg-indigo-600 text-white border-indigo-600 dark:bg-emerald-500/20 dark:border-emerald-500 dark:text-emerald-400 shadow-xs'
                    : 'bg-white dark:bg-zinc-900/60 border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {q.category.split('&')[0].trim()}
              </button>
            ))}
          </div>
        </div>

        {/* 4-Sector Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {techStackQuadrants
            .filter((q) => !selectedQuadrant || q.code === selectedQuadrant)
            .map((quadrant) => (
              <div
                key={quadrant.code}
                className="p-6 sm:p-7 rounded-3xl border border-slate-200/90 dark:border-zinc-800/90 bg-white/85 dark:bg-zinc-950/70 backdrop-blur-md relative overflow-hidden group hover:border-indigo-400 dark:hover:border-emerald-500/40 transition-all shadow-xs dark:shadow-xl"
              >
                {/* Header */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200 dark:border-zinc-800/80">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-2xl bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800">
                      {getQuadrantIcon(quadrant.code)}
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold font-mono text-slate-900 dark:text-white tracking-wide">
                        {quadrant.category}
                      </h3>
                      <p className="font-mono text-[10px] text-slate-500 dark:text-zinc-500">{quadrant.description}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-indigo-600 dark:text-emerald-400/80 font-bold">
                    {quadrant.code}
                  </span>
                </div>

                {/* Skill Chips Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {quadrant.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="p-3 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-zinc-900/50 dark:hover:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800/80 hover:border-indigo-300 dark:hover:border-emerald-500/40 transition-all flex items-center justify-between font-mono text-xs group/skill cursor-default"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            skill.featured ? 'bg-indigo-600 dark:bg-emerald-400' : 'bg-cyan-500'
                          } transition-all`}
                        />
                        <span className="text-slate-800 dark:text-zinc-200 group-hover/skill:text-indigo-600 dark:group-hover/skill:text-white font-medium">
                          {skill.name}
                        </span>
                      </div>
                      <span
                        className={`text-[9px] px-2 py-0.5 rounded-md font-bold ${
                          skill.level === 'EXPERT'
                            ? 'bg-indigo-100 text-indigo-800 dark:bg-emerald-950/60 dark:text-emerald-400 dark:border dark:border-emerald-800/50'
                            : 'bg-slate-200 text-slate-700 dark:bg-zinc-800/80 dark:text-zinc-400'
                        }`}
                      >
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
