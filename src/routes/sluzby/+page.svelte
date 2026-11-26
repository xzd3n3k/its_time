<script lang="ts">
  import Seo from '$lib/components/Seo.svelte';
  import { contact } from '$lib/data/contact';
  import { kc, kcRange, price } from '$lib/data/services';

  const phone = contact.phoneShort.replace(/ /g, ' ');

  const addons = [
    { label: 'Tepování', price: `od ${kc(price.tepovaniMin)}` },
    { label: 'Impregnace interiéru', price: `od ${kc(price.impregnaceMin)}` },
    { label: 'Dezinfekce ozonem', price: kc(0) },
  ];

  const packages = [
    {
      id: 'myti',
      variant: 'red',
      ribbon: '★ Nejdůkladnější mytí u nás',
      title: 'Detailní mytí',
      lead: 'Naše nejpodrobnější mytí včetně chemické dekontaminace laku a kol',
      items: [
        'Předmytí aktivní pěnou',
        'Ruční mytí karoserie, podběhů a kol',
        'Mytí rukavicí 2×: pH neutrální a keramický šampon',
        'Chemická dekontaminace laku a kol (rez, asfalt, hmyz, brzdový prach)',
        'Šetrné sušení vozu, včetně mezidveřního prostoru',
        'Vyleštění oken exteriéru',
        'Impregnace pneumatik',
      ],
      addons: false,
      price: price.myti,
      button: 'btn-red',
    },
    {
      id: 'int',
      variant: 'plain',
      ribbon: '',
      title: 'Interiér',
      lead: 'Čistý a svěží vnitřek vozu',
      items: [
        'Kompletní vysátí vozu',
        'Čištění plastů, kůže, pedálů a kolejniček sedaček',
        'Vyfoukání interiéru stlačeným vzduchem',
        'Vyleštění oken, lesklých dekorů a displejů',
        'Závěrečné vysátí celého interiéru',
        'Provonění interiéru',
      ],
      addons: true,
      price: price.interier,
      button: 'btn-outline',
    },
    {
      id: 'vv',
      variant: 'blue',
      ribbon: 'Doporučujeme · mytí i interiér v jednom',
      title: 'Venek i vnitřek',
      lead: 'Základní mytí a interiér v jednom balíčku',
      items: [
        'Základní ruční mytí (aktivní pěna, karoserie, kola, sušení)',
        'Kompletní vysátí vozu',
        'Čištění plastů, kůže, pedálů a kolejniček sedaček',
        'Vyfoukání interiéru stlačeným vzduchem',
        'Vyleštění oken, lesklých dekorů a displejů',
        'Závěrečné vysátí celého interiéru',
        'Provonění interiéru',
      ],
      addons: true,
      price: price.venekVnitrek,
      button: 'btn-blue',
    },
  ] as const;

  const extras = [
    {
      title: 'Tepování',
      text: 'Hloubkové čištění sedadel a koberců. Vůz se předává pouze suchý, po kompletním vysušení.',
      sub: 'Cena podle stavu',
      price: kcRange(price.tepovaniMin, price.tepovaniMax),
    },
    {
      title: 'Impregnace interiéru',
      text: 'Ochrana kůže a interiérových plastů včetně palubní desky. Povrchy musí být předem vyčištěné.',
      sub: 'Cena podle rozsahu interiéru',
      price: kcRange(price.impregnaceMin, price.impregnaceMax),
    },
  ];

  const jump = [
    { href: '#myti', label: 'Mytí a interiér' },
    { href: '#okna', label: 'Okna' },
    { href: '#doplnky', label: 'Doplňkové služby' },
    { href: '#lak', label: 'Péče o lak' },
    { href: '#poukaz', label: 'Dárkový poukaz' },
  ];
</script>

<Seo
  title="Služby a ceník – It's Time"
  description="Ceník služeb It's Time Brno: detailní mytí, interiér, venek i vnitřek, keramická ochrana oken a laku, leštění."
/>

<div class="page" style="padding-bottom: 88px">
  <div class="container stack" style="gap: 48px">
    <header class="page-head">
      <h1>Naše služby</h1>
      <div class="bar"></div>
      <p>Profesionální detailingové služby přizpůsobené potřebám vašeho vozidla</p>
    </header>

    <!-- Tři jistoty -->
    <div class="promises">
      <div>
        <div class="promise-title">Cenu sdělíme předem</div>
        <div class="muted">I případný příplatek oznámíme předem.</div>
      </div>
      <div>
        <div class="promise-title">Záruka 12 měsíců</div>
        <div class="muted">Na keramickou ochranu oken KMKZ Window Coat.</div>
      </div>
      <div>
        <div class="promise-title">Původ produktů vždy uvedeme</div>
        <div class="muted">Používáme produkty z Japonska, Jižní Koreje (Gyeon) a Německa (Koch-Chemie).</div>
      </div>
    </div>

    <!-- Rychlá navigace -->
    <nav class="jump" aria-label="Přejít na sekci">
      <span class="jump-label">Přejít na:</span>
      {#each jump as j (j.href)}
        <a href={j.href}>{j.label}</a>
      {/each}
    </nav>

    <!-- Mytí a interiér -->
    <section id="myti">
      <h2 class="section-title">Mytí a interiér</h2>
      <div class="packages">
        {#each packages as p (p.id)}
          <article class="package {p.variant}">
            {#if p.ribbon}<div class="ribbon">{p.ribbon}</div>{/if}
            <div class="package-body">
              <h3>{p.title}</h3>
              <p class="muted">{p.lead}</p>
              <ul>
                {#each p.items as item (item)}<li>{item}</li>{/each}
              </ul>
            </div>
            {#if p.addons}
              <div class="addons">
                <div class="addons-title">Přidejte si k balíčku</div>
                {#each addons as a (a.label)}
                  <div class="addon"><span>{a.label}</span><span class="nowrap strong">{a.price}</span></div>
                {/each}
              </div>
            {/if}
            <div class="package-price">
              <span class="muted">Cena</span>
              <span class="price" style="font-size: 36px">{kc(p.price)}</span>
            </div>
            <div class="package-cta">
              <a href="/objednavka?sluzba={p.id}" class="btn btn-block {p.button}">Objednat</a>
            </div>
          </article>
        {/each}
      </div>
    </section>

    <!-- Naše specialita -->
    <section id="okna" class="special">
      <div class="special-text">
        <div class="special-kicker">Naše specialita · Keramická ochrana oken</div>
        <h2>Kamikaze Collection<br /><span>KMKZ Window Coat</span></h2>
        <p>Čistý výhled i v dešti. Voda z oken sama stéká a sklo se snadněji udržuje.</p>
        <ul>
          <li>Lepší výhled za deště</li>
          <li>Snadnější údržba skel</li>
        </ul>
        <div class="special-pill">Japonský produkt</div>
      </div>
      <div class="special-buy">
        <div class="special-warranty">Záruka 12 měsíců</div>
        <div class="special-price">{kc(price.okna)}</div>
        <a href="/objednavka?sluzba=okna" class="btn btn-block special-btn">Objednat</a>
      </div>
    </section>

    <!-- Doplňkové služby -->
    <section id="doplnky">
      <h2 class="section-title">Doplňkové služby</h2>
      <div class="card">
        {#each extras as e (e.title)}
          <div class="extra">
            <div class="extra-main">
              <div class="extra-head">
                <h3>{e.title}</h3>
                <span class="pill addon-pill">Doplněk</span>
              </div>
              <p class="muted">{e.text}</p>
            </div>
            <div class="extra-cond">
              <div class="strong-700">Jen s balíčkem Interiér nebo Venek i vnitřek</div>
              <div class="muted">{e.sub}</div>
            </div>
            <div class="price extra-price">{e.price}</div>
          </div>
        {/each}
      </div>
    </section>

    <!-- Péče o lak -->
    <section id="lak">
      <h2 class="section-title">Péče o lak</h2>
      <div class="stack" style="gap: 24px">
        <div class="card split">
          <div class="split-head">
            <h3>Leštění laku</h3>
            <p class="muted">Strojní leštění pro obnovu hloubky a lesku laku</p>
          </div>
          <div class="split-list">
            <div class="line">
              <div>
                <div class="line-title">
                  <span>Zimní balíček</span><span class="pill sale-pill">Akce</span>
                </div>
                <div class="muted">Detailní mytí, strojní vyhlazení laku a grafenový vosk (ochrana laku na 8–12 měsíců)</div>
              </div>
              <span class="price line-price">{kc(price.zimni)}</span>
            </div>
            <div class="line">
              <div>
                <div class="line-title"><span>Jednokrokové leštění</span></div>
                <div class="muted">Jednokrokové leštění celého vozu</div>
              </div>
              <span class="price line-price">{kc(price.jednokrokove)}</span>
            </div>
          </div>
        </div>

        <div class="card split">
          <div class="split-head">
            <h3>Keramická ochrana laku</h3>
            <p class="muted" style="margin-bottom: 14px">Dlouhodobá ochrana a lesk laku</p>
            <div class="origin">Původ produktu: <strong>Jižní Korea</strong></div>
          </div>
          <div class="split-list">
            <div class="line">
              <div>
                <div class="line-title"><span>Základní</span></div>
                <div class="muted">Ochrana na 1 rok, cca 10 000 km</div>
              </div>
              <span class="price line-price">{kc(price.keramikaZakladni)}</span>
            </div>
            <div class="line">
              <div>
                <div class="line-title"><span>Dlouhodobá</span></div>
                <div class="muted">Ochrana 2 – 3 roky, cca 50 000 km</div>
              </div>
              <span class="price line-price">{kc(price.keramikaDlouhodoba)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Dárkový poukaz -->
    <section id="poukaz">
      <h2 class="section-title">Dárkový poukaz</h2>
      <div class="card split">
        <div class="split-head">
          <h3>Darujte lesk</h3>
          <p class="muted">Dárek pro každého řidiče. Poukaz na jakoukoli službu vám doručíme až domů.</p>
        </div>
        <div class="split-list">
          <ul class="voucher-list">
            <li>Platnost 12 měsíců od vydání</li>
            <li>Na vybranou službu nebo na vámi zvolenou částku</li>
            <li>Doručení až domů</li>
          </ul>
          <a href="/objednavka?sluzba=poukaz" class="btn btn-red voucher-btn" style="--h: 56px; --px: 32px; --fs: 20px">Objednat poukaz</a>
        </div>
      </div>
    </section>

    <!-- Poznámka k příplatku -->
    <div class="surcharge">
      U vozidel kategorie SUV a MPV a u vozů s nadměrným znečištěním může být cena služby navýšena o příplatek. Jeho
      výši vám sdělíme vždy předem, před zahájením prací.
    </div>

    <!-- Závěrečná výzva -->
    <section class="cta">
      <h2>Nevíte, co vašemu autu vyhovuje?</h2>
      <p class="muted">Zavolejte nám. Poradíme s výběrem a domluvíme termín i cenu.</p>
      <a href="tel:{contact.phone}" class="btn btn-blue nowrap cta-btn" style="--h: 64px; --px: 36px; --fs: 26px">Zavolat: {phone}</a>
      <div class="muted">{contact.address}</div>
    </section>
  </div>
</div>

<style>
  .strong { font-weight: 600; }
  .strong-700 { font-weight: 700; }

  .promises { display: flex; flex-wrap: wrap; gap: 20px 32px; padding: 24px 0; border-top: 1px solid var(--line-2); border-bottom: 1px solid var(--line-2); }
  .promises > div { flex: 1 1 240px; min-width: 0; }
  .promise-title { font-family: var(--serif); font-size: 22px; font-weight: 700; }

  .jump { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
  .jump-label { font-weight: 700; margin-right: 4px; }
  .jump a { display: inline-flex; align-items: center; min-height: 48px; padding: 0 20px; background: #FFFFFF; border: 1px solid var(--line-2); border-radius: 6px; font-weight: 600; transition: border-color .15s, background-color .15s; }
  .jump a:hover { border-color: var(--blue); background: var(--cream); }

  /* Balíčky */
  .packages { display: flex; flex-wrap: wrap; gap: 24px; align-items: stretch; }
  .package { flex: 1 1 300px; min-width: 0; display: flex; flex-direction: column; background: #FFFFFF; border: 1px solid var(--line); border-radius: 6px; overflow: hidden; }
  .package.red { border: 3px solid var(--red); }
  .package.blue { border: 3px solid var(--blue); }
  .ribbon { color: #FFFFFF; padding: 8px 28px; font-size: 17px; font-weight: 700; }
  .red .ribbon { background: var(--red); }
  .blue .ribbon { background: var(--blue); }
  .package-body { flex: 1 1 auto; padding: 24px 28px; }
  .plain .package-body { padding-top: 28px; }
  .package h3 { margin: 0; font-size: 28px; }
  .package-body p { margin: 10px 0 18px; }
  .package ul { margin: 0; padding-left: 22px; }
  .package li { margin-bottom: 8px; }
  .package li:last-child { margin-bottom: 0; }
  .addons { background: var(--cream); border-top: 1px solid var(--line); padding: 18px 28px; display: flex; flex-direction: column; gap: 6px; }
  .addons-title { font-size: 15px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--blue); }
  .addon { display: flex; justify-content: space-between; gap: 12px; }
  .package-price { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; padding: 20px 28px; border-top: 1px solid var(--line); background: var(--sand); }
  .package-cta { padding: 20px 28px 28px; }

  /* Specialita */
  .special { background: var(--navy); color: var(--cream); border-radius: 6px; padding: 44px 40px; display: flex; flex-wrap: wrap; gap: 32px 48px; align-items: center; }
  .special-text { flex: 2 1 420px; min-width: 0; }
  .special-kicker { font-size: 15px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--gold-light); }
  .special h2 { margin: 12px 0 16px; font-size: 36px; line-height: 1.2; text-transform: uppercase; color: var(--cream); }
  .special h2 span { color: var(--gold-light); }
  .special p { margin: 0 0 20px; font-size: 21px; max-width: 34em; }
  .special ul { margin: 0 0 20px; padding-left: 22px; }
  .special li { margin-bottom: 6px; }
  .special-pill { display: inline-block; border: 1px solid var(--gold-light); border-radius: 999px; padding: 4px 16px; font-size: 16px; font-weight: 600; }
  .special-buy { flex: 1 1 240px; min-width: 0; text-align: center; background: rgba(246, 241, 231, 0.08); border: 1px solid rgba(233, 216, 180, 0.5); border-radius: 6px; padding: 32px 24px; }
  .special-warranty { font-size: 19px; margin-bottom: 6px; }
  .special-price { white-space: nowrap; font-family: var(--serif); font-size: 44px; line-height: 1.1; font-weight: 700; color: var(--gold-light); margin-bottom: 20px; }
  .special-btn { background: var(--gold-light); color: var(--navy); }
  .special-btn:hover { background: #F3E7CB; color: var(--navy); }

  /* Doplňky */
  .extra { display: flex; flex-wrap: wrap; gap: 12px 32px; align-items: center; padding: 26px 28px; }
  .extra + .extra { border-top: 1px solid var(--line-3); }
  .extra-main { flex: 2 1 320px; min-width: 0; }
  .extra-head { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; }
  .extra h3 { margin: 0; font-size: 26px; }
  .extra p { margin: 6px 0 0; }
  .addon-pill { background: var(--gold-light); color: var(--navy); }
  .extra-cond { flex: 1 1 240px; min-width: 0; }
  .extra-price { flex: 0 0 auto; min-width: 170px; text-align: right; font-size: 28px; }

  /* Péče o lak, poukaz */
  .split { display: flex; flex-wrap: wrap; gap: 20px 40px; align-items: center; padding: 28px; }
  .split-head { flex: 1 1 320px; min-width: 0; }
  .split-head h3 { margin: 0; font-size: 28px; }
  .split-head p { margin: 8px 0 0; }
  .split-list { flex: 1 1 360px; min-width: 0; }
  .line { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; padding-bottom: 16px; }
  .line > div { min-width: 0; }
  .line + .line { padding: 16px 0 0; border-top: 1px dotted var(--dots); }
  .line-title { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; font-weight: 700; font-size: 20px; }
  .sale-pill { background: #8A1F2B; color: #FFFFFF; }
  .line-price { font-size: 28px; }
  .origin { display: inline-block; border: 1px solid var(--line-2); border-radius: 999px; padding: 4px 16px; font-size: 16px; }
  .voucher-list { margin: 0; padding-left: 22px; }
  .voucher-list li { margin-bottom: 8px; }
  .voucher-list li:last-child { margin-bottom: 0; }
  .voucher-btn { margin-top: 18px; }

  .surcharge { background: var(--sand-2); border-radius: 6px; padding: 22px 28px; text-align: center; font-size: 18px; }

  .cta { background: #FFFFFF; border: 2px solid var(--gold); border-radius: 6px; padding: 40px 32px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 14px; }
  .cta h2 { margin: 0; font-size: 34px; }
  .cta p { margin: 0; font-size: 20px; max-width: 34em; }
  .cta-btn { margin-top: 8px; }

  @media (max-width: 760px) {
    .extra-price { text-align: left; min-width: 0; }
  }
  /* cena vpravo u názvu, popis pod nimi přes celou šířku */
  @media (max-width: 600px) {
    .line { display: grid; grid-template-columns: 1fr auto; column-gap: 12px; row-gap: 2px; }
    .line > div { display: contents; }
    .line-title { grid-column: 1; grid-row: 1; }
    .line-price { grid-column: 2; grid-row: 1; }
    .line .muted { grid-column: 1 / -1; grid-row: 2; }
  }
  @media (max-width: 520px) {
    .jump-label { width: 100%; }
    .jump a { flex: 1 1 auto; justify-content: center; padding: 0 14px; }
    .ribbon, .package-body, .addons, .package-price { padding-left: 18px; padding-right: 18px; }
    .package-cta { padding: 18px 18px 22px; }
    .special { padding: 28px 18px; }
    .special h2 { font-size: 26px; }
    .special p { font-size: 19px; }
    .special-price { font-size: 38px; }
    .extra { padding: 22px 18px; }
    .split { padding: 22px 18px; }
    .line-price, .extra-price { font-size: 24px; }
    .voucher-btn { width: 100%; }
    .surcharge { padding: 18px; font-size: 17px; }
    .cta { padding: 28px 18px; }
    .cta h2 { font-size: 26px; }
    .cta-btn { width: 100%; --fs: 22px !important; --px: 16px !important; }
  }
</style>
