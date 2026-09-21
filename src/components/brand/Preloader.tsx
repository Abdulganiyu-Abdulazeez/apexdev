'use client';

import React, { useState, useEffect } from 'react';
import AnimatedApexLogo from './AnimatedApexLogo';

interface PreloaderProps {
  onComplete?: () => void;
  minDuration?: number;
}

/**
 * Preloader Component from brand folder
 * Features:
 * 1. Line appears first and expands along Y-axis
 * 2. Chevron emerges from left
 * 3. ApexDev text emerges from right
 * 4. Rhythmic heartbeat pulse on the unified logo
 */
export default function Preloader({ onComplete, minDuration = 3200 }: PreloaderProps) {
  const [phase, setPhase] = useState<'init' | 'animating' | 'heartbeat' | 'exit' | 'done'>('init');
  const [progress, setProgress] = useState(0);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('animating'), 150);
    const t2 = setTimeout(() => setPhase('heartbeat'), 1400);
    const t3 = setTimeout(() => setPhase('exit'), minDuration);
    const t4 = setTimeout(() => {
      setPhase('done');
      setIsDismissed(true);
      sessionStorage.setItem('apex_preloader_seen', 'true');
      if (onComplete) onComplete();
    }, minDuration + 450);

    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / minDuration) * 100));
      setProgress(pct);
      if (pct >= 100) clearInterval(interval);
    }, 30);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearInterval(interval);
    };
  }, [minDuration, onComplete]);

  const handleSkip = () => {
    setPhase('exit');
    setTimeout(() => {
      setPhase('done');
      setIsDismissed(true);
      sessionStorage.setItem('apex_preloader_seen', 'true');
      if (onComplete) onComplete();
    }, 250);
  };

  if (phase === 'done' || isDismissed) {
    return null;
  }

  const isHeartbeating = phase === 'heartbeat' || phase === 'exit';

  return (
    <div
      role="dialog"
      aria-label="Loading ApexDev Portfolio"
      className={`fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#050811] text-white select-none transition-all duration-500 ${phase === 'exit' ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
        }`}
    >
      {/* Background Cyber Tech Ambient Gradients */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Deep cyan nebula glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-sky-400/15 rounded-full blur-[80px]" />

        {/* Futuristic grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(56, 189, 248, 0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.4) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        {/* Top & Bottom Cyber Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#050811_80%)]" />
      </div>

      {/* Top Telemetry HUD */}
      <div className="absolute top-8 left-8 right-8 flex items-center justify-between font-mono text-[10px] text-zinc-500 tracking-widest pointer-events-none">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-cyan-400 font-semibold">APEX_CORE // SYSTEM BOOT</span>
        </div>
        <div className="hidden sm:flex items-center gap-4 text-zinc-600">
          <span>LATITUDE 6.5244° N</span>
          <span>LONGITUDE 3.3792° E</span>
          <span className="text-zinc-400">LAGOS // NODE</span>
        </div>
        <div className="text-cyan-400/80 font-bold tracking-wider">
          {progress < 100 ? `SYNCING... ${progress}%` : 'ALL SYSTEMS GO'}
        </div>
      </div>

      {/* Center Stage: The 3-Component Logo Animation */}
      <div className="relative flex items-center justify-center px-6 py-12">
        {/* Heartbeat Ripple Shockwaves (Active during heartbeat phase) */}
        {isHeartbeating && (
          <>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-cyan-400/40 animate-apex-shockwave pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-sky-400/20 animate-apex-shockwave-delay pointer-events-none" />
          </>
        )}

        {/* Container with Animated Logo */}
        <AnimatedApexLogo
          width={360}
          height={160}
          autoPlay={true}
          triggerOnHover={false}
          loopHeartbeat={true}
          speedMultiplier={1}
          showGlow={true}
          className="drop-shadow-[0_0_30px_rgba(56,189,248,0.3)]"
        />
      </div>

      {/* Progress Track & Status */}
      <div className="w-64 max-w-[85vw] flex flex-col items-center gap-3">
        {/* Progress Bar with Cyan Glow Head */}
        <div className="w-full h-1 bg-zinc-800/80 rounded-full overflow-hidden relative border border-zinc-700/50">
          <div
            className="h-full bg-gradient-to-r from-sky-500 via-cyan-400 to-teal-300 rounded-full transition-all duration-75 relative shadow-[0_0_12px_rgba(56,189,248,0.8)]"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-[0_0_8px_#ffffff]" />
          </div>
        </div>

        {/* Phase Subtitle & Status Readout */}
        <div className="flex items-center justify-between w-full font-mono text-[11px] text-zinc-400">
          <span className="flex items-center gap-1.5 text-cyan-400/90">
            {phase === 'init' && 'INITIALIZING...'}
            {phase === 'animating' && 'ASSEMBLING APEXDEV BRAND...'}
            {phase === 'heartbeat' && 'PULSE STABILIZED // READY'}
            {phase === 'exit' && 'ENTERING APEXDEV...'}
          </span>
          <span className="font-semibold text-zinc-300">{progress}%</span>
        </div>
      </div>

      {/* Bottom Skip Action */}
      <div className="absolute bottom-8 flex items-center gap-4">
        <button
          onClick={handleSkip}
          className="group flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-700/60 hover:border-cyan-500/50 text-zinc-400 hover:text-cyan-300 font-mono text-xs tracking-wider transition-all shadow-lg hover:shadow-[0_0_15px_rgba(56,189,248,0.2)]"
        >
          <span>SKIP INTRO</span>
          <span className="text-[10px] text-zinc-500 group-hover:text-cyan-400">ESC / CLICK</span>
        </button>
      </div>
    </div>
  );
}
