<script lang="ts">
  import { stats } from '$lib/data/contact';

  let { bordered = false }: { bordered?: boolean } = $props();
</script>

<section class="stats" class:bordered aria-label="It's Time v číslech">
  {#each stats as s (s.label)}
    <div class="stat">
      <div class="value">{s.value}</div>
      <div class="muted">{s.label}</div>
    </div>
  {/each}
</section>

<style>
  .stats { display: flex; flex-wrap: wrap; gap: 24px 16px; text-align: center; }
  .bordered { padding: 24px 0; border-top: 1px solid var(--line-2); border-bottom: 1px solid var(--line-2); }
  .stat { flex: 1 1 200px; min-width: 0; }
  .value { font-family: var(--serif); font-size: 46px; line-height: 1.1; font-weight: 700; color: var(--blue); }

  /* pod šířkou pro 4 sloupce raději 2 × 2 než 3 + 1 nebo 4 řádky pod sebou */
  @media (max-width: 880px) {
    .stat { flex: 1 1 40%; }
  }
  @media (max-width: 520px) {
    .value { font-size: 38px; }
  }
</style>
