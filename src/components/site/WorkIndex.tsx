'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import MorphLink from './MorphLink';
import Screen, { part } from './Screen';

export interface IndexItem {
  slug: string;
  title: string;
  line: string;
  accent: string;
  shot: string | null;
  live: string | null;
  repo: string | null;
}

/** The rest of the work. Hovering a row brings up its screenshot beside the cursor. */
export default function WorkIndex({ items }: { items: IndexItem[] }) {
  const [shown, setShown] = useState<string | null>(null);

  // The row under the cursor leaves without the pointer moving, so clear it on scroll.
  useEffect(() => {
    const clear = () => setShown(null);
    window.addEventListener('scroll', clear, { passive: true });
    return () => window.removeEventListener('scroll', clear);
  }, []);

  return (
    <Screen id="more" scene="quiet" enter="board" className="calm">
      <h2 className="section-title m" style={part(0, 90)}>
        Other projects
      </h2>
      <ul className="index" onPointerLeave={() => setShown(null)}>
        {items.map((p, i) => (
          <li
            key={p.slug}
            className="index-row m"
            style={{ ...part(0.12 + i * 0.1, 80 - i * 7), ['--accent' as string]: p.accent }}
            onPointerEnter={() => setShown(p.shot ? p.slug : null)}
          >
            <MorphLink href={`/projects/${p.slug}`} morph={`index-${p.slug}`} className="index-name">
              <span id={`index-${p.slug}`}>{p.title}</span>
            </MorphLink>
            <span className="index-line">{p.line}</span>
            <span className="index-links" onPointerEnter={() => setShown(null)}>
              {p.live && (
                <a href={p.live} target="_blank" rel="noreferrer" aria-label={`${p.title}, live site`}>
                  Live site
                </a>
              )}
              {p.repo && (
                <a href={p.repo} target="_blank" rel="noreferrer" aria-label={`${p.title}, source code`}>
                  Code
                </a>
              )}
            </span>
          </li>
        ))}
      </ul>
      <Preview items={items} shown={shown} />
    </Screen>
  );
}

function Preview({ items, shown }: { items: IndexItem[]; shown: string | null }) {
  const box = useRef<HTMLDivElement>(null);
  const [fine, setFine] = useState(false);
  const open = shown !== null;

  useEffect(() => {
    setFine(window.matchMedia('(pointer: fine)').matches);
  }, []);

  useEffect(() => {
    if (!fine) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const goal = { x: 0, y: 0 };
    const at = { x: 0, y: 0 };
    let swing = 0;
    let raf = 0;
    let started = false;
    const tick = () => {
      raf = 0;
      const el = box.current;
      if (!el) return;
      const dx = goal.x - at.x;
      const dy = goal.y - at.y;
      at.x += dx * (still ? 1 : 0.13);
      at.y += dy * (still ? 1 : 0.13);
      swing += ((still ? 0 : Math.max(-14, Math.min(14, dx * 0.07))) - swing) * 0.12;
      el.style.transform = `translate3d(${at.x.toFixed(1)}px, ${at.y.toFixed(1)}px, 0) rotate(${swing.toFixed(2)}deg)`;
      if (Math.abs(dx) + Math.abs(dy) + Math.abs(swing) > 0.2) raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      const w = box.current?.offsetWidth ?? 0;
      const h = box.current?.offsetHeight ?? 0;
      goal.x = Math.min(e.clientX + 36, window.innerWidth - w - 24);
      goal.y = Math.max(90, Math.min(e.clientY - h / 2, window.innerHeight - h - 24));
      if (!started) {
        at.x = goal.x;
        at.y = goal.y;
        started = true;
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, [fine]);

  if (!fine) return null;
  return createPortal(
    <div ref={box} aria-hidden="true" className="preview" data-open={open}>
      <div className="preview-frame">
        {items.map(
          (p) =>
            p.shot && (
              <Image key={p.slug} src={p.shot} alt="" fill sizes="360px" data-on={shown === p.slug || undefined} />
            ),
        )}
      </div>
    </div>,
    document.body,
  );
}
