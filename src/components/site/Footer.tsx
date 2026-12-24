'use client';

import { usePathname } from 'next/navigation';
import { site } from '@/data/work';

export default function Footer() {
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
