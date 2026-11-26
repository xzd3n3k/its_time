<script lang="ts">
  import { tick } from 'svelte';
  import type { Site } from '$lib/content';
  import { phoneLocal } from '$lib/format';

  let { status, okText, site }: { status: 'ok' | 'chyba' | null; okText: string; site: Site } = $props();

  let el: HTMLDivElement | undefined = $state();

  $effect(() => {
    if (status && el) {
      tick().then(() => el?.scrollIntoView({ block: 'center', behavior: 'smooth' }));
    }
  });
</script>

<div bind:this={el} class="live" role="status" aria-live="polite">
  {#if status === 'ok'}
    <div class="status ok">{okText}</div>
  {:else if status === 'chyba'}
    <div class="status chyba">
      Zprávu se nepodařilo odeslat. Zavolejte nám prosím na
      <a href="tel:{site.phone}" class="nowrap">{phoneLocal(site.phone)}</a>
      nebo napište na <a href="mailto:{site.email}">{site.email}</a>.
    </div>
  {/if}
</div>

<style>
  /* prázdný živý region nesmí ve flex formuláři zabírat mezeru */
  .live:empty { position: absolute; }
</style>
