/**
 * Single source of truth for portfolio projects.
 * Add a project by appending an object here — no markup to copy.
 * `description` may contain inline <strong> for emphasis (trusted, static content).
 */

export interface FeaturedProject {
  slug: string;
  name: string;
  /** e.g. "SaaS · Certificate Platform" */
  category: string;
  /** display domain shown in the browser-frame bar */
  domain: string;
  url: string;
  image: string;
  alt: string;
  description: string;
  tags: string[];
  /** flip the image to the right on large screens */
  reversed?: boolean;
  /** one-line real, verifiable result (users, volume, time saved) — leave unset until known */
  outcome?: string;
  /** slug of a case study under /work/[slug]/ */
  caseStudySlug?: string;
}

export interface MiniProject {
  slug: string;
  name: string;
  /** e.g. "Government · Biñan" */
  category: string;
  description: string;
  tags: string[];
  url?: string;
  image?: string;
  alt?: string;
  /** small overlay label on the screenshot (e.g. "gov · on-premise") */
  badge?: string;
  /** render the private/on-prem lock treatment instead of a screenshot */
  internal?: boolean;
  /** one-line real, verifiable result (users, volume, time saved) — leave unset until known */
  outcome?: string;
  /** slug of a case study under /work/[slug]/ */
  caseStudySlug?: string;
}

export const featuredProjects: FeaturedProject[] = [];

export const miniProjects: MiniProject[] = [
  {
    slug: 'toshiba',
    name: 'E-Resignation & Clearance',
    category: 'Enterprise · Toshiba',
    internal: true,
    description:
      'Sole developer on an on-premise clearance system for a large manufacturer — digitized a paper resignation process end to end and shortened its turnaround.',
    tags: ['ASP.NET Core', 'SQL Server'],
  },
  {
    slug: 'bplo',
    name: 'BPLO Queueing System',
    category: 'Government · Biñan',
    image: '/assets/images/projects/bplo.webp',
    alt: 'BPLO QueueWise — live queue-calling display board for the City of Biñan',
    badge: 'gov · BOSS events',
    description:
      'Led the build of <strong class="font-medium text-ink-900 dark:text-white">QueueWise</strong> for the Business Permit & Licensing Office — priority-aware ticketing and live display boards, used at the city\'s Business One-Stop Shop (BOSS) events.',
    tags: ['Full-stack', 'Realtime', 'High-throughput'],
    caseStudySlug: 'bplo',
  },
  {
    slug: 'aerocomp',
    name: 'AeroComp',
    category: 'Client · Manufacturing',
    url: 'https://aerocomp.ph',
    image: '/assets/images/projects/aerocomp.webp',
    alt: 'AeroComp — ballistic protection manufacturer marketing site',
    description:
      'Marketing site and full admin panel for a Philippine ballistic-armor manufacturer — product management, appointment booking, and CMS-driven carousel, partners, and featured video.',
    tags: ['Full-stack', 'Admin CMS'],
  },
  {
    slug: 'eneda',
    name: 'ENEDA',
    category: 'Client · Membership',
    url: 'https://www.eneda-ph.com',
    image: '/assets/images/projects/eneda.webp',
    alt: 'ENEDA — Entrepreneurship Educators Association of the Philippines membership site',
    description:
      'Public site and member platform for the Entrepreneurship Educators Association of the Philippines — membership sign-up, events, news, and appointment scheduling.',
    tags: ['Membership', 'CMS'],
  },
  {
    slug: 'orbit360',
    name: 'Orbit 360',
    category: 'Client · Rentals',
    url: 'https://www.orbit360.rentals',
    image: '/assets/images/projects/orbit360.webp',
    alt: 'Orbit 360 — 360° camera rental and booking site in Lipa, Batangas',
    description:
      'Booking site for a 360° camera-rental service in Lipa, Batangas — equipment catalog, reservations, booking tracking, and customer reviews.',
    tags: ['Booking', 'Web Design'],
  },
  {
    slug: 'inokuchi',
    name: 'Inokuchi Coffee Bar',
    category: 'Client · F&B',
    url: 'https://www.inokuchicoffeebar.com',
    image: '/assets/images/projects/inokuchi.webp',
    alt: 'Inokuchi Coffee Bar — Japanese-inspired coffee bar marketing site in San Pedro',
    description:
      'Marketing site for a Japanese-inspired coffee bar in San Pedro — menu, catering packages, and a coffee-booth booking flow, in a clean minimalist theme.',
    tags: ['Web Design', 'CMS'],
  },
];
