<script lang="ts">
  import Seo from '$lib/components/Seo.svelte';
  import { addons, groupsIn, requiresPackageText, servicesIn, type Service } from '$lib/content';
  import { phoneLocal, priceFrom, priceRange } from '$lib/format';

  let { data } = $props();
  const { site, catalog } = $derived(data);

  const pricing = (categoryId: string, groupId?: string) =>
    servicesIn(catalog, categoryId, groupId).filter((s) => s.showInPricing);

  const packageAddons = $derived(addons(catalog));
  const needsPackage = $derived(requiresPackageText(catalog));

  const buttonClass = (s: Service) =>
    s.ribbon?.tone === 'red' ? 'btn-red' : s.ribbon?.tone === 'blue' ? 'btn-blue' : 'btn-outline';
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
      {#each site.promises as p (p.id)}
        <div>
          <div class="promise-title">{p.title}</div>
          <div class="muted">{p.text}</div>
        </div>
      {/each}
    </div>

    <!-- Rychlá navigace -->
    <nav class="jump" aria-label="Přejít na sekci">
      <span class="jump-label">Přejít na:</span>
      {#each catalog.categories as c (c.id)}
        {#if pricing(c.id).length}<a href="#{c.id}">{c.navLabel}</a>{/if}
      {/each}
    </nav>

    {#each catalog.categories as category (category.id)}
      {@const items = pricing(category.id)}
      {#if items.length}
        {#if category.layout === 'packages'}
          <section id={category.id}>
            <h2 class="section-title">{category.name}</h2>
            <div class="packages">
              {#each items as s (s.id)}
                <article class="package {s.ribbon?.tone ?? 'plain'}">
                  {#if s.ribbon}<div class="ribbon">{s.ribbon.text}</div>{/if}
                  <div class="package-body">
                    <h3>{s.name}</h3>
                    <p class="muted">{s.description}</p>
                    {#if s.features.length}
                      <ul>
                        {#each s.features as f, i (i)}<li>{f}</li>{/each}
                      </ul>
                    {/if}
                  </div>
                  {#if s.rules.isPackage && packageAddons.length}
                    <div class="addons">
                      <div class="addons-title">Přidejte si k balíčku</div>
                      {#each packageAddons as a (a.id)}
                        <div class="addon"><span>{a.name}</span><span class="nowrap strong">{priceFrom(a.price)}</span></div>
                      {/each}
                    </div>
                  {/if}
                  <div class="package-price">
                    <span class="muted">Cena</span>
                    <span class="price" style="font-size: 36px">{priceRange(s.price)}</span>
                  </div>
                  <div class="package-cta">
                    <a href="/objednavka?sluzba={s.id}" class="btn btn-block {buttonClass(s)}">Objednat</a>
                  </div>
                </article>
              {/each}
            </div>
          </section>
        {:else if category.layout === 'feature'}
          {#each items as s (s.id)}
            <section id={category.id} class="special">
              <div class="special-text">
                <div class="special-kicker">{s.feature?.kicker ?? category.name}</div>
                <h2>{s.name}{#if s.feature?.subtitle}<br /><span>{s.feature.subtitle}</span>{/if}</h2>
                <p>{s.description}</p>
                {#if s.features.length}
                  <ul>
                    {#each s.features as f, i (i)}<li>{f}</li>{/each}
                  </ul>
                {/if}
                {#if s.feature?.originBadge}<div class="special-pill">{s.feature.originBadge}</div>{/if}
              </div>
              <div class="special-buy">
                {#if s.feature?.warranty}<div class="special-warranty">{s.feature.warranty}</div>{/if}
                <div class="special-price">{priceRange(s.price)}</div>
                <a href="/objednavka?sluzba={s.id}" class="btn btn-block special-btn">Objednat</a>
              </div>
            </section>
          {/each}
        {:else if category.layout === 'addons'}
          <section id={category.id}>
            <h2 class="section-title">{category.name}</h2>
            <div class="card">
              {#each items as s (s.id)}
                <div class="extra">
                  <div class="extra-main">
                    <div class="extra-head">
                      <h3>{s.name}</h3>
                      {#if s.badge}<span class="pill addon-pill">{s.badge}</span>{/if}
                    </div>
                    <p class="muted">{s.description}</p>
                  </div>
                  <div class="extra-cond">
                    {#if s.rules.requiresPackage}<div class="strong-700">{needsPackage}</div>{/if}
                    {#if s.price.note}<div class="muted">{s.price.note}</div>{/if}
                  </div>
                  <div class="price extra-price">{priceRange(s.price)}</div>
                </div>
              {/each}
            </div>
          </section>
        {:else if category.layout === 'groups'}
          <section id={category.id}>
            <h2 class="section-title">{category.name}</h2>
            <div class="stack" style="gap: 24px">
              {#each groupsIn(catalog, category.id) as g (g.id)}
                {@const lines = pricing(category.id, g.id)}
                {#if lines.length}
                  <div class="card split">
                    <div class="split-head">
                      <h3>{g.title}</h3>
                      <p class="muted" style:margin-bottom={g.originBadge ? '14px' : null}>{g.description}</p>
                      {#if g.originBadge}<div class="origin">Původ produktu: <strong>{g.originBadge}</strong></div>{/if}
                    </div>
                    <div class="split-list">
                      {#each lines as s (s.id)}
                        <div class="line">
                          <div>
                            <div class="line-title">
                              <span>{s.name}</span>{#if s.badge}<span class="pill sale-pill">{s.badge}</span>{/if}
                            </div>
                            <div class="muted">{s.description}</div>
                          </div>
                          <span class="price line-price">{priceRange(s.price)}</span>
                        </div>
                      {/each}
                    </div>
                  </div>
                {/if}
              {/each}
            </div>
          </section>
        {:else if category.layout === 'voucher'}
          <section id={category.id}>
            <h2 class="section-title">{category.name}</h2>
            {#each items as s (s.id)}
              <div class="card split">
                <div class="split-head">
                  <h3>{s.pricingTitle ?? s.name}</h3>
                  <p class="muted">{s.description}</p>
                </div>
                <div class="split-list">
                  {#if s.features.length}
                    <ul class="voucher-list">
                      {#each s.features as f, i (i)}<li>{f}</li>{/each}
                    </ul>
                  {/if}
                  <a href="/objednavka?sluzba={s.id}" class="btn btn-red voucher-btn" style="--h: 56px; --px: 32px; --fs: 20px">Objednat poukaz</a>
                </div>
              </div>
            {/each}
          </section>
        {/if}
      {/if}
    {/each}

    <!-- Poznámka k příplatku -->
    <div class="surcharge">{site.surchargeNote}</div>

    <!-- Závěrečná výzva -->
    <section class="cta">
      <h2>Nevíte, co vašemu autu vyhovuje?</h2>
      <p class="muted">Zavolejte nám. Poradíme s výběrem a domluvíme termín i cenu.</p>
      <a href="tel:{site.phone}" class="btn btn-blue nowrap cta-btn" style="--h: 64px; --px: 36px; --fs: 26px">Zavolat: {phoneLocal(site.phone)}</a>
      <div class="muted">{site.address}</div>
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
  .jump a { display: inline-flex; align-items: center; min-height: 48px; padding: 0 20px; background: var(--surface); border: 1px solid var(--line-2); border-radius: 6px; font-weight: 600; transition: border-color .15s, background-color .15s; }
  .jump a:hover { border-color: var(--accent); background: var(--bg); }

  /* Balíčky */
  .packages { display: flex; flex-wrap: wrap; gap: 24px; align-items: stretch; }
  .package { flex: 1 1 300px; min-width: 0; display: flex; flex-direction: column; background: var(--surface); border: 1px solid var(--line); border-radius: 6px; overflow: hidden; }
  .package.red { border: 3px solid var(--red); }
  .package.blue { border: 3px solid var(--blue); }
  .ribbon { color: var(--white); padding: 8px 28px; font-size: 17px; font-weight: 700; }
  .red .ribbon { background: var(--red); }
  .blue .ribbon { background: var(--blue); }
  .package-body { flex: 1 1 auto; padding: 24px 28px; }
  .plain .package-body { padding-top: 28px; }
  .package h3 { margin: 0; font-size: 28px; }
  .package-body p { margin: 10px 0 18px; }
  .package ul { margin: 0; padding-left: 22px; }
  .package li { margin-bottom: 8px; }
  .package li:last-child { margin-bottom: 0; }
  .addons { background: var(--bg); border-top: 1px solid var(--line); padding: 18px 28px; display: flex; flex-direction: column; gap: 6px; }
  .addons-title { font-size: 15px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent); }
  .addon { display: flex; justify-content: space-between; gap: 12px; }
  .package-price { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; padding: 20px 28px; border-top: 1px solid var(--line); background: var(--sand); }
  .package-cta { padding: 20px 28px 28px; }

  /* Specialita */
  .special { background: var(--navy-bg); color: var(--cream); border-radius: 6px; padding: 44px 40px; display: flex; flex-wrap: wrap; gap: 32px 48px; align-items: center; }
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
  .special-btn { background: var(--gold-light); color: var(--ink); }
  .special-btn:hover { background: #F3E7CB; color: var(--ink); }

  /* Doplňky */
  .extra { display: flex; flex-wrap: wrap; gap: 12px 32px; align-items: center; padding: 26px 28px; }
  .extra + .extra { border-top: 1px solid var(--line-3); }
  .extra-main { flex: 2 1 320px; min-width: 0; }
  .extra-head { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; }
  .extra h3 { margin: 0; font-size: 26px; }
  .extra p { margin: 6px 0 0; }
  .addon-pill { background: var(--gold-light); color: var(--ink); }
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
  .sale-pill { background: #8A1F2B; color: var(--white); }
  .line-price { font-size: 28px; }
  .origin { display: inline-block; border: 1px solid var(--line-2); border-radius: 999px; padding: 4px 16px; font-size: 16px; }
  .voucher-list { margin: 0; padding-left: 22px; }
  .voucher-list li { margin-bottom: 8px; }
  .voucher-list li:last-child { margin-bottom: 0; }
  .voucher-btn { margin-top: 18px; }

  .surcharge { background: var(--sand-2); border-radius: 6px; padding: 22px 28px; text-align: center; font-size: 18px; }

  .cta { background: var(--surface); border: 2px solid var(--gold); border-radius: 6px; padding: 40px 32px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 14px; }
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
