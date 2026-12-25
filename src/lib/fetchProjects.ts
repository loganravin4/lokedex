import { client } from './sanity';
import type { Project } from '../types/sanity';

export async function fetchProjects(): Promise<Project[]> {
  const query = `*[_type == "project"] | order(orderRank) {
    _id,
    name,
    slug,
    description,
    shortDescription,
    types,
    techs,
    github,
    link,
    featured,
    orderRank
  }`;

  return await client.fetch(query);
}

export type CurrentProject = Pick<
  Project,
  '_id' | 'name' | 'shortDescription' | 'github' | 'link'
>;

export async function fetchCurrentProjects(): Promise<CurrentProject[]> {
  // Capped at 3 so the panel stays about as tall as the bio beside it
  const query = `*[_type == "project" && inProgress == true] | order(orderRank) [0...3] {
    _id,
    name,
    shortDescription,
    github,
    link
  }`;

  return await client.fetch(query);
}

export async function fetchFeaturedProjects(): Promise<Project[]> {
  const query = `*[_type == "project" && featured == true] | order(orderRank) {
    _id,
    name,
    slug,
    description,
    shortDescription,
    types,
    techs,
    github,
    link,
    featured,
    orderRank
  }`;

  return await client.fetch(query);
}