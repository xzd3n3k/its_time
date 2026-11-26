<script lang="ts">
  import { contact } from '$lib/data/contact';

  /** kompaktní patička (stránka Kontakty – údaje i otevírací doba jsou přímo na stránce) */
  let { compact = false }: { compact?: boolean } = $props();
</script>

{#if compact}
  <footer class="footer compact">
    <div class="inner">
      <img src="/img/logo.png" alt="It's Time" width="104" height="72" class="logo-sm" />
      <p class="muted">Detailingová služba v Brně-Chrlicích.</p>
      <a href="/objednavka" class="btn btn-red" style="--px: 26px">Objednat nyní</a>
    </div>
  </footer>
{:else}
  <footer class="footer">
    <div class="inner">
      <div class="col">
        <img src="/img/logo.png" alt="It's Time" width="122" height="84" class="logo" />
        <p class="muted">Detailingová služba v Brně-Chrlicích.</p>
      </div>
      <div class="col">
        <h2>Kontakt</h2>
        <div class="row"><a href="tel:{contact.phone}" class="strong">{contact.phoneFull}</a></div>
        <div class="row"><a href="mailto:{contact.email}">{contact.email}</a></div>
        <div class="row"><a href={contact.mapUrl} target="_blank" rel="noopener">{contact.address}</a></div>
        <div class="row muted">IČO {contact.ico}</div>
      </div>
      <div class="col">
        <h2>Otevírací doba</h2>
        {#each contact.hours as h (h.days)}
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
  .row a:hover { color: var(--blue); }
  .strong { font-weight: 600; }
  .hours { display: flex; justify-content: space-between; gap: 12px; white-space: nowrap; }

  .compact { padding: 40px 24px; }
  .compact .inner { align-items: center; justify-content: space-between; gap: 20px 32px; }
  .logo-sm { display: block; height: 72px; width: auto; }

  @media (max-width: 520px) {
    .footer { padding: 40px 16px; }
    .compact .inner { flex-direction: column; text-align: center; }
  }
</style>
