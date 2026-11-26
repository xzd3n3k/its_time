import { getCatalog } from '$lib/content';

export function load() {
  return { catalog: getCatalog() };
}
