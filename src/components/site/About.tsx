import { experienceList, honorsList } from '@/data/portfolioData';

const stack = [
  { group: 'Every day', items: 'Next.js, React, TypeScript, Tailwind CSS' },
  { group: 'Also', items: 'Vue.js, Three.js and WebGL, GLSL' },
  { group: 'Backend', items: 'Node.js, Django REST, PostgreSQL with Prisma, Firebase' },
  { group: 'Shipping', items: 'Vercel, GitHub Actions, Docker' },
];

// Newest first, by start date.
const order = ['exp-3', 'exp-2', 'exp-1', 'exp-4'];
const jobs = order
  .map((id) => experienceList.find((e) => e.id === id))
  .filter((e): e is NonNullable<typeof e> => Boolean(e));

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="gutter about">
      <h2 id="about-title" className="section-title">
        About
      </h2>

      <div className="about-grid">
        <div className="prose">
          <p>
            For the last three years I have been building for teams in Lagos: a service marketplace, a recovery
            platform, an event platform, an export portal, learning platforms and an online store. Most of my work is frontend in
            Next.js, React and TypeScript. When a feature needs it, I go down the stack into Django, Node and
            PostgreSQL.
          </p>
          <p>
            I like the part of the job people actually touch: how a page loads on a slow connection, how a form
            recovers from a mistake, how a screen feels when you move through it. The worlds on this site are
            written by hand in WebGL for the same reason.
          </p>
          <p>
            Before code there was maths: a bronze at the International Youth Mathematics Challenge and third place in
            the Mathematical Association of Nigeria district olympiad, both in 2022.
          </p>
        </div>

        <div className="about-side">
          <h3 className="sub-title">Experience</h3>
          <ol className="timeline">
            {jobs.map((job) => (
              <li key={job.id}>
                <p className="timeline-when">{job.duration}</p>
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
              </li>
            ))}
          </ol>

          <h3 className="sub-title">Tools</h3>
          <dl className="facts facts-wide">
            {stack.map((s) => (
              <div key={s.group} className="contents">
                <dt>{s.group}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>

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
    </section>
  );
}
