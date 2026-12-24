'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/** Leans its content towards the pointer, with a light that follows it. */
export default function Tilt({ children, max = 9, className = '' }: { children: ReactNode; max?: number; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const goal = { x: 0, y: 0 };
    const at = { x: 0, y: 0 };
    const vel = { x: 0, y: 0 };
    let raf = 0;
    const tick = () => {
      // A light spring, so it overshoots a touch when released.
      for (const k of ['x', 'y'] as const) {
        vel[k] = (vel[k] + (goal[k] - at[k]) * 0.09) * 0.8;
        at[k] += vel[k];
      }
      el.style.setProperty('--rx', `${(-at.y * max).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${(at.x * max).toFixed(2)}deg`);
      const still = Math.abs(vel.x) + Math.abs(vel.y) + Math.abs(goal.x - at.x) + Math.abs(goal.y - at.y) < 0.002;
      raf = still ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      const px = (e.clientX - b.left) / b.width;
      const py = (e.clientY - b.top) / b.height;
      goal.x = Math.min(1, Math.max(-1, px * 2 - 1));
      goal.y = Math.min(1, Math.max(-1, py * 2 - 1));
      el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
      wake();
    };
    const onLeave = () => {
      goal.x = goal.y = 0;
      wake();
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [max]);

  return (
    <div ref={root} className={`tilt ${className}`}>
      <div className="tilt-body">
        {children}
        <span aria-hidden="true" className="tilt-light" />
      </div>
    </div>
  );
}
