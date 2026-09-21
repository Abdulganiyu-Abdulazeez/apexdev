'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import {
  ExternalLink,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  Layers,
  LayoutGrid,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { showcaseProjects } from '@/data/portfolioData';
import { ProjectCategory, ProjectItem } from '@/types/portfolio';

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('LIVE');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'3d' | 'grid'>('3d');
  const [isHovered, setIsHovered] = useState<string | null>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const liveCount = showcaseProjects.filter((p) => p.projectType === 'LIVE').length;
  const ongoingCount = showcaseProjects.filter((p) => p.projectType === 'ONGOING').length;
  const sideProjectsCount = showcaseProjects.filter((p) => p.projectType === 'SIDE_PROJECT').length;
  const allCount = showcaseProjects.length;

  const filteredProjects = showcaseProjects.filter((p) => {
    if (selectedCategory === 'ALL') return true;
    if (selectedCategory === 'LIVE') return p.projectType === 'LIVE';
    if (selectedCategory === 'ONGOING') return p.projectType === 'ONGOING';
    if (selectedCategory === 'SIDE_PROJECT') return p.projectType === 'SIDE_PROJECT';
    return true;
  });

  // Reset index when category changes
  useEffect(() => {
    setCurrentIndex(0);
  }, [selectedCategory]);

  const FILTER_TABS: { id: ProjectCategory; label: string; count?: number }[] = [
    { id: 'LIVE', label: 'Live Projects', count: liveCount },
    { id: 'ONGOING', label: 'Ongoing Projects', count: ongoingCount },
    { id: 'SIDE_PROJECT', label: 'Side Projects & Tools', count: sideProjectsCount },
    { id: 'ALL', label: 'All Projects', count: allCount },
  ];

  const total = filteredProjects.length;

  const handlePrev = useCallback(() => {
    if (total === 0) return;
    setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  }, [total]);

  const handleNext = useCallback(() => {
    if (total === 0) return;
    setCurrentIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  }, [total]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (viewMode !== '3d') return;
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePrev, handleNext, viewMode]);

  // Touch swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const minSwipeDistance = 50;
    if (distance > minSwipeDistance) {
      handleNext();
    } else if (distance < -minSwipeDistance) {
      handlePrev();
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'PRODUCTION':
      case 'LIVE':
        return (
          <span className="px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold bg-emerald-500/15 border border-emerald-500/40 text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            LIVE
          </span>
        );
      case 'ONGOING':
        return (
          <span className="px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold bg-amber-500/15 border border-amber-500/40 text-amber-600 dark:text-amber-400 flex items-center gap-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
            IN PROGRESS
          </span>
        );
      case 'SIDE_PROJECT':
        return (
          <span className="px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold bg-purple-500/15 border border-purple-500/40 text-purple-600 dark:text-purple-300 flex items-center gap-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-500 animate-pulse" />
            TOOL &amp; DEMO
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold bg-cyan-500/15 border border-cyan-500/40 text-cyan-600 dark:text-cyan-400 flex items-center gap-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
            ACTIVE
          </span>
        );
    }
  };

  // 3D Carousel Transform Calculator
  const getCardStyle = (index: number) => {
    const diff = index - currentIndex;
    let normalizedDiff = diff;
    if (diff > total / 2) normalizedDiff -= total;
    if (diff < -total / 2) normalizedDiff += total;

    const isCenter = normalizedDiff === 0;
    const isLeft = normalizedDiff === -1 || (normalizedDiff === total - 1 && total === 2);
    const isRight = normalizedDiff === 1 || (normalizedDiff === -(total - 1) && total === 2);

    if (isCenter) {
      return {
        transform: 'translateX(0%) translateZ(0px) rotateY(0deg) scale(1)',
        zIndex: 30,
        opacity: 1,
        pointerEvents: 'auto' as const,
      };
    }

    if (isLeft) {
      return {
        transform: 'translateX(-58%) translateZ(-160px) rotateY(28deg) scale(0.86)',
        zIndex: 20,
        opacity: 0.65,
        pointerEvents: 'auto' as const,
      };
    }

    if (isRight) {
      return {
        transform: 'translateX(58%) translateZ(-160px) rotateY(-28deg) scale(0.86)',
        zIndex: 20,
        opacity: 0.65,
        pointerEvents: 'auto' as const,
      };
    }

    // Far cards
    const side = normalizedDiff > 0 ? 1 : -1;
    return {
      transform: `translateX(${side * 95}%) translateZ(-320px) rotateY(${-side * 40}deg) scale(0.7)`,
      zIndex: 10,
      opacity: 0,
      pointerEvents: 'none' as const,
    };
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-slate-50/50 dark:bg-[#060913] border-t border-slate-200 dark:border-zinc-900">
      {/* Cyber Ambient Lighting Backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-cyan-500/10 rounded-full blur-[140px]" />
        <div className="absolute top-2/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {/* Section Header */}
        <div className="mb-8 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-zinc-900/90 border border-cyan-500/30 text-cyan-600 dark:text-cyan-400 font-mono text-xs mb-3 shadow-xs backdrop-blur-md font-semibold whitespace-nowrap">
            <span className="text-slate-400 dark:text-zinc-500">03 //</span>
            <span className="whitespace-nowrap">3D SHOWCASE PORTFOLIO</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black font-display text-slate-900 dark:text-white tracking-tight uppercase">
            FEATURED WEBSITES &amp; APPLICATIONS
          </h2>
          <p className="font-mono text-xs sm:text-sm text-slate-600 dark:text-zinc-400 mt-2 max-w-2xl mx-auto">
            Interactive 3D showcase of production web platforms, fintech integrations, educational portals, and live client systems.
          </p>
        </div>

        {/* Filter Tabs & View Mode Switcher Toolbar (Clean straight line across viewports) */}
        <div className="mb-8 max-w-5xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-4 p-2 rounded-2xl bg-white/70 dark:bg-zinc-900/70 border border-slate-200 dark:border-zinc-800 backdrop-blur-xl shadow-sm">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto max-w-full p-1 no-scrollbar w-full md:w-auto">
            {FILTER_TABS.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl font-mono text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 shrink-0 shadow-xs ${
                  selectedCategory === cat.id
                    ? 'bg-cyan-500 text-black shadow-[0_0_15px_rgba(56,189,248,0.35)] font-bold'
                    : 'bg-white dark:bg-zinc-800/80 hover:bg-slate-100 dark:hover:bg-zinc-700/80 border border-slate-200 dark:border-zinc-700/80 text-slate-700 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span className="whitespace-nowrap">{cat.label}</span>
                {typeof cat.count === 'number' && (
                  <span
                    className={`ml-1 px-1.5 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                      selectedCategory === cat.id
                        ? 'bg-black/20 text-black'
                        : 'bg-slate-200/80 dark:bg-zinc-700 text-slate-700 dark:text-zinc-300'
                    }`}
                  >
                    {cat.count}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* View Mode Switcher (3D STAGE vs GRID) - Strict Straight Line */}
          <div className="inline-flex items-center gap-1 bg-slate-100 dark:bg-zinc-950 p-1 rounded-xl border border-slate-200 dark:border-zinc-800 font-mono text-xs shrink-0 shadow-inner">
            <button
              onClick={() => setViewMode('3d')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg whitespace-nowrap transition-all ${
                viewMode === '3d'
                  ? 'bg-cyan-500 text-black font-bold shadow-xs'
                  : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
              }`}
              title="3D Carousel View"
            >
              <Layers className="w-3.5 h-3.5 shrink-0" />
              <span className="whitespace-nowrap">3D STAGE</span>
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg whitespace-nowrap transition-all ${
                viewMode === 'grid'
                  ? 'bg-cyan-500 text-black font-bold shadow-xs'
                  : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
              }`}
              title="Grid View"
            >
              <LayoutGrid className="w-3.5 h-3.5 shrink-0" />
              <span className="whitespace-nowrap">GRID</span>
            </button>
          </div>
        </div>

        {/* ---------------------------------------------------- */}
        {/* VIEW 1: 3D CAROUSEL STAGE                            */}
        {/* ---------------------------------------------------- */}
        {viewMode === '3d' ? (
          <div className="relative py-8">
            {total === 0 ? (
              <div className="py-20 text-center rounded-3xl border border-dashed border-slate-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/30 p-8">
                <p className="font-mono text-xs sm:text-sm text-slate-500 dark:text-zinc-400">
                  // NO PROJECTS IN THIS CATEGORY.
                </p>
              </div>
            ) : (
              <>
                {/* 3D Viewport Arena */}
                <div
                  className="relative h-[430px] sm:h-[490px] w-full flex items-center justify-center overflow-visible"
                  style={{ perspective: '1400px' }}
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                >
                  {filteredProjects.map((project, idx) => {
                    const cardStyle = getCardStyle(idx);
                    const isCenter = idx === currentIndex;

                    return (
                      <div
                        key={project.id}
                        onClick={() => {
                          if (!isCenter) setCurrentIndex(idx);
                        }}
                        onMouseEnter={() => setIsHovered(project.id)}
                        onMouseLeave={() => setIsHovered(null)}
                        className="absolute w-[92vw] sm:w-[540px] md:w-[620px] h-[370px] sm:h-[430px] transition-all duration-700 ease-out cursor-pointer rounded-3xl overflow-hidden border border-slate-200 dark:border-zinc-800 bg-slate-900 shadow-2xl group"
                        style={{
                          ...cardStyle,
                          transformStyle: 'preserve-3d',
                          boxShadow: isCenter
                            ? '0 25px 60px -15px rgba(0,0,0,0.8), 0 0 30px rgba(56,189,248,0.25)'
                            : '0 15px 35px -10px rgba(0,0,0,0.6)',
                        }}
                      >
                        {/* Card Top Chassis Bar */}
                        <div className="absolute top-0 left-0 right-0 z-20 px-5 py-3.5 bg-slate-950/80 backdrop-blur-xl border-b border-white/10 flex items-center justify-between font-mono text-xs">
                          <div className="flex items-center gap-2.5">
                            {project.logoUrl ? (
                              <div className="h-6 w-6 rounded-md bg-white/10 border border-white/15 p-0.5 flex items-center justify-center overflow-hidden shrink-0">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={project.logoUrl}
                                  alt={`${project.title} logo`}
                                  className="h-full w-full object-contain"
                                />
                              </div>
                            ) : (
                              <Terminal className="w-4 h-4 text-cyan-400" />
                            )}
                            <span className="font-black text-white tracking-wide truncate max-w-[180px] sm:max-w-[260px]">
                              {project.title}
                            </span>
                          </div>
                          {getStatusBadge(project.status)}
                        </div>

                        {/* Full-bleed Preview Screenshot Image */}
                        <div className="w-full h-full relative overflow-hidden bg-zinc-950">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={project.previewImage || '/images/projects/plugr.png'}
                            alt={project.title}
                            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          />

                          {/* Interactive Hover Overlay: Talks Small About Product & Action Link */}
                          <div
                            className={`absolute inset-0 z-10 p-6 sm:p-8 bg-zinc-950/90 backdrop-blur-md flex flex-col justify-between transition-all duration-300 ${
                              isHovered === project.id || !isCenter
                                ? isCenter
                                  ? 'opacity-100 translate-y-0'
                                  : 'opacity-0 pointer-events-none'
                                : 'opacity-0 pointer-events-none translate-y-4'
                            }`}
                          >
                            {/* Empty spacer for top bar */}
                            <div className="h-8" />

                            {/* Center Short Summary */}
                            <div className="space-y-3">
                              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 font-mono text-[11px] font-semibold">
                                <Sparkles className="w-3 h-3" />
                                <span>{project.genre}</span>
                              </div>

                              <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                                {project.title}
                              </h3>

                              <p className="text-xs sm:text-sm text-zinc-300 line-clamp-3 leading-relaxed font-sans">
                                {project.summary}
                              </p>

                              {/* Tech Stack Pills */}
                              <div className="flex flex-wrap gap-1.5 pt-1">
                                {project.tags.slice(0, 4).map((tag) => (
                                  <span
                                    key={tag}
                                    className="px-2 py-0.5 rounded-md bg-white/10 border border-white/15 font-mono text-[10px] text-zinc-300"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Bottom Actions: View Details + Live Website */}
                            <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                              <Link
                                href={`/projects/${project.slug}`}
                                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-mono text-xs font-bold transition-all shadow-[0_0_20px_rgba(56,189,248,0.4)]"
                              >
                                <span>VIEW DETAILS</span>
                                <ArrowRight className="w-4 h-4" />
                              </Link>

                              {project.liveUrl && (
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-mono text-xs font-bold transition-all"
                                  title="Visit Live Application"
                                >
                                  <span>LIVE</span>
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                              )}
                            </div>
                          </div>

                          {/* Default Center Subtle Instruction Badge on Mobile/Non-hover */}
                          {isCenter && isHovered !== project.id && (
                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/15 text-zinc-300 font-mono text-[11px] flex items-center gap-2 pointer-events-none shadow-lg">
                              <Eye className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                              <span>HOVER FOR DETAILS</span>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* 3D Carousel Navigation Arrows & Telemetry Bar */}
                <div className="mt-6 flex items-center justify-between max-w-xl mx-auto px-4">
                  {/* Prev Button */}
                  <button
                    onClick={handlePrev}
                    aria-label="Previous Project"
                    className="p-3 rounded-full bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-800 dark:text-white hover:text-cyan-500 dark:hover:text-cyan-400 hover:border-cyan-500/50 transition-all shadow-md active:scale-95"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  {/* Indicators / Progress Counter */}
                  <div className="flex items-center gap-2">
                    {filteredProjects.map((p, idx) => (
                      <button
                        key={p.id}
                        onClick={() => setCurrentIndex(idx)}
                        aria-label={`Jump to project ${p.title}`}
                        className={`transition-all rounded-full ${
                          idx === currentIndex
                            ? 'w-7 h-2 bg-cyan-500 shadow-[0_0_8px_rgba(56,189,248,0.8)]'
                            : 'w-2 h-2 bg-slate-300 dark:bg-zinc-700 hover:bg-slate-400 dark:hover:bg-zinc-500'
                        }`}
                      />
                    ))}
                    <span className="font-mono text-xs text-slate-500 dark:text-zinc-500 ml-2">
                      {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Next Button */}
                  <button
                    onClick={handleNext}
                    aria-label="Next Project"
                    className="p-3 rounded-full bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-800 dark:text-white hover:text-cyan-500 dark:hover:text-cyan-400 hover:border-cyan-500/50 transition-all shadow-md active:scale-95"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Thumbnail Strip for Quick Jump */}
                <div className="mt-8 flex items-center justify-center gap-2 overflow-x-auto py-2 px-4 no-scrollbar max-w-full">
                  {filteredProjects.map((p, idx) => (
                    <button
                      key={p.id}
                      onClick={() => setCurrentIndex(idx)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-xl font-mono text-[11px] whitespace-nowrap transition-all shrink-0 border ${
                        idx === currentIndex
                          ? 'bg-cyan-500/15 border-cyan-500 text-cyan-600 dark:text-cyan-300 font-bold shadow-xs'
                          : 'bg-white dark:bg-zinc-900/60 border-slate-200 dark:border-zinc-800/80 text-slate-600 dark:text-zinc-400 hover:border-slate-300 dark:hover:border-zinc-700'
                      }`}
                    >
                      {p.logoUrl && (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img src={p.logoUrl} alt="" className="w-3.5 h-3.5 object-contain shrink-0" />
                      )}
                      <span className="whitespace-nowrap">{p.title.split(' ')[0]}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        ) : (
          /* ---------------------------------------------------- */
          /* VIEW 2: CLEAN MINIMAL GRID VIEW                      */
          /* ---------------------------------------------------- */
          <div className="py-8">
            {total === 0 ? (
              <div className="py-20 text-center rounded-3xl border border-dashed border-slate-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/30 p-8">
                <p className="font-mono text-xs sm:text-sm text-slate-500 dark:text-zinc-400">
                  // NO PROJECTS IN THIS CATEGORY.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project) => (
                  <div
                    key={project.id}
                    onMouseEnter={() => setIsHovered(project.id)}
                    onMouseLeave={() => setIsHovered(null)}
                    className="group relative rounded-3xl overflow-hidden border border-slate-200 dark:border-zinc-800/80 bg-white dark:bg-zinc-950 shadow-md hover:shadow-2xl hover:border-cyan-500/50 transition-all duration-300 h-[340px] flex flex-col justify-between"
                  >
                    {/* Top minimal bar */}
                    <div className="p-4 border-b border-slate-200 dark:border-zinc-800/80 bg-slate-50/80 dark:bg-zinc-900/60 flex items-center justify-between font-mono text-xs z-20">
                      <div className="flex items-center gap-2">
                        {project.logoUrl && (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img src={project.logoUrl} alt="" className="w-4 h-4 object-contain" />
                        )}
                        <span className="font-black text-slate-900 dark:text-white truncate max-w-[150px]">
                          {project.title}
                        </span>
                      </div>
                      {getStatusBadge(project.status)}
                    </div>

                    {/* Screenshot Preview Image */}
                    <div className="relative flex-1 overflow-hidden bg-zinc-900">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.previewImage || '/images/projects/plugr.png'}
                        alt={project.title}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />

                      {/* On-Hover Overlay: Talk Small About Product + View Details */}
                      <div
                        className={`absolute inset-0 p-6 bg-zinc-950/90 backdrop-blur-md flex flex-col justify-between transition-all duration-300 ${
                          isHovered === project.id
                            ? 'opacity-100 translate-y-0'
                            : 'opacity-0 pointer-events-none translate-y-3'
                        }`}
                      >
                        <div className="space-y-2">
                          <span className="font-mono text-[10px] text-cyan-400 font-semibold uppercase">
                            {project.genre}
                          </span>
                          <h4 className="text-lg font-black text-white">{project.title}</h4>
                          <p className="text-xs text-zinc-300 line-clamp-3 leading-relaxed">
                            {project.summary}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-mono text-xs font-bold transition-all shadow-xs"
                          >
                            <span>VIEW DETAILS</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>

                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white"
                              title="Live Link"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
