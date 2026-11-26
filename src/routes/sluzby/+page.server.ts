import { loadCatalog } from '$lib/server/content';

export async function load() {
  return { catalog: await loadCatalog() };
}
