import { loadCatalog, loadGallery } from '$lib/server/content';

export async function load() {
  const [catalog, gallery] = await Promise.all([loadCatalog(), loadGallery()]);
  return { catalog, gallery };
}
