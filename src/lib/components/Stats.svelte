<script lang="ts">
  import { onMount } from 'svelte';
  import type { Stat } from '$lib/content';

  let {
    stats,
    bordered = false,
    animated = false,
  }: { stats: Stat[]; bordered?: boolean; animated?: boolean } = $props();

  const DURATION = 1800; // ms na jedno číslo
  const STAGGER = 160; // ms mezi čísly

  let root: HTMLElement | undefined = $state();
  /** aktuálně zobrazené hodnoty (bez JS / před animací = cílové) */
  let shown = $state(stats.map((s) => s.value));
  let visible = $state(!animated);

  const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
  const fmt = (v: number, s: Stat) => v.toFixed(s.decimals) + s.suffix;

  onMount(() => {
    if (!animated || !root) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      visible = true;
      return;
    }

    shown = stats.map(() => 0);
    let raf = 0;

    const run = () => {
      visible = true;
      const start = performance.now();
      const tick = (now: number) => {
        let done = true;
        shown = stats.map((s, i) => {
          const t = Math.max(0, (now - start - i * STAGGER) / DURATION);
          if (t < 1) done = false;
          const v = s.value * easeOutExpo(t);
          // u celých čísel zaokrouhlit průběžně, ať čísla „neskáčou“ desetinami
          return s.decimals ? v : Math.round(v);
        });
        if (!done) raf = requestAnimationFrame(tick);
        else shown = stats.map((s) => s.value);
      };
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          run();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(root);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  });
</script>

<section
  bind:this={root}
  class="stats"
  class:bordered
  class:animated
  class:visible
  aria-label="It's Time v číslech"
>
  {#each stats as s, i (s.id)}
    <div class="stat" style="--i: {i}">
      <!-- čtečkám předáme rovnou cílovou hodnotu, ne průběh animace -->
      <div class="value" aria-hidden="true">{fmt(shown[i], s)}</div>
      <span class="sr-only">{fmt(s.value, s)}</span>
      <div class="line" aria-hidden="true"></div>
      <div class="muted">{s.label}</div>
    </div>
  {/each}
</section>

<style>
  .stats { display: flex; flex-wrap: wrap; gap: 24px 16px; text-align: center; }
  .bordered { padding: 24px 0; border-top: 1px solid var(--line-2); border-bottom: 1px solid var(--line-2); }
  .stat { flex: 1 1 200px; min-width: 0; }
  .value {
    font-family: var(--serif);
    font-size: 46px;
    line-height: 1.1;
    font-weight: 700;
    color: var(--accent);
    font-variant-numeric: tabular-nums;
  }
  .line { display: none; }

  /* ---- animace (jen s JS a bez „omezit animace“) ---- */
  .animated .line {
    display: block;
    width: 48px;
    height: 3px;
    margin: 10px auto 8px;
    border-radius: 2px;
    background: var(--gold);
  }
  :global(.js) .animated .stat {
    opacity: 0;
    transform: translateY(18px);
  }
  :global(.js) .animated .line {
    transform: scaleX(0);
  }
  :global(.js) .animated.visible .stat {
    opacity: 1;
    transform: none;
    transition:
      opacity .7s ease calc(var(--i) * 160ms),
      transform .9s cubic-bezier(.16, 1, .3, 1) calc(var(--i) * 160ms);
  }
  :global(.js) .animated.visible .line {
    transform: scaleX(1);
    transition: transform 1.2s cubic-bezier(.16, 1, .3, 1) calc(var(--i) * 160ms + 250ms);
  }
  @media (prefers-reduced-motion: reduce) {
    :global(.js) .animated .stat,
    :global(.js) .animated .line { opacity: 1; transform: none; transition: none; }
  }

  /* pod šířkou pro 4 sloupce raději 2 × 2 než 3 + 1 nebo 4 řádky pod sebou */
  @media (max-width: 880px) {
    .stat { flex: 1 1 40%; }
  }
  @media (max-width: 520px) {
    .value { font-size: 38px; }
  }
</style>
