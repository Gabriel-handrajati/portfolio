import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { ImageMetadata } from 'astro';
import type { IconName } from '../components/Icon.astro';
import aboutPhoto from '../assets/about-photo.png';

interface AboutEntry {
  /** Small mono label above the title, e.g. "BIOGRAPHY". */
  label: string;
  title: string;
  body: string;
}

interface Profile {
  name?: string;
  /** Hero headline, one entry per line as in Figma. */
  headline: string[];
  intro: string;
  /** Floating badges around the hero portrait. */
  highlights: { label: string; icon: IconName }[];
  about: {
    biography: AboutEntry & { photo: { src: ImageMetadata; alt: string } };
    philosophy: AboutEntry & { focus: string };
    education: AboutEntry;
    exploring: AboutEntry;
  };
  expertise: { title: string; description: string; icon: IconName }[];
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
  contact: {
    /** Heading, one entry per line as in Figma. */
    title: string[];
    intro: string;
    /** Shown in place of the address while `email` is empty. */
    emailPlaceholder: string;
  };
  /** Real address. Leave empty until available: the Contact button stays a placeholder. */
  email?: string;
  /** Social links. Without `href` they render as placeholders, never as dead links. */
  socials: { label: string; icon: IconName; href?: string }[];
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
  // PLACEHOLDER: About copy, photo, education, and expertise are from Figma, not the owner's real data.
  // The photo shows a stock person, not the owner. Replace all of it before publishing.
  about: {
    biography: {
      label: 'Biography',
      title: 'Engineering with Editorial Restraint',
      body: "I'm a software developer based in Berlin who believes great software feels effortless. I enjoy working at the intersection of distributed backend architecture and tactile, minimalist user interfaces.",
      photo: { src: aboutPhoto, alt: 'A developer working on a laptop at a desk in a bright office' },
    },
    philosophy: {
      label: 'Philosophy',
      title: 'Clarity Over Complexity',
      body: 'Every abstraction should earn its keep. I prioritize maintainable codebases, accessible design systems, and thoughtful performance budgets over unnecessary tooling.',
      focus: 'Systems-first mindset',
    },
    education: {
      label: 'Education',
      title: 'B.Sc. in Computer Science',
      body: 'Focused on software engineering, human-computer interaction, and distributed systems architecture.',
    },
    exploring: {
      label: 'Currently Exploring',
      title: 'Local-First Sync & AI Tooling',
      body: 'Deepening my work with CRDTs, edge compute runtimes, and deterministic evaluation pipelines for AI-assisted developer workflows.',
    },
  },
  expertise: [
    {
      title: 'Frontend Development',
      description: 'React, Next.js, TypeScript, Tailwind CSS, and accessible component architectures.',
      icon: 'web',
    },
    {
      title: 'Backend Development',
      description: 'Node.js, Go, Python, PostgreSQL, REST & GraphQL APIs, and event-driven services.',
      icon: 'server',
    },
    {
      title: 'Software Engineering',
      description: 'System design, automated testing, CI/CD pipelines, and clean modular architecture.',
      icon: 'code-block',
    },
    {
      title: 'UI/UX Design',
      description: 'Design systems, typography hierarchy, Figma prototyping, and micro-interactions.',
      icon: 'palette',
    },
    {
      title: 'AI-Assisted Development',
      description: 'LLM integration, structured outputs, semantic search, and developer productivity tools.',
      icon: 'sparkle',
    },
    {
      title: 'Developer Tools',
      description: 'Docker, Git, GitHub Actions, Linux environments, and observability instrumentation.',
      icon: 'terminal',
    },
  ],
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
  contact: {
    title: ["Let's Build Something", 'Meaningful Together.'],
    intro:
      "I'm always open to discussing new engineering challenges, product collaborations, or technical leadership opportunities.",
    // PLACEHOLDER: address from Figma (.example domain, not deliverable). Set `email` above to enable it.
    emailPlaceholder: 'hello@andre-dev.example',
  },
  // PLACEHOLDER: add the real profile URLs as `href`.
  socials: [
    { label: 'GitHub', icon: 'code' },
    { label: 'LinkedIn', icon: 'work' },
  ],
};

/** CV link, only when the file exists in public/ at build time. Avoids a 404 link. */
export const cvHref =
  profile.cv && existsSync(join(process.cwd(), 'public', profile.cv)) ? profile.cv : undefined;
