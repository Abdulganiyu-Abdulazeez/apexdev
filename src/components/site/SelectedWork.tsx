import Image from 'next/image';
import Hint from './Hint';
import LiveType from './LiveType';
import MorphLink from './MorphLink';
import ProjectDock from './ProjectDock';
import Screen, { part } from './Screen';
import Tilt from './Tilt';
import { flagship, getProject, hostOf, isInDevelopment, liveSite, repoLink, screenshotsOf } from '@/data/work';

export default function SelectedWork() {
  return (
    <div id="work">
      <h2 className="sr-only">Selected work</h2>
      {flagship.map((f, index) => {
        const p = getProject(f.slug);
        if (!p) return null;
        const shot = screenshotsOf(p)[0];
        const live = liveSite(p);
        const repo = repoLink(p);
        return (
          <Screen key={f.slug} id={f.slug} scene={f.scene} accent={p.accentColor} enter={f.scene} className="work">
            <article
              className="work-grid"
              style={{ ['--accent' as string]: p.accentColor ?? '#ECE8DF' }}
              aria-labelledby={`work-${f.slug}`}
            >
              <div className="work-copy">
                <h3 id={`work-${f.slug}`} className="work-name">
                  <LiveType weight={[700, 800]} width={[75, 95]}>
                    {f.name}
                  </LiveType>
                </h3>
                <p className="work-pitch m" style={part(0.35, 78)}>{f.pitch}</p>
                <dl className="facts work-facts m" style={part(0.5, 66)}>
                  <dt>Role</dt>
                  <dd>{f.role}</dd>
                  <dt>Stack</dt>
                  <dd>{p.tags.join(', ')}</dd>
                  {isInDevelopment(p) && (
                    <>
                      <dt>Status</dt>
                      <dd>In development</dd>
                    </>
                  )}
                </dl>
                <div className="work-actions m" style={part(0.65, 54)}>
                  <MorphLink
                    href={`/projects/${p.slug}`}
                    morph={`work-${f.slug}`}
                    className="button"
                    data-cursor="Read"
                  >
                    Read the case study
                  </MorphLink>
                  {live && (
                    <a href={live} target="_blank" rel="noreferrer" className="link-quiet">
                      {hostOf(live)}
                    </a>
                  )}
                  {repo && (
                    <a href={repo} target="_blank" rel="noreferrer" className="link-quiet">
                      Code
                    </a>
                  )}
                </div>
                <div className="m" style={part(0.8, 42)}>
                  <Hint fine={f.hint} touch={f.touchHint} className="work-hint" />
                </div>
              </div>

              {shot && (
                <div className="work-shot-place" style={part(0.3, 105)}>
                  <Tilt>
                    <MorphLink
                      href={`/projects/${p.slug}`}
                      morph={`work-${f.slug}`}
                      className="work-shot"
                      data-cursor="Open"
                      aria-label={`${f.name} case study`}
                      tabIndex={-1}
                    >
                      <Image
                        src={shot}
                        alt={`${f.name} home page`}
                        fill
                        sizes="(min-width: 1024px) 30vw, 92vw"
                        priority={index === 0}
                      />
                    </MorphLink>
                  </Tilt>
                </div>
              )}
            </article>
          </SceneZone>
        );
      })}

      <ProjectDock
        items={flagship.map((f) => ({ slug: f.slug, name: f.name, color: getProject(f.slug)?.accentColor ?? '#ECE8DF' }))}
      />
    </div>
  );
}
