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

## Obsah a admin panel

Obsah spravuje **admin panel** (repo `its_time_shop`, Vercel) a ukládá ho do Supabase.
Web si data stáhne **při buildu** v serverových `load` funkcích (`src/lib/server/content.ts`) –
výsledek je dál statický a rychlý. Tlačítko „Publikovat na web“ v adminu spustí nový build přes Netlify build hook.

Proměnné na Netlify: `SUPABASE_URL`, `SUPABASE_ANON_KEY` (jen čtení). Když nejsou nastavené
(lokální vývoj, testy), použije se obsah z JSON souborů níže. Pokud databáze při buildu neodpoví,
build selže a na webu zůstane poslední funkční verze.

## Obsah a data

Výchozí obsah (záloha a zdroj pro `seed.sql` adminu):

| Soubor | Obsah |
| --- | --- |
| `src/lib/content/types.ts` | Datový model – odpovídá budoucím tabulkám (site, services, categories, gallery…) |
| `src/lib/content/data/site.json` | Firma, kontakty, otevírací doba, čísla, „tři jistoty“, výběr fotek na úvod |
| `src/lib/content/data/catalog.json` | Kategorie, podskupiny a **služby** (ceny, popisy, štítky, pravidla kombinací) |
| `src/lib/content/data/gallery.json` | Fotky galerie (titulek, alt, rozlišení, publikováno, pořadí) |
| `src/lib/server/content.ts` | Načtení obsahu pro stránky (databáze, nebo JSON jako záloha) |
| `src/lib/content/index.ts` | Sdílené výběry nad daty a výchozí obsah z JSON |
| `src/lib/order.ts` | Logika objednávky nad katalogem (testy v `order.test.ts`) |
| `src/lib/format.ts` | Formátování cen a telefonu |

Stránky data dostávají přes `load()` v `+layout.server.ts` / `+page.server.ts`.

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
