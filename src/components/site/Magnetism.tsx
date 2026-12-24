'use client';

import { useEffect } from 'react';

/** Buttons lean a few pixels towards the pointer. One listener for the whole page. */
export default function Magnetism() {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let held: HTMLElement | null = null;
    const release = () => {
      if (held) held.style.translate = '';
      held = null;
    };
    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>('.button') ?? null;
      if (el !== held) release();
      if (!el) return;
      held = el;
      const b = el.getBoundingClientRect();
      const x = (e.clientX - b.left - b.width / 2) * 0.16;
      const y = (e.clientY - b.top - b.height / 2) * 0.28;
      el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      release();
      document.removeEventListener('pointermove', onMove);
    };
  }, []);
  return null;
}
