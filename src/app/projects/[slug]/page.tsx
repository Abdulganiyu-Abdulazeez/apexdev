import { notFound } from 'next/navigation';
import Link from 'next/link';
import { showcaseProjects } from '@/data/portfolioData';
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Terminal,
  CheckCircle2,
  Cpu,
  Layers,
  Code,
} from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ProjectBackground3D from '@/components/canvas/ProjectBackground3D';
import ProjectScreenshotsGallery from '@/components/sections/ProjectScreenshotsGallery';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return showcaseProjects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectAboutPage({ params }: Props) {
  const { slug } = await params;
  const project = showcaseProjects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const currentIndex = showcaseProjects.findIndex((p) => p.slug === slug);
  const prevProject = showcaseProjects[(currentIndex - 1 + showcaseProjects.length) % showcaseProjects.length];
  const nextProject = showcaseProjects[(currentIndex + 1) % showcaseProjects.length];

  const screenshotsList =
    project.screenshots && project.screenshots.length > 0
      ? project.screenshots
      : project.previewImage
      ? [project.previewImage]
      : [];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#060913] text-slate-900 dark:text-zinc-100 flex flex-col justify-between selection:bg-cyan-500 selection:text-black relative overflow-hidden">
      {/* 3D Interactive Spatial Background featuring 3D Floating Company Logo */}
      <ProjectBackground3D
        accentColor={project.accentColor || '#22d3ee'}
        logoUrl={project.logoUrl}
        title={project.title}
      />

      <Navbar />

      <main className="relative z-10 pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-zinc-800/80 pb-4 mb-10 font-mono text-xs text-slate-600 dark:text-zinc-400 backdrop-blur-sm">
          <Link
            href="/#projects"
            className="flex items-center gap-2 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors group font-semibold"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform text-cyan-600 dark:text-cyan-400" />
            <span>[ RETURN TO PROJECTS HUB ]</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-cyan-600 dark:text-cyan-400 font-bold tracking-wider">
              PROJECT_ID: {project.codeNumber}
            </span>
            <span className="text-slate-300 dark:text-zinc-700">|</span>
            <span className="font-semibold text-slate-700 dark:text-zinc-300">{project.genre}</span>
          </div>
        </div>

        {/* Hero Section with Glassmorphism Over 3D Background */}
        <div className="mb-16 max-w-3xl space-y-6">
          {/* Project Logo & Stack Badge */}
          <div className="flex items-center gap-3">
            {project.logoUrl && (
              <div className="h-11 w-11 rounded-2xl bg-white/90 dark:bg-zinc-900/90 border border-slate-200 dark:border-zinc-800 p-1.5 flex items-center justify-center overflow-hidden shrink-0 shadow-lg backdrop-blur-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.logoUrl}
                  alt={`${project.title} logo`}
                  className="h-full w-full object-contain"
                />
              </div>
            )}
            <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-700 dark:text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 px-3.5 py-1.5 rounded-full font-semibold backdrop-blur-md">
              <Cpu className="w-3.5 h-3.5" />
              <span>STACK: {project.engine}</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-display uppercase tracking-tight text-slate-900 dark:text-white leading-tight">
            {project.title}
          </h1>

          <p className="text-slate-600 dark:text-zinc-400 font-mono text-xs sm:text-sm leading-relaxed font-semibold">
            // {project.subtitle}
          </p>

          <p className="text-slate-700 dark:text-zinc-300 text-base sm:text-lg leading-relaxed font-sans">
            {project.summary}
          </p>

          {/* Action Triggers */}
          <div className="flex flex-wrap gap-4 font-mono text-xs pt-2">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-6 py-3.5 rounded-xl transition-all shadow-[0_0_20px_rgba(56,189,248,0.35)] hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>LAUNCH LIVE APPLICATION</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 border border-slate-300 dark:border-zinc-700 hover:border-slate-400 dark:hover:border-zinc-500 bg-white/80 dark:bg-zinc-900/80 px-6 py-3.5 rounded-xl text-slate-800 dark:text-zinc-300 hover:text-slate-950 dark:hover:text-white transition-all shadow-sm font-semibold backdrop-blur-md"
            >
              <Github className="w-4 h-4" />
              <span>INSPECT REPOSITORY</span>
            </a>
          </div>
        </div>

        {/* High-Resolution Screenshot Preview & Multi-Screen Gallery */}
        {screenshotsList.length > 0 && (
          <ProjectScreenshotsGallery
            title={project.title}
            liveUrl={project.liveUrl}
            screenshots={screenshotsList}
            logoUrl={project.logoUrl}
          />
        )}

        {/* Telemetry Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-16">
          {project.metrics.map((m, idx) => (
            <div
              key={idx}
              className="border border-slate-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/70 p-5 rounded-2xl font-mono text-center relative overflow-hidden group hover:border-indigo-400 dark:hover:border-emerald-500/40 transition-all shadow-sm"
            >
              <div className="text-2xl sm:text-3xl font-black text-indigo-600 dark:text-emerald-400 mb-1">
                {m.value}
              </div>
              <div className="text-[11px] text-slate-600 dark:text-zinc-400 font-semibold">{m.label}</div>
              {m.change && (
                <div className="text-[9px] text-indigo-700 dark:text-cyan-400 mt-1 font-bold">[{m.change}]</div>
              )}
            </div>
          ))}
        </div>

        {/* The Challenge vs Responsibility */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16 border-t border-slate-200 dark:border-zinc-800/80 pt-10">
          <div className="border border-slate-200 dark:border-zinc-800/90 bg-white/80 dark:bg-zinc-950/70 p-6 sm:p-7 rounded-2xl space-y-3 shadow-sm">
            <h2 className="text-xs font-mono text-rose-600 dark:text-rose-400 uppercase tracking-wider flex items-center gap-2 font-bold">
              <Terminal className="w-4 h-4" />
              <span>THE ENGINEERING CHALLENGE</span>
            </h2>
            <p className="text-sm text-slate-700 dark:text-zinc-300 leading-relaxed font-sans">
              {project.challenge}
            </p>
          </div>

          <div className="border border-slate-200 dark:border-zinc-800/90 bg-white/80 dark:bg-zinc-950/70 p-6 sm:p-7 rounded-2xl space-y-3 shadow-sm">
            <h2 className="text-xs font-mono text-indigo-600 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-2 font-bold">
              <CheckCircle2 className="w-4 h-4" />
              <span>MY FULL-STACK RESPONSIBILITY</span>
            </h2>
            <p className="text-sm text-slate-700 dark:text-zinc-300 leading-relaxed font-sans">
              {project.myRole}
            </p>
          </div>
        </section>

        {/* Architectural Breakdown ("What I Specifically Engineered") */}
        <section className="mb-16">
          <div className="mb-8">
            <div className="font-mono text-xs text-indigo-600 dark:text-emerald-400 flex items-center gap-2 mb-1 font-semibold">
              <Layers className="w-3.5 h-3.5" />
              <span>SUBSYSTEM BLUEPRINTS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-display uppercase tracking-wide text-slate-900 dark:text-white">
              WHAT I SPECIFICALLY ENGINEERED
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.architecturePoints.map((item, idx) => (
              <div
                key={idx}
                className="border border-slate-200 dark:border-zinc-800/90 bg-white/80 dark:bg-zinc-950/70 p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between group hover:border-indigo-400 dark:hover:border-emerald-500/40 transition-all shadow-sm"
              >
                <div>
                  <span className="font-mono text-xs text-indigo-600 dark:text-emerald-400 font-bold block mb-2">
                    0{idx + 1} // SUBSYSTEM
                  </span>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2 font-display">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed font-sans">
                    {item.detail}
                  </p>
                </div>

                {item.techHighlight && (
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-zinc-900 font-mono text-[10px] text-indigo-600 dark:text-cyan-400 font-bold">
                    &gt; {item.techHighlight}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Architecture Schema / Code Snippet Block */}
        {project.architectureSnippet && (
          <section className="mb-16 border-t border-slate-200 dark:border-zinc-800/80 pt-10">
            <div className="mb-6 flex items-center justify-between">
              <div className="font-mono text-xs text-slate-600 dark:text-zinc-400 flex items-center gap-2">
                <Code className="w-4 h-4 text-indigo-600 dark:text-emerald-400" />
                <span className="text-slate-900 dark:text-white font-bold">SYSTEM BLUEPRINT SCHEMA:</span>
                <span className="text-indigo-600 dark:text-emerald-400 font-mono">{project.architectureSnippet.filename}</span>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-300 dark:border-zinc-800 bg-slate-950 font-mono text-xs overflow-hidden shadow-xl">
              <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-slate-400">
                <span>{project.architectureSnippet.language.toUpperCase()} ENGINE SNIPPET</span>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="text-[10px] text-emerald-400 font-semibold">VERIFIED SYNTAX</span>
                </div>
              </div>
              <pre className="p-5 text-slate-200 overflow-x-auto leading-relaxed">
                <code>{project.architectureSnippet.code}</code>
              </pre>
            </div>
          </section>
        )}

        {/* Bottom Project Switcher Navigation */}
        <div className="pt-10 border-t border-slate-200 dark:border-zinc-800 flex items-center justify-between font-mono text-xs">
          <Link
            href={`/projects/${prevProject.slug}`}
            className="p-3 sm:px-5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-emerald-400 transition-all flex items-center gap-2 shadow-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">PREV: {prevProject.title}</span>
            <span className="sm:hidden">PREV</span>
          </Link>

          <Link
            href="/#projects"
            className="p-3 sm:px-5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 hover:text-slate-950 dark:hover:text-white transition-all text-center shadow-sm font-semibold"
          >
            [ PROJECTS HUB ]
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="p-3 sm:px-5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-emerald-400 transition-all flex items-center gap-2 shadow-sm font-semibold"
          >
            <span className="hidden sm:inline">NEXT: {nextProject.title}</span>
            <span className="sm:hidden">NEXT</span>
            <ExternalLink className="w-4 h-4 text-indigo-600 dark:text-emerald-400" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
