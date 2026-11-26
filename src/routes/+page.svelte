<script lang="ts">
  import Seo from '$lib/components/Seo.svelte';
  import Stats from '$lib/components/Stats.svelte';
  import HexMosaic from '$lib/components/HexMosaic.svelte';
  import { contact } from '$lib/data/contact';
  import { kc, price } from '$lib/data/services';

  const phone = contact.phoneShort.replace(/ /g, ' ');

  const offers = [
    {
      title: 'Mytí a interiér',
      text: 'Detailní mytí, čistý interiér nebo obojí v jednom balíčku.',
      from: true,
      price: price.myti,
      href: '/sluzby#myti',
    },
    {
      title: 'Keramická ochrana oken',
      text: 'Čistý výhled i v dešti. Voda z oken sama stéká. Záruka 12 měsíců.',
      from: false,
      price: price.okna,
      href: '/sluzby#okna',
    },
    {
      title: 'Péče o lak',
      text: 'Leštění, zimní balíček a keramická ochrana laku.',
      from: true,
      price: price.zimni,
      href: '/sluzby#lak',
    },
  ];

  const work = [
    { src: '/img/audi-a7.png', alt: 'Červené Audi po detailingu v naší dílně' },
    { src: '/img/bmw-bile.png', alt: 'Bílé BMW po detailingu v naší dílně' },
    { src: '/img/porsche-cerne.png', alt: 'Černé Porsche po detailingu v naší dílně' },
  ];
</script>

<Seo
  title="It's Time – detailing Brno"
  description="It's Time – detailing aut v Brně-Chrlicích. Ruční mytí, čištění interiéru, keramická ochrana laku a oken. Cenu i termín domluvíme předem."
/>

<!-- Úvod -->
<section class="hero">
  <div class="container hero-inner">
    <div class="hero-text">
      <div class="eyebrow"><span class="dash"></span>Detailing Brno-Chrlice</div>
      <h1>Je čas vrátit vašemu autu jeho krásu.</h1>
      <p class="lead">Od důkladného mytí až po finální lesk. Cenu i termín domluvíme předem.</p>
      <div class="actions">
        <a href="/objednavka" class="btn btn-red btn-shadow" style="--h: 64px; --px: 36px; --fs: 22px">Domluvit si termín</a>
        <a href="tel:{contact.phone}" class="btn btn-outline-navy nowrap" style="--h: 64px; --px: 28px; --fs: 22px">{phone}</a>
      </div>
      <ul class="checks">
        <li>✓ 360+ zakázek</li>
        <li>✓ 10+ let zkušeností</li>
        <li>✓ Záruka na keramiku</li>
      </ul>
    </div>
    <div class="hero-visual">
      <HexMosaic />
    </div>
  </div>
</section>

<div class="page">
  <div class="container stack" style="gap: 64px">
    <!-- Akce: sezónní balíček -->
    <section class="promo" aria-labelledby="akce">
      <div class="promo-text">
        <span class="pill promo-pill">Akce</span>
        <h2 id="akce">Zimní balíček</h2>
        <p>Detailní mytí, vyhlazení laku a grafenový vosk.</p>
      </div>
      <div class="promo-buy">
        <div class="promo-price">{kc(price.zimni)}</div>
        <a href="/objednavka?sluzba=zimni" class="btn btn-red btn-shadow nowrap" style="--h: 60px; --px: 28px; --fs: 21px">Domluvit termín</a>
      </div>
    </section>

    <Stats />

    <!-- Co děláme -->
    <section>
      <h2 class="section-title">Co pro vaše auto děláme</h2>
      <div class="offers">
        {#each offers as o (o.title)}
          <div class="card offer">
            <h3>{o.title}</h3>
            <p class="muted">{o.text}</p>
            <div class="offer-foot">
              <div class="muted">{o.from ? 'Cena od' : 'Cena'}</div>
              <div class="price offer-price">{kc(o.price)}</div>
              <a href={o.href} class="btn btn-outline btn-block">Zobrazit ceník</a>
            </div>
          </div>
        {/each}
      </div>
    </section>

    <!-- Dárkový poukaz -->
    <section class="voucher">
      <div class="voucher-text">
        <div class="kicker">Dárkový poukaz</div>
        <h2>Hledáte dárek pro řidiče? Darujte lesk.</h2>
        <p>Poukaz na jakoukoli službu doručíme až domů. Platnost 12 měsíců od vydání.</p>
      </div>
      <a href="/objednavka?sluzba=poukaz" class="btn btn-red btn-shadow nowrap" style="--h: 60px; --px: 32px; --fs: 21px">Objednat poukaz</a>
    </section>

    <!-- Naše práce -->
    <section>
      <h2 class="section-title">Naše práce</h2>
      <div class="work">
        {#each work as w (w.src)}
          <img src={w.src} alt={w.alt} width="310" height="310" loading="lazy" decoding="async" />
        {/each}
      </div>
      <div class="work-more">
        <a href="/galerie" class="btn btn-outline" style="--px: 32px">Zobrazit všechny realizace</a>
      </div>
    </section>

    <!-- Závěrečná výzva -->
    <section class="cta">
      <h2>Domluvte si termín</h2>
      <p class="muted">Poradíme s výběrem a domluvíme termín i cenu předem.</p>
      <div class="cta-actions">
        <a href="/objednavka" class="btn btn-red btn-shadow" style="--h: 60px; --px: 36px; --fs: 22px">Domluvit si termín</a>
      </div>
      <div class="muted">{contact.address}</div>
    </section>
  </div>
</div>

<style>
  /* Úvod */
  .hero { background: var(--cream); padding: 56px 24px 64px; border-bottom: 3px solid var(--navy); }
  .hero-inner { display: flex; flex-wrap: wrap; align-items: center; gap: 40px 48px; }
  .hero-text { flex: 1 1 440px; min-width: 0; display: flex; flex-direction: column; gap: 22px; align-items: flex-start; }
  .eyebrow { display: inline-flex; align-items: center; gap: 10px; font-weight: 700; color: var(--muted); }
  .dash { width: 36px; height: 3px; background: var(--red); }
  h1 { margin: 0; font-size: 44px; line-height: 1.2; font-weight: 900; }
  .lead { margin: 0; font-size: 21px; color: var(--muted); max-width: 28em; }
  .actions { display: flex; flex-wrap: wrap; gap: 14px 16px; margin-top: 6px; }
  .checks { display: flex; flex-wrap: wrap; gap: 8px 24px; margin: 4px 0 0; padding: 0; list-style: none; color: var(--muted); font-weight: 600; }
  .hero-visual { flex: 1 1 460px; min-width: 0; display: flex; justify-content: center; }

  /* Akce */
  .promo { display: flex; flex-wrap: wrap; align-items: center; gap: 20px 40px; background: #FFFFFF; border: 3px solid var(--red); border-radius: 6px; overflow: hidden; }
  .promo-text { flex: 1 1 360px; min-width: 0; padding: 32px 36px; display: flex; flex-direction: column; gap: 12px; align-items: flex-start; }
  .promo-pill { background: var(--red); color: #FFFFFF; font-size: 17px; padding: 4px 16px; }
  .promo h2 { margin: 0; font-size: 34px; line-height: 1.25; font-weight: 900; }
  .promo p { margin: 0; font-size: 21px; color: var(--muted); }
  .promo-buy { flex: 0 1 340px; min-width: 0; padding: 24px 36px; display: flex; flex-direction: column; gap: 14px; align-items: flex-start; }
  .promo-price { white-space: nowrap; font-family: var(--serif); font-size: 52px; line-height: 1.1; font-weight: 900; color: var(--red); }

  /* Nabídka */
  .offers { display: flex; flex-wrap: wrap; gap: 24px; align-items: stretch; }
  .offer { flex: 1 1 300px; min-width: 0; display: flex; flex-direction: column; padding: 28px; }
  .offer h3 { margin: 0; font-size: 28px; }
  .offer p { margin: 10px 0 18px; }
  .offer-foot { margin-top: auto; }
  .offer-price { font-size: 36px; margin-bottom: 18px; }

  /* Poukaz */
  .voucher { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px 32px; background: var(--sand); border: 2px solid var(--gold); border-radius: 6px; padding: 32px 36px; }
  .voucher-text { flex: 1 1 340px; min-width: 0; }
  .kicker { font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--red-dark); font-size: 15px; }
  .voucher h2 { margin: 6px 0 8px; font-size: 30px; line-height: 1.25; }
  .voucher p { margin: 0; font-size: 20px; color: var(--muted); }

  /* Práce */
  .work { display: flex; flex-wrap: wrap; gap: 20px; }
  .work img { flex: 1 1 200px; min-width: 0; width: 100%; height: auto; aspect-ratio: 1 / 1; object-fit: cover; border-radius: 6px; display: block; }
  .work-more { margin-top: 24px; text-align: center; }

  /* Výzva */
  .cta { background: #FFFFFF; border: 2px solid var(--gold); border-radius: 6px; padding: 40px 32px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 14px; }
  .cta h2 { margin: 0; font-size: 34px; }
  .cta p { margin: 0; font-size: 20px; max-width: 34em; }
  .cta-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; margin-top: 8px; }

  /* Akce: po zalomení ceny pod text bez dvojité mezery */
  @media (max-width: 800px) {
    .promo { gap: 16px; }
    .promo-text { padding-bottom: 0; }
    .promo-buy { padding-top: 0; flex-basis: 100%; }
  }
  @media (max-width: 520px) {
    .hero { padding: 40px 16px 48px; }
    h1 { font-size: 31px; }
    .lead { font-size: 19px; }
    .actions, .actions .btn { width: 100%; }
    .promo-text { padding: 24px 20px 0; }
    .promo-buy { padding: 0 20px 24px; }
    .promo h2, .voucher h2, .cta h2 { font-size: 26px; }
    .promo-price { font-size: 42px; }
    .offer { padding: 22px 18px; }
    .voucher { padding: 24px 20px; }
    .voucher .btn { width: 100%; }
    .cta { padding: 28px 18px; }
    .cta-actions, .cta-actions .btn { width: 100%; }
  }
</style>
