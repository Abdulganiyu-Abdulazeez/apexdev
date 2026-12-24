'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import Glide from './Glide';
import { useActiveSection } from './useActiveSection';

/** Jumps between projects. Shown only while a project fills the screen. */
export default function ProjectDock({ items }: { items: Array<{ slug: string; name: string; color: string }> }) {
  const row = useRef<HTMLElement>(null);
  const active = useActiveSection(items.map((i) => i.slug).join(' '));

  // On narrow screens the row scrolls, so keep the active tab in view.
  useEffect(() => {
    const root = row.current;
    const tab = root?.querySelector<HTMLElement>(`[data-glide="${active}"]`);
    if (!root || !tab) return;
    root.scrollTo({ left: tab.offsetLeft - (root.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' });
  }, [active]);

  return (
    <div className="dock" data-open={active !== null} inert={active === null}>
      <nav ref={row} aria-label="Projects" className="pills dock-row" data-no-world>
        <Glide row={row} active={active} />
        {items.map((i) => (
          <Link
            key={i.slug}
            href={`/#${i.slug}`}
            data-glide={i.slug}
            data-color={i.color}
            aria-current={active === i.slug ? 'true' : undefined}
          >
            {i.name}
          </Link>
        ))}
      </nav>
    </div>
  );
}
