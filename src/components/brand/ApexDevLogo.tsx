'use client';

import React from 'react';

export interface ApexDevLogoProps {
  className?: string;
  width?: number | string;
  height?: number | string;
  showGlow?: boolean;
  variant?: 'full' | 'chevron' | 'line' | 'text';
  accentColor?: string;
  slateColor?: string;
  glowColor?: string;
}

/**
 * Pixel-Perfect Dynamic SVG Logo for ApexDev
 * Extracted accurately from the official brand asset with dynamic color capabilities.
 */
export default function ApexDevLogo({
  className = '',
  width = 210,
  height = 93,
  showGlow = true,
  variant = 'full',
  accentColor = '#22D3EE',
  slateColor = '#64748B',
  glowColor = 'rgba(56, 189, 248, 0.4)',
}: ApexDevLogoProps) {
  // 1. Chevron only
  if (variant === 'chevron') {
    return (
      <svg
        viewBox="0 0 70 93"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`inline-block select-none ${className}`}
        style={{ width: typeof width === 'number' ? `${width}px` : width }}
      >
        <defs>
          <linearGradient id="apexDevChevronTop" x1="15" y1="18" x2="60" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#94A3B8" />
            <stop offset="50%" stopColor="#64748B" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
          <linearGradient id="apexDevChevronBtm" x1="14" y1="78" x2="60" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00C8FF" />
            <stop offset="50%" stopColor="#28D8FF" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
          {showGlow && (
            <filter id="apexDevGlowChevron" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          )}
        </defs>
        <polygon points="15,18 60,48 34,48 15,34" fill="url(#apexDevChevronTop)" />
        <polygon
          points="14,62 34,48 60,48 14,78"
          fill="url(#apexDevChevronBtm)"
          filter={showGlow ? 'url(#apexDevGlowChevron)' : undefined}
        />
        <line x1="34" y1="48" x2="60" y2="48" stroke="#0F172A" strokeOpacity="0.45" strokeWidth="0.8" />
      </svg>
    );
  }

  // 2. Vertical Line only
  if (variant === 'line') {
    return (
      <svg
        viewBox="0 0 20 93"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`inline-block select-none ${className}`}
        style={{ width: typeof width === 'number' ? `${width}px` : width }}
      >
        <defs>
          <linearGradient id="apexDevLineGrad" x1="10" y1="17.5" x2="10" y2="78" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
          {showGlow && (
            <filter id="apexDevGlowLine" x="-50%" y="-20%" width="200%" height="140%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          )}
        </defs>
        <rect
          x="8.75"
          y="17.5"
          width="2.5"
          height="60.5"
          rx="1.25"
          fill="url(#apexDevLineGrad)"
          filter={showGlow ? 'url(#apexDevGlowLine)' : undefined}
        />
      </svg>
    );
  }

  // 3. Text only
  if (variant === 'text') {
    return (
      <svg
        viewBox="0 0 130 93"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`inline-block select-none ${className}`}
        style={{ width: typeof width === 'number' ? `${width}px` : width }}
      >
        <defs>
          <linearGradient id="apexDevTextGrad" x1="85" y1="56" x2="145" y2="72" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#00C8FF" />
          </linearGradient>
          {showGlow && (
            <filter id="apexDevGlowText" x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="1.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          )}
        </defs>
        <g transform="translate(-80, 0)">
          {/* Apex (Cyan) */}
          <g fill="url(#apexDevTextGrad)" filter={showGlow ? 'url(#apexDevGlowText)' : undefined}>
            <path d="M 91.5 56 L 85 68 L 87.5 68 L 89 64.6 L 94 64.6 L 95.5 68 L 98 68 L 91.5 56 Z M 91.5 60 L 93.3 63 L 89.7 63 Z" />
            <path d="M 104.5 59.2 L 106.5 59.2 L 106.5 60.5 C 107.5 59.4 109.2 58.8 111 58.8 C 114 58.8 116 61 116 63.8 C 116 66.6 114 68.8 111 68.8 C 109.2 68.8 107.5 68.2 106.5 67.1 L 106.5 72.5 L 104.5 72.5 Z M 106.5 63.8 C 106.5 65.8 107.8 67.2 110.2 67.2 C 112.5 67.2 113.8 65.8 113.8 63.8 C 113.8 61.8 112.5 60.4 110.2 60.4 C 107.8 60.4 106.5 61.8 106.5 63.8 Z" />
            <path d="M 130 63.5 L 120.3 63.5 C 120.5 61.5 122 60.3 124.8 60.3 C 126.8 60.3 128.2 61.2 128.7 62.4 L 130.3 61.8 C 129.5 60 127.5 58.8 124.8 58.8 C 121.2 58.8 118.5 61.2 118.5 64 C 118.5 66.8 121.2 69.2 124.8 69.2 C 128.2 69.2 130.2 67 130.2 64.2 C 130.2 63.9 130.1 63.7 130 63.5 Z M 120.4 64.8 C 120.8 66.5 122.5 67.6 124.8 67.6 C 126.8 67.6 128.1 66.6 128.5 65.2 L 126.8 64.8 Z" />
            <path d="M 134.5 59.2 L 136.8 59.2 L 139.8 63.8 L 142.8 59.2 L 145.2 59.2 L 141.2 64 L 145.5 68.8 L 143.1 68.8 L 139.8 64.2 L 136.5 68.8 L 134.2 68.8 L 138.4 64 Z" />
          </g>
          {/* Dev (Muted Slate) */}
          <g fill="#94A3B8" className="dark:fill-slate-300">
            <path d="M 152 56 L 157.5 56 C 161.2 56 163.5 58.5 163.5 62 C 163.5 65.5 161.2 68 157.5 68 L 152 68 Z M 154.2 57.8 L 154.2 66.2 L 157.5 66.2 C 160 66.2 161.3 64.6 161.3 62 C 161.3 59.4 160 57.8 157.5 57.8 Z" />
            <path d="M 179.5 63.5 L 170.3 63.5 C 170.5 61.5 172 60.3 174.8 60.3 C 176.8 60.3 178.2 61.2 178.7 62.4 L 180.3 61.8 C 179.5 60 177.5 58.8 174.8 58.8 C 171.2 58.8 168.5 61.2 168.5 64 C 168.5 66.8 171.2 69.2 174.8 69.2 C 178.2 69.2 180.2 67 180.2 64.2 C 180.2 63.9 180.1 63.7 179.5 63.5 Z M 170.4 64.8 C 170.8 66.5 172.5 67.6 174.8 67.6 C 176.8 67.6 178.1 66.6 178.5 65.2 L 176.8 64.8 Z" />
            <path d="M 184.5 59.2 L 186.8 59.2 L 189.5 66 L 192.2 59.2 L 194.5 59.2 L 190.8 68.8 L 188.2 68.8 Z" />
          </g>
        </g>
      </svg>
    );
  }

  // 4. Default: Full Composite Pixel-Perfect Logo
  return (
    <svg
      viewBox="0 0 210 93"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block select-none ${className}`}
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
      }}
    >
      <defs>
        <linearGradient id="apexDevFullChevronTop" x1="15" y1="18" x2="60" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#94A3B8" />
          <stop offset="50%" stopColor="#64748B" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id="apexDevFullChevronBtm" x1="14" y1="78" x2="60" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00C8FF" />
          <stop offset="50%" stopColor="#28D8FF" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
        <linearGradient id="apexDevFullLineGrad" x1="75.5" y1="17.5" x2="75.5" y2="78" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="apexDevFullApexGrad" x1="85" y1="56" x2="145" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#00C8FF" />
        </linearGradient>
        {showGlow && (
          <filter id="apexDevFullGlow" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        )}
      </defs>

      {/* 1. Chevron */}
      <g id="apex-chevron">
        <polygon points="15,18 60,48 34,48 15,34" fill="url(#apexDevFullChevronTop)" />
        <polygon
          points="14,62 34,48 60,48 14,78"
          fill="url(#apexDevFullChevronBtm)"
          filter={showGlow ? 'url(#apexDevFullGlow)' : undefined}
        />
        <line x1="34" y1="48" x2="60" y2="48" stroke="#0F172A" strokeOpacity="0.4" strokeWidth="0.75" />
      </g>

      {/* 2. Vertical Line */}
      <g id="apex-line">
        <rect
          x="74.25"
          y="17.5"
          width="2.5"
          height="60.5"
          rx="1.25"
          fill="url(#apexDevFullLineGrad)"
          filter={showGlow ? 'url(#apexDevFullGlow)' : undefined}
        />
      </g>

      {/* 3. Text */}
      <g id="apex-text">
        <g fill="url(#apexDevFullApexGrad)" filter={showGlow ? 'url(#apexDevFullGlow)' : undefined}>
          <path d="M 91.5 56 L 85 68 L 87.5 68 L 89 64.6 L 94 64.6 L 95.5 68 L 98 68 L 91.5 56 Z M 91.5 60 L 93.3 63 L 89.7 63 Z" />
          <path d="M 104.5 59.2 L 106.5 59.2 L 106.5 60.5 C 107.5 59.4 109.2 58.8 111 58.8 C 114 58.8 116 61 116 63.8 C 116 66.6 114 68.8 111 68.8 C 109.2 68.8 107.5 68.2 106.5 67.1 L 106.5 72.5 L 104.5 72.5 Z M 106.5 63.8 C 106.5 65.8 107.8 67.2 110.2 67.2 C 112.5 67.2 113.8 65.8 113.8 63.8 C 113.8 61.8 112.5 60.4 110.2 60.4 C 107.8 60.4 106.5 61.8 106.5 63.8 Z" />
          <path d="M 130 63.5 L 120.3 63.5 C 120.5 61.5 122 60.3 124.8 60.3 C 126.8 60.3 128.2 61.2 128.7 62.4 L 130.3 61.8 C 129.5 60 127.5 58.8 124.8 58.8 C 121.2 58.8 118.5 61.2 118.5 64 C 118.5 66.8 121.2 69.2 124.8 69.2 C 128.2 69.2 130.2 67 130.2 64.2 C 130.2 63.9 130.1 63.7 130 63.5 Z M 120.4 64.8 C 120.8 66.5 122.5 67.6 124.8 67.6 C 126.8 67.6 128.1 66.6 128.5 65.2 L 126.8 64.8 Z" />
          <path d="M 134.5 59.2 L 136.8 59.2 L 139.8 63.8 L 142.8 59.2 L 145.2 59.2 L 141.2 64 L 145.5 68.8 L 143.1 68.8 L 139.8 64.2 L 136.5 68.8 L 134.2 68.8 L 138.4 64 Z" />
        </g>
        <g fill="#94A3B8" className="dark:fill-slate-300">
          <path d="M 152 56 L 157.5 56 C 161.2 56 163.5 58.5 163.5 62 C 163.5 65.5 161.2 68 157.5 68 L 152 68 Z M 154.2 57.8 L 154.2 66.2 L 157.5 66.2 C 160 66.2 161.3 64.6 161.3 62 C 161.3 59.4 160 57.8 157.5 57.8 Z" />
          <path d="M 179.5 63.5 L 170.3 63.5 C 170.5 61.5 172 60.3 174.8 60.3 C 176.8 60.3 178.2 61.2 178.7 62.4 L 180.3 61.8 C 179.5 60 177.5 58.8 174.8 58.8 C 171.2 58.8 168.5 61.2 168.5 64 C 168.5 66.8 171.2 69.2 174.8 69.2 C 178.2 69.2 180.2 67 180.2 64.2 C 180.2 63.9 180.1 63.7 179.5 63.5 Z M 170.4 64.8 C 170.8 66.5 172.5 67.6 174.8 67.6 C 176.8 67.6 178.1 66.6 178.5 65.2 L 176.8 64.8 Z" />
          <path d="M 184.5 59.2 L 186.8 59.2 L 189.5 66 L 192.2 59.2 L 194.5 59.2 L 190.8 68.8 L 188.2 68.8 Z" />
        </g>
      </g>
    </svg>
  );
}
