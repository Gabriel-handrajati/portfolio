/**
 * Project categories, in display order (filter chips on /projects).
 * Kept apart from projects.ts so the collection schema can import it:
 * projects.ts imports astro:content, which itself loads the schema.
 */
export const CATEGORY_IDS = [
  'enterprise-systems',
  'data-system-integration',
  'ai-intelligent-systems',
  'business-process-automation',
  'developer-infrastructure',
  'applied-research',
] as const;

export type ProjectCategory = (typeof CATEGORY_IDS)[number];

export const categoryLabels: Record<ProjectCategory, string> = {
  'enterprise-systems': 'Enterprise Systems',
  'data-system-integration': 'Data & System Integration',
  'ai-intelligent-systems': 'AI & Intelligent Systems',
  'business-process-automation': 'Business Process Automation',
  'developer-infrastructure': 'Developer Infrastructure',
  'applied-research': 'Applied Research',
};
