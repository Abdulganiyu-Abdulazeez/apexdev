import Link from 'next/link';
import { contact, site } from '@/data/work';

export default function Nav() {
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
        <ul className="nav-links">
          <li>
            <Link href="/#work">Work</Link>
          </li>
          <li>
            <Link href="/#about">About</Link>
          </li>
          <li>
            <Link href="/#contact">Contact</Link>
          </li>
          <li className="nav-optional">
            <a href={contact.resume} target="_blank" rel="noreferrer">
              Résumé
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
