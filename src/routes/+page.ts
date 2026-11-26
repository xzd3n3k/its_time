import { getCatalog, getGallery } from '$lib/content';

export function load() {
  return { catalog: getCatalog(), gallery: getGallery() };
}
