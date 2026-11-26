/**
 * Načtení obsahu webu pro serverové `load` funkce.
 *
 * Při buildu (prerender) se data stáhnou z databáze spravované admin panelem
 * (Supabase REST API, veřejný „anon“ klíč – data jsou jen ke čtení).
 * Bez nastavené databáze (lokální vývoj, testy) se použijí JSON soubory v content/data.
 *
 * Proměnné prostředí (Netlify → Site configuration → Environment variables):
 *   SUPABASE_URL, SUPABASE_ANON_KEY
 */
import {
  catalogFromJson,
  finalizeCatalog,
  finalizeGallery,
  finalizeSite,
  galleryFromJson,
  normalizeService,
  siteFromJson,
  type Catalog,
  type CategoryLayout,
  type GalleryPhoto,
  type ServiceInput,
  type Site,
} from '$lib/content';

type Row = Record<string, unknown>;

const url = process.env.SUPABASE_URL?.replace(/\/+$/, '');
const key = process.env.SUPABASE_ANON_KEY;
export const usingDatabase = Boolean(url && key);

async function table(name: string): Promise<Row[]> {
  const res = await fetch(`${url}/rest/v1/${name}?select=*&order=sort_order.asc`, {
    headers: { apikey: key!, Authorization: `Bearer ${key}` },
  });
  // chyba = build selže a na webu zůstane poslední funkční verze (žádná půlka dat)
  if (!res.ok) throw new Error(`Supabase: ${name} → HTTP ${res.status} ${await res.text()}`);
  return res.json();
}

const str = (v: unknown) => (v === null || v === undefined ? '' : String(v));
const strOrNull = (v: unknown) => (v === null || v === undefined || v === '' ? null : String(v));
const num = (v: unknown) => Number(v ?? 0);

let cache: Promise<{ site: Site; catalog: Catalog; gallery: GalleryPhoto[] }> | null = null;

/** Stáhne vše jedním během (jednou za build – sdílí se mezi stránkami). */
function loadAll() {
  if (cache) return cache;
  cache = (async () => {
    const [siteRows, hours, stats, promises, categories, groups, services, photos] = await Promise.all([
      fetch(`${url}/rest/v1/site?select=*&id=eq.1`, { headers: { apikey: key!, Authorization: `Bearer ${key}` } }).then(
        async (r) => {
          if (!r.ok) throw new Error(`Supabase: site → HTTP ${r.status}`);
          return (await r.json()) as Row[];
        },
      ),
      table('opening_hours'),
      table('stats'),
      table('promises'),
      table('service_categories'),
      table('service_groups'),
      table('services'),
      table('gallery_photos'),
    ]);
    const s = siteRows[0];
    if (!s) throw new Error('Supabase: chybí řádek v tabulce site.');

    const site = finalizeSite({
      companyName: str(s.company_name),
      tagline: str(s.tagline),
      ico: str(s.ico),
      phone: str(s.phone),
      email: str(s.email),
      address: str(s.address),
      mapUrl: str(s.map_url),
      siteUrl: str(s.site_url),
      surchargeNote: str(s.surcharge_note),
      heroMosaic: (s.hero_mosaic as string[]) ?? [],
      homeWork: (s.home_work as string[]) ?? [],
      hours: hours.map((r) => ({ id: str(r.id), days: str(r.days), time: str(r.time), sortOrder: num(r.sort_order) })),
      stats: stats.map((r) => ({
        id: str(r.id),
        value: num(r.value),
        decimals: num(r.decimals),
        suffix: str(r.suffix),
        label: str(r.label),
        sortOrder: num(r.sort_order),
      })),
      promises: promises.map((r) => ({ id: str(r.id), title: str(r.title), text: str(r.text), sortOrder: num(r.sort_order) })),
    });

    const catalog = finalizeCatalog(
      categories.map((r) => ({
        id: str(r.id),
        name: str(r.name),
        navLabel: str(r.nav_label),
        orderTitle: str(r.order_title),
        layout: str(r.layout) as CategoryLayout,
        teaser: r.teaser_text ? { text: str(r.teaser_text) } : null,
        sortOrder: num(r.sort_order),
        orderSortOrder: num(r.order_sort_order),
      })),
      groups.map((r) => ({
        id: str(r.id),
        categoryId: str(r.category_id),
        title: str(r.title),
        description: str(r.description),
        originBadge: strOrNull(r.origin_badge),
        sortOrder: num(r.sort_order),
      })),
      services.map((r) =>
        normalizeService({
          id: str(r.id),
          categoryId: str(r.category_id),
          groupId: strOrNull(r.group_id),
          name: str(r.name),
          orderLabel: strOrNull(r.order_label),
          orderNote: strOrNull(r.order_note),
          description: str(r.description),
          features: (r.features as string[]) ?? [],
          price: {
            min: num(r.price_min),
            max: num(r.price_max),
            onRequest: Boolean(r.price_on_request),
            note: strOrNull(r.price_note),
          },
          badge: strOrNull(r.badge),
          ribbon: (r.ribbon as ServiceInput['ribbon']) ?? null,
          promo: (r.promo as ServiceInput['promo']) ?? null,
          feature: (r.feature as ServiceInput['feature']) ?? null,
          pricingTitle: strOrNull(r.pricing_title),
          showInPricing: Boolean(r.show_in_pricing),
          showInOrder: Boolean(r.show_in_order),
          rules: (r.rules as ServiceInput['rules']) ?? {},
          sortOrder: num(r.sort_order),
        }),
      ),
    );

    const gallery = finalizeGallery(
      photos.map((r) => ({
        id: str(r.id),
        title: str(r.title),
        alt: str(r.alt),
        src: str(r.src),
        widths: (r.widths as number[]) ?? [],
        width: num(r.width),
        height: num(r.height),
        published: Boolean(r.published),
        sortOrder: num(r.sort_order),
      })),
    );

    return { site, catalog, gallery };
  })();
  return cache;
}

export async function loadSite(): Promise<Site> {
  return usingDatabase ? (await loadAll()).site : siteFromJson();
}

export async function loadCatalog(): Promise<Catalog> {
  return usingDatabase ? (await loadAll()).catalog : catalogFromJson();
}

export async function loadGallery(): Promise<GalleryPhoto[]> {
  return usingDatabase ? (await loadAll()).gallery : galleryFromJson();
}
