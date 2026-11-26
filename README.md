# It's Time – web (itstime.cz)

Web detailingu It's Time (Brno-Chrlice). SvelteKit 2 + Svelte 5, staticky prerenderovaný, nasazený na Netlify.

## Vývoj

```sh
npm install
npm run dev      # vývojový server
npm run build    # produkční build do build/
npm run check    # typová kontrola
npm run lint
```

## Struktura

| Soubor | Obsah |
| --- | --- |
| `src/lib/data/services.ts` | **Ceník** (jediný zdroj cen) a pravidla kombinací služeb v objednávce |
| `src/lib/data/contact.ts` | Telefon, e-mail, adresa, IČO, otevírací doba, čísla, galerie |
| `src/lib/services/emailService.ts` | Odesílání formulářů (backend `hypextream.pythonanywhere.com/send-email`) |
| `src/lib/components/` | Hlavička, patička, SEO, mozaika, statistiky |
| `src/routes/` | Stránky: `/`, `/sluzby`, `/galerie`, `/kontakty`, `/objednavka` |
| `static/` | Fotky (`img/`), písma (`fonts/`), favicon |
| `_redirects` | Přesměrování starých adres (`/services`, `/gallery`, `/contacts`) |

## Úpravy

- **Změna ceny**: jen v `src/lib/data/services.ts` → projeví se v ceníku, na úvodní stránce i ve výpočtu objednávky.
- **Kontakty / otevírací doba**: `src/lib/data/contact.ts`.
- **Předvýběr služby v objednávce**: odkaz `/objednavka?sluzba=<id>` (id: `myti`, `int`, `vv`, `tep`, `imp`, `ozon`, `okna`, `zimni`, `jedno`, `kz`, `kd`, `poukaz`).
- Barvy: krémová `#F6F1E7`, tmavě modrá `#1B2A41`, zlatá `#B08D57`, modrá `#1F4E79`, červená `#C93A2B` (tokeny v `src/app.css`).

## Pravidla objednávky

- Interiér a Venek i vnitřek se vylučují.
- Detailní mytí s balíčkem Venek i vnitřek = upgrade za +999 Kč.
- Tepování, impregnace a ozón jen s Interiérem nebo Venek i vnitřek.
- Zimní balíček nejde s detailním mytím, Venek i vnitřek ani jinou péčí o lak.
- Keramika laku základní a dlouhodobá se vylučují.
