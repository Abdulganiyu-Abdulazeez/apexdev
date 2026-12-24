'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useActiveSection } from './useActiveSection';

interface Props {
  /** Every screen in order, for the rail on the right. */
  screens: Array<{ id: string; label: string }>;
  children: ReactNode;
}

/** Smallest a screen's content may be scaled to before we give up on one-screen mode. */
const MIN_FIT = 0.74;
/** One wheel gesture moves one screen; the rest of its momentum is ignored. */
const LOCK_MS = 620;

/** The screen the visitor last stood on, so Back from a case study returns there. */
let lastScreen = 0;
/** When the visitor last pressed Back or Forward; a click after that cancels it. */
let poppedAt = -Infinity;
if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => (poppedAt = performance.now()));
  window.addEventListener('click', () => (poppedAt = -Infinity), true);
}

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Turns the page into a single screen. The document still scrolls (so touch,
 * links, the back button and the browser's own controls keep working) but what
 * scrolls is an empty track: the screens themselves are fixed, and the scroll
 * position only decides how far each one has arrived (--in) or left (--out).
 *
 * If a screen can't fit the window even slightly scaled down, the deck falls
 * back to an ordinary scrolling page so nothing is ever cut off.
 */
export default function Deck({ screens, children }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<'stage' | 'flow'>('stage');
  const active = useActiveSection(screens.map((s) => s.id).join(' '));

  // Fit every screen to the window, or decide that they can't be fitted.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const fit = () => {
      el.dataset.mode = 'stage';
      let ok = window.innerHeight >= 440;
      el.querySelectorAll<HTMLElement>('.panel').forEach((panel) => {
        const body = panel.firstElementChild as HTMLElement;
        const pad = getComputedStyle(panel);
        const room = panel.clientHeight - parseFloat(pad.paddingTop) - parseFloat(pad.paddingBottom);
        let zoom = 1;
        body.style.setProperty('zoom', '1');
        // Scaling widens the lines, so the height needs a second look.
        for (let pass = 0; pass < 4; pass++) {
          const tall = body.getBoundingClientRect().height;
          if (tall <= room + 1) break;
          zoom *= Math.max(0.9, room / tall);
          body.style.setProperty('zoom', zoom.toFixed(3));
        }
        if (zoom < MIN_FIT || body.getBoundingClientRect().height > room + 8) ok = false;
      });
      if (!ok) el.querySelectorAll<HTMLElement>('.panel-body').forEach((b) => b.style.removeProperty('zoom'));
      el.dataset.mode = ok ? 'stage' : 'flow';
      setMode(ok ? 'stage' : 'flow');
    };
    fit();
    let timer = 0;
    let lastW = window.innerWidth;
    let lastH = window.innerHeight;
    const onResize = () => {
      // Phones resize a little whenever the address bar hides; that isn't a new layout.
      if (window.innerWidth === lastW && Math.abs(window.innerHeight - lastH) < 120) return;
      lastW = window.innerWidth;
      lastH = window.innerHeight;
      clearTimeout(timer);
      timer = window.setTimeout(fit, 120);
    };
    window.addEventListener('resize', onResize);
    void document.fonts?.ready.then(fit);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || mode !== 'stage') return;
    const zones = Array.from(el.querySelectorAll<HTMLElement>('.zone'));
    const panels = zones.map((z) => z.querySelector<HTMLElement>('.panel')!);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const last = zones.length - 1;

    const unit = () => zones[0].offsetHeight || window.innerHeight;
    /** How far a finger is pulling the current screen, in screens. */
    let drag = 0;
    const wanted = () => Math.min(last, Math.max(0, window.scrollY / unit() + drag));

    if (performance.now() - poppedAt < 5000 && wanted() < 0.5) {
      window.scrollTo({ top: lastScreen * unit(), behavior: 'instant' as ScrollBehavior });
    }
    poppedAt = -Infinity;

    let cur = wanted();
    let vel = 0;
    let raf = 0;
    let before = 0;
    const born = performance.now();
    /** On a long jump the screen we leave stands in for the one next to the target. */
    let stand: { panel: number; slot: number } | null = null;

    const paint = () => {
      panels.forEach((panel, i) => {
        let p = cur - i;
        if (stand) {
          if (i === stand.panel) p = cur - stand.slot;
          else if (i === stand.slot) p = 9;
        }
        const shown = p > -0.66 && p < 0.62;
        panel.style.visibility = shown ? 'visible' : 'hidden';
        panel.inert = Math.abs(p) > 0.4;
        panel.toggleAttribute('data-moving', shown && Math.abs(p) > 0.001);
        if (!shown) return;
        panel.style.setProperty('--in', clamp01((p + 0.66) / 0.66).toFixed(4));
        panel.style.setProperty('--out', clamp01(p / 0.62).toFixed(4));
      });
    };

    const tick = (now: number) => {
      const dt = Math.min(0.04, (now - before) / 1000 || 0.016);
      before = now;
      const goal = wanted();
      if (reduced.matches) {
        cur = goal;
        vel = 0;
      } else {
        // Critically damped spring: eases in, eases out, never overshoots.
        // While a finger is down it has to keep up with it.
        const w = drag ? 18 : 6.4;
        const a = w * w * (goal - cur) - 2 * w * vel;
        vel += a * dt;
        cur += vel * dt;
      }
      // Out of sight: the real neighbour can have its place back.
      if (stand && Math.abs(cur - stand.slot) > 0.66) stand = null;
      const still = Math.abs(goal - cur) < 0.0006 && Math.abs(vel) < 0.003;
      if (still) {
        cur = goal;
        vel = 0;
        stand = null;
      }
      paint();
      raf = still ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (raf) return;
      before = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const goal = wanted();
      // Leaving for another page also scrolls to the top; that isn't a screen change.
      if (window.location.pathname === '/') lastScreen = Math.round(goal);
      if (performance.now() - born < 350) {
        // The browser is still restoring where the visitor was. Just be there.
        cur = goal;
        vel = 0;
      } else if (Math.abs(goal - cur) > 1.45) {
        const here = Math.round(cur);
        const panel = stand && here === stand.slot ? stand.panel : here;
        const slot = Math.round(goal) - Math.sign(goal - cur);
        cur = slot + (cur - here);
        vel = 0;
        stand = { panel, slot };
      }
      wake();
    };

    const goTo = (i: number) => {
      const at = Math.min(last, Math.max(0, i));
      window.scrollTo({ top: at * unit(), behavior: 'instant' as ScrollBehavior });
    };
    const step = (dir: number) => goTo(Math.round(wanted()) + dir);

    let lockedUntil = 0;
    let lastWheel = 0;
    let lastSize = 0;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault();
      const now = performance.now();
      const size = Math.abs(e.deltaY) * (e.deltaMode === 1 ? 33 : 1);
      const gap = now - lastWheel;
      const notch = e.deltaMode === 1 || size >= 100;
      // A trackpad keeps sending ever smaller events after the fingers lift.
      const coasting = !notch && gap < 140 && size <= lastSize * 1.15;
      lastWheel = now;
      lastSize = size;
      if (now < lockedUntil || coasting || size < 4) return;
      lockedUntil = now + LOCK_MS;
      step(Math.sign(e.deltaY));
    };

    let touch: { x: number; y: number; at: number; axis: '' | 'x' | 'y' } | null = null;
    const onTouchStart = (e: TouchEvent) => {
      const zoomedIn = (window.visualViewport?.scale ?? 1) > 1.01;
      const t = e.touches[0];
      drag = 0;
      touch = e.touches.length > 1 || zoomedIn ? null : { x: t.clientX, y: t.clientY, at: performance.now(), axis: '' };
      wake();
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!touch) return;
      const dx = e.touches[0].clientX - touch.x;
      const dy = e.touches[0].clientY - touch.y;
      if (!touch.axis && Math.hypot(dx, dy) > 6) touch.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      // Sideways belongs to the dock.
      if (touch.axis === 'x') return;
      if (e.cancelable) e.preventDefault();
      if (touch.axis !== 'y') return;
      drag = Math.max(-0.4, Math.min(0.4, (-dy / window.innerHeight) * 0.6));
      wake();
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (!touch) return;
      const dy = e.changedTouches[0].clientY - touch.y;
      const quick = performance.now() - touch.at < 300;
      const go = touch.axis !== 'x' && e.type === 'touchend' && Math.abs(dy) > (quick ? 28 : 45);
      touch = null;
      drag = 0;
      if (go) step(-Math.sign(dy));
      wake();
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      const t = e.target as HTMLElement;
      if (t.closest('input, textarea, select, [contenteditable="true"]')) return;
      const space = e.key === ' ' && !t.closest('a, button');
      const dir =
        e.key === 'ArrowDown' || e.key === 'PageDown' || (space && !e.shiftKey)
          ? 1
          : e.key === 'ArrowUp' || e.key === 'PageUp' || (space && e.shiftKey)
            ? -1
            : 0;
      if (!dir && e.key !== 'Home' && e.key !== 'End') return;
      e.preventDefault();
      if (e.key === 'Home') goTo(0);
      else if (e.key === 'End') goTo(last);
      else if (!e.repeat || performance.now() > lockedUntil) {
        lockedUntil = performance.now() + LOCK_MS;
        step(dir);
      }
    };

    paint();
    wake();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKey);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd);
    window.addEventListener('touchcancel', onTouchEnd);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
      panels.forEach((panel) => {
        panel.inert = false;
        panel.removeAttribute('data-moving');
        panel.style.visibility = '';
        panel.style.removeProperty('--in');
        panel.style.removeProperty('--out');
      });
    };
  }, [mode]);

  return (
    <div ref={root} className="deck" data-mode={mode}>
      <noscript>
        <style>{`.deck .zone{height:auto!important}.deck .panel{position:relative!important;visibility:visible!important}`}</style>
      </noscript>
      {children}
      <nav className="rail" aria-label="Screens">
        {screens.map((s) => (
          <Link key={s.id} href={`/#${s.id}`} aria-current={active === s.id ? 'true' : undefined}>
            <span className="rail-label">{s.label}</span>
            <span className="rail-tick" aria-hidden="true" />
          </Link>
        ))}
      </nav>
    </div>
  );
}
