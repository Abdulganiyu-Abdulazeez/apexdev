'use client';

import { useEffect, useRef } from 'react';

interface Props {
  children: string;
  /** Resting and closest weight. */
  weight: [number, number];
  /** Resting and closest width axis. Leave out to keep the line length fixed. */
  width?: [number, number];
  /** How far the cursor reaches, in ems. */
  reach?: number;
  className?: string;
}

/**
 * Text whose letters swell as the cursor comes near, using the weight and width
 * axes of the typeface itself. Read as one word by assistive tech.
 */
export default function LiveType({ children, weight, width = [75, 75], reach = 1.25, className = '' }: Props) {
  const root = useRef<HTMLSpanElement>(null);
  const [w0, w1] = weight;
  const [d0, d1] = width;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const letters = Array.from(el.querySelectorAll<HTMLElement>('.live-letter'));
    const amount = letters.map(() => 0);
    let x = -9999;
    let y = -9999;
    let raf = 0;

    const tick = () => {
      raf = 0;
      const size = parseFloat(getComputedStyle(el).fontSize) * reach;
      // Read everything first, then write, so the browser lays out once.
      const boxes = letters.map((l) => l.getBoundingClientRect());
      let moving = false;
      letters.forEach((l, i) => {
        const b = boxes[i];
        const dist = Math.hypot(b.left + b.width / 2 - x, (b.top + b.height / 2 - y) * 0.85);
        const goal = Math.max(0, 1 - dist / size);
        const target = goal * goal * (3 - 2 * goal);
        const step = (target - amount[i]) * 0.16;
        if (Math.abs(step) < 0.0008) return;
        amount[i] += step;
        moving = true;
        const a = amount[i];
        l.style.fontVariationSettings = `'wdth' ${(d0 + (d1 - d0) * a).toFixed(1)}, 'opsz' 96`;
        l.style.fontWeight = `${Math.round(w0 + (w1 - w0) * a)}`;
      });
      if (moving) raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf && visible) raf = requestAnimationFrame(tick);
    };
    let visible = false;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(el);
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, [w0, w1, d0, d1, reach]);

  return (
    <span ref={root} className={`live ${className}`} style={{ ['--n' as string]: children.length }}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {Array.from(children).map((ch, i) => (
          <span key={i} className="live-letter" style={{ ['--i' as string]: i }}>
            {ch}
          </span>
        ))}
      </span>
    </span>
  );
}
