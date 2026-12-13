import { getCollection } from 'astro:content';

export const homeProjectLimit = 6;

export async function getProjects() {
  const projects = await getCollection('projects');

  return projects.sort((first, second) =>
    first.data.order - second.data.order || first.id.localeCompare(second.id)
  );
}
