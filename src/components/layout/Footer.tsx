'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowUp,
  Activity,
  FileText,
  Github,
  Linkedin,
  Twitter,
  Instagram,
  BookOpen,
  MessageSquare,
  Mail,
} from 'lucide-react';
import { personalBio, RESUME_DOCS_URL } from '@/data/portfolioData';
import ApexDevLogo from '@/components/brand/ApexDevLogo';

export default function Footer() {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC'
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialPills = [
    { name: 'X / Twitter', url: 'https://x.com/Apexdev20', icon: <Twitter className="w-3.5 h-3.5" /> },
    { name: 'Instagram', url: 'https://instagram.com/Apexdev20', icon: <Instagram className="w-3.5 h-3.5" /> },
    { name: 'Substack', url: 'https://apexdev20.substack.com', icon: <BookOpen className="w-3.5 h-3.5" /> },
    { name: 'LinkedIn', url: personalBio.linkedin, icon: <Linkedin className="w-3.5 h-3.5" /> },
    { name: 'GitHub', url: personalBio.github, icon: <Github className="w-3.5 h-3.5" /> },
    { name: 'WhatsApp', url: `https://wa.me/${personalBio.phone.replace(/[^0-9]/g, '')}`, icon: <MessageSquare className="w-3.5 h-3.5" /> },
    { name: 'Gmail', url: `mailto:${personalBio.email}`, icon: <Mail className="w-3.5 h-3.5" /> },
  ];

  return (
    <footer className="border-t border-slate-200 dark:border-zinc-900 bg-white/90 dark:bg-zinc-950/95 py-12 font-mono text-xs text-slate-500 dark:text-zinc-500 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-200 dark:border-zinc-900">
          {/* Operator Signature */}
          <div className="flex items-center gap-3">
            <ApexDevLogo width={110} height={46} showGlow={false} />
            <div className="border-l border-slate-200 dark:border-zinc-800 pl-3">
              <div className="text-[10px] text-slate-500 dark:text-zinc-500 flex items-center gap-2">
                <span className="font-bold text-slate-700 dark:text-zinc-300">FULL-STACK DEVELOPER</span>
                <span className="text-slate-300 dark:text-zinc-700">•</span>
                <span className="text-cyan-600 dark:text-cyan-400 font-semibold">LAGOS, NIGERIA</span>
              </div>
            </div>
          </div>

          {/* Live System Time */}
          <div className="flex items-center gap-2 text-slate-600 dark:text-zinc-400 text-[11px] bg-slate-100 dark:bg-zinc-900/70 px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-zinc-800">
            <Activity className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 animate-pulse" />
            <span>SYS_TIME: {timeStr || 'SYNCHRONIZING...'}</span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <a
              href={RESUME_DOCS_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-100 dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-cyan-400 text-xs transition-all shadow-xs font-semibold"
            >
              <FileText className="w-3 h-3 text-indigo-600 dark:text-cyan-400" />
              <span>VIEW RESUME</span>
            </a>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-100 dark:bg-zinc-900/80 hover:bg-slate-200 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-emerald-400 transition-all text-xs font-semibold shadow-xs"
            >
              <span>[ TOP ]</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Connected Channels Row */}
        <div className="py-6 border-b border-slate-200 dark:border-zinc-900/80 flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs">
          <span className="text-[10px] text-slate-400 dark:text-zinc-500 uppercase tracking-wider font-bold mr-2">
            CHANNELS:
          </span>
          {socialPills.map((p) => (
            <a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-slate-200 dark:border-zinc-800/80 bg-slate-50 dark:bg-zinc-900/50 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-emerald-400 transition-all text-[11px] font-medium"
            >
              {p.icon}
              <span>{p.name}</span>
            </a>
          ))}
        </div>

        {/* Bottom Credits */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 dark:text-zinc-600">
          <div>
            BUILT WITH MODERN WEB STANDARDS &bull; POWERED BY REACT 19 &amp; THREE.JS.
          </div>
          <div className="flex items-center gap-3 text-slate-500 dark:text-zinc-500 font-mono">
            <span>NEXT.JS 15</span>
            <span>•</span>
            <span>TYPESCRIPT</span>
            <span>•</span>
            <span>TAILWIND CSS</span>
            <span>•</span>
            <span>THREE.JS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
