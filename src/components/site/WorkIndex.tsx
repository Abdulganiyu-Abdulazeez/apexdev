import Link from 'next/link';
import { getProject, lab, moreWork } from '@/data/work';

function Rows({ items }: { items: Array<{ slug: string; line: string }> }) {
  return (
    <ul className="index">
      {items.map(({ slug, line }) => {
        const p = getProject(slug);
        if (!p) return null;
        return (
          <li key={slug}>
            <Link href={`/projects/${slug}`} className="index-row" style={{ ['--accent' as string]: p.accentColor }}>
              <span className="index-name">{p.title}</span>
              <span className="index-line">{line}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default function WorkIndex() {
  return (
    <div className="gutter index-wrap">
      <section aria-labelledby="more-work">
        <h2 id="more-work" className="section-title section-title-sm">
          More client work
        </h2>
        <Rows items={moreWork} />
      </section>
      <section aria-labelledby="lab">
        <h2 id="lab" className="section-title section-title-sm">
          Lab
        </h2>
        <p className="section-lede">Small things I built to learn something or to play.</p>
        <Rows items={lab} />
      </section>
    </div>
  );
}
