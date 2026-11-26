<script lang="ts">
  import '../app.css';
  import { page } from '$app/state';
  import Header from '$lib/components/Header.svelte';
  import Footer from '$lib/components/Footer.svelte';

  let { children } = $props();
</script>

<a href="#obsah" class="skip-link">Přeskočit na obsah</a>

<Header />

<main id="obsah">
  {@render children?.()}
</main>

<Footer compact={page.url.pathname.startsWith('/kontakty')} />

<style>
  .skip-link {
    position: absolute;
    left: 8px;
    top: -60px;
    z-index: 100;
    padding: 10px 16px;
    background: var(--navy);
    color: #FFFFFF;
    border-radius: 6px;
    font-weight: 700;
  }
  .skip-link:focus { top: 8px; color: #FFFFFF; }
</style>
