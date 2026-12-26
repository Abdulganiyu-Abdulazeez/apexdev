import Screen, { part } from './Screen';
import { experienceList, honorsList } from '@/data/portfolioData';

const stack = [
  { group: 'Every day', items: 'Next.js, React, TypeScript, Tailwind CSS' },
  { group: 'Also', items: 'Vue.js, Three.js and WebGL, GLSL' },
  { group: 'Backend', items: 'Python, Django REST, Node.js, PostgreSQL with Prisma, Supabase, Firebase' },
  { group: 'Shipping', items: 'Vercel, GitHub Actions, Docker' },
];

// Newest first, by start date.
const order = ['exp-3', 'exp-2', 'exp-1', 'exp-4'];
const jobs = order
  .map((id) => experienceList.find((e) => e.id === id))
  .filter((e): e is NonNullable<typeof e> => Boolean(e));

/** Three screens: what I do, where I have done it, and what it stands on. */
export default function About() {
  return (
    <>
      <Screen id="about" scene="quiet" enter="read" className="calm">
        <h2 className="section-title m" style={part(0, 90)}>
          About
        </h2>
        <div className="prose prose-large">
          <p className="m" style={part(0.2, 75)}>
            For the last three years I have been building for teams in Lagos: a service marketplace, a recovery
            platform, an event platform, an export portal, learning platforms and an online store. Most of my work is
            frontend in Next.js, React and TypeScript. When a feature needs it, I go down the stack into Django, Node
            and PostgreSQL.
          </p>
          <p className="m" style={part(0.5, 60)}>
            I like the part of the job people actually touch: how a page loads on a slow connection, how a form
            recovers from a mistake, how a screen feels when you move through it. The worlds on this site are written
            by hand in WebGL for the same reason.
          </p>
        </div>
      </Screen>

      <Screen id="experience" scene="quiet" enter="rules" className="calm">
        <h2 className="section-title m" style={part(0, 90)}>
          Experience
        </h2>
        <ol className="timeline">
          {jobs.map((job, i) => (
            <li key={job.id} className="m" style={part(0.15 + i * 0.2, 80 - i * 9)}>
              <p className="timeline-when">{job.duration}</p>
              <div>
                <p className="timeline-what">
                  {job.role}, {job.link ? (
                    <a href={job.link} target="_blank" rel="noreferrer">
                      {job.company}
                    </a>
                  ) : (
                    job.company
                  )}
                </p>
                <p className="timeline-detail">{job.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Screen>

      <Screen id="background" scene="quiet" enter="gather" className="calm">
        <h2 className="section-title m" style={part(0, 90)}>
          Background
        </h2>
        <div className="background-grid">
          <p className="prose-lead m" style={part(0.2, 75)}>
            Before code there was maths: a bronze at the International Youth Mathematics Challenge and third place in
            the Mathematical Association of Nigeria district olympiad, both in 2022.
          </p>
          <div className="m" style={part(0.4, 65)}>
            <h3 className="sub-title">Tools</h3>
            <dl className="facts facts-wide">
              {stack.map((s) => (
                <div key={s.group} className="contents">
                  <dt>{s.group}</dt>
                  <dd>{s.items}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="m" style={part(0.6, 55)}>
            <h3 className="sub-title">Training</h3>
            <ul className="plain-list">
              {honorsList
                .filter((h) => h.category === 'CERTIFICATION')
                .map((h) => (
                  <li key={h.id}>
                    {h.title}, {h.organization}, {h.year}
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </Screen>
    </>
  );
}
