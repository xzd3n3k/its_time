<script lang="ts">
  import type { Site } from '$lib/content';
  import { phoneIntl } from '$lib/format';

  /** compact: kompaktní patička (stránka Kontakty – údaje i otevírací doba jsou přímo na stránce) */
  let { site, compact = false }: { site: Site; compact?: boolean } = $props();
</script>

{#if compact}
  <footer class="footer compact">
    <div class="inner">
      <img src="/img/logo.png" alt="It's Time" width="104" height="72" class="logo-sm logo-on-light" />
      <img src="/img/logo-svetle.png" alt="It's Time" width="104" height="72" class="logo-sm logo-on-dark" />
      <p class="muted">{site.tagline}</p>
      <a href="/objednavka" class="btn btn-red" style="--px: 26px">Objednat nyní</a>
    </div>
  </footer>
{:else}
  <footer class="footer">
    <div class="inner">
      <div class="col">
        <img src="/img/logo.png" alt="It's Time" width="122" height="84" class="logo logo-on-light" />
        <img src="/img/logo-svetle.png" alt="It's Time" width="122" height="84" class="logo logo-on-dark" />
        <p class="muted">{site.tagline}</p>
      </div>
      <div class="col">
        <h2>Kontakt</h2>
        <div class="row"><a href="tel:{site.phone}" class="strong">{phoneIntl(site.phone)}</a></div>
        <div class="row"><a href="mailto:{site.email}">{site.email}</a></div>
        <div class="row"><a href={site.mapUrl} target="_blank" rel="noopener">{site.address}</a></div>
        <div class="row muted">IČO {site.ico}</div>
      </div>
      <div class="col">
        <h2>Otevírací doba</h2>
        {#each site.hours as h (h.id)}
          <div class="row hours"><span>{h.days}</span><span>{h.time}</span></div>
        {/each}
      </div>
    </div>
  </footer>
{/if}

<style>
  .footer {
    background: var(--sand);
    color: var(--navy);
    border-top: 4px solid var(--red);
    padding: 48px 24px;
  }
  .inner {
    max-width: 1080px;
    margin: 0 auto;
    display: flex;
    flex-wrap: wrap;
    gap: 32px 56px;
  }
  .col { flex: 1 1 240px; min-width: 0; }
  .logo { display: block; height: 84px; width: auto; margin-bottom: 12px; }
  p { margin: 0; }
  h2 { margin: 0 0 12px; font-size: 22px; }
  .row { padding: 3px 0; }
  .row a { color: var(--navy); text-decoration: underline; }
  .row a:hover { color: var(--accent); }
  .strong { font-weight: 600; }
  .hours { display: flex; justify-content: space-between; gap: 12px; white-space: nowrap; }

  .compact { padding: 40px 24px; }
  .compact .inner { align-items: center; justify-content: space-between; gap: 20px 32px; }
  .logo-sm { display: block; height: 72px; width: auto; }

  /* místo pro plovoucí přepínač tématu vpravo dole, když obsah sahá k okraji */
  @media (max-width: 1240px) {
    .footer, .compact { padding-bottom: 92px; }
  }
  @media (max-width: 520px) {
    .footer { padding: 40px 16px 84px; }
    .compact .inner { flex-direction: column; text-align: center; }
  }
</style>
