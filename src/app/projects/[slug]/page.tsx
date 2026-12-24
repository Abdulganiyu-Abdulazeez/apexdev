import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import SetScene from '@/components/site/SetScene';
import Hint from '@/components/site/Hint';
import MorphLink from '@/components/site/MorphLink';
import Tilt from '@/components/site/Tilt';
import {
  getFlagship,
  getProject,
  hostOf,
  isInDevelopment,
  liveSite,
  readingOrder,
  repoLink,
  sceneFor,
  screenshotsOf,
} from '@/data/work';

interface Props {
  params: Promise<{ slug: string }>;
}

// Projects that aren't listed in work.ts have no page.
export const dynamicParams = false;

export function generateStaticParams() {
  return readingOrder.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const shot = screenshotsOf(project)[0];
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: shot ? [{ url: shot }] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const flagship = getFlagship(slug);
  const { scene, accent } = sceneFor(project);
  const shots = screenshotsOf(project);
  const live = liveSite(project);
  const repo = repoLink(project);

  const at = readingOrder.indexOf(slug);
  const nextSlug = readingOrder[(at + 1) % readingOrder.length];
  const next = getProject(nextSlug);

  return (
    <article className="case" data-scene={scene} style={{ ['--accent' as string]: accent }}>
      <SetScene scene={scene} accent={accent} />

      <header className="case-head gutter">
        <MorphLink href={`/#${flagship ? slug : 'more'}`} className="link-quiet case-back">
          All work
        </MorphLink>
        <h1 className="case-title" data-morph-target>{flagship?.name ?? project.title}</h1>
        <p className="case-summary">{flagship?.pitch ?? project.summary}</p>

        <dl className="facts case-facts">
          <dt>Role</dt>
          <dd>{flagship?.role ?? project.myRole}</dd>
          <dt>Stack</dt>
          <dd>{project.tags.join(', ')}</dd>
          {isInDevelopment(project) && (
            <>
              <dt>Status</dt>
              <dd>In development</dd>
            </>
          )}
        </dl>

        <div className="work-actions">
          {live && (
            <a href={live} target="_blank" rel="noreferrer" className="button">
              Visit {hostOf(live)}
            </a>
          )}
          {repo && (
            <a href={repo} target="_blank" rel="noreferrer" className="link-quiet">
              Source code
            </a>
          )}
        </div>

        {flagship && <Hint fine={flagship.hint} touch={flagship.touchHint} className="case-hint" />}
      </header>

      {shots[0] && (
        <figure className="case-shot gutter">
          <div className="case-shot-frame">
            <Image src={shots[0]} alt={`${project.title} screenshot`} fill sizes="(min-width: 1200px) 1100px, 92vw" priority />
          </div>
        </figure>
      )}

      <div className="case-body gutter">
        <section aria-labelledby="problem">
          <h2 id="problem" className="sub-title">
            The problem
          </h2>
          <p className="prose-lead">{project.challenge}</p>
        </section>

        <section aria-labelledby="built">
          <h2 id="built" className="sub-title">
            What I built
          </h2>
          <ul className="built">
            {project.architecturePoints.map((pt) => (
              <li key={pt.title}>
                <h3>{pt.title}</h3>
                <p>{pt.detail}</p>
                {pt.techHighlight && <p className="built-tech">{pt.techHighlight}</p>}
              </li>
            ))}
          </ul>
        </section>

        {project.architectureSnippet && (
          <section aria-labelledby="code">
            <h2 id="code" className="sub-title">
              From the code
            </h2>
            <figure className="code">
              <figcaption>{project.architectureSnippet.filename}</figcaption>
              <pre>
                <code>{project.architectureSnippet.code}</code>
              </pre>
            </figure>
          </section>
        )}

        {shots.length > 1 && (
          <section aria-labelledby="screens">
            <h2 id="screens" className="sub-title">
              More screens
            </h2>
            <div className="gallery">
              {shots.slice(1).map((src) => (
                <Tilt key={src} max={6}>
                  <div className="case-shot-frame">
                    <Image src={src} alt={`${project.title} screenshot`} fill sizes="(min-width: 1024px) 50vw, 92vw" />
                  </div>
                </Tilt>
              ))}
            </div>
          </section>
        )}
      </div>

      {next && (
        <nav aria-label="Next case study" className="gutter case-next">
          <MorphLink href={`/projects/${next.slug}`} morph="next-title" data-cursor="Next">
            <span className="case-next-label">Next</span>
            <span id="next-title" className="case-next-title">{getFlagship(next.slug)?.name ?? next.title}</span>
          </MorphLink>
        </nav>
      )}
    </article>
  );
}
