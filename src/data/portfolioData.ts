import {
  ProjectItem,
  CapabilityItem,
  TechStackCategory,
  TelemetryMetric,
  ExperienceItem,
  HonorItem,
  PersonalBio,
} from '@/types/portfolio';

export const RESUME_DOCS_URL =
  'https://docs.google.com/document/d/1G1oi_Gi3bCt1hSKmuAoaoU1hCn5xNaF2/edit?usp=sharing&ouid=108260467951446539911&rtpof=true&sd=true';

export const personalBio: PersonalBio = {
  name: 'Apexdev',
  callsign: 'APEXDEV // FULLSTACK',
  role: 'Software Engineer & Full-Stack Developer',
  location: 'Lagos, Nigeria',
  email: 'abdulganiyuabdulazeez20@gmail.com',
  phone: '+2347010233344',
  github: 'https://github.com/Abdulganiyu-Abdulazeez',
  linkedin: 'https://linkedin.com/in/apexdev20',
  twitter: 'https://x.com/Apexdev20',
  instagram: 'https://instagram.com/Apexdev20',
  substack: 'https://apexdev20.substack.com',
  resumeUrl: RESUME_DOCS_URL,
  summary:
    'Software Engineer proficient in building scalable, high-performance web applications and responsive interfaces with Next.js, React, Vue.js, TypeScript, Tailwind CSS, Django, and REST APIs. Experienced in translating complex product requirements and UI/UX designs into accessible, maintainable user interfaces with seamless API integration and modern component architectures.',
  coreEthos: [
    'Translating complex UI/UX designs into pixel-perfect, accessible, and responsive layouts.',
    'Building clean, modular, and type-safe component architectures with Next.js, React, and TypeScript.',
    'Seamless backend & API integration with RESTful services, Django, Node.js, and webhooks.',
    'Optimizing client-side performance, Core Web Vitals, and smooth 60 FPS WebGL 3D interactions.',
  ],
  stats: {
    experienceYears: '3+ YRS',
    productionApps: '8+ LIVE',
    mathHonors: 'IYMC BRONZE',
    framerateTarget: '60 FPS',
  },
};

export const telemetryMetrics: TelemetryMetric[] = [
  {
    label: 'PRIMARY STACK',
    value: 'NEXT.JS / REACT',
    sublabel: 'TYPESCRIPT & TAILWIND',
    status: 'ONLINE',
  },
  {
    label: 'BACKEND & APIS',
    value: 'NODE / REST / DJANGO',
    sublabel: 'POSTGRESQL & FIREBASE',
    status: 'ACTIVE',
  },
  {
    label: 'PERFORMANCE',
    value: '99+ SCORE',
    sublabel: 'FAST & ACCESSIBLE',
    status: 'OPTIMAL',
  },
  {
    label: 'LIVE RUNTIMES',
    value: '12+ APPS & TOOLS',
    sublabel: 'PLUGR / PEDA / RECOVA / LUMINAR',
    status: 'ONLINE',
  },
];

export const showcaseProjects: ProjectItem[] = [
  {
    id: '17',
    slug: 'eventic',
    codeNumber: '17',
    title: 'Eventic',
    subtitle: 'Event Websites, Gift Registries and Matching Outfits',
    genre: 'Events & Payments',
    actionLabel: 'Visit Website',
    category: 'LIVE',
    projectType: 'LIVE',
    engine: 'NEXT.JS 16 / SUPABASE / PAYSTACK',
    status: 'PRODUCTION',
    accentColor: '#e8894a',
    previewImage: '/images/projects/eventic.jpg',
    screenshots: [
      '/images/projects/eventic.jpg',
      '/images/projects/eventic-birthday.jpg',
      '/images/projects/eventic-curtain.jpg',
    ],
    summary:
      'A platform that gives every wedding, birthday or naming ceremony its own website. Guests book seats, pledge gifts, send cash and order matching outfits from one link, without an account.',
    challenge:
      'Nigerian celebrations run on WhatsApp groups: who is coming, who has paid for aso ebi, which gifts are taken. Eventic had to put all of that behind one link, move real money without losing a payment to a bad connection, and still look like each family’s own event.',
    myRole:
      'Full stack: the guest sites, the host dashboard, the admin console, the Supabase schema and the Paystack payments.',
    architecturePoints: [
      {
        title: 'Two colours in, a whole theme out',
        detail:
          'Hosts pick the two colours of their event. A theme engine derives every surface, border and text shade from them, checking contrast as it goes, for both the guest site and the host dashboard.',
        techHighlight: 'TypeScript, WCAG contrast ratios',
      },
      {
        title: 'Payments that survive a dropped connection',
        detail:
          'Every checkout is recorded before the redirect to Paystack. The callback, the signed webhook and a reconcile step all lead to the same verification, so closing the tab at the wrong moment doesn’t lose a paid event.',
        techHighlight: 'Paystack, signed webhooks, retries',
      },
      {
        title: 'Guests never sign in',
        detail:
          'Guests RSVP, get a check-in code, pledge a wishlist item, add an off-list gift with a photo, or send cash, straight from the event page.',
        techHighlight: 'Next.js App Router, route handlers',
      },
      {
        title: 'Billing rules in the database',
        detail:
          'Postgres triggers stop a host account from creating a paid event or changing its plan directly. Only the server, after a verified payment, can write those fields.',
        techHighlight: 'Supabase, row-level security, triggers',
      },
    ],
    metrics: [],
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'Supabase', 'Paystack', 'Tailwind CSS'],
    githubUrl: 'https://github.com/Abdulganiyu-Abdulazeez/Eventic',
    liveUrl: 'https://useeventic.vercel.app',
    architectureSnippet: {
      filename: 'src/lib/theme-engine.ts',
      language: 'typescript',
      code: `function contrastRatio(hex1: string, hex2: string): number {
  const l1 = relativeLuminance(hex1);
  const l2 = relativeLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function pickReadableText(bgHex: string, darkInk: string): string {
  const whiteRatio = contrastRatio(bgHex, "#FFFFFF");
  const darkRatio = contrastRatio(bgHex, darkInk);
  return whiteRatio >= darkRatio ? "#FFFFFF" : darkInk;
}`,
    },
  },
  {
    id: '01',
    slug: 'plugr-engine',
    codeNumber: '01',
    title: 'Plugr Marketplace Platform',
    subtitle: 'Service Marketplace with WhatsApp Booking Gateway',
    genre: 'Marketplace & Automation',
    actionLabel: 'Visit Website →',
    category: 'LIVE',
    projectType: 'LIVE',
    engine: 'NEXT.JS 15 / NODE.JS / WHATSAPP API',
    status: 'PRODUCTION',
    accentColor: '#10b981',
    previewImage: '/images/projects/plugr.png',
    logoUrl: '/images/projects/plugr-logo.svg',
    screenshots: ['/images/projects/plugr.png'],
    summary:
      'Built the full-stack web application and automated WhatsApp booking flow for Plugr (getplugr.com), allowing clients to quickly discover verified local artisans, view digital portfolios, and request services.',
    challenge:
      'Connecting customer requests from WhatsApp with real-time web dispatching while keeping artisan verification, location search, and job status accurate.',
    myRole:
      'Full-Stack Developer. Developed the Next.js web application, artisan profiles, backend database logic, and WhatsApp Cloud API webhook integration.',
    architecturePoints: [
      {
        title: 'WhatsApp Booking Gateway',
        detail:
          'Connected WhatsApp Cloud API with webhook handlers to automate quotes and match customers with nearby service providers.',
        techHighlight: 'WhatsApp Cloud API + Webhooks',
      },
      {
        title: 'Artisan Portfolio Showcase',
        detail:
          'Created fast, mobile-friendly artisan profile pages with image optimization and verified badge credentials.',
        techHighlight: 'Next.js App Router + Edge Caching',
      },
      {
        title: 'Database & Verification State',
        detail:
          'Structured PostgreSQL tables with Prisma to manage user verification, job categories, and artisan availability.',
        techHighlight: 'PostgreSQL + Prisma ORM',
      },
    ],
    metrics: [
      { label: 'DISPATCH SPEED', value: '< 3s', change: 'AUTOMATED' },
      { label: 'UPTIME', value: '99.9%', change: 'PRODUCTION' },
      { label: 'VERIFICATION', value: '100%', change: 'VERIFIED' },
    ],
    tags: ['Next.js 15', 'TypeScript', 'Node.js', 'WhatsApp API', 'Tailwind CSS', 'PostgreSQL'],
    githubUrl: 'https://github.com/Abdulganiyu-Abdulazeez',
    liveUrl: 'https://getplugr.com',
    architectureSnippet: {
      filename: 'services/artisan-match.ts',
      language: 'typescript',
      code: `export async function findNearbyArtisans(category: string, city: string) {
  return await prisma.artisan.findMany({
    where: {
      category,
      city,
      isVerified: true,
      isAvailable: true,
    },
    orderBy: { rating: 'desc' },
    take: 5,
  });
}`,
    },
  },
  {
    id: '02',
    slug: 'dervac-hub',
    codeNumber: '02',
    title: 'Dervac ICT Hub Platform',
    subtitle: 'Technology Skills Training & Course Management Portal',
    genre: 'Education & Community Hub',
    actionLabel: 'Visit Website →',
    category: 'LIVE',
    projectType: 'LIVE',
    engine: 'REACT / TYPESCRIPT / TAILWIND CSS',
    status: 'PRODUCTION',
    accentColor: '#6366f1',
    previewImage: '/images/projects/dervac.png',
    logoUrl: '/images/projects/dervac_logo.png',
    screenshots: ['/images/projects/dervac.png'],
    summary:
      'Developed the official website and learning portal for Dervac ICT Hub (hub.dervac.com) in Palmgroove, Lagos, enabling students and working professionals to explore tech bootcamps, enroll in coding courses, and track programs.',
    challenge:
      'Designing an intuitive, fast-loading multi-page experience that clearly explains course paths, tracks student enrollments, and showcases success stories.',
    myRole:
      'Full-Stack Developer. Built the user interface, course catalog, interactive curriculum views, and student enrollment forms.',
    architecturePoints: [
      {
        title: 'Interactive Course Catalog',
        detail:
          'Built categorized course directory with filtering by track (Frontend, Backend, Data) and interactive syllabus drawers.',
        techHighlight: 'React + TypeScript + Tailwind CSS',
      },
      {
        title: 'Fast Enrollment Pipeline',
        detail:
          'Created step-by-step registration forms with client-side validation and immediate confirmation flows.',
        techHighlight: 'Custom Form Hooks + REST API',
      },
      {
        title: 'Responsive Mobile Layout',
        detail:
          'Engineered mobile-first layouts ensuring fast load times across all screen sizes and mobile networks.',
        techHighlight: 'Vite + CSS Grid / Flexbox',
      },
    ],
    metrics: [
      { label: 'LIGHTHOUSE SCORE', value: '96/100', change: 'OPTIMIZED' },
      { label: 'COURSES HOSTED', value: '12+ TRACKS', change: 'ACTIVE' },
      { label: 'STUDENTS TRAINED', value: '500+', change: 'COMMUNITY' },
    ],
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'REST API', 'JavaScript'],
    githubUrl: 'https://github.com/Abdulganiyu-Abdulazeez',
    liveUrl: 'https://hub.dervac.com',
    architectureSnippet: {
      filename: 'components/CourseCard.tsx',
      language: 'typescript',
      code: `export function CourseCard({ course }: { course: CourseInfo }) {
  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800">
      <span className="text-xs font-bold text-indigo-600">{course.track}</span>
      <h3 className="text-lg font-bold mt-1 text-slate-900 dark:text-white">{course.title}</h3>
      <p className="text-xs text-slate-600 dark:text-zinc-400 mt-2">{course.description}</p>
      <div className="mt-4 flex items-center justify-between text-xs font-semibold">
        <span>{course.duration}</span>
        <a href={course.enrollUrl} className="text-indigo-600 hover:underline">Enroll Now →</a>
      </div>
    </div>
  );
}`,
    },
  },
  {
    id: '03',
    slug: 'ictopia',
    codeNumber: '03',
    title: 'ICTopia Tech Competition Portal',
    subtitle: 'Innovation Platform for Student Tech Leaders & Hackathons',
    genre: 'Competition & Hackathon Portal',
    actionLabel: 'Visit Website →',
    category: 'LIVE',
    projectType: 'LIVE',
    engine: 'REACT / VITE / TAILWIND CSS',
    status: 'PRODUCTION',
    accentColor: '#06b6d4',
    previewImage: '/images/projects/ictopia.png',
    logoUrl: '/images/projects/ictopia-logo.png',
    screenshots: ['/images/projects/ictopia.png'],
    summary:
      'Built the web platform for ICTopia (ictopia.vercel.app), a technology platform for creative students to participate in ICT competitions, submit innovative software ideas, and connect with mentors.',
    challenge:
      'Creating an energetic, accessible website that guides prospective student participants through competition stages, rules, submission deadlines, and leaderboard rankings.',
    myRole:
      'Full-Stack Developer. Developed the web platform, participant registration interface, timeline schedule, and project showcase.',
    architecturePoints: [
      {
        title: 'Competition Timeline & Stages',
        detail:
          'Constructed an interactive milestone tracker showing registration dates, submission rounds, and final awards.',
        techHighlight: 'React State + Accessible UI Components',
      },
      {
        title: 'Project Submission Gateway',
        detail:
          'Implemented structured submission forms with file uploads, team member management, and preview summaries.',
        techHighlight: 'Validation Hooks + Cloudflare Uploads',
      },
      {
        title: 'Smooth Transitions & Animations',
        detail:
          'Added lightweight animations to keep the interface engaging without affecting page performance.',
        techHighlight: 'Tailwind CSS Transitions + Framer Motion',
      },
    ],
    metrics: [
      { label: 'PERFORMANCE', value: '98/100', change: 'FAST LOAD' },
      { label: 'PARTICIPANTS', value: '300+ STUDENTS', change: 'COMPETITION' },
      { label: 'STAGE TRACKING', value: '4 ROUNDS', change: 'LIVE' },
    ],
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Framer Motion'],
    githubUrl: 'https://github.com/Abdulganiyu-Abdulazeez',
    liveUrl: 'https://ictopia.vercel.app',
    architectureSnippet: {
      filename: 'components/TimelineStage.tsx',
      language: 'typescript',
      code: `export function TimelineStage({ stage, isActive }: StageProps) {
  return (
    <div className={\`p-4 rounded-xl border \${isActive ? 'border-cyan-500 bg-cyan-50/50 dark:bg-cyan-950/30' : 'border-slate-200 dark:border-zinc-800'}\`}>
      <div className="flex items-center justify-between text-xs font-bold">
        <span>{stage.roundNumber}</span>
        <span className="text-cyan-600">{stage.status}</span>
      </div>
      <h4 className="font-bold text-sm mt-1">{stage.title}</h4>
      <p className="text-xs text-slate-600 dark:text-zinc-400 mt-1">{stage.description}</p>
    </div>
  );
}`,
    },
  },
  {
    id: '04',
    slug: 'recova-health',
    codeNumber: '04',
    title: 'Recova Healthcare Platform',
    subtitle: 'Relapse Prevention & Patient-Doctor Management System',
    genre: 'Healthcare & Dashboards',
    actionLabel: 'Visit Website →',
    category: 'LIVE',
    projectType: 'LIVE',
    engine: 'NEXT.JS / DJANGO REST / POSTGRESQL',
    status: 'PRODUCTION',
    accentColor: '#06b6d4',
    previewImage: '/images/projects/recova 1.png',
    logoUrl: '/images/projects/recova-logo.svg',
    screenshots: ['/images/projects/recova 1.png', '/images/projects/rceova 2.png'],
    summary:
      'Developed the frontend web application for Recova (recovahq.com), connecting patients in recovery with doctors, rehab centers, and counselors with real-time check-in logs and alert notifications.',
    challenge:
      'Building separate dashboard experiences for 4 distinct user tiers (Patients, Doctors, Rehab Facilities, and Administrators) while maintaining strict data isolation.',
    myRole:
      'Full-Stack Developer. Built all 4 dashboard portals, daily check-in workflows, and counselor notification integrations.',
    architecturePoints: [
      {
        title: 'Multi-Role Role-Based Dashboards',
        detail:
          'Created tailored dashboard views and navigation permissions for patients, doctors, rehab centers, and admins.',
        techHighlight: 'Next.js App Router + JWT RBAC',
      },
      {
        title: 'Daily Wellness Check-In Flow',
        detail:
          'Built quick daily sentiment forms allowing patients to submit updates in under 45 seconds.',
        techHighlight: 'React Hook Form + REST API',
      },
      {
        title: 'Counselor Alert System',
        detail:
          'Constructed alert triggers to notify assigned counselors when patients miss check-ins or flag high relapse risks.',
        techHighlight: 'WebSockets + Django Backend',
      },
    ],
    metrics: [
      { label: 'USER ROLES', value: '4 TIERS', change: 'PATIENT/DOC/CENTER/ADMIN' },
      { label: 'DAILY CHECK-IN', value: '< 45s', change: 'STREAMLINED' },
      { label: 'DATA SECURITY', value: '100%', change: 'SECURE' },
    ],
    tags: ['Next.js', 'React', 'Django REST', 'PostgreSQL', 'Tailwind CSS', 'TypeScript'],
    githubUrl: 'https://github.com/Abdulganiyu-Abdulazeez',
    liveUrl: 'https://recovahq.com',
    architectureSnippet: {
      filename: 'hooks/useCheckIn.ts',
      language: 'typescript',
      code: `export function usePatientCheckIn(patientId: string) {
  const submitCheckIn = async (payload: DailyLog) => {
    const res = await fetch('/api/checkins', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ patientId, ...payload }),
    });
    return res.json();
  };
  return { submitCheckIn };
}`,
    },
  },
  {
    id: '05',
    slug: 'aehub-platform',
    codeNumber: '05',
    title: 'AEHub Learning Community',
    subtitle: 'Digital Skill Learning & Career Opportunity Platform',
    genre: 'Education & Community Hub',
    actionLabel: 'Visit Website →',
    category: 'LIVE',
    projectType: 'LIVE',
    engine: 'REACT / TYPESCRIPT / FIREBASE',
    status: 'PRODUCTION',
    accentColor: '#6366f1',
    previewImage: '/images/projects/aehub.png',
    logoUrl: '/images/projects/aehub-logo.png',
    screenshots: ['/images/projects/aehub.png'],
    summary:
      'Engineered AEHub (aehub-eafa6.web.app) for Agunwami Enterprise, creating an interactive learning community where users learn practical tech skills, complete quizzes, and explore jobs.',
    challenge:
      'Ensuring fast performance on mobile devices with intermittent internet connectivity in emerging markets.',
    myRole:
      'Frontend / Full-Stack Developer at Agunwami Enterprise. Created the user interface, student progress tracking, quizzes, and job matching board.',
    architecturePoints: [
      {
        title: 'Lesson Progress Tracking',
        detail:
          'Stored course progression locally with IndexedDB and synced to Firebase when online.',
        techHighlight: 'IndexedDB + Firebase Realtime DB',
      },
      {
        title: 'Interactive Quiz Modules',
        detail:
          'Built self-grading lesson assessments with immediate feedback and completion badges.',
        techHighlight: 'React + TypeScript + Tailwind CSS',
      },
      {
        title: 'Job & Internship Feed',
        detail:
          'Created a clean job board with search filters for junior tech roles and apprenticeships.',
        techHighlight: 'Firebase Cloud Functions',
      },
    ],
    metrics: [
      { label: 'LIGHTHOUSE', value: '98/100', change: 'PERFORMANCE' },
      { label: 'BUNDLE SIZE', value: '< 85KB', change: 'OPTIMIZED' },
      { label: 'QUIZ COMPLETION', value: '+42%', change: 'INCREASED' },
    ],
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Vite'],
    githubUrl: 'https://github.com/Agunwami-Enterprise/aehub-onboarding',
    liveUrl: 'https://aehub-eafa6.web.app/',
    architectureSnippet: {
      filename: 'modules/quiz/grader.ts',
      language: 'typescript',
      code: `export function gradeQuiz(answers: Record<string, number>, correctKeys: Record<string, number>) {
  let score = 0;
  const total = Object.keys(correctKeys).length;
  for (const [id, correctIndex] of Object.entries(correctKeys)) {
    if (answers[id] === correctIndex) score++;
  }
  return { score, percentage: Math.round((score / total) * 100) };
}`,
    },
  },
  {
    id: '06',
    slug: 'trendora-stores',
    codeNumber: '06',
    title: 'Trendora Stores E-Commerce',
    subtitle: 'Modern Online Storefront with Dynamic Cart State',
    genre: 'E-Commerce Storefront',
    actionLabel: 'Visit Website →',
    category: 'LIVE',
    projectType: 'LIVE',
    engine: 'NEXT.JS / TAILWIND CSS / ZUSTAND',
    status: 'PRODUCTION',
    accentColor: '#f59e0b',
    previewImage: '/images/projects/trendora-stores.png',
    logoUrl: '/images/projects/trendora-white-logo.png',
    screenshots: ['/images/projects/trendora-stores.png'],
    summary:
      'Built Trendora Stores (trendora-stores.vercel.app) for Agunwami Enterprise, delivering a responsive e-commerce storefront with fast product filtering, persistent cart state, and a streamlined checkout flow.',
    challenge:
      'Maintaining instant sub-50ms product filtering and persistent cart state without layout shift.',
    myRole:
      'Frontend / Full-Stack Developer at Agunwami Enterprise. Designed the product layout, variant selector, cart store, and checkout pages.',
    architecturePoints: [
      {
        title: 'Zustand Cart State',
        detail:
          'Built lightweight cart state management with automatic localStorage persistence.',
        techHighlight: 'Zustand Store + LocalStorage Sync',
      },
      {
        title: 'URL-Driven Filter State',
        detail:
          'Synchronized category and price filters with URL search parameters for shareable product links.',
        techHighlight: 'Next.js App Router + Suspense',
      },
      {
        title: 'Mobile-Optimized Shopping Flow',
        detail:
          'Created slide-out cart drawers and quick checkout forms tailored for mobile shoppers.',
        techHighlight: 'Tailwind CSS + Responsive Layouts',
      },
    ],
    metrics: [
      { label: 'CART CONVERSION', value: '+24%', change: 'INCREASED' },
      { label: 'FILTER SPEED', value: '< 20ms', change: 'INSTANT' },
      { label: 'CHECKOUT', value: '2 STEPS', change: 'STREAMLINED' },
    ],
    tags: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript', 'Zustand', 'Vercel'],
    githubUrl: 'https://github.com/Agunwami-Enterprise/Trendora-Stores-frontend',
    liveUrl: 'https://trendora-stores.vercel.app/',
    architectureSnippet: {
      filename: 'store/cart.ts',
      language: 'typescript',
      code: `export const useCart = create<CartState>((set) => ({
  cart: [],
  addItem: (item) => set((s) => ({ cart: [...s.cart, item] })),
  removeItem: (id) => set((s) => ({ cart: s.cart.filter(i => i.id !== id) })),
  clearCart: () => set({ cart: [] }),
}));`,
    },
  },
  {
    id: '07',
    slug: 'htc-camp-portal',
    codeNumber: '07',
    title: 'HTC Camp Portal',
    subtitle: 'Bootcamp Participant Registration & Cohort Management Portal',
    genre: 'Bootcamp & Event Platform',
    actionLabel: 'Visit Website →',
    category: 'LIVE',
    projectType: 'LIVE',
    engine: 'NEXT.JS 15 / TYPESCRIPT / TAILWIND CSS',
    status: 'PRODUCTION',
    accentColor: '#3b82f6',
    previewImage: '/images/projects/htc-camp-website.png',
    screenshots: ['/images/projects/htc-camp-website.png'],
    summary:
      'Engineered the participant registration and management portal for HTC Camp, streamlining student onboarding, tech track allocations, automated confirmation badges, and coordinator dashboard oversight.',
    challenge:
      'Building an intuitive, high-throughput registration pipeline that handles simultaneous cohort signups and dynamic track capacity management.',
    myRole:
      'Full-Stack Developer. Built the registration workflow, real-time track seat allocations, coordinator analytics dashboard, and automated confirmation passes.',
    architecturePoints: [
      {
        title: 'Cohort & Track Allocation Engine',
        detail:
          'Automated seat reservation and capacity tracking across tech tracks (Frontend, Backend, Design).',
        techHighlight: 'Next.js App Router + Server Actions',
      },
      {
        title: 'Instant Pass & Verification ID',
        detail:
          'Generated instant verifiable attendee badges with unique registration codes.',
        techHighlight: 'React Hook Form + Zod Validation',
      },
      {
        title: 'Coordinator Operations Hub',
        detail:
          'Built administrative dashboard allowing facilitators to view attendee lists, export data, and manage tracks.',
        techHighlight: 'Tailwind CSS + Data Tables',
      },
    ],
    metrics: [
      { label: 'REGISTRATIONS', value: '450+ STUDENTS', change: 'ACTIVE' },
      { label: 'CHECKOUT SPEED', value: '< 45s', change: 'STREAMLINED' },
      { label: 'TRACK CAPACITY', value: '100% REALTIME', change: 'AUTOMATED' },
    ],
    tags: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Prisma', 'REST API'],
    githubUrl: 'https://github.com/Abdulganiyu-Abdulazeez/htc-camp-portal',
    liveUrl: 'https://htc-camp-portal.vercel.app',
    architectureSnippet: {
      filename: 'services/registration.ts',
      language: 'typescript',
      code: `export async function registerParticipant(data: ParticipantInput) {
  return await prisma.participant.create({
    data: {
      ...data,
      registrationId: generatePassId(),
      status: 'CONFIRMED',
    },
  });
}`,
    },
  },
  {
    id: '08',
    slug: 'peda-platform',
    codeNumber: '08',
    title: 'PEDA',
    subtitle: 'Agrifood Export Enabler & Trade Infrastructure Engine',
    genre: 'Agrifood & Global Trade',
    actionLabel: 'Visit Website →',
    category: 'LIVE',
    projectType: 'LIVE',
    engine: 'NEXT.JS 15 / TYPESCRIPT / TAILWIND CSS',
    status: 'PRODUCTION',
    accentColor: '#479915',
    previewImage: '/images/projects/peda.png',
    logoUrl: '/images/projects/peda-logo.webp',
    screenshots: ['/images/projects/peda.png'],
    summary:
      'An agrifood export platform connecting verified African producers, aggregators and exporters with buyers abroad.',
    challenge:
      'Designing an accessible, high-performance trade portal that simplifies cross-border produce trade, verifies international export standards, and streamlines buyer inquiries.',
    myRole:
      'Full-Stack Developer. Developed the Next.js 15 responsive web application, interactive export track pipelines, trade program showcase, and B2B Borderless integration.',
    architecturePoints: [
      {
        title: 'Export Compliance & Supply Pipeline',
        detail:
          'Built structured workflows for African producers and cooperatives to request export verification and connect directly with verified international off-takers.',
        techHighlight: 'Next.js 15 App Router + TypeScript',
      },
      {
        title: 'Responsive B2B Trade Showcase',
        detail:
          'Engineered interactive showcase sections detailing produce export categories (Cashew, Cocoa, Sesame, Ginger), trade programs, and community membership.',
        techHighlight: 'Tailwind CSS + AOS Transitions',
      },
      {
        title: 'High-Performance Media & Asset Delivery',
        detail:
          'Optimized full-bleed visual assets and dynamic content modules to ensure sub-second page loads across emerging market mobile networks.',
        techHighlight: 'Next.js Image Optimization + Edge CDN',
      },
    ],
    metrics: [
      { label: 'EXPORT VALUE', value: '$5M+', change: 'GLOBAL' },
      { label: 'PRODUCE VOLUME', value: '45K+ TONNES', change: 'FACILITATED' },
      { label: 'TRADE PARTNERS', value: '50+ GLOBAL', change: 'CONNECTED' },
    ],
    tags: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Vercel', 'Responsive UI', 'REST API'],
    githubUrl: 'https://github.com/Abdulganiyu-Abdulazeez',
    liveUrl: 'https://peda-lv65.vercel.app/',
    architectureSnippet: {
      filename: 'components/ExportTrackCard.tsx',
      language: 'typescript',
      code: `export function ExportTrackCard({ produce }: { produce: ProduceItem }) {
  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 shadow-sm">
      <div className="flex items-center justify-between text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
        <span>{produce.grade}</span>
        <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">VERIFIED</span>
      </div>
      <h4 className="text-lg font-bold text-slate-900 dark:text-white mt-2">{produce.name}</h4>
      <p className="text-xs text-slate-600 dark:text-zinc-400 mt-1">{produce.origin}</p>
    </div>
  );
}`,
    },
  },
  {
    id: '09',
    slug: 'orbit-navigator',
    codeNumber: '09',
    title: 'Orbit',
    subtitle: 'Community Map and Live Navigation for Campuses',
    genre: 'Maps & Navigation',
    actionLabel: 'Open the map',
    category: 'ONGOING',
    projectType: 'ONGOING',
    engine: 'REACT / MAPLIBRE / DJANGO',
    status: 'ONGOING',
    accentColor: '#38bdf8',
    previewImage: '/images/projects/orbit.jpg',
    logoUrl: '/images/projects/orbit.svg',
    screenshots: ['/images/projects/orbit.jpg'],
    summary:
      'A community map for dense places that big maps get wrong, starting with the University of Lagos: local names, walking directions and live location sharing with friends.',
    challenge:
      'Mainstream maps lose you in the last few hundred metres of a campus. Halls go by names that aren’t on the map, footpaths are missing, and finding a friend at an event still takes three phone calls.',
    myRole:
      'Full stack: the MapLibre interface, live tracking and route following, the Django API and the WebSocket location channel.',
    architecturePoints: [
      {
        title: 'A campus people recognise',
        detail:
          'Forty-five University of Lagos places seeded at their OpenStreetMap positions, on a base map that needs no paid key.',
        techHighlight: 'MapLibre GL JS, OpenStreetMap',
      },
      {
        title: 'Directions that follow you',
        detail:
          'Your position is projected onto the route as you walk, which gives the distance left, the time left, the next turn and how far off the line you are.',
        techHighlight: 'TypeScript geometry, open routing',
      },
      {
        title: 'Friends on the same map',
        detail:
          'A token-authenticated WebSocket carries live pins, and an event’s pins only reach the people in that event.',
        techHighlight: 'Django Channels, Redis',
      },
      {
        title: 'Works without an account',
        detail:
          'Guest mode keeps the map, search, live tracking, directions and saved places on the device, with no server behind it.',
        techHighlight: 'React, Vite, on-device storage',
      },
    ],
    metrics: [],
    tags: ['React 19', 'TypeScript', 'MapLibre', 'OpenStreetMap', 'Django', 'WebSockets'],
    githubUrl: 'https://github.com/Abdulganiyu-Abdulazeez/orbit',
    liveUrl: 'https://orbitlocalmap.vercel.app',
    architectureSnippet: {
      filename: 'frontend/src/utils/route.ts',
      language: 'typescript',
      code: `const { offM, alongM, totalM } = project(coords, at);
const remainingM = Math.max(0, totalM - alongM);
const stepAlong = route.steps.map(
  ({ coordinate: [lng, lat] }) => project(coords, { lat, lng }).alongM,
);
const upcoming = stepAlong.findIndex((m) => m > alongM + AT_TURN_M);
const nextStep = upcoming === -1 ? route.steps.length - 1 : upcoming;`,
    },
  },
  {
    id: '10',
    slug: 'sheltersense-ai',
    codeNumber: '10',
    title: 'ShelterSense Rental Risk Scanner',
    subtitle: 'Listing Verification & Contract Inspection Tool (In Active Development)',
    genre: 'AI & Lease Verification',
    actionLabel: 'View Repository →',
    category: 'ONGOING',
    projectType: 'ONGOING',
    engine: 'FASTAPI / GEMINI AI / PYTHON',
    status: 'ONGOING',
    accentColor: '#ec4899',
    previewImage: '/images/projects/sheltersense.svg',
    logoUrl: '/images/projects/sheltersense.svg',
    screenshots: ['/images/projects/sheltersense.svg'],
    summary:
      'Automated rental listing evaluation tool that checks lease agreements for common scam indicators, inconsistent dates, and altered document images using Gemini AI.',
    challenge:
      'Extracting text and identifying red flags from photos of paper leases and digital screenshots.',
    myRole:
      'Full-Stack Developer. Built the FastAPI backend, Gemini API analysis pipeline, and Next.js review interface.',
    architecturePoints: [
      {
        title: 'Gemini Document Inspection',
        detail:
          'Sent lease documents to Gemini Flash with structured schemas to extract key terms and flag discrepancies.',
        techHighlight: 'Gemini 2.5 Flash + Structured Output',
      },
      {
        title: 'Live Scan Results',
        detail:
          'Streamed analysis progress and highlight summaries to the web client in real-time.',
        techHighlight: 'FastAPI + Server-Sent Events',
      },
      {
        title: 'Simple Review Dashboard',
        detail:
          'Designed a clear, easy-to-read report showing safe elements vs flagged warning clauses.',
        techHighlight: 'Next.js + Tailwind CSS',
      },
    ],
    metrics: [
      { label: 'ANALYSIS TIME', value: '1.4s', change: 'FAST' },
      { label: 'ACCURACY', value: '96%', change: 'BENCHMARK' },
      { label: 'FALSE POSITIVES', value: '< 3%', change: 'LOW' },
    ],
    tags: ['Python', 'FastAPI', 'Gemini AI', 'Next.js', 'TypeScript'],
    githubUrl: 'https://github.com/Abdulganiyu-Abdulazeez',
    liveUrl: 'https://github.com/Abdulganiyu-Abdulazeez',
    architectureSnippet: {
      filename: 'services/scanner.py',
      language: 'python',
      code: `async def inspect_lease(file_bytes: bytes) -> dict:
    prompt = "Review this lease agreement for suspicious terms, inconsistent landlord IDs, and invalid clauses."
    response = await client.models.generate_content(
        model='gemini-2.5-flash',
        contents=[file_bytes, prompt]
    )
    return response.text`,
    },
  },
  {
    id: '11',
    slug: 'algo-visualizer',
    codeNumber: '11',
    title: 'Sorting & Graph Visualizer',
    subtitle: 'Real-Time Step-by-Step Heuristic Simulation Engine',
    genre: 'Algorithms & Simulation',
    actionLabel: 'Launch Demo →',
    category: 'SIDE_PROJECT',
    projectType: 'SIDE_PROJECT',
    engine: 'REACT / CANVAS 2D / TYPESCRIPT',
    status: 'SIDE_PROJECT',
    accentColor: '#8b5cf6',
    previewImage: '/images/projects/orbit.svg',
    screenshots: ['/images/projects/orbit.svg'],
    summary:
      'Interactive algorithm simulation tool deployed on Vercel that visualizes sorting heuristics (QuickSort, MergeSort, HeapSort) and graph pathfinding step-by-step with adjustable execution speed.',
    challenge:
      'Maintaining 60 FPS animation steps during deep recursive call stack traversal and dynamic array resizing.',
    myRole:
      'Creator & Developer. Engineered step sequencer, canvas visualizer, and customizable speed controls.',
    architecturePoints: [
      {
        title: 'Step Sequencer Architecture',
        detail:
          'Transformed recursive algorithms into generator step yields for frame-by-frame rendering.',
        techHighlight: 'TypeScript Generators + Canvas 2D',
      },
      {
        title: 'Execution Metrics HUD',
        detail:
          'Calculates live swap counts, comparisons, and time complexity in real-time.',
        techHighlight: 'React Custom State Hooks',
      },
      {
        title: 'Mobile Responsive Canvas',
        detail:
          'Auto-adapts particle counts and bar arrays for high-DPI retina mobile screens.',
        techHighlight: 'Vercel Edge + Tailwind CSS',
      },
    ],
    metrics: [
      { label: 'ANIMATION FPS', value: '60 FPS', change: 'SMOOTH' },
      { label: 'ALGORITHMS', value: '8+ HEURISTICS', change: 'SIMULATED' },
      { label: 'RENDER TIME', value: '< 2ms/step', change: 'LOW LATENCY' },
    ],
    tags: ['React', 'TypeScript', 'Canvas API', 'Algorithms', 'Vercel'],
    githubUrl: 'https://github.com/Abdulganiyu-Abdulazeez',
    liveUrl: '',
    architectureSnippet: {
      filename: 'engine/visualizer.ts',
      language: 'typescript',
      code: `export function* bubbleSortSteps(arr: number[]): Generator<SortFrame> {
  const n = arr.length;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      yield { array: [...arr], comparing: [j, j + 1] };
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        yield { array: [...arr], swapped: [j, j + 1] };
      }
    }
  }
}`,
    },
  },
  {
    id: '12',
    slug: 'dev-matrix-notes',
    codeNumber: '12',
    title: 'DevMatrix Code Scratchpad',
    subtitle: 'Keyboard-First Developer Notes & Markdown Playground',
    genre: 'Developer Tools',
    actionLabel: 'Launch Demo →',
    category: 'SIDE_PROJECT',
    projectType: 'SIDE_PROJECT',
    engine: 'NEXT.JS / TAILWIND CSS / LOCALSTORAGE',
    status: 'SIDE_PROJECT',
    accentColor: '#06b6d4',
    previewImage: '/images/projects/recova-logo.svg',
    screenshots: ['/images/projects/recova-logo.svg'],
    summary:
      'Speed-focused, keyboard-first developer markdown scratchpad with live code syntax highlighting, tag categorization, and zero-latency local state persistence.',
    challenge:
      'Instant syntax highlighting and dual-pane synchronization without input latency on large documents.',
    myRole:
      'Creator & Developer. Implemented markdown tokenizer, split-pane layout, and keyboard command shortcuts.',
    architecturePoints: [
      {
        title: 'Sub-millisecond State Persistence',
        detail:
          'Instant synchronization to browser storage with debounced cloud backup hooks.',
        techHighlight: 'LocalStorage + IndexedDB',
      },
      {
        title: 'Vim & Emacs Command Palettes',
        detail:
          'Quick fuzzy switcher for switching scratchpad buffers and markdown syntax.',
        techHighlight: 'Keyboard Event Listeners + Radix',
      },
      {
        title: 'Prism Syntax Highlighting',
        detail:
          'Lightweight client-side token coloring with zero external network dependencies.',
        techHighlight: 'Tailwind CSS + Prism',
      },
    ],
    metrics: [
      { label: 'INPUT LATENCY', value: '< 5ms', change: 'INSTANT' },
      { label: 'LIGHTHOUSE', value: '100/100', change: 'PERFECT' },
      { label: 'BUNDLE SIZE', value: '< 60KB', change: 'ULTRA LIGHT' },
    ],
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Markdown', 'Vercel'],
    githubUrl: 'https://github.com/Abdulganiyu-Abdulazeez',
    liveUrl: '',
    architectureSnippet: {
      filename: 'hooks/useScratchpad.ts',
      language: 'typescript',
      code: `export function useScratchpad(key: string) {
  const [content, setContent] = useState(() => {
    if (typeof window === 'undefined') return '';
    return localStorage.getItem(key) || '';
  });
  const updateContent = (val: string) => {
    setContent(val);
    localStorage.setItem(key, val);
  };
  return { content, updateContent };
}`,
    },
  },
  {
    id: '13',
    slug: 'askmirror',
    codeNumber: '13',
    title: 'AskMirror',
    subtitle: 'Anonymous Messages and Voice Notes',
    genre: 'Social & Anonymous Feedback',
    actionLabel: 'Visit Website',
    category: 'SIDE_PROJECT',
    projectType: 'SIDE_PROJECT',
    engine: 'REACT / EXPRESS / SUPABASE',
    status: 'LIVE',
    accentColor: '#8b8cf8',
    previewImage: '/images/projects/askmirror.jpg',
    screenshots: ['/images/projects/askmirror.jpg'],
    summary:
      'Share one link and get honest, anonymous messages and voice notes from anyone. The people who reply never need an account.',
    challenge:
      'People are only honest when they are sure nobody will know it was them, and only reply when it takes a few seconds. The reply page had to ask for nothing, and still keep spam and strangers’ eyes out.',
    myRole: 'Creator: the React app, the Express API and the Supabase schema.',
    architecturePoints: [
      {
        title: 'Text or voice, straight from the browser',
        detail:
          'Friends can type a reply or record a voice note, listen back and record it again before sending. Nothing to install and no sign-up.',
        techHighlight: 'MediaRecorder, Supabase Storage',
      },
      {
        title: 'Private by rule, not by promise',
        detail:
          'Row-level security lets anyone leave a message on a link that exists, and stops anyone else from reading what was sent.',
        techHighlight: 'Supabase, row-level security',
      },
      {
        title: 'Open, but not to spam',
        detail: 'Replies need no account, so the API limits how many can come from one address in ten minutes.',
        techHighlight: 'Express, rate limiting',
      },
    ],
    metrics: [
      { label: 'ANONYMITY', value: '100%', change: 'ENCRYPTED' },
      { label: 'FEEDBACK LATENCY', value: '< 1s', change: 'INSTANT' },
    ],
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel', 'Anonymous Messaging'],
    githubUrl: 'https://github.com/Abdulganiyu-Abdulazeez',
    liveUrl: 'https://mirror-me-self.vercel.app/',
    architectureSnippet: {
      filename: 'services/feedback.ts',
      language: 'typescript',
      code: `export async function submitAnonymousFeedback(linkHash: string, message: string) {
  return await db.feedback.create({
    data: { linkHash, message, createdAt: new Date() }
  });
}`,
    },
  },
  {
    id: '14',
    slug: 'advice-generator-app',
    codeNumber: '14',
    title: 'Advice Generator App',
    subtitle: 'Random Wisdom Dispenser powered by Advice Slip API',
    genre: 'Interactive Utility & API Integration',
    actionLabel: 'Visit Website →',
    category: 'SIDE_PROJECT',
    projectType: 'SIDE_PROJECT',
    engine: 'REACT / TYPESCRIPT / REST API',
    status: 'SIDE_PROJECT',
    accentColor: '#52ffa8',
    previewImage: '/images/projects/advice-generator-app.png',
    logoUrl: '/images/projects/advice-generator-logo.svg',
    screenshots: ['/images/projects/advice-generator-app.png'],
    summary:
      'A clean, responsive advice generator web application built as a Frontend Mentor challenge that fetches random wisdom quotes on demand.',
    challenge:
      'Designing a smooth dice-roll interaction with API request throttling to prevent rapid re-query spam.',
    myRole:
      'Creator & Developer. Implemented pixel-perfect layout, dice trigger animation, and asynchronous API data fetching.',
    architecturePoints: [
      {
        title: 'Dice Trigger Animation',
        detail:
          'Created CSS keyframe rotations and loading states during API fetch cycles.',
        techHighlight: 'React State + CSS Animations',
      },
      {
        title: 'Throttled API Hook',
        detail:
          'Protected the Advice Slip REST API endpoint against rapid click spamming.',
        techHighlight: 'Custom Fetch Hook',
      },
    ],
    metrics: [
      { label: 'FETCH LATENCY', value: '< 200ms', change: 'FAST' },
      { label: 'LIGHTHOUSE', value: '100/100', change: 'PERFECT' },
    ],
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'REST API', 'Vercel'],
    githubUrl: 'https://github.com/Abdulganiyu-Abdulazeez',
    liveUrl: 'https://advice-generator-app-by-azedkode.vercel.app/',
    architectureSnippet: {
      filename: 'hooks/useAdvice.ts',
      language: 'typescript',
      code: `export function useAdvice() {
  const [advice, setAdvice] = useState<Advice | null>(null);
  const fetchAdvice = async () => {
    const res = await fetch("https://api.adviceslip.com/advice");
    const data = await res.json();
    setAdvice(data.slip);
  };
  return { advice, fetchAdvice };
}`,
    },
  },
  {
    id: '15',
    slug: 'rock-paper-scissors-app',
    codeNumber: '15',
    title: 'Rock Paper Scissors Game',
    subtitle: 'Interactive Classic Game with Local State Scoreboard',
    genre: 'Web Game & State Engine',
    actionLabel: 'Play Game →',
    category: 'SIDE_PROJECT',
    projectType: 'SIDE_PROJECT',
    engine: 'REACT / TAILWIND CSS / LOCALSTORAGE',
    status: 'SIDE_PROJECT',
    accentColor: '#ef4444',
    previewImage: '/images/projects/rock-paper-scissors.png',
    logoUrl: '/images/projects/rock-paper-scissors-logo.svg',
    screenshots: ['/images/projects/rock-paper-scissors.png'],
    summary:
      'Interactive digital edition of the classic Rock Paper Scissors game featuring persistent score tracking, CPU choice simulation, and match reveal animations.',
    challenge:
      'Building deterministic outcome evaluation rules and multi-step result reveal sequences with full mobile responsiveness.',
    myRole:
      'Creator & Developer. Built game loop logic, score tracking store, and responsive UI components.',
    architecturePoints: [
      {
        title: 'Deterministic Match Evaluator',
        detail:
          'Calculates win/loss/tie outcomes instantly based on choice combinations.',
        techHighlight: 'TypeScript Game Logic',
      },
      {
        title: 'Score Persistence',
        detail:
          'Persists user win streak state across browser sessions.',
        techHighlight: 'LocalStorage Sync',
      },
    ],
    metrics: [
      { label: 'FRAME RATE', value: '60 FPS', change: 'SMOOTH' },
      { label: 'STATE EVALUATION', value: '< 1ms', change: 'INSTANT' },
    ],
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel', 'Game Logic'],
    githubUrl: 'https://github.com/Abdulganiyu-Abdulazeez',
    liveUrl: 'https://rock-paper-scissors-by-azedcode.vercel.app/',
    architectureSnippet: {
      filename: 'game/engine.ts',
      language: 'typescript',
      code: `export function evaluateWinner(user: Choice, house: Choice): Result {
  if (user === house) return "DRAW";
  if (WIN_RULES[user] === house) return "WIN";
  return "LOSE";
}`,
    },
  },
  {
    id: '16',
    slug: 'luminar-ai',
    codeNumber: '16',
    title: 'Luminar AI Tutor',
    subtitle: 'Your Personal AI Tutor for Accessible Education',
    genre: 'EdTech & Generative AI',
    actionLabel: 'View Project →',
    category: 'ONGOING',
    projectType: 'ONGOING',
    engine: 'NEXT.JS / GEMINI AI / TAILWIND CSS',
    status: 'ONGOING',
    accentColor: '#2563eb',
    previewImage: '/images/projects/lumina.png',
    logoUrl: '/images/projects/luminar-logo.svg',
    screenshots: ['/images/projects/lumina.png'],
    summary:
      'Democratizing education and scientific discovery. Every curious mind deserves a personal AI tutor, a virtual lab, and an engaging storytelling companion—regardless of location or economic status.',
    challenge:
      'Crafting adaptive AI tutoring prompts, interactive virtual lab simulations, and multi-modal storytelling interfaces tailored for diverse learning paces.',
    myRole:
      'Creator & Full-Stack Developer. Designing the AI tutoring engine, virtual science labs, and accessible responsive interface.',
    architecturePoints: [
      {
        title: 'Adaptive AI Tutoring Pipeline',
        detail:
          'Leverages Gemini AI models to generate personalized explanations and step-by-step problem walkthroughs.',
        techHighlight: 'Gemini AI API + Structured Output',
      },
      {
        title: 'Virtual Lab Companion',
        detail:
          'Interactive science simulations and storytelling modules for intuitive concept mastery.',
        techHighlight: 'Next.js App Router + React',
      },
    ],
    metrics: [
      { label: 'RESPONSE TIME', value: '< 1.2s', change: 'FAST AI' },
      { label: 'ACCESSIBILITY', value: '100%', change: 'INCLUSIVE' },
    ],
    tags: ['Next.js', 'TypeScript', 'Gemini AI', 'Tailwind CSS', 'EdTech'],
    githubUrl: 'https://github.com/Abdulganiyu-Abdulazeez',
    liveUrl: 'https://github.com/Abdulganiyu-Abdulazeez',
    architectureSnippet: {
      filename: 'services/tutor.ts',
      language: 'typescript',
      code: `export async function generateTutorResponse(topic: string, studentQuestion: string) {
  const prompt = \`You are Luminar, an encouraging personal AI tutor. Explain \${topic} simply: \${studentQuestion}\`;
  return await ai.generate(prompt);
}`,
    },
  },
];

export const experienceList: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Frontend Engineer',
    company: 'Agunwami Enterprise',
    duration: 'October 2025 – Present',
    location: 'Lagos, Nigeria',
    status: 'CURRENT',
    description:
      'Designing and building responsive web interfaces, integrating core APIs, optimizing client-side performance, and managing modern deployment pipelines.',
    responsibilities: [
      'Develop responsive web interfaces and connect frontend applications to REST and Firebase APIs.',
      'Optimize client-side performance, reduce bundle sizes, and maintain reliable deployments.',
      'Built AEHub community portal, AE internal workspace, and Trendora Stores e-commerce platform.',
    ],
    achievements: [
      'AEHub (aehub-eafa6.web.app): Community and career platform enabling users to learn in-demand skills, gain career insights, and discover job opportunities.',
      'Trendora Stores (trendora-stores.vercel.app): Modern e-commerce platform delivering a streamlined retail experience with dynamic shopping cart and sub-50ms filtering.',
      'AE Centralized Workspace: Digital workspace powering internal operations, collaboration, and client management.',
    ],
    link: 'https://aehub-eafa6.web.app/',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Firebase', 'REST APIs'],
  },
  {
    id: 'exp-2',
    role: 'Frontend Engineer',
    company: 'Recova',
    duration: 'January 2026 – Present',
    location: 'Lagos, Nigeria',
    status: 'CURRENT',
    description:
      'Building end-to-end post-rehabilitation platform connecting recovering patients with doctors, rehab centers, and counselors to prevent relapse.',
    responsibilities: [
      'Developed the end-to-end web applications for all 4 user types: Patients, Doctors, Rehabilitation Centers, and Admin panel.',
      'Implemented daily wellness check-ins, recovery progress tracking, and counselor notification triggers.',
      'Ensured secure session handling, HIPAA-style role isolation, and data privacy across all dashboard portals.',
    ],
    achievements: [
      'Built production web app at recovahq.com with real-time patient status monitoring and multi-tier dashboards.',
      'Streamlined patient daily check-in flow down to under 45 seconds.',
    ],
    link: 'https://recovahq.com',
    tech: ['Next.js', 'React', 'TypeScript', 'Django REST', 'PostgreSQL', 'Tailwind CSS'],
  },
  {
    id: 'exp-3',
    role: 'Software Engineer',
    company: 'Plugr',
    duration: 'April 2026 – Present',
    location: 'Lagos, Nigeria',
    status: 'CURRENT',
    description:
      'Dual-sided service marketplace simplifying how clients discover, hire, and trust local service providers via WhatsApp and the web.',
    responsibilities: [
      'Built the end-to-end application including the Next.js web application, WhatsApp booking bot, and artisan verification system.',
      'Constructed digital portfolio showcases for artisans to build verified professional credibility.',
    ],
    achievements: [
      'Launched getplugr.com with automated WhatsApp quote calculation and artisan dispatching.',
      'Engineered credential verification badges and portfolio showcases for local artisans.',
    ],
    link: 'https://getplugr.com',
    tech: ['Next.js 15', 'TypeScript', 'Node.js', 'WhatsApp Cloud API', 'PostgreSQL', 'Tailwind CSS'],
  },
  {
    id: 'exp-4',
    role: 'Training & Program Coordinator',
    company: 'Henry Karll / LASCOCO',
    duration: 'April 2025 – June 2025',
    location: 'Lagos, Nigeria',
    status: 'COMPLETED',
    description:
      'Coordinated technical and vocational training program in partnership with Lagos State Cooperative College (LASCOCO).',
    responsibilities: [
      'Coordinated facilitators and trainees across intensive technical training tracks.',
      'Oversaw day-to-day training activities, student project reviews, and workshop operations.',
    ],
    achievements: [
      'Successfully managed the 3-month program, ensuring smooth delivery and high trainee project completion.',
    ],
    tech: ['Project Management', 'Technical Coordination', 'Curriculum Delivery', 'Team Leadership'],
  },
];

export const honorsList: HonorItem[] = [
  {
    id: 'hon-1',
    title: 'Bronze Honor Award',
    organization: 'International Youth Mathematics Challenge (IYMC)',
    year: '2022',
    category: 'OLYMPIAD',
    badge: 'GLOBAL BRONZE',
    description:
      'Awarded Bronze Honor in the final round of the International Youth Mathematics Challenge (IYMC), competing globally.',
  },
  {
    id: 'hon-2',
    title: '3rd Position - MAN Olympiad District 1',
    organization: 'Mathematical Association of Nigeria (MAN)',
    year: '2022',
    category: 'OLYMPIAD',
    badge: 'DISTRICT 3RD',
    description:
      'Placed 3rd across 78 participating secondary schools in the MAN District One Mathematics Olympiad.',
  },
  {
    id: 'hon-3',
    title: 'Full-Stack Development Certificate',
    organization: 'Meta',
    year: '2024',
    category: 'CERTIFICATION',
    badge: 'META CERTIFIED',
    description:
      'Comprehensive Full-Stack Development specialization covering frontend (HTML5, CSS3, JavaScript, React) and backend (MySQL, Django).',
  },
  {
    id: 'hon-4',
    title: 'Diploma in Frontend & Emerging Technologies',
    organization: 'Dervac ICT Hub',
    year: '2023',
    category: 'CERTIFICATION',
    badge: 'DIPLOMA',
    description:
      'Graduated with diploma in Frontend Development, mastering HTML5, CSS3, JavaScript, Vue.js, and Tailwind CSS.',
  },
];

export const techStackQuadrants: TechStackCategory[] = [
  {
    category: 'FRONTEND & MODERN UI',
    code: 'SEC_01',
    description: 'Modern component frameworks, interactive UI, and responsive interfaces.',
    skills: [
      { name: 'Next.js 15 (App Router)', level: 'EXPERT', featured: true },
      { name: 'React 19 / 18', level: 'EXPERT', featured: true },
      { name: 'TypeScript', level: 'EXPERT', featured: true },
      { name: 'Tailwind CSS', level: 'EXPERT', featured: true },
      { name: 'Vue.js', level: 'PROFICIENT', featured: true },
      { name: 'Three.js / WebGL', level: 'ADVANCED', featured: true },
      { name: 'HTML5 & Canvas 2D', level: 'EXPERT' },
      { name: 'CSS3 / SASS', level: 'ADVANCED' },
    ],
  },
  {
    category: 'BACKEND & DATABASES',
    code: 'SEC_02',
    description: 'REST APIs, server-side logic, and reliable database systems.',
    skills: [
      { name: 'Node.js & Express', level: 'ADVANCED', featured: true },
      { name: 'Python / Django', level: 'ADVANCED', featured: true },
      { name: 'REST APIs', level: 'EXPERT', featured: true },
      { name: 'PostgreSQL & Prisma', level: 'ADVANCED', featured: true },
      { name: 'Firebase / Supabase', level: 'EXPERT', featured: true },
      { name: 'MySQL', level: 'ADVANCED' },
      { name: 'WebSockets', level: 'ADVANCED' },
    ],
  },
  {
    category: 'SYSTEM INFRA & CLOUD',
    code: 'SEC_03',
    description: 'Deployment pipelines, serverless hosting, and modern tooling.',
    skills: [
      { name: 'Git & GitHub', level: 'EXPERT', featured: true },
      { name: 'Vercel / Cloudflare', level: 'EXPERT', featured: true },
      { name: 'CI/CD Actions', level: 'ADVANCED', featured: true },
      { name: 'Docker Containers', level: 'PROFICIENT', featured: true },
      { name: 'Linux / Bash', level: 'ADVANCED' },
      { name: 'Performance Profiling', level: 'EXPERT' },
    ],
  },
  {
    category: 'AI & PROBLEM SOLVING',
    code: 'SEC_04',
    description: 'API integrations, generative AI pipelines, and analytical problem-solving.',
    skills: [
      { name: 'Gemini AI API', level: 'ADVANCED', featured: true },
      { name: 'Structured Tool Calling', level: 'ADVANCED', featured: true },
      { name: 'Data Structures & Algorithms', level: 'EXPERT', featured: true },
      { name: 'Mathematical Modeling', level: 'EXPERT', featured: true },
      { name: 'A* & Graph Heuristics', level: 'ADVANCED' },
    ],
  },
];

export const capabilities: CapabilityItem[] = [
  {
    id: 'cap-1',
    code: 'SPEC_01',
    title: 'Full-Stack Web Applications',
    description:
      'Building responsive, fast-loading web applications with clean TypeScript code, type-safe API boundaries, and structured databases.',
    deliverables: [
      'Next.js 15 App Router & Server Components',
      'Marketplace & SaaS applications',
      'Secure authentication & state management',
    ],
    iconName: 'Cpu',
    metric: '99.9% UPTIME',
  },
  {
    id: 'cap-2',
    code: 'SPEC_02',
    title: 'Modern Frontend & UI/UX Engineering',
    description:
      'Translating complex Figma/UI designs into accessible, pixel-perfect, and mobile-first responsive web interfaces.',
    deliverables: [
      'React, Next.js & Vue.js Component Architectures',
      'Tailwind CSS & Design Systems',
      'Mobile-first responsive optimization',
    ],
    iconName: 'Layers',
    metric: 'PIXEL PERFECT',
  },
  {
    id: 'cap-3',
    code: 'SPEC_03',
    title: 'Real-Time APIs & Integrations',
    description:
      'Integrating third-party APIs such as WhatsApp Cloud API, payment gateways, and live WebSocket feeds for healthcare and commerce.',
    deliverables: [
      'WhatsApp Business API automation',
      'WebSocket live notifications',
      'Django REST & Node.js backends',
    ],
    iconName: 'Activity',
    metric: '< 50ms LATENCY',
  },
  {
    id: 'cap-4',
    code: 'SPEC_04',
    title: 'Performance & Optimization',
    description:
      'Optimizing bundle sizes, eliminating layout shifts, and tuning rendering pipelines to achieve top Lighthouse scores.',
    deliverables: [
      'Core Web Vitals & hydration optimization',
      'Bundle size reduction & lazy loading',
      'Lighthouse 95+ performance audits',
    ],
    iconName: 'ShieldCheck',
    metric: '95+ LIGHTHOUSE',
  },
];
