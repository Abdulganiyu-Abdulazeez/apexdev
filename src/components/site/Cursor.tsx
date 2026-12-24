'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { worldStore } from '@/world/store';

/**
 * A precise dot plus a ring that trails it. The ring grows over links and
 * carries a short label: from `data-cursor` on the element under it, or from
 * the 3D world (for example "Grab" over a box). Only on fine pointers.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [overLink, setOverLink] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);
  const worldHint = useSyncExternalStore(
    worldStore.subscribe,
    () => worldStore.get().hint,
    () => null,
  );

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)');
    const update = () => setEnabled(fine.matches);
    update();
    fine.addEventListener('change', update);
    return () => fine.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add('has-cursor');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const pos = { x: -100, y: -100 };
    const trail = { x: -100, y: -100 };
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pos.x = e.clientX;
      pos.y = e.clientY;
      setVisible(true);
      if (dot.current) dot.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
    };
    const onOver = (e: PointerEvent) => {
      const t = e.target as Element | null;
      const labelled = t?.closest?.('[data-cursor]');
      setLabel(labelled?.getAttribute('data-cursor') ?? null);
      setOverLink(!!t?.closest?.('a, button, [role="button"], summary, label'));
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = (e: MouseEvent) => {
      if (!e.relatedTarget) setVisible(false);
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const k = reduced.matches ? 1 : 0.18;
      trail.x += (pos.x - trail.x) * k;
      trail.y += (pos.y - trail.y) * k;
      // The ring stretches along the direction it is being pulled.
      const dx = pos.x - trail.x;
      const dy = pos.y - trail.y;
      const pull = reduced.matches ? 0 : Math.min(0.45, Math.hypot(dx, dy) / 260);
      if (ring.current) {
        ring.current.style.transform = `translate3d(${trail.x}px, ${trail.y}px, 0)`;
        ring.current.style.setProperty('--angle', `${Math.atan2(dy, dx)}rad`);
        ring.current.style.setProperty('--pull', pull.toFixed(3));
      }
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    document.addEventListener('mouseout', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove('has-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseout', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const text = label ?? (overLink ? null : worldHint);
  const state = text ? 'label' : overLink ? 'link' : 'idle';

  return (
    <div aria-hidden="true" className="cursor" data-visible={visible} data-pressed={pressed}>
      <div ref={ring} className="cursor-ring-pos">
        <div className="cursor-ring" data-state={state}>
          {text && <span className="cursor-label">{text}</span>}
        </div>
      </div>
      <div ref={dot} className="cursor-dot" />
    </div>
  );
}
