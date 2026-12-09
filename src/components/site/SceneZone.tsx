'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { setScene } from '@/world/store';
import type { SceneKey } from '@/world/types';

interface Props {
  scene: SceneKey;
  accent?: string;
  id?: string;
  className?: string;
  children: ReactNode;
}

/**
 * A stretch of page that owns a world. Whichever zone crosses the middle of
 * the viewport decides what the background shows.
 */
export default function SceneZone({ scene, accent, id, className, children }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setScene(scene, accent);
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [scene, accent]);

  return (
    <section ref={ref} id={id} className={className}>
      {children}
    </section>
  );
}
