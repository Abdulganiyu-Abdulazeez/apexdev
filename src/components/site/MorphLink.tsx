'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useLayoutEffect, type ComponentProps, type MouseEvent } from 'react';

let arrived: (() => void) | null = null;

/** Mounted once in the layout: tells a waiting transition that the new page is on screen. */
export function MorphListener() {
  const path = usePathname();
  useLayoutEffect(() => {
    arrived?.();
    arrived = null;
  }, [path]);
  return null;
}

const NAME = 'project-title';

/**
 * A link that morphs the project's name from this page into the title of the
 * next one. `morph` is the id of the element that holds the name here; the
 * destination marks its title with data-morph-target. Browsers without view
 * transitions just navigate.
 */
export default function MorphLink({ morph, onClick, ...props }: ComponentProps<typeof Link> & { href: string; morph?: string }) {
  const router = useRouter();
  const path = usePathname();

  const go = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    const href = props.href;
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (!document.startViewTransition || href.split('#')[0] === path) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.preventDefault();

    const from = morph ? document.getElementById(morph) : null;
    if (from) from.style.viewTransitionName = NAME;
    let to: HTMLElement | null = null;
    const transition = document.startViewTransition(async () => {
      await new Promise<void>((resolve) => {
        arrived = resolve;
        setTimeout(resolve, 1500);
        router.push(href);
      });
      if (from) {
        from.style.viewTransitionName = '';
        to = document.querySelector<HTMLElement>('[data-morph-target]');
        if (to) to.style.viewTransitionName = NAME;
      }
    });
    transition.finished.finally(() => {
      if (to) to.style.viewTransitionName = '';
    });
  };

  return <Link {...props} onClick={go} />;
}
