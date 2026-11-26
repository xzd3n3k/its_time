import { loadGallery } from '$lib/server/content';

export async function load() {
  return { gallery: await loadGallery() };
}
