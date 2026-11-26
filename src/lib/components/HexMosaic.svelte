<script lang="ts">
  import Photo from '$lib/components/Photo.svelte';
  import type { GalleryPhoto } from '$lib/content';

  /** až 6 fotek, prostřední pozice je vždy logo */
  let { photos }: { photos: GalleryPhoto[] } = $props();

  const positions = [
    { x: 77, y: 0 },
    { x: 231, y: 0 },
    { x: 0, y: 130 },
    { x: 308, y: 130 },
    { x: 77, y: 260 },
    { x: 231, y: 260 },
  ];
</script>

<!--
  Mozaika má pevný návrh 458 × 433 px. Na užších displejích se celá zmenší přes
  proměnnou --s (obal má vždy skutečnou velikost, takže nevzniká prázdné místo ani
  vodorovný posuvník).
-->
<div class="hex-frame">
  <div class="hex-wrap">
    {#each photos.slice(0, positions.length) as photo, i (photo.id)}
      <div class="hex gold" style="left: {positions[i].x}px; top: {positions[i].y}px">
        <Photo {photo} alt="" sizes="142px" class="hex-img" loading="eager" />
      </div>
    {/each}
    <div class="hex navy" style="left: 154px; top: 130px">
      <div class="hex ring">
        <div class="hex core">
          <img src="/img/logo-svetle.png" alt="It's Time" class="logo" width="96" height="66" />
        </div>
      </div>
    </div>
  </div>
</div>

<style>
  .hex-frame {
    --s: 1;
    position: relative;
    width: calc(458px * var(--s));
    height: calc(433px * var(--s));
  }
  .hex-wrap {
    position: absolute;
    left: 0;
    top: 0;
    width: 458px;
    height: 433px;
    transform: scale(var(--s));
    transform-origin: top left;
  }
  .hex {
    position: absolute;
    clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%);
  }
  .gold, .navy { width: 150px; height: 173px; }
  .gold { background: var(--gold); }
  .navy { background: var(--navy-bg); }
  .hex :global(.hex-img) {
    position: absolute;
    left: 4px;
    top: 4px;
    width: 142px;
    height: 165px;
    object-fit: cover;
    clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%);
  }
  .ring { left: 12px; top: 12px; width: 126px; height: 149px; background: var(--gold); }
  .core { left: 3px; top: 3px; width: 120px; height: 143px; background: var(--navy-bg); }
  .logo { position: absolute; left: 12px; top: 40px; width: 96px; height: auto; display: block; }

  @media (max-width: 520px) { .hex-frame { --s: 0.74; } }
  @media (max-width: 400px) { .hex-frame { --s: 0.66; } }
  @media (max-width: 350px) { .hex-frame { --s: 0.6; } }
</style>
