import type { PortableTextBlock } from '@portabletext/types';
import { client } from './sanity';
import type { PokeType } from './pokeTypes';

export interface Profile {
  name: string;
  email: string;
  github: string;
  linkedin: string;
  headshot?: any;
  tagline?: string;
  school?: string;
  major?: string;
  degree?: string;
  graduation?: string;
  gpa?: string;
  extraStats?: { label: string; value: string }[];
}

interface PageMeta {
  title?: string;
  description?: string;
  blurb?: string;
}

export interface PageCopy {
  home?: PageMeta;
  projects?: PageMeta;
  experience?: PageMeta & { workBlurb?: string; campusBlurb?: string };
  contact?: PageMeta & { successMessage?: string };
  spotify?: { offlineNote?: string; topArtistFallback?: string };
}

export interface HomePage {
  titles?: string[];
  welcome?: PortableTextBlock[];
  techStackBlurb?: string;
  techStack?: { name: string; type: PokeType }[];
  projectsBlurb?: string;
  bio?: PortableTextBlock[];
}

/** Keeps the contact page and footer usable when Sanity is down. */
const FALLBACK_PROFILE: Profile = {
  name: 'Logan Ravinuthala',
  email: 'loganravin4@gmail.com',
  github: 'https://github.com/loganravin4',
  linkedin: 'https://www.linkedin.com/in/logan-ravinuthala/',
};

// The client's 5 minute default would hang the contact page during an outage
const quickClient = client.withConfig({ timeout: 5000, maxRetries: 1 });

export async function fetchSite(): Promise<{ profile: Profile; copy: PageCopy }> {
  try {
    const { profile, copy } = await quickClient.fetch<{
      profile: Profile | null;
      copy: PageCopy | null;
    }>(`{
      "profile": *[_id == "profile"][0],
      "copy": *[_id == "pageCopy"][0]
    }`);
    return { profile: { ...FALLBACK_PROFILE, ...profile }, copy: copy ?? {} };
  } catch (error) {
    console.error('Site content fetch failed:', error);
    return { profile: FALLBACK_PROFILE, copy: {} };
  }
}

export async function fetchHomePage(): Promise<HomePage> {
  return (await client.fetch<HomePage | null>(`*[_id == "homePage"][0]`)) ?? {};
}
