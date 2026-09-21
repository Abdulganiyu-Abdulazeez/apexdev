'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Play, RotateCcw, Heart, Download, Sparkles, Sliders } from 'lucide-react';
import AnimatedApexLogo from '@/components/brand/AnimatedApexLogo';
import ApexDevLogo from '@/components/brand/ApexDevLogo';

export default function PreloaderStandalonePage() {
  const [key, setKey] = useState(0);
  const [loopHeartbeat, setLoopHeartbeat] = useState(true);
  const [speed, setSpeed] = useState<number>(1);
  const [showGlow, setShowGlow] = useState(true);

  const handleReplay = () => {
    setKey((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-[#050811] text-white flex flex-col justify-between selection:bg-cyan-500 selection:text-black font-sans relative overflow-hidden">
      {/* Background Cyber Tech Ambient Gradients */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-cyan-500/10 rounded-full blur-[140px] animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-sky-400/15 rounded-full blur-[90px]" />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(56, 189, 248, 0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.4) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#050811_85%)]" />
      </div>

      {/* Top Header Navigation */}
      <header className="relative z-20 max-w-7xl w-full mx-auto px-6 py-6 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-cyan-400 transition-colors bg-zinc-900/80 px-3.5 py-1.5 rounded-full border border-zinc-800 hover:border-cyan-500/40"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>BACK TO PORTFOLIO</span>
        </Link>

        <div className="flex items-center gap-2 font-mono text-[11px] text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/30">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span>APEX_DEV LOGO LAB</span>
        </div>
      </header>

      {/* Main Showcase Stage */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-8">
        <div className="text-center mb-6">
          <span className="text-[11px] font-mono tracking-widest text-zinc-500 uppercase">
            Signature Brand Animation Sequence
          </span>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1 flex items-center justify-center gap-2">
            <span>ApexDev // Logo Preloader</span>
          </h1>
          <p className="text-xs text-zinc-400 mt-1 max-w-md mx-auto">
            1. Vertical Line expands &bull; 2. Chevron slides from left &bull; 3. ApexDev slides from right &bull; 4. Heartbeat pulse
          </p>
        </div>

        {/* Big Center Animated Logo Viewport */}
        <div className="relative p-8 sm:p-12 rounded-3xl bg-zinc-950/60 border border-zinc-800/80 backdrop-blur-xl shadow-2xl flex flex-col items-center justify-center w-full max-w-xl">
          {/* Heartbeat Shockwave */}
          {loopHeartbeat && (
            <>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-cyan-400/30 animate-apex-shockwave pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-sky-400/15 animate-apex-shockwave-delay pointer-events-none" />
            </>
          )}

          <AnimatedApexLogo
            key={key}
            width={340}
            height={150}
            autoPlay={true}
            triggerOnHover={true}
            loopHeartbeat={loopHeartbeat}
            speedMultiplier={speed}
            showGlow={showGlow}
            className="my-2"
          />

          <div className="mt-4 text-[10px] font-mono text-zinc-500 flex items-center gap-3">
            <span>HOVER TO TRIGGER RE-PLAY</span>
            <span>&bull;</span>
            <span className="text-cyan-400">VECTOR PIXEL-PERFECT</span>
          </div>
        </div>

        {/* Interactive Controls Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 max-w-lg">
          <button
            onClick={handleReplay}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-semibold text-xs transition-all shadow-[0_0_20px_rgba(56,189,248,0.4)]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Replay Sequence</span>
          </button>

          <button
            onClick={() => setLoopHeartbeat(!loopHeartbeat)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono border transition-all ${
              loopHeartbeat
                ? 'bg-cyan-500/15 border-cyan-500/50 text-cyan-300'
                : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${loopHeartbeat ? 'fill-cyan-400 text-cyan-400' : ''}`} />
            <span>Heartbeat: {loopHeartbeat ? 'LOOP ON' : 'OFF'}</span>
          </button>

          <button
            onClick={() => setShowGlow(!showGlow)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono border transition-all ${
              showGlow
                ? 'bg-sky-500/15 border-sky-500/50 text-sky-300'
                : 'bg-zinc-900 border-zinc-800 text-zinc-400'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Glow: {showGlow ? 'ON' : 'OFF'}</span>
          </button>

          {/* Speed Buttons */}
          <div className="flex items-center gap-1 bg-zinc-900/90 p-1 rounded-xl border border-zinc-800 text-xs font-mono">
            <span className="px-2 text-zinc-500 text-[10px]">SPEED:</span>
            {[0.75, 1, 1.5, 2].map((s) => (
              <button
                key={s}
                onClick={() => {
                  setSpeed(s);
                  handleReplay();
                }}
                className={`px-2.5 py-1 rounded-lg transition-all ${
                  speed === s ? 'bg-cyan-500 text-black font-bold' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>

        {/* 3 Component Breakdown Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl">
          <div className="p-4 rounded-2xl bg-zinc-950/70 border border-zinc-800/80 flex flex-col items-center text-center">
            <span className="text-[10px] font-mono text-zinc-400 mb-2">PART 1: CHEVRON</span>
            <div className="h-16 flex items-center justify-center">
              <ApexDevLogo variant="chevron" width={60} height={45} />
            </div>
            <a
              href="/images/apex-dev-chevron.svg"
              download="apex-dev-chevron.svg"
              className="mt-3 text-[10px] font-mono text-cyan-400 hover:underline flex items-center gap-1"
            >
              <Download className="w-3 h-3" /> Download SVG
            </a>
          </div>

          <div className="p-4 rounded-2xl bg-zinc-950/70 border border-zinc-800/80 flex flex-col items-center text-center">
            <span className="text-[10px] font-mono text-zinc-400 mb-2">PART 2: VERTICAL LINE</span>
            <div className="h-16 flex items-center justify-center">
              <ApexDevLogo variant="line" width={25} height={45} />
            </div>
            <a
              href="/images/apex-dev-line.svg"
              download="apex-dev-line.svg"
              className="mt-3 text-[10px] font-mono text-cyan-400 hover:underline flex items-center gap-1"
            >
              <Download className="w-3 h-3" /> Download SVG
            </a>
          </div>

          <div className="p-4 rounded-2xl bg-zinc-950/70 border border-zinc-800/80 flex flex-col items-center text-center">
            <span className="text-[10px] font-mono text-zinc-400 mb-2">PART 3: APEXDEV TEXT</span>
            <div className="h-16 flex items-center justify-center">
              <ApexDevLogo variant="text" width={110} height={45} />
            </div>
            <a
              href="/images/apex-dev-text.svg"
              download="apex-dev-text.svg"
              className="mt-3 text-[10px] font-mono text-cyan-400 hover:underline flex items-center gap-1"
            >
              <Download className="w-3 h-3" /> Download SVG
            </a>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-20 max-w-7xl w-full mx-auto px-6 py-6 flex items-center justify-between text-[11px] font-mono text-zinc-500 border-t border-zinc-900">
        <div>APEXDEV // BRAND ASSETS</div>
        <div>VECTOR 210 x 93 &bull; SVG 1.1</div>
      </footer>
    </div>
  );
}
