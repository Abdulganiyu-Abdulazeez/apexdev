import { showcaseProjects, personalBio } from '@/data/portfolioData';
import type { ProjectItem } from '@/types/portfolio';
import type { SceneKey } from '@/world/types';

/**
 * Curation layer on top of portfolioData.ts. The raw project data stays where
 * it is; this file decides what the new site shows, in what order, and in
 * which world.
 */

export const site = {
  // Check the order: this is what the hero sets in very large type.
  fullName: ['Abdulganiyu', 'Abdulazeez'] as const,
  brand: 'apexdev',
  url: 'https://apexdev20.vercel.app',
  repo: 'https://github.com/Abdulganiyu-Abdulazeez/apexdev',
};

export interface Flagship {
  slug: string;
  /** Short name set large on the home page */
  name: string;
  scene: SceneKey;
  /** One plain sentence about what the product is */
  pitch: string;
  /** What you did, in a line */
  role: string;
  /** Tells people what the world does when they touch it */
  hint: string;
  touchHint: string;
}

export const flagship: Flagship[] = [
  {
    slug: 'trendora-stores',
    name: 'Trendora',
    scene: 'boxes',
    pitch: 'An online store with instant product filtering and a cart that survives a refresh.',
    role: 'Frontend: product layout, variant selector, the Zustand cart store and checkout.',
    hint: 'Grab a box and throw it.',
    touchHint: 'Tap a box to knock it away.',
  },
  {
    slug: 'aehub-platform',
    name: 'AEHub',
    scene: 'deck',
    pitch: 'A learning community where people pick up practical tech skills, take quizzes and look for jobs.',
    role: 'Frontend and full stack: the interface, lesson progress, the quizzes and the jobs board.',
    hint: 'Move across the cards to answer them. Click to turn the whole deck.',
    touchHint: 'Tap to turn the whole deck.',
  },
  {
    slug: 'recova-health',
    name: 'Recova',
    scene: 'pulse',
    pitch: 'A relapse-prevention platform that keeps patients in recovery connected to their doctors, rehab centres and counsellors.',
    role: 'Frontend: all four dashboards (patient, doctor, rehab centre, admin), daily check-ins and counsellor alerts.',
    hint: 'Move fast and the pulse quickens. Keep still and it settles.',
    touchHint: 'Swipe fast and the pulse quickens.',
  },
  {
    slug: 'orbit-navigator',
    name: 'Orbit',
    scene: 'campus',
    pitch: 'A community map for campuses that big maps get wrong, with local names, walking routes and friends live on the map.',
    role: 'Full stack: the MapLibre interface, live route following, the Django API and the location WebSocket.',
    hint: 'Point anywhere on campus. The route follows, and so do your friends.',
    touchHint: 'Touch the campus to route there.',
  },
  {
    slug: 'eventic',
    name: 'Eventic',
    scene: 'curtain',
    pitch: 'One link for the whole celebration: guests book seats, pledge gifts, send cash and order matching outfits.',
    role: 'Full stack: the guest sites, the host dashboard, the Supabase schema and the Paystack payments.',
    hint: 'Move to part the curtain. Click to dress it in two new colours.',
    touchHint: 'Tap the curtain to dress it in two new colours.',
  },
  {
    slug: 'plugr-engine',
    name: 'Plugr',
    scene: 'network',
    pitch: 'A marketplace for finding verified local artisans, where booking happens in WhatsApp and the web stays in sync.',
    role: 'Full stack: the Next.js app, artisan profiles, the database and the WhatsApp Cloud API webhooks.',
    hint: 'Move to send booking requests through the network. Click to send a big one.',
    touchHint: 'Tap to send a booking request through the network.',
  },
];

export const otherProjects: Array<{ slug: string; line: string }> = [
  { slug: 'dervac-hub', line: 'Website and course portal for a Lagos tech training hub.' },
  { slug: 'aehub-platform', line: 'Learning community with lessons, quizzes and a jobs board.' },
  { slug: 'htc-camp-portal', line: 'Registration and cohort management for a tech bootcamp.' },
  { slug: 'ictopia', line: 'Competition platform for student tech teams.' },
  { slug: 'sheltersense-ai', line: 'Checks rental listings and leases for scam signs. In development.' },
  { slug: 'luminar-ai', line: 'An AI tutor with virtual labs. In development.' },
];

export const lab: Array<{ slug: string; line: string }> = [
  { slug: 'algo-visualizer', line: 'Sorting and pathfinding, step by step.' },
  { slug: 'dev-matrix-notes', line: 'A keyboard-first markdown scratchpad.' },
  { slug: 'mirror-me', line: 'Anonymous feedback links.' },
  { slug: 'advice-generator-app', line: 'Frontend Mentor challenge.' },
  { slug: 'rock-paper-scissors-app', line: 'Frontend Mentor challenge.' },
];

export function getProject(slug: string): ProjectItem | undefined {
  return showcaseProjects.find((p) => p.slug === slug);
}

export function getFlagship(slug: string) {
  return flagship.find((f) => f.slug === slug);
}

/** The order case studies are read in, for next/previous links. */
export const readingOrder = [...flagship.map((f) => f.slug), ...moreWork.map((m) => m.slug), ...lab.map((l) => l.slug)];

export function sceneFor(project: ProjectItem): { scene: SceneKey; accent: string } {
  const f = getFlagship(project.slug);
  return { scene: f ? f.scene : 'drift', accent: project.accentColor ?? '#ECE8DF' };
}

/** Only real screenshots. Several projects point at logo SVGs as "screenshots". */
export function screenshotsOf(project: ProjectItem): string[] {
  const all = [...(project.screenshots ?? []), ...(project.previewImage ? [project.previewImage] : [])];
  return Array.from(new Set(all)).filter((src) => /\.(png|jpe?g|webp|avif)$/i.test(src));
}

/** A live site, not a link back to a GitHub profile. */
export function liveSite(project: ProjectItem): string | null {
  return project.liveUrl && !/github\.com/.test(project.liveUrl) ? project.liveUrl : null;
}

/** A repository link, not just the profile page. */
export function repoLink(project: ProjectItem): string | null {
  const m = project.githubUrl?.match(/github\.com\/[^/]+\/[^/]+/);
  return m ? project.githubUrl : null;
}

export function hostOf(url: string) {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

export const isInDevelopment = (p: ProjectItem) => p.projectType === 'ONGOING' || p.status === 'ONGOING';

export const contact = {
  email: personalBio.email,
  links: [
    { label: 'GitHub', href: personalBio.github },
    { label: 'LinkedIn', href: personalBio.linkedin },
    { label: 'X', href: personalBio.twitter },
    { label: 'Substack', href: personalBio.substack },
  ],
  resume: personalBio.resumeUrl,
};
