import { getCollection, type CollectionEntry } from 'astro:content';
import { fixturesEnabled } from './fixtures';
import { CATEGORY_IDS, categoryLabels } from './project-categories';

export type Project = CollectionEntry<'projects'>;

const homeProjectLimit = 3;

/** Every entry, real and fixture, in display order. Fixtures only exist when they are enabled. */
async function getEntries() {
  const entries = await getCollection('projects');

  for (const { id, filePath = '', data } of entries) {
    const inFixtureFolder = filePath.replaceAll('\\', '/').includes('/fixtures/');
    if (data.fixture !== inFixtureFolder) {
      throw new Error(`Project "${id}": fixture: true belongs only in src/content/projects/fixtures/ (${filePath}).`);
    }
    if (data.fixture && !fixturesEnabled) {
      throw new Error(`Project "${id}" is a fixture but fixtures are disabled.`);
    }
  }

  return entries.sort((first, second) =>
    first.data.order - second.data.order || first.id.localeCompare(second.id)
  );
}

/** Real projects only. Fixtures never reach the archive, the count, or the home page. */
export async function getProjects() {
  return (await getEntries()).filter(({ data }) => !data.fixture);
}

export async function getFeaturedProjects() {
  const projects = await getProjects();

  return projects.filter(({ data }) => data.featured).slice(0, homeProjectLimit);
}

/** Only categories that match at least one project, so no filter leads to an empty list. */
export function getProjectCategories(projects: Project[]) {
  const used = new Set(projects.flatMap(({ data }) => data.categories));

  return CATEGORY_IDS.filter((id) => used.has(id)).map((id) => ({ id, label: categoryLabels[id] }));
}

export function primaryCategoryLabel(project: Project['data']) {
  return categoryLabels[project.categories[0]];
}

export function caseStudyHref(id: string) {
  return `/projects/${id}`;
}

/**
 * Published case studies with their neighbours for previous/next links.
 * Real case studies and fixtures form separate sequences, so a real page never links to test data.
 */
export async function getCaseStudies() {
  const published = (await getEntries()).filter(({ data }) => data.caseStudy);
  const sequences = [
    published.filter(({ data }) => !data.fixture),
    published.filter(({ data }) => data.fixture),
  ];

  return sequences.flatMap((sequence) =>
    sequence.map((project, index) => ({
      project,
      previous: sequence[index - 1],
      next: sequence[index + 1],
    }))
  );
}
