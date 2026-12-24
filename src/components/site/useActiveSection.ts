'use client';

import { useEffect, useState } from 'react';

/** The id of whichever section crosses the middle of the screen, or null. */
export function useActiveSection(ids: string, path = ''): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const inside = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) inside.add(e.target.id);
          else inside.delete(e.target.id);
        }
        setActive(ids.split(' ').find((id) => inside.has(id)) ?? null);
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    for (const id of ids.split(' ')) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => {
      io.disconnect();
      setActive(null);
    };
  }, [ids, path]);

  return active;
}
