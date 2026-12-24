'use client';

import { useCallback, useEffect, useRef, type RefObject } from 'react';

interface Props {
  /** The row the pill lives in. Its items carry data-glide="key" and optionally data-color. */
  row: RefObject<HTMLElement | null>;
  /** The item the pill rests on, or null to hide it. */
  active: string | null;
}

/**
 * The pill behind a row of tabs. It glides to the active item, and visits
 * whatever the pointer is over on the way. The leading edge moves faster than
 * the trailing one, so it stretches as it travels and settles when it lands.
 */
export default function Glide({ row, active }: Props) {
  const pill = useRef<HTMLSpanElement>(null);
  const hovered = useRef<string | null>(null);
  const last = useRef(0);

  const place = useCallback(() => {
    const root = row.current;
    const el = pill.current;
    if (!root || !el) return;
    const key = hovered.current ?? active;
    let target: HTMLElement | null = null;
    root.querySelectorAll<HTMLElement>('[data-glide]').forEach((item) => {
      const on = item.dataset.glide === key;
      item.toggleAttribute('data-lit', on);
      if (on) target = item;
    });
    if (!target) {
      el.dataset.shown = 'false';
      return;
    }
    const item: HTMLElement = target;
    const left = item.offsetLeft;
    // Arriving from nowhere: appear in place rather than sliding in from the edge.
    if (el.dataset.shown !== 'true') el.dataset.instant = 'true';
    el.dataset.dir = left >= last.current ? 'right' : 'left';
    last.current = left;
    el.style.left = `${left}px`;
    el.style.right = `${(el.offsetParent as HTMLElement).clientWidth - left - item.offsetWidth}px`;
    el.style.backgroundColor = item.dataset.color ?? '';
    if (el.dataset.instant) {
      void el.offsetWidth;
      delete el.dataset.instant;
    }
    el.dataset.shown = 'true';
  }, [row, active]);

  useEffect(() => {
    place();
    const root = row.current;
    if (!root) return;
    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      hovered.current = (e.target as Element).closest<HTMLElement>('[data-glide]')?.dataset.glide ?? hovered.current;
      place();
    };
    const onLeave = () => {
      hovered.current = null;
      place();
    };
    const sizes = new ResizeObserver(place);
    root.querySelectorAll('[data-glide]').forEach((item) => sizes.observe(item));
    root.addEventListener('pointerover', onOver);
    root.addEventListener('pointerleave', onLeave);
    return () => {
      sizes.disconnect();
      root.removeEventListener('pointerover', onOver);
      root.removeEventListener('pointerleave', onLeave);
    };
  }, [place, row]);

  return <span ref={pill} aria-hidden="true" className="glide" data-shown="false" />;
}
