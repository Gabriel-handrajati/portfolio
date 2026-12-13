import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { IconName } from '../components/Icon.astro';

interface Profile {
  name?: string;
  /** Hero headline, one entry per line as in Figma. */
  headline: string[];
  intro: string;
  /** Floating badges around the hero portrait. */
  highlights: { label: string; icon: IconName }[];
  about: string;
  expertise: string[];
  experience: {
    role: string;
    organization: string;
    /** Year as YYYY. */
    start: string;
    /** Year as YYYY. Leave out for a current role ("Present"). */
    end?: string;
    summary: string;
    highlights: string[];
    stack: string[];
  }[];
  cv?: string;
  email?: string;
  github?: string;
  linkedin?: string;
}

export const profile: Profile = {
  name: 'Gabriel Handrajati',
  headline: ['AI Augmented', 'Software Engineer', '& Technology Enthusiast.'],
  intro:
    "I'm a final-year university student passionate about software engineering and AI-augmented development. Driven by curiosity, I continuously learn and explore emerging technologies to build practical and meaningful software solutions.",
  highlights: [
    { label: 'Full-Stack Development', icon: 'layers' },
    { label: 'Software Engineering', icon: 'cloud' },
    { label: 'AI Augmented Development', icon: 'tools' },
    { label: 'Agentic AI', icon: 'tools' },
    { label: 'UI/UX Engineering', icon: 'tools' },
    { label: 'Context Engineering', icon: 'cloud' },
  ],
  about: 'Saya menggunakan proyek pribadi untuk mencoba teknologi yang berbeda dan memahami kapan masing-masing cocok dipakai.',
  expertise: [],
  // PLACEHOLDER: roles, companies, and periods are copy from Figma. Replace with real experience before publishing.
  experience: [
    {
      role: 'Senior Software Engineer',
      organization: 'Northstar Systems',
      start: '2023',
      summary:
        'Leading core frontend architecture and full-stack product delivery for enterprise cloud-native workflows, collaborating closely with product design and platform engineering.',
      highlights: [
        'Architected a modular micro-frontend shell and shared design system adopted across multiple product squads.',
        'Designed real-time WebSocket data pipelines and resilient API gateways for high-throughput client dashboards.',
      ],
      stack: ['TypeScript', 'React', 'Node.js', 'GraphQL'],
    },
    {
      role: 'Full-Stack Developer',
      organization: 'Vanguard Digital',
      start: '2021',
      end: '2023',
      summary:
        'Built end-to-end web applications, RESTful services, and interactive data-driven interfaces for fintech and SaaS clients.',
      highlights: [
        'Delivered accessible, responsive client portals with strict WCAG compliance and automated end-to-end testing.',
        'Streamlined CI/CD deployment workflows using containerized environments and infrastructure-as-code.',
      ],
      stack: ['Next.js', 'Python', 'PostgreSQL', 'Docker'],
    },
    {
      role: 'Software Engineer',
      organization: 'Atelier Interactive',
      start: '2019',
      end: '2021',
      summary:
        'Focused on frontend engineering, micro-interactions, and editorial web experiences for design-forward brands.',
      highlights: [
        'Translated complex editorial layouts into fluid, responsive CSS Grid systems and smooth motion choreography.',
        'Partnered with UX designers to prototype interactive product concepts and component libraries.',
      ],
      stack: ['JavaScript', 'Vue.js', 'Tailwind CSS'],
    },
  ],
  cv: '/cv.pdf',
};

/** CV link, only when the file exists in public/ at build time. Avoids a 404 link. */
export const cvHref =
  profile.cv && existsSync(join(process.cwd(), 'public', profile.cv)) ? profile.cv : undefined;
