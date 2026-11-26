<script lang="ts">
  import { page } from '$app/state';
  import type { Site } from '$lib/content';
  import { phoneLocal } from '$lib/format';

  let { site }: { site: Site } = $props();

  const links = [
    { href: '/galerie', label: 'Galerie' },
    { href: '/sluzby', label: 'Služby' },
    { href: '/kontakty', label: 'Kontakty' },
  ];

  const isActive = (href: string) => page.url.pathname.replace(/\/$/, '') === href;
</script>

<header class="site-header">
  <div class="inner">
    <a href="/" class="logo" aria-label="It's Time – úvodní stránka">
      <img src="/img/logo.png" alt="It's Time" width="99" height="68" class="logo-on-light" />
      <img src="/img/logo-svetle.png" alt="It's Time" width="99" height="68" class="logo-on-dark" />
    </a>
    <nav class="site-nav" aria-label="Hlavní navigace">
      {#each links as link (link.href)}
        <a
          href={link.href}
          class="nav-link"
          class:active={isActive(link.href)}
          aria-current={isActive(link.href) ? 'page' : undefined}>{link.label}</a
        >
      {/each}
      <a href="tel:{site.phone}" class="nav-link phone">{phoneLocal(site.phone)}</a>
      <a
        href="/objednavka"
        class="btn btn-red order"
        aria-current={isActive('/objednavka') ? 'page' : undefined}>Objednat nyní</a
      >
    </nav>
  </div>
</header>

<style>
  .site-header {
    position: sticky;
    top: 0;
    z-index: 10;
    background: var(--surface);
    border-bottom: 1px solid var(--line);
    padding: 8px 24px;
  }
  .inner {
    max-width: 1080px;
    margin: 0 auto;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 4px 24px;
  }
  .logo { display: flex; align-items: center; }
  .logo img { display: block; height: 68px; width: auto; }
  .site-nav { display: flex; flex-wrap: wrap; align-items: center; gap: 0 6px; }
  .nav-link {
    display: inline-flex;
    align-items: center;
    min-height: 52px;
    padding: 0 14px;
    color: var(--navy);
    font-size: 19px;
    font-weight: 600;
    text-decoration: none;
    border-bottom: 3px solid transparent;
    transition: border-color .15s;
  }
  .nav-link:hover { border-bottom-color: var(--gold); color: var(--navy); }
  .nav-link.active { border-bottom-color: var(--navy); }
  .phone { font-weight: 700; white-space: nowrap; }
  .order { --h: 48px; --px: 22px; margin-left: 6px; white-space: nowrap; }

  @media (max-width: 820px) {
    .site-header { position: static; padding: 10px 16px; }
    .inner { justify-content: center; gap: 2px 16px; }
    .site-nav { justify-content: center; }
    .nav-link { padding: 0 10px; font-size: 18px; }
    .order { margin-left: 0; --fs: 18px; }
  }
  @media (max-width: 400px) {
    .nav-link { padding: 0 8px; font-size: 17px; }
    .order { --fs: 17px; }
  }
</style>
