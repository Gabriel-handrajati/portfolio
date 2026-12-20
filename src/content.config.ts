import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { fixturesEnabled } from './data/fixtures';
import { CATEGORY_IDS } from './data/project-categories';

const webUrl = z.url({ protocol: /^https$/ });
const text = z.string().trim().min(1);

const projects = defineCollection({
  loader: glob({
    base: './src/content/projects',
    pattern: fixturesEnabled ? ['*.md', 'fixtures/*.md'] : '*.md',
    // The file name is the URL slug (/projects/<file name>), also for fixtures in the subfolder.
    generateId: ({ entry }) => entry.replace(/^.*\//, '').replace(/\.md$/, ''),
  }),
  schema: ({ image }) =>
    z
      .object({
        title: text,
        summary: text.max(280),
        /** The first category is the primary one: it labels the card and the case study. */
        categories: z
          .array(z.enum(CATEGORY_IDS))
          .min(1)
          .refine((ids) => new Set(ids).size === ids.length, 'categories must not repeat'),
        highlights: z.array(text).max(6).default([]),
        stack: z.array(text).min(1),
        /** Shown only when it is a real, known year. */
        year: z.number().int().min(2000).max(2100).optional(),
        featured: z.boolean().default(false),
        order: z.number().int(),
        visual: image(),
        visualAlt: text,
        github: webUrl.optional(),
        demo: webUrl.optional(),
        /** Publishes /projects/<slug>. The Markdown body is the case study. */
        caseStudy: z.boolean().default(false),
        /** Optional facts for the Project Overview cards. Only the fields that are set are shown. */
        overview: z
          .object({
            objective: text,
            users: text,
            scope: text,
            methodology: text,
            focus: text,
          })
          .partial()
          .strict()
          .optional(),
        /** Test data. Must only exist in src/content/projects/fixtures/. */
        fixture: z.boolean().default(false),
      })
      .strict(),
});

export const collections = { projects };
