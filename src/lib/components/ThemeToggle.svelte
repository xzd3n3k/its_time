<script lang="ts">
  import { onMount } from 'svelte';

  type Theme = 'light' | 'dark';

  // skutečnou hodnotu nastaví inline skript v app.html ještě před vykreslením
  let theme: Theme = $state('light');
  let ready = $state(false);

  const COLORS: Record<Theme, string> = { light: '#F6F1E7', dark: '#111823' };

  function apply(t: Theme, animate: boolean) {
    const root = document.documentElement;
    if (animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.add('theme-switching');
      window.setTimeout(() => root.classList.remove('theme-switching'), 400);
    }
    root.dataset.theme = t;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', COLORS[t]);
    theme = t;
  }

  function toggle() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    apply(next, true);
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* soukromé okno apod. – téma platí aspoň do obnovení stránky */
    }
  }

  // výchozí je vždy světlé téma; tmavé jen pokud si ho návštěvník dříve zvolil
  onMount(() => {
    theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    ready = true;
  });
</script>

<button
  type="button"
  class="theme-toggle"
  class:ready
  class:dark={theme === 'dark'}
  onclick={toggle}
  aria-label={theme === 'dark' ? 'Přepnout na světlý režim' : 'Přepnout na tmavý režim'}
  title={theme === 'dark' ? 'Světlý režim' : 'Tmavý režim'}
>
  <!-- měsíc: ve světlém režimu (přepne na tmavý) -->
  <svg class="icon moon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.4 14.6A8.6 8.6 0 0 1 9.4 3.6a8.6 8.6 0 1 0 11 11Z" />
  </svg>
  <!-- slunce: v tmavém režimu (přepne na světlý) -->
  <svg class="icon sun" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="4.2" />
    <g class="rays">
      <path d="M12 2.2v2.4M12 19.4v2.4M2.2 12h2.4M19.4 12h2.4M5.1 5.1l1.7 1.7M17.2 17.2l1.7 1.7M5.1 18.9l1.7-1.7M17.2 6.8l1.7-1.7" />
    </g>
  </svg>
</button>

<style>
  .theme-toggle {
    position: fixed;
    right: 20px;
    bottom: 20px;
    z-index: 50;
    display: grid;
    place-items: center;
    width: 52px;
    height: 52px;
    padding: 0;
    border: 1px solid var(--line-2);
    border-radius: 50%;
    background: var(--surface);
    color: var(--navy);
    box-shadow: var(--shadow);
    cursor: pointer;
    /* před hydratací skryté, ať neukazuje špatnou ikonu */
    opacity: 0;
    transform: scale(.85);
    transition: opacity .3s, transform .3s, border-color .2s, box-shadow .2s;
  }
  .theme-toggle.ready { opacity: 1; transform: none; }
  .theme-toggle:hover { border-color: var(--gold); transform: scale(1.06); }
  .theme-toggle:active { transform: scale(.96); }
  .theme-toggle:focus-visible { outline: 3px solid var(--gold); outline-offset: 3px; }

  .icon {
    grid-area: 1 / 1;
    width: 24px;
    height: 24px;
    transition: opacity .35s ease, transform .5s cubic-bezier(.16, 1, .3, 1);
  }
  .moon { fill: currentColor; }
  .sun { fill: var(--gold); stroke: var(--gold); stroke-width: 1.8; stroke-linecap: round; }

  /* světlý režim → měsíc vidět, slunce schované */
  .sun { opacity: 0; transform: rotate(-90deg) scale(.4); }
  .moon { opacity: 1; transform: none; }
  /* tmavý režim → slunce vidět, měsíc schovaný */
  .dark .sun { opacity: 1; transform: none; }
  .dark .moon { opacity: 0; transform: rotate(90deg) scale(.4); }

  @media (prefers-reduced-motion: reduce) {
    .icon, .theme-toggle { transition: none; }
  }
  @media (max-width: 520px) {
    .theme-toggle { right: 14px; bottom: 14px; width: 48px; height: 48px; }
  }
</style>
