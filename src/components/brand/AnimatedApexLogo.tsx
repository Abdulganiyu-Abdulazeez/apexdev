'use client';

import React, { useState, useEffect, useRef } from 'react';

export interface AnimatedApexLogoProps {
  className?: string;
  width?: number | string;
  height?: number | string;
  showGlow?: boolean;
  autoPlay?: boolean;
  triggerOnHover?: boolean;
  loopHeartbeat?: boolean;
  speedMultiplier?: number;
  accentColor?: string;
  slateColor?: string;
  textColor?: string;
  onClick?: () => void;
}

/**
 * AnimatedApexLogo Component
 * Plays the signature 4-part animation sequence with dynamic color & interactive controls:
 * 1. Line appears first and expands along Y axis
 * 2. Chevron emerges from left
 * 3. ApexDev text emerges from right
 * 4. Rhythmic heartbeat pulse on the unified logo
 */
export default function AnimatedApexLogo({
  className = '',
  width = 135,
  height = 60,
  showGlow = true,
  autoPlay = true,
  triggerOnHover = true,
  loopHeartbeat = false,
  speedMultiplier = 1,
  accentColor = '#22D3EE',
  slateColor = '#64748B',
  textColor,
  onClick,
}: AnimatedApexLogoProps) {
  const [phase, setPhase] = useState<'idle' | 'line' | 'chevron' | 'text' | 'heartbeat' | 'settled'>(
    autoPlay ? 'line' : 'settled'
  );
  const [isHovered, setIsHovered] = useState(false);
  const timeoutsRef = useRef<NodeJS.Timeout[]>([]);

  const clearAllTimeouts = () => {
    timeoutsRef.current.forEach((t) => clearTimeout(t));
    timeoutsRef.current = [];
  };

  const startAnimationSequence = (isFast = false) => {
    clearAllTimeouts();
    const factor = isFast ? 0.7 : 1 / speedMultiplier;

    setPhase('line');

    const t1 = setTimeout(() => setPhase('chevron'), 350 * factor);
    const t2 = setTimeout(() => setPhase('text'), 650 * factor);
    const t3 = setTimeout(() => setPhase('heartbeat'), 950 * factor);
    const t4 = setTimeout(() => {
      setPhase(loopHeartbeat ? 'heartbeat' : 'settled');
    }, 2400 * factor);

    timeoutsRef.current = [t1, t2, t3, t4];
  };

  useEffect(() => {
    if (autoPlay) {
      startAnimationSequence();
    } else {
      setPhase('settled');
    }
    return () => clearAllTimeouts();
  }, [autoPlay, speedMultiplier, loopHeartbeat]);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (triggerOnHover) {
      startAnimationSequence(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const isLineVisible = phase !== 'idle';
  const isChevronVisible = ['chevron', 'text', 'heartbeat', 'settled'].includes(phase);
  const isTextVisible = ['text', 'heartbeat', 'settled'].includes(phase);
  const isHeartbeating = phase === 'heartbeat' || (loopHeartbeat && phase === 'settled') || (isHovered && phase === 'settled');

  return (
    <div
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role="button"
      tabIndex={0}
      className={`inline-flex items-center justify-center select-none cursor-pointer transition-transform ${className}`}
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
      }}
    >
      <div
        className={`relative w-full h-full flex items-center justify-center transition-all ${isHeartbeating ? 'animate-apex-heartbeat' : ''
          }`}
      >
        <svg
          viewBox="0 0 210 93"
          className="w-full h-full overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="animChevronTop" x1="15" y1="18" x2="60" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={slateColor} stopOpacity={0.7} />
              <stop offset="50%" stopColor={slateColor} />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
            <linearGradient id="animChevronBtm" x1="14" y1="78" x2="60" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={accentColor} />
              <stop offset="50%" stopColor={accentColor} />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
            <linearGradient id="animLineGrad" x1="75.5" y1="17.5" x2="75.5" y2="78" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={accentColor} />
              <stop offset="50%" stopColor={accentColor} />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
            <linearGradient id="animApexGrad" x1="85" y1="56" x2="145" y2="72" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={accentColor} />
              <stop offset="100%" stopColor={accentColor} />
            </linearGradient>
            {showGlow && (
              <filter id="animGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="1.8" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            )}
          </defs>

          {/* 1. CHEVRON (Emerges from Left) */}
          <g
            id="anim-apex-chevron"
            className="transition-all duration-500 ease-out"
            style={{
              opacity: isChevronVisible ? 1 : 0,
              transform: isChevronVisible ? 'translateX(0px)' : 'translateX(-50px)',
              transformOrigin: '48px 48px',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <polygon points="15,18 60,48 34,48 15,34" fill="url(#animChevronTop)" />
            <polygon
              points="14,62 34,48 60,48 14,78"
              fill="url(#animChevronBtm)"
              filter={showGlow ? 'url(#animGlow)' : undefined}
            />
            <line x1="34" y1="48" x2="60" y2="48" stroke="#0F172A" strokeOpacity="0.45" strokeWidth="0.75" />
          </g>

          {/* 2. LINE (Appears First, Expands on Y axis) */}
          <g
            id="anim-apex-line"
            className="transition-all duration-400 ease-out"
            style={{
              opacity: isLineVisible ? 1 : 0,
              transform: isLineVisible ? 'scaleY(1)' : 'scaleY(0)',
              transformOrigin: '75.5px 48px',
              transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            <rect
              x="74.25"
              y="17.5"
              width="2.5"
              height="60.5"
              rx="1.25"
              fill="url(#animLineGrad)"
              filter={showGlow ? 'url(#animGlow)' : undefined}
            />
          </g>

          {/* 3. TEXT (Emerges from Right) */}
          <g
            id="anim-apex-text"
            className="transition-all duration-500 ease-out"
            style={{
              opacity: isTextVisible ? 1 : 0,
              transform: isTextVisible ? 'translateX(0px)' : 'translateX(50px)',
              transformOrigin: '140px 60px',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Apex (Cyan) */}
            <g fill="url(#animApexGrad)" filter={showGlow ? 'url(#animGlow)' : undefined}>
              <path d="M 91.5 56 L 85 68 L 87.5 68 L 89 64.6 L 94 64.6 L 95.5 68 L 98 68 L 91.5 56 Z M 91.5 60 L 93.3 63 L 89.7 63 Z" />
              <path d="M 104.5 59.2 L 106.5 59.2 L 106.5 60.5 C 107.5 59.4 109.2 58.8 111 58.8 C 114 58.8 116 61 116 63.8 C 116 66.6 114 68.8 111 68.8 C 109.2 68.8 107.5 68.2 106.5 67.1 L 106.5 72.5 L 104.5 72.5 Z M 106.5 63.8 C 106.5 65.8 107.8 67.2 110.2 67.2 C 112.5 67.2 113.8 65.8 113.8 63.8 C 113.8 61.8 112.5 60.4 110.2 60.4 C 107.8 60.4 106.5 61.8 106.5 63.8 Z" />
              <path d="M 130 63.5 L 120.3 63.5 C 120.5 61.5 122 60.3 124.8 60.3 C 126.8 60.3 128.2 61.2 128.7 62.4 L 130.3 61.8 C 129.5 60 127.5 58.8 124.8 58.8 C 121.2 58.8 118.5 61.2 118.5 64 C 118.5 66.8 121.2 69.2 124.8 69.2 C 128.2 69.2 130.2 67 130.2 64.2 C 130.2 63.9 130.1 63.7 130 63.5 Z M 120.4 64.8 C 120.8 66.5 122.5 67.6 124.8 67.6 C 126.8 67.6 128.1 66.6 128.5 65.2 L 126.8 64.8 Z" />
              <path d="M 134.5 59.2 L 136.8 59.2 L 139.8 63.8 L 142.8 59.2 L 145.2 59.2 L 141.2 64 L 145.5 68.8 L 143.1 68.8 L 139.8 64.2 L 136.5 68.8 L 134.2 68.8 L 138.4 64 Z" />
            </g>
            {/* Dev (Muted Silver) */}
            <g fill="#94A3B8" className="dark:fill-slate-300">
              <path d="M 152 56 L 157.5 56 C 161.2 56 163.5 58.5 163.5 62 C 163.5 65.5 161.2 68 157.5 68 L 152 68 Z M 154.2 57.8 L 154.2 66.2 L 157.5 66.2 C 160 66.2 161.3 64.6 161.3 62 C 161.3 59.4 160 57.8 157.5 57.8 Z" />
              <path d="M 179.5 63.5 L 170.3 63.5 C 170.5 61.5 172 60.3 174.8 60.3 C 176.8 60.3 178.2 61.2 178.7 62.4 L 180.3 61.8 C 179.5 60 177.5 58.8 174.8 58.8 C 171.2 58.8 168.5 61.2 168.5 64 C 168.5 66.8 171.2 69.2 174.8 69.2 C 178.2 69.2 180.2 67 180.2 64.2 C 180.2 63.9 180.1 63.7 179.5 63.5 Z M 170.4 64.8 C 170.8 66.5 172.5 67.6 174.8 67.6 C 176.8 67.6 178.1 66.6 178.5 65.2 L 176.8 64.8 Z" />
              <path d="M 184.5 59.2 L 186.8 59.2 L 189.5 66 L 192.2 59.2 L 194.5 59.2 L 190.8 68.8 L 188.2 68.8 Z" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
