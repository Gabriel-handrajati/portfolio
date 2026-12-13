import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const webUrl = z.url({ protocol: /^https?$/ });

// Fields follow the Selected Projects design (Figma node 19:63).
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.md' }),
  schema: ({ image }) => z.object({
    title: z.string().trim().min(1),
    /** Small label next to the project number, e.g. "Developer Workflow & AI". */
    category: z.string().trim().min(1),
    summary: z.string().trim().min(1),
    stack: z.array(z.string().trim().min(1)).min(1),
    /** Display order, lowest first. */
    order: z.number().int(),
    visual: image(),
    visualAlt: z.string().trim().min(1),
    github: webUrl.optional(),
    demo: webUrl.optional(),
  }),
});

export const collections = { projects };
