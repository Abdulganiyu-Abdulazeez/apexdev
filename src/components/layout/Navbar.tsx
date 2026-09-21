'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, FileText, Send, Sun, Moon, Layers, Cpu, Code2 } from 'lucide-react';
import { useTheme } from '@/components/theme/ThemeProvider';
import { RESUME_DOCS_URL } from '@/data/portfolioData';
import AnimatedApexLogo from '@/components/brand/AnimatedApexLogo';

const NAV_ITEMS = [
  { label: 'About', href: '/#about', icon: Cpu },
  { label: 'Stacks', href: '/#stacks', icon: Layers },
  { label: 'Projects', href: '/#projects', icon: Code2 },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
          ? 'bg-white/85 dark:bg-zinc-950/85 backdrop-blur-2xl border-b border-slate-200 dark:border-zinc-800/80 shadow-sm dark:shadow-[0_4px_30px_rgba(0,0,0,0.7)]'
          : 'bg-transparent border-b border-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand with Interactive Animated Logo */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 group cursor-pointer"
            aria-label="ApexDev Portfolio Home"
          >
            <AnimatedApexLogo
              width={112}
              height={50}
              autoPlay={false}
              triggerOnHover={true}
              loopHeartbeat={false}
              className="group-hover:scale-105 group-hover:drop-shadow-[0_0_14px_rgba(56,189,248,0.6)] transition-all"
            />
          </Link>
        </div>

        {/* Desktop Navigation Links (Strictly About, Stacks, Projects) */}
        <nav className="hidden md:flex items-center gap-1.5">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="px-4 py-1.5 rounded-xl font-mono text-xs text-slate-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-zinc-900/80 border border-transparent hover:border-indigo-200 dark:hover:border-indigo-500/30 transition-all font-semibold"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions & Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Theme Switcher Toggle */}
          <button
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="p-2 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-100/80 dark:bg-zinc-900/80 hover:bg-slate-200 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 hover:text-amber-500 dark:hover:text-amber-400 transition-all"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-600" />
            )}
          </button>

          {/* View Resume Action (Google Docs Link) */}
          <a
            href={RESUME_DOCS_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-mono text-xs font-semibold bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-700 hover:border-indigo-400 dark:hover:border-cyan-500/50 text-slate-800 dark:text-zinc-200 hover:text-indigo-600 dark:hover:text-cyan-400 transition-all shadow-xs"
            title="View Resume on Google Docs"
          >
            <FileText className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" />
            <span>VIEW RESUME</span>
          </a>

          {/* Quick Contact Action */}
          <a
            href="/#contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl font-mono text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Send className="w-3.5 h-3.5" />
            <span>LET&apos;S TALK</span>
          </a>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-100 dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 dark:bg-zinc-950/95 border-b border-slate-200 dark:border-zinc-800 backdrop-blur-2xl px-6 py-6 space-y-4 shadow-xl">
          <div className="grid grid-cols-3 gap-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-3 rounded-xl font-mono text-xs text-center font-bold text-slate-800 dark:text-zinc-200 bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 hover:border-indigo-400 dark:hover:border-indigo-500 transition-all"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-zinc-800 flex gap-3">
            <a
              href={RESUME_DOCS_URL}
              target="_blank"
              rel="noreferrer"
              className="flex-1 text-center py-2.5 rounded-xl font-mono text-xs font-semibold bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-700 text-indigo-600 dark:text-cyan-400 flex items-center justify-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>VIEW RESUME</span>
            </a>
            <a
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 text-center py-2.5 rounded-xl font-mono text-xs font-bold bg-indigo-600 text-white shadow-md flex items-center justify-center gap-1.5"
            >
              <span>CONTACT</span>
              <Send className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
