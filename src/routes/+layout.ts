import { getSite } from '$lib/content';

export const prerender = true;
export const trailingSlash = 'never';

export function load() {
  return { site: getSite() };
}
