import { loadSite } from '$lib/server/content';

export async function load() {
  return { site: await loadSite() };
}
