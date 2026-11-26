# It's Time – web (itstime.cz)

Web detailingu It's Time (Brno-Chrlice). SvelteKit 2 + Svelte 5, staticky prerenderovaný, nasazený na Netlify.

## Vývoj

```sh
npm install
npm run dev      # vývojový server
npm run build    # produkční build do build/
npm run check    # typová kontrola
npm run lint
npm test         # testy pravidel objednávky
```

## Obsah a data

Veškerý obsah (kontakty, otevírací doba, čísla, ceník, pravidla objednávky, galerie) je oddělený od šablon
a připravený na přechod do databáze + admin panelu:

| Soubor | Obsah |
| --- | --- |
| `src/lib/content/types.ts` | Datový model – odpovídá budoucím tabulkám (site, services, categories, gallery…) |
| `src/lib/content/data/site.json` | Firma, kontakty, otevírací doba, čísla, „tři jistoty“, výběr fotek na úvod |
| `src/lib/content/data/catalog.json` | Kategorie, podskupiny a **služby** (ceny, popisy, štítky, pravidla kombinací) |
| `src/lib/content/data/gallery.json` | Fotky galerie (titulek, alt, rozlišení, publikováno, pořadí) |
| `src/lib/content/index.ts` | **Jediný přístupový bod** k datům (`getSite`, `getCatalog`, `getGallery`). Při napojení DB stačí přepsat tento soubor. |
| `src/lib/order.ts` | Logika objednávky nad katalogem (testy v `order.test.ts`) |
| `src/lib/format.ts` | Formátování cen a telefonu |

Stránky data dostávají přes `load()` v `+layout.ts` / `+page.ts`.

### Úpravy

- **Cena / popis služby**: `catalog.json` → projeví se v ceníku, na úvodní stránce i v objednávce.
- **Nová služba**: přidat do `services` s `categoryId` (a `groupId` u Péče o lak), pořadí přes `sortOrder`.
- **Akce na úvodu**: služba s vyplněným `promo`.
- **Pravidla objednávky** (`rules`): `excludes` (vzájemně se vylučují), `blockedBy` (nelze s…), `requiresPackage` (doplněk), `isPackage` (balíček pro doplňky), `upgrade` (příplatková varianta).
- **Předvýběr v objednávce**: `/objednavka?sluzba=<id služby>`.
- **Fotky**: WebP ve variantách `static/img/gallery/<id>-<šířka>.webp` (480 / 960 / 1600 px) + záznam v `gallery.json`.

## Ostatní

| Soubor | Obsah |
| --- | --- |
| `src/lib/components/` | Hlavička, patička, SEO, mozaika, animované statistiky, responzivní fotka |
| `src/lib/services/emailService.ts` | Odesílání formulářů (backend `hypextream.pythonanywhere.com/send-email`) |
| `_redirects` | Přesměrování starých adres (`/services`, `/gallery`, `/contacts`) |

## Pravidla objednávky

- Interiér a Venek i vnitřek se vylučují.
- Detailní mytí s balíčkem Venek i vnitřek = upgrade za +999 Kč.
- Tepování, impregnace a ozón jen s Interiérem nebo Venek i vnitřek.
- Zimní balíček nejde s detailním mytím, Venek i vnitřek ani jinou péčí o lak.
- Keramika laku základní a dlouhodobá se vylučují.
