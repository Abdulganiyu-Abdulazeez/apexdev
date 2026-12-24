'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef } from 'react';
import Glide from './Glide';
import { useActiveSection } from './useActiveSection';
import { contact, site } from '@/data/work';

const links = [
  { key: 'work', label: 'Work' },
  { key: 'about', label: 'About' },
  { key: 'contact', label: 'Contact' },
];

export default function Nav() {
  const path = usePathname();
  const row = useRef<HTMLUListElement>(null);
  const section = useActiveSection('work more about experience background contact', path);
  const group: Record<string, string> = { more: 'work', experience: 'about', background: 'about' };
  const active = path.startsWith('/projects') ? 'work' : section && (group[section] ?? section);

  return (
    <header className="nav">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Link href="/" className="nav-brand" aria-label={`${site.brand}, home`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/apex-dev-chevron.svg" alt="" width={22} height={22} />
        <span>{site.brand}</span>
      </Link>
      <nav aria-label="Primary">
        <ul ref={row} className="nav-links pills">
          <Glide row={row} active={active} />
          {links.map((l) => (
            <li key={l.key}>
              <Link href={`/#${l.key}`} data-glide={l.key} aria-current={active === l.key ? 'true' : undefined}>
                {l.label}
              </Link>
            </li>
          ))}
          <li className="nav-optional">
            <a href={contact.resume} target="_blank" rel="noreferrer" data-glide="resume">
              Résumé
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
