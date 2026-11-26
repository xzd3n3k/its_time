<script lang="ts">
  import '../app.css';
  import { page } from '$app/state';
  import Header from '$lib/components/Header.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import ThemeToggle from '$lib/components/ThemeToggle.svelte';

  let { data, children } = $props();
</script>

<a href="#obsah" class="skip-link">Přeskočit na obsah</a>

<Header site={data.site} />

<main id="obsah">
  {@render children?.()}
</main>

<Footer site={data.site} compact={page.url.pathname.startsWith('/kontakty')} />

<ThemeToggle />

<style>
  .skip-link {
    position: absolute;
    left: 8px;
    top: -60px;
    z-index: 100;
    padding: 10px 16px;
    background: var(--ink);
    color: var(--white);
    border-radius: 6px;
    font-weight: 700;
  }
  .skip-link:focus { top: 8px; color: var(--white); }
</style>
