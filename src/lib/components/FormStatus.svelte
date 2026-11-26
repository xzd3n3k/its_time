<script lang="ts">
  import { tick } from 'svelte';
  import { contact } from '$lib/data/contact';

  let { status, okText }: { status: 'ok' | 'chyba' | null; okText: string } = $props();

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
      <a href="tel:{contact.phone}" class="nowrap">{contact.phoneShort}</a>
      nebo napište na <a href="mailto:{contact.email}">{contact.email}</a>.
    </div>
  {/if}
</div>

<style>
  /* prázdný živý region nesmí ve flex formuláři zabírat mezeru */
  .live:empty { position: absolute; }
</style>
