'use client';

import { usePathname } from 'next/navigation';
import { site } from '@/data/work';

/** Closes the case studies. The home page has its own, on the contact screen. */
export default function Footer() {
  if (usePathname() === '/') return null;
  return (
    <footer className="footer gutter">
      <p>
        © {new Date().getFullYear()} {site.fullName.join(' ')}. Built with Next.js and hand-written WebGL shaders.
      </p>
      <a href={site.repo} target="_blank" rel="noreferrer" className="link-quiet">
        Source on GitHub
      </a>
    </footer>
  );
}
