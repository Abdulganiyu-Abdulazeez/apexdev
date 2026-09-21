'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  Terminal as TerminalIcon,
  Send,
  Mail,
  Copy,
  Check,
  MessageSquare,
  Github,
  Linkedin,
  Twitter,
  Instagram,
  BookOpen,
  Sparkles,
  ShieldCheck,
  FileText,
  ExternalLink,
} from 'lucide-react';
import { personalBio, showcaseProjects, RESUME_DOCS_URL } from '@/data/portfolioData';

interface CommandOutput {
  id: string;
  type: 'in' | 'out' | 'err' | 'sys';
  text: string;
}

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<CommandOutput[]>([
    { id: '1', type: 'sys', text: 'APEXDEV INTERACTIVE CONSOLE [ONLINE]' },
    { id: '2', type: 'sys', text: 'Type "help" to see available commands.' },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalBio.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    const newItems: CommandOutput[] = [
      ...history,
      { id: String(Date.now()), type: 'in', text: `> ${inputVal}` },
    ];

    if (cmd === 'help') {
      newItems.push({
        id: String(Date.now() + 1),
        type: 'out',
        text: 'AVAILABLE COMMANDS:\n  • about     - View developer profile summary\n  • socials   - List all connected channels (X, IG, Substack, LinkedIn, GitHub, WhatsApp, Gmail)\n  • skills    - Display core technical stacks\n  • projects  - List deployed web applications\n  • contact   - View direct contact channels\n  • email     - Copy direct email to clipboard\n  • resume    - Open Google Docs resume\n  • clear     - Clear terminal history buffer',
      });
    } else if (cmd === 'about') {
      newItems.push({
        id: String(Date.now() + 1),
        type: 'out',
        text: `NAME: ${personalBio.name}\nROLE: ${personalBio.role}\nLOCATION: ${personalBio.location}\nHONORS: IYMC 2022 Bronze Medalist & Olympiad Background`,
      });
    } else if (cmd === 'socials' || cmd === 'links' || cmd === 'channels') {
      newItems.push({
        id: String(Date.now() + 1),
        type: 'out',
        text: `CONNECTED PROFILES:\n  [1] X / Twitter: https://x.com/Apexdev20 (@Apexdev20)\n  [2] Instagram:   https://instagram.com/Apexdev20 (@Apexdev20)\n  [3] Substack:    https://apexdev20.substack.com (apexdev20)\n  [4] LinkedIn:    ${personalBio.linkedin}\n  [5] GitHub:      ${personalBio.github}\n  [6] WhatsApp:    https://wa.me/2347010233344\n  [7] Gmail:       ${personalBio.email}`,
      });
    } else if (cmd === 'skills') {
      newItems.push({
        id: String(Date.now() + 1),
        type: 'out',
        text: 'PRIMARY STACK:\n  [+] Next.js 15, React 19, TypeScript, Three.js, WebGL\n  [+] Node.js, Python/Django, PostgreSQL, Supabase, WebSockets\n  [+] WhatsApp Cloud API, Docker, Tailwind CSS',
      });
    } else if (cmd === 'projects') {
      const pList = showcaseProjects
        .map((p) => `  [PROJECT_${p.codeNumber}] ${p.title} (${p.genre})`)
        .join('\n');
      newItems.push({
        id: String(Date.now() + 1),
        type: 'out',
        text: `FEATURED PROJECTS:\n${pList}`,
      });
    } else if (cmd === 'contact') {
      newItems.push({
        id: String(Date.now() + 1),
        type: 'out',
        text: `DIRECT CONTACT:\n  Email: ${personalBio.email}\n  WhatsApp: ${personalBio.phone}\n  X / Twitter: @Apexdev20\n  Instagram: @Apexdev20\n  Substack: apexdev20\n  GitHub: ${personalBio.github}\n  LinkedIn: ${personalBio.linkedin}`,
      });
    } else if (cmd === 'email') {
      navigator.clipboard.writeText(personalBio.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
      newItems.push({
        id: String(Date.now() + 1),
        type: 'sys',
        text: `[COPIED] ${personalBio.email} copied to clipboard.`,
      });
    } else if (cmd === 'resume' || cmd === 'cv') {
      window.open(RESUME_DOCS_URL, '_blank');
      newItems.push({
        id: String(Date.now() + 1),
        type: 'sys',
        text: '[OPEN] Opening Google Docs resume in a new tab...',
      });
    } else if (cmd === 'clear') {
      setHistory([
        { id: String(Date.now()), type: 'sys', text: 'Terminal cleared. Type "help" for commands.' },
      ]);
      setInputVal('');
      return;
    } else {
      newItems.push({
        id: String(Date.now() + 1),
        type: 'err',
        text: `Command not recognized: "${cmd}". Type "help" for a list of commands.`,
      });
    }

    setHistory(newItems);
    setInputVal('');
  };

  const channelLinks = [
    {
      name: 'X (Twitter)',
      handle: '@Apexdev20',
      url: 'https://x.com/Apexdev20',
      icon: <Twitter className="w-4 h-4 text-sky-500" />,
      color: 'hover:border-sky-400 dark:hover:border-sky-500/50',
    },
    {
      name: 'Instagram',
      handle: '@Apexdev20',
      url: 'https://instagram.com/Apexdev20',
      icon: <Instagram className="w-4 h-4 text-pink-500" />,
      color: 'hover:border-pink-400 dark:hover:border-pink-500/50',
    },
    {
      name: 'Substack',
      handle: 'apexdev20',
      url: 'https://apexdev20.substack.com',
      icon: <BookOpen className="w-4 h-4 text-amber-500" />,
      color: 'hover:border-amber-400 dark:hover:border-amber-500/50',
    },
    {
      name: 'LinkedIn',
      handle: 'Abdulganiyu Abdulazeez',
      url: personalBio.linkedin,
      icon: <Linkedin className="w-4 h-4 text-blue-500" />,
      color: 'hover:border-blue-400 dark:hover:border-blue-500/50',
    },
    {
      name: 'GitHub',
      handle: 'Abdulganiyu-Abdulazeez',
      url: personalBio.github,
      icon: <Github className="w-4 h-4 text-slate-900 dark:text-white" />,
      color: 'hover:border-slate-400 dark:hover:border-slate-500/50',
    },
    {
      name: 'WhatsApp',
      handle: '+234 701 023 3344',
      url: `https://wa.me/${personalBio.phone.replace(/[^0-9]/g, '')}`,
      icon: <MessageSquare className="w-4 h-4 text-emerald-500" />,
      color: 'hover:border-emerald-400 dark:hover:border-emerald-500/50',
    },
    {
      name: 'Gmail Direct',
      handle: personalBio.email,
      url: `mailto:${personalBio.email}`,
      icon: <Mail className="w-4 h-4 text-indigo-500" />,
      color: 'hover:border-indigo-400 dark:hover:border-indigo-500/50',
    },
  ];

  return (
    <section id="contact" className="py-24 border-t border-slate-200 dark:border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <div className="font-mono text-xs text-indigo-600 dark:text-emerald-400 flex items-center gap-2 mb-2 font-semibold">
            <span className="text-slate-400 dark:text-zinc-600">05 //</span>
            <span>GET IN TOUCH &amp; CONNECT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black font-display text-slate-900 dark:text-white tracking-tight uppercase">
            LET&apos;S WORK TOGETHER
          </h2>
          <p className="font-mono text-xs sm:text-sm text-slate-600 dark:text-zinc-400 mt-2">
            Available for full-stack software engineering roles, web applications, and system development inquiries.
          </p>
        </div>

        {/* Split Section: Interactive Terminal + Connected Channels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Interactive Terminal */}
          <div className="lg:col-span-6 rounded-3xl border border-slate-300 dark:border-zinc-800 bg-slate-900 dark:bg-zinc-950 font-mono text-xs shadow-2xl flex flex-col h-[460px] overflow-hidden text-slate-200">
            {/* Terminal Header */}
            <div className="px-4 py-3 border-b border-slate-700 dark:border-zinc-800/80 bg-slate-800/80 dark:bg-zinc-900/60 flex items-center justify-between text-slate-400 select-none">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                <span className="ml-2 font-bold text-slate-200">
                  console :: apexdev@workspace
                </span>
              </div>
              <span className="text-[10px] text-slate-400">ONLINE</span>
            </div>

            {/* Terminal Output Log */}
            <div className="p-4 overflow-y-auto flex-1 space-y-2 text-slate-200">
              {history.map((h) => (
                <div key={h.id} className="leading-relaxed">
                  {h.type === 'in' && <span className="text-indigo-400 dark:text-emerald-400 font-bold">{h.text}</span>}
                  {h.type === 'out' && (
                    <pre className="text-slate-300 dark:text-zinc-300 whitespace-pre-wrap font-mono text-xs mt-1">
                      {h.text}
                    </pre>
                  )}
                  {h.type === 'sys' && <span className="text-cyan-400 font-medium">{h.text}</span>}
                  {h.type === 'err' && <span className="text-rose-400 font-medium">{h.text}</span>}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Terminal Input Form */}
            <form
              onSubmit={handleCommand}
              className="p-3 border-t border-slate-700 dark:border-zinc-800/80 bg-slate-800/50 dark:bg-zinc-900/40 flex items-center gap-2"
            >
              <span className="text-indigo-400 dark:text-emerald-400 font-bold">&gt;</span>
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Type 'help', 'socials', 'skills', or 'resume'..."
                className="flex-1 bg-transparent border-none outline-none font-mono text-xs text-white placeholder:text-slate-500 focus:ring-0"
              />
              <button
                type="submit"
                className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-all text-[11px]"
              >
                RUN
              </button>
            </form>
          </div>

          {/* Right Column: Connected Channels & Quick Comms */}
          <div className="lg:col-span-6 space-y-4">
            {/* Direct Contact Card */}
            <div className="p-6 sm:p-7 rounded-3xl border border-slate-200/90 dark:border-zinc-800/90 bg-white/85 dark:bg-zinc-950/70 backdrop-blur-md space-y-5 shadow-xs dark:shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-zinc-800">
                <div className="flex items-center gap-2 font-mono text-xs text-slate-600 dark:text-zinc-400 font-semibold">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>DIRECT EMAIL &amp; STATUS:</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-500/40 text-emerald-700 dark:text-emerald-400">
                  AVAILABLE // FULL-STACK
                </span>
              </div>

              <div>
                <div className="font-mono text-[10px] text-slate-500 dark:text-zinc-500 mb-1 font-bold">EMAIL ADDRESS:</div>
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-zinc-900/80 border border-slate-200 dark:border-zinc-800 font-mono text-xs sm:text-sm text-indigo-700 dark:text-emerald-400 font-bold flex items-center justify-between gap-2 overflow-hidden shadow-2xs">
                  <span className="truncate">{personalBio.email}</span>
                  <button
                    onClick={copyEmail}
                    className="p-2 rounded-xl bg-slate-200 hover:bg-indigo-600 hover:text-white dark:bg-zinc-800 dark:hover:bg-emerald-500 dark:hover:text-zinc-950 text-slate-700 dark:text-zinc-300 transition-all shrink-0"
                    title="Copy Email"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-300" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Direct Mail / WhatsApp Triggers */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <a
                  href={`mailto:${personalBio.email}`}
                  className="py-3 px-4 rounded-2xl font-mono text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-500/20 transition-all flex items-center justify-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>SEND EMAIL</span>
                </a>

                <a
                  href={`https://wa.me/${personalBio.phone.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="py-3 px-4 rounded-2xl font-mono text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-slate-800 dark:text-zinc-200 hover:text-slate-900 dark:hover:text-white transition-all flex items-center justify-center gap-2 hover:border-emerald-400 shadow-xs"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>WHATSAPP DIRECT</span>
                </a>
              </div>
            </div>

            {/* Connected Channels Grid (All 7 Profiles + Resume) */}
            <div className="p-5 rounded-3xl border border-slate-200/90 dark:border-zinc-800/80 bg-white/80 dark:bg-zinc-950/60 font-mono text-xs space-y-3 shadow-xs">
              <div className="flex items-center justify-between font-mono text-[10px] text-slate-500 dark:text-zinc-500 font-bold uppercase tracking-wider pb-1">
                <span>CONNECT WITH APEXDEV:</span>
                <a
                  href={RESUME_DOCS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-indigo-600 dark:text-cyan-400 hover:underline flex items-center gap-1 font-bold"
                >
                  <FileText className="w-3 h-3" />
                  <span>VIEW RESUME ↗</span>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {channelLinks.map((ch) => (
                  <a
                    key={ch.name}
                    href={ch.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`p-2.5 rounded-xl border border-slate-200/80 dark:border-zinc-800/80 bg-slate-50/70 dark:bg-zinc-900/50 hover:bg-white dark:hover:bg-zinc-800 transition-all flex items-center justify-between group ${ch.color}`}
                  >
                    <div className="flex items-center gap-2 overflow-hidden">
                      {ch.icon}
                      <div className="overflow-hidden">
                        <div className="text-[11px] font-bold text-slate-900 dark:text-zinc-200 group-hover:text-indigo-600 dark:group-hover:text-emerald-400 truncate">
                          {ch.name}
                        </div>
                        <div className="text-[9px] text-slate-500 dark:text-zinc-500 truncate">
                          {ch.handle}
                        </div>
                      </div>
                    </div>
                    <ExternalLink className="w-3 h-3 text-slate-400 dark:text-zinc-600 group-hover:text-slate-900 dark:group-hover:text-white shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
