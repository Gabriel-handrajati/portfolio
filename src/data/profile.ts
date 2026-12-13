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
    period: string;
    summary: string;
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
  experience: [],
  cv: '/cv.pdf',
};

/** CV link, only when the file exists in public/ at build time. Avoids a 404 link. */
export const cvHref =
  profile.cv && existsSync(join(process.cwd(), 'public', profile.cv)) ? profile.cv : undefined;
