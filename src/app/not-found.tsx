import Link from 'next/link';
import SetScene from '@/components/site/SetScene';

export default function NotFound() {
  return (
    <section className="gutter not-found">
      <SetScene scene="floors" accent="#38bdf8" />
      <h1 className="case-title">Nothing here</h1>
      <p className="case-summary">This page doesn&apos;t exist. It may have moved when the site was rebuilt. You can wander the building, or head back.</p>
      <Link href="/" className="button">
        Go to the home page
      </Link>
    </section>
  );
}
