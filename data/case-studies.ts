/**
 * Case-study content for /work/[slug]/ pages.
 * Every claim here must be real and verifiable — no invented metrics.
 */

export interface CaseStudyImage {
  src: string;
  alt: string;
  caption: string;
}

export interface CaseStudy {
  slug: string;
  name: string;
  category: string;
  oneLiner: string;
  /** live site — omit for internal systems */
  url?: string;
  /** display domain for the browser-frame bar */
  domain?: string;
  heroImage: string;
  heroAlt: string;
  tags: string[];
  /** narrative paragraphs */
  problem: string[];
  /** what I built — bullets */
  built: string[];
  /** key technical decisions — bullets */
  architecture: string[];
  /** real results — bullets */
  outcomes: string[];
  gallery: CaseStudyImage[];
  metaDescription: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'bplo',
    name: 'BPLO Queueing System',
    category: 'Government · City of Biñan',
    oneLiner:
      'QueueWise — priority-aware ticketing and live display boards for the Business Permit & Licensing Office, built to survive peak permit-renewal season.',
    heroImage: '/assets/images/projects/bplo.webp',
    heroAlt: 'BPLO QueueWise — live queue-calling display board for the City of Biñan',
    tags: ['Full-stack', 'Realtime', 'High-throughput'],
    problem: [
      'The Business Permit & Licensing Office runs BOSS (Business One-Stop Shop) events, where businesses across the city renew permits at the same time and the office is under the most pressure.',
      'Manual queueing meant no priority handling, no visibility into which counter serves whom, and long, disorderly waits exactly when the office was under the most pressure.',
    ],
    built: [
      'QueueWise: a ticketing system that understands priority lanes, not just first-come-first-served.',
      'Live display boards showing per-counter now-serving numbers and overall queue status across the office in real time.',
      'Separate flows for new applications and renewals, so the two very different transaction types stop competing for the same line.',
    ],
    architecture: [
      'Realtime updates drive the display boards — a called number appears on screen instantly, not on refresh.',
      'Designed for burst load: the system has to be at its best on the worst days, during BOSS events.',
      'Cloud-hosted rather than on-premise, so capacity can be scaled up for event days.',
    ],
    outcomes: [
      'Used at the City of Biñan BPLO\'s BOSS events.',
      // TODO(RM): add the Jan 2026 BOSS ticket count here once pulled from the prod DB.
      'An internal government system — which is why there is no public link to visit.',
    ],
    gallery: [
      {
        src: '/assets/images/projects/bplo.webp',
        alt: 'QueueWise queue status dashboard and live counter displays at the Biñan BPLO',
        caption: 'The live queue-status dashboard and counter displays used at BPLO events.',
      },
    ],
    metaDescription:
      'Case study: QueueWise — a priority-aware queueing system with realtime display boards for the City of Biñan Business Permit & Licensing Office, led and built by Raymart Salvador.',
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
