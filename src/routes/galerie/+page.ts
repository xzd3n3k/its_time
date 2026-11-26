import { getGallery } from '$lib/content';

export function load() {
  return { gallery: getGallery() };
}
