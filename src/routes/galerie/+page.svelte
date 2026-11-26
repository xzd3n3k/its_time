<script lang="ts">
  import Seo from '$lib/components/Seo.svelte';
  import Stats from '$lib/components/Stats.svelte';
  import { contact, gallery } from '$lib/data/contact';

  const phone = contact.phoneShort.replace(/ /g, ' ');

  let dialog: HTMLDialogElement | undefined = $state();
  let current = $state(0);

  function open(i: number) {
    current = i;
    dialog?.showModal();
  }
  function step(d: number) {
    current = (current + d + gallery.length) % gallery.length;
  }
  function onKey(e: KeyboardEvent) {
    if (!dialog?.open) return;
    if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'ArrowLeft') step(-1);
  }
  function onBackdrop(e: MouseEvent) {
    if (e.target === dialog) dialog?.close();
  }
</script>

<svelte:window onkeydown={onKey} />

<Seo title="Galerie – It's Time" description="Naše práce: vozy po detailingu v dílně It's Time v Brně-Chrlicích." />

<div class="page">
  <div class="container stack" style="gap: 48px">
    <header class="page-head">
      <h1>Naše práce</h1>
      <div class="bar"></div>
      <p>Podívejte se na proměnu, kterou přinášíme každým detailem.</p>
    </header>

    <Stats bordered />

    <section class="photos" aria-label="Fotografie realizací">
      {#each gallery as g, i (g.src)}
        <button type="button" class="photo" onclick={() => open(i)} aria-label="Zvětšit: {g.alt}">
          <img src={g.src} alt={g.alt} width="310" height="310" loading={i < 3 ? 'eager' : 'lazy'} decoding="async" />
        </button>
      {/each}
    </section>

    <section class="cta">
      <h2>Líbí se vám výsledek?</h2>
      <p class="muted">Zavolejte nám nebo vyplňte objednávku. Termín i cenu domluvíme předem.</p>
      <div class="cta-actions">
        <a href="tel:{contact.phone}" class="btn btn-blue nowrap" style="--h: 60px; --px: 32px; --fs: 24px">Zavolat: {phone}</a>
        <a href="/objednavka" class="btn btn-outline" style="--h: 60px; --px: 32px; --fs: 22px">Vyplnit objednávku</a>
      </div>
    </section>
  </div>
</div>

<dialog bind:this={dialog} class="lightbox" onclick={onBackdrop} aria-label="Náhled fotografie">
  <figure>
    <img src={gallery[current].src} alt={gallery[current].alt} />
    <figcaption>{gallery[current].alt} <span class="count">{current + 1} / {gallery.length}</span></figcaption>
  </figure>
  <button type="button" class="lb-btn lb-close" onclick={() => dialog?.close()} aria-label="Zavřít">✕</button>
  <button type="button" class="lb-btn lb-prev" onclick={() => step(-1)} aria-label="Předchozí fotka">‹</button>
  <button type="button" class="lb-btn lb-next" onclick={() => step(1)} aria-label="Další fotka">›</button>
</dialog>

<style>
  .photos { display: flex; flex-wrap: wrap; gap: 20px; }
  .photo {
    flex: 1 1 300px;
    min-width: 0;
    padding: 0;
    border: 1px solid var(--line);
    border-radius: 6px;
    background: none;
    overflow: hidden;
    cursor: zoom-in;
  }
  .photo img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 1 / 1;
    object-fit: cover;
    transition: transform .3s ease;
  }
  .photo:hover img { transform: scale(1.03); }

  .cta { background: #FFFFFF; border: 2px solid var(--gold); border-radius: 6px; padding: 40px 32px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 14px; }
  .cta h2 { margin: 0; font-size: 30px; line-height: 1.3; }
  .cta p { margin: 0; font-size: 20px; max-width: 34em; }
  .cta-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; margin-top: 8px; }

  .lightbox {
    width: min(92vw, 820px);
    max-width: none;
    max-height: 92vh;
    padding: 0;
    border: 0;
    border-radius: 6px;
    background: var(--navy);
    color: var(--cream);
    overflow: visible;
  }
  .lightbox::backdrop { background: rgba(14, 21, 33, 0.85); }
  figure { margin: 0; }
  figure img { display: block; width: 100%; max-height: calc(92vh - 64px); object-fit: contain; border-radius: 6px 6px 0 0; background: #0E1521; }
  figcaption { padding: 14px 18px; display: flex; justify-content: space-between; gap: 12px; font-size: 17px; }
  .count { white-space: nowrap; color: var(--gold-light); }
  .lb-btn {
    position: absolute;
    width: 48px;
    height: 48px;
    border: 0;
    border-radius: 50%;
    background: var(--cream);
    color: var(--navy);
    font-size: 28px;
    line-height: 1;
    cursor: pointer;
    box-shadow: 0 2px 8px rgba(0, 0, 0, .3);
  }
  .lb-close { top: -16px; right: -16px; font-size: 22px; }
  .lb-prev, .lb-next { top: 50%; transform: translateY(-50%); }
  .lb-prev { left: -24px; }
  .lb-next { right: -24px; }

  @media (max-width: 520px) {
    .photos { gap: 12px; }
    .photo { flex: 1 1 40%; }
    .cta { padding: 28px 18px; }
    .cta h2 { font-size: 26px; }
    .cta-actions, .cta-actions .btn { width: 100%; }
    .cta-actions .btn { --fs: 20px !important; --px: 16px !important; }
    .lb-close { top: 8px; right: 8px; }
    .lb-prev { left: 8px; }
    .lb-next { right: 8px; }
  }
</style>
