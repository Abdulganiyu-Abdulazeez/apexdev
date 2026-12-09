'use client';

import { useEffect, useRef } from 'react';

/** Hosts the single WebGL canvas. three.js loads after the page is interactive. */
export default function World() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let disposed = false;
    let handle: { dispose(): void } | null = null;
    import('@/world/engine').then(({ createWorld }) => {
      if (disposed || !ref.current) return;
      handle = createWorld(ref.current);
    });
    return () => {
      disposed = true;
      handle?.dispose();
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className="world" />;
}
