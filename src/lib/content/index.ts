/**
 * Přístup k obsahu webu.
 *
 * Stránky čtou data výhradně přes tyto funkce (v `load`), nikdy přímo z JSON.
 * Až vznikne databáze a admin panel, stačí přepsat implementaci zde
 * (např. dotazy do Supabase) – tvar vrácených dat zůstane stejný.
 */
import siteJson from './data/site.json';
import catalogJson from './data/catalog.json';
import galleryJson from './data/gallery.json';
import type {
  Catalog,
  GalleryPhoto,
  Service,
  ServiceCategory,
  ServiceGroup,
  ServicePrice,
  ServiceRules,
  Site,
} from './types';

export type * from './types';

const bySort = <T extends { sortOrder: number }>(a: T, b: T) => a.sortOrder - b.sortOrder;

// JSON vynechává výchozí hodnoty – doplníme je, ať má zbytek aplikace úplná data
// (v databázi to budou výchozí hodnoty sloupců).
type ServiceInput = Partial<Omit<Service, 'price' | 'rules'>> &
  Pick<Service, 'id' | 'categoryId' | 'name' | 'sortOrder'> & {
    price: Partial<ServicePrice> & Pick<ServicePrice, 'min' | 'max'>;
    rules?: Partial<ServiceRules>;
  };

function normalizeService(s: ServiceInput): Service {
  return {
    groupId: null,
    orderLabel: null,
    orderNote: null,
    description: '',
    features: [],
    badge: null,
    ribbon: null,
    promo: null,
    feature: null,
    pricingTitle: null,
    showInPricing: true,
    showInOrder: true,
    ...s,
    price: { onRequest: false, note: null, ...s.price },
    rules: {
      isPackage: false,
      requiresPackage: false,
      excludes: [],
      blockedBy: [],
      blockedNote: null,
      upgrade: null,
      ...s.rules,
    },
  } as Service;
}

export function getSite(): Site {
  const site = siteJson as Site;
  return {
    ...site,
    hours: [...site.hours].sort(bySort),
    stats: [...site.stats].sort(bySort),
    promises: [...site.promises].sort(bySort),
  };
}

export function getCatalog(): Catalog {
  const categories = [...(catalogJson.categories as ServiceCategory[])].sort(bySort);
  const catRank = new Map(categories.map((c, i) => [c.id, i]));
  // sortOrder služby platí v rámci kategorie → řadíme kategorie, pak služby
  const services = (catalogJson.services as ServiceInput[])
    .map(normalizeService)
    .sort((a, b) => (catRank.get(a.categoryId) ?? 99) - (catRank.get(b.categoryId) ?? 99) || bySort(a, b));
  return {
    categories,
    groups: [...(catalogJson.groups as ServiceGroup[])].sort(bySort),
    services,
  };
}

/** publikované fotky galerie v pořadí */
export function getGallery(): GalleryPhoto[] {
  return (galleryJson as GalleryPhoto[]).filter((p) => p.published).sort(bySort);
}

// ---------------------------------------------------------------------------
// Pomocné výběry nad katalogem
// ---------------------------------------------------------------------------

export function servicesIn(catalog: Catalog, categoryId: string, groupId?: string): Service[] {
  return catalog.services.filter(
    (s) => s.categoryId === categoryId && (groupId === undefined || s.groupId === groupId),
  );
}

export function groupsIn(catalog: Catalog, categoryId: string): ServiceGroup[] {
  return catalog.groups.filter((g) => g.categoryId === categoryId);
}

/** balíčky, ke kterým lze přidat doplňky (Interiér, Venek i vnitřek) */
export function packages(catalog: Catalog): Service[] {
  return catalog.services.filter((s) => s.rules.isPackage);
}

/** doplňky vyžadující balíček */
export function addons(catalog: Catalog): Service[] {
  return catalog.services.filter((s) => s.rules.requiresPackage);
}

/** „Jen s balíčkem Interiér nebo Venek i vnitřek“ */
export function requiresPackageText(catalog: Catalog): string {
  const names = packages(catalog).map((s) => s.name);
  const list = names.length > 1 ? `${names.slice(0, -1).join(', ')} nebo ${names.at(-1)}` : (names[0] ?? '');
  return `Jen s balíčkem ${list}`;
}

/** akční nabídka pro úvodní stránku */
export function promoService(catalog: Catalog): Service | undefined {
  return catalog.services.find((s) => s.promo);
}

export function photoSrcset(p: GalleryPhoto): string {
  return p.widths.map((w) => `${p.src}-${w}.webp ${w}w`).join(', ');
}

export function photoSrc(p: GalleryPhoto, minWidth = 0): string {
  const w = p.widths.find((x) => x >= minWidth) ?? p.widths.at(-1)!;
  return `${p.src}-${w}.webp`;
}
