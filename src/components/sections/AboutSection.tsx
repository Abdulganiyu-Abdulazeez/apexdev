'use client';

import React, { useState } from 'react';
import {
  Terminal,
  Shield,
  FileCode2,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  Award,
  Layers,
  MapPin,
  Calendar,
  Building,
  FileText,
  Sparkles,
} from 'lucide-react';
import { personalBio, experienceList, RESUME_DOCS_URL } from '@/data/portfolioData';

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState<'audit' | 'timeline' | 'json'>('audit');
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, scale: 1 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -14;
    const rotateY = ((x - centerX) / centerX) * 14;
    setTilt({ rotateX, rotateY, scale: 1.03 });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, scale: 1 });
  };

  return (
    <section id="about" className="py-24 border-t border-slate-200 dark:border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <div className="font-mono text-xs text-indigo-600 dark:text-emerald-400 flex items-center gap-2 mb-2 font-semibold">
            <span className="text-slate-400 dark:text-zinc-600">01 //</span>
            <span>ABOUT ME &amp; WORK EXPERIENCE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black font-display text-slate-900 dark:text-white tracking-tight">
            FULL-STACK DEVELOPER
          </h2>
          <p className="font-mono text-xs sm:text-sm text-slate-600 dark:text-zinc-400 mt-2">
            Software engineering background, competitive mathematics, and practical industry experience.
          </p>
        </div>

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: 3D Animated Profile Picture & Spec Sheet */}
          <div className="lg:col-span-5 space-y-4">
            {/* 3D Animated Profile Photo Frame */}
            <div
              className="relative group w-full cursor-pointer"
              style={{ perspective: '1000px' }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              {/* Ambient Cybernetic Gradient Aura */}
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-indigo-500 to-emerald-500 rounded-3xl blur-xl opacity-25 group-hover:opacity-60 transition-all duration-500 animate-pulse" />

              {/* 3D Tilting Card Base */}
              <div
                className="relative w-full h-[380px] sm:h-[420px] rounded-3xl overflow-hidden border border-slate-200/90 dark:border-zinc-800 bg-slate-900 shadow-2xl transition-transform duration-200 ease-out shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                style={{
                  transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${tilt.scale})`,
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Profile Photo */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/professional-shot-with-sweat-shirt.png"
                  alt={personalBio.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Bottom Glassmorphism Identity Overlay (Shown ONLY on Hover) */}
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent backdrop-blur-md border-t border-white/10 flex flex-col justify-end opacity-0 pointer-events-none translate-y-4 group-hover:opacity-100 group-hover:pointer-events-auto group-hover:translate-y-0 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-black text-white font-display tracking-tight flex items-center gap-2">
                        {personalBio.name}
                      </h3>
                      <p className="font-mono text-xs text-cyan-400 font-semibold mt-0.5">
                        {personalBio.role}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Spec Card */}
            <div className="p-5 rounded-2xl bg-white/85 dark:bg-zinc-950/80 border border-slate-200/90 dark:border-zinc-800/80 font-mono text-xs space-y-2.5 shadow-xs dark:shadow-md">
              <div className="flex items-center justify-between text-slate-600 dark:text-zinc-400 pb-2 border-b border-slate-200 dark:border-zinc-800">
                <span>IDENTITY:</span>
                <span className="text-indigo-600 dark:text-emerald-400 font-bold">{personalBio.name}</span>
              </div>
              <div className="flex items-center justify-between text-slate-600 dark:text-zinc-400 pb-2 border-b border-slate-200 dark:border-zinc-800">
                <span>ROLE:</span>
                <span className="text-slate-900 dark:text-zinc-200 font-semibold">Software Engineer</span>
              </div>
              <div className="flex items-center justify-between text-slate-600 dark:text-zinc-400 pb-2 border-b border-slate-200 dark:border-zinc-800">
                <span>CORE FOCUS:</span>
                <span className="text-indigo-600 dark:text-cyan-400 font-bold">Full-Stack &amp; Web Apps</span>
              </div>
              <div className="flex items-center justify-between text-slate-600 dark:text-zinc-400 pb-2 border-b border-slate-200 dark:border-zinc-800">
                <span>LOCATION:</span>
                <span className="text-slate-900 dark:text-zinc-200 font-medium">{personalBio.location}</span>
              </div>
              <div className="flex items-center justify-between text-slate-600 dark:text-zinc-400 pt-1">
                <span>RESUME:</span>
                <a
                  href={RESUME_DOCS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-indigo-600 dark:text-emerald-400 font-bold hover:underline flex items-center gap-1"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>View Google Doc ↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Tabbed Dossier */}
          <div className="lg:col-span-7 border border-slate-200/90 dark:border-zinc-800/90 rounded-2xl bg-white/85 dark:bg-zinc-950/80 backdrop-blur-md overflow-hidden shadow-xs dark:shadow-2xl">
            {/* Terminal Header & Tabs */}
            <div className="px-4 py-3 bg-slate-100/90 dark:bg-zinc-900/80 border-b border-slate-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500/80 inline-block" />
                <span className="h-3 w-3 rounded-full bg-amber-500/80 inline-block" />
                <span className="h-3 w-3 rounded-full bg-emerald-500/80 inline-block" />
                <span className="font-mono text-xs text-slate-700 dark:text-zinc-400 ml-2 font-semibold">
                  profile // overview
                </span>
              </div>

              {/* Tab Selector */}
              <div className="flex items-center gap-1 bg-slate-200/80 dark:bg-zinc-950 p-1 rounded-xl border border-slate-300 dark:border-zinc-800 font-mono text-xs">
                <button
                  onClick={() => setActiveTab('audit')}
                  className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 font-bold ${
                    activeTab === 'audit'
                      ? 'bg-indigo-600 text-white dark:bg-emerald-500/20 dark:text-emerald-400 dark:border dark:border-emerald-500/30'
                      : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
                  }`}
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>OVERVIEW</span>
                </button>

                <button
                  onClick={() => setActiveTab('timeline')}
                  className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 font-bold ${
                    activeTab === 'timeline'
                      ? 'bg-indigo-600 text-white dark:bg-emerald-500/20 dark:text-emerald-400 dark:border dark:border-emerald-500/30'
                      : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
                  }`}
                >
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>CAREER</span>
                </button>

                <button
                  onClick={() => setActiveTab('json')}
                  className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 font-bold ${
                    activeTab === 'json'
                      ? 'bg-indigo-600 text-white dark:bg-emerald-500/20 dark:text-emerald-400 dark:border dark:border-emerald-500/30'
                      : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
                  }`}
                >
                  <FileCode2 className="w-3.5 h-3.5" />
                  <span>JSON DATA</span>
                </button>
              </div>
            </div>

            {/* Tab 1: Overview */}
            {activeTab === 'audit' && (
              <div className="p-6 sm:p-8 space-y-6 font-mono text-xs">
                <div>
                  <div className="text-slate-500 dark:text-zinc-500 text-[10px] uppercase tracking-wider mb-1 font-bold">
                    // SUMMARY
                  </div>
                  <p className="text-sm text-slate-800 dark:text-zinc-300 font-sans leading-relaxed">
                    {personalBio.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-zinc-900 space-y-3">
                  <div className="text-slate-500 dark:text-zinc-500 text-[10px] uppercase tracking-wider mb-2 font-bold">
                    // CORE STRENGTHS &amp; PRINCIPLES
                  </div>
                  <div className="space-y-2.5">
                    {personalBio.coreEthos.map((ethos, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-slate-800 dark:text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span className="font-sans text-xs sm:text-sm">{ethos}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-zinc-900 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  <div className="p-3 rounded-xl bg-slate-100 dark:bg-zinc-900/50 border border-slate-200 dark:border-zinc-800">
                    <div className="text-indigo-600 dark:text-emerald-400 font-bold text-base">
                      {personalBio.stats.experienceYears}
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-zinc-500 mt-0.5">DEV EXPERIENCE</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-100 dark:bg-zinc-900/50 border border-slate-200 dark:border-zinc-800">
                    <div className="text-indigo-600 dark:text-cyan-400 font-bold text-base">
                      {personalBio.stats.productionApps}
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-zinc-500 mt-0.5">LIVE RUNTIMES</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-100 dark:bg-zinc-900/50 border border-slate-200 dark:border-zinc-800">
                    <div className="text-indigo-600 dark:text-emerald-400 font-bold text-base">
                      100%
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-zinc-500 mt-0.5">TYPE-SAFE TS</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-100 dark:bg-zinc-900/50 border border-slate-200 dark:border-zinc-800">
                    <div className="text-emerald-600 dark:text-emerald-400 font-bold text-base">
                      {personalBio.stats.framerateTarget}
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-zinc-500 mt-0.5">WEBGL TARGET</div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Career History Timeline */}
            {activeTab === 'timeline' && (
              <div className="p-6 sm:p-8 space-y-6">
                <div className="text-slate-500 dark:text-zinc-500 font-mono text-[10px] uppercase tracking-wider mb-2 font-bold">
                  // EXPERIENCE TIMELINE
                </div>

                <div className="space-y-6">
                  {experienceList.map((exp) => (
                    <div
                      key={exp.id}
                      className="p-5 rounded-2xl bg-slate-50 dark:bg-zinc-900/50 border border-slate-200 dark:border-zinc-800/90 hover:border-indigo-300 dark:hover:border-emerald-500/40 transition-all space-y-3 shadow-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h4 className="text-base font-bold text-slate-900 dark:text-white font-display">
                            {exp.role} <span className="text-indigo-600 dark:text-emerald-400">@ {exp.company}</span>
                          </h4>
                          <div className="flex items-center gap-3 font-mono text-[11px] text-slate-500 dark:text-zinc-400 mt-1">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3 text-indigo-600 dark:text-cyan-400" />
                              {exp.duration}
                            </span>
                            <span className="text-slate-300 dark:text-zinc-600">•</span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                              {exp.location}
                            </span>
                          </div>
                        </div>

                        {exp.status === 'CURRENT' ? (
                          <span className="px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-500/40 text-emerald-700 dark:text-emerald-400">
                            CURRENT ROLE
                          </span>
                        ) : (
                          <span className="px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold bg-slate-200 dark:bg-zinc-800 text-slate-700 dark:text-zinc-400">
                            COMPLETED
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-slate-700 dark:text-zinc-300 font-sans leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Achievements */}
                      <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-zinc-800/60">
                        {exp.achievements.map((ach, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-zinc-300 font-sans">
                            <span className="text-indigo-600 dark:text-emerald-400 font-mono font-bold mt-0.5">›</span>
                            <span>{ach}</span>
                          </div>
                        ))}
                      </div>

                      {/* Tech Chips */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {exp.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded-md bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 font-mono text-[10px] text-slate-700 dark:text-zinc-400"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 3: JSON Spec Profile */}
            {activeTab === 'json' && (
              <div className="p-6 sm:p-8 font-mono text-xs overflow-x-auto bg-slate-50 dark:bg-transparent">
                <pre className="text-indigo-700 dark:text-emerald-400 leading-relaxed">
                  <code>{JSON.stringify(personalBio, null, 2)}</code>
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
