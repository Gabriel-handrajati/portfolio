import { getCollection, type CollectionEntry } from 'astro:content';

type ProjectFilter = CollectionEntry<'projects'>['data']['filters'][number];

const homeProjectLimit = 3;

/** Filter labels on /projects, in display order. Ids come from the collection schema. */
const filterLabels: Record<ProjectFilter, string> = {
  'web-development': 'Web Development',
  'ai-automation': 'AI & Automation',
  'ui-ux': 'UI/UX & Design Systems',
  'developer-tools': 'Developer Tools',
};

export async function getProjects() {
  const projects = await getCollection('projects');

  return projects.sort((first, second) =>
    first.data.order - second.data.order || first.id.localeCompare(second.id)
  );
}

export async function getFeaturedProjects() {
  const projects = await getProjects();

  return projects.filter(({ data }) => data.featured).slice(0, homeProjectLimit);
}

/** Only filters that match at least one project, so no filter leads to an empty list. */
export function getProjectFilters(projects: CollectionEntry<'projects'>[]) {
  const used = new Set<string>(projects.flatMap(({ data }) => data.filters));

  return Object.entries(filterLabels)
    .filter(([id]) => used.has(id))
    .map(([id, label]) => ({ id, label }));
}
