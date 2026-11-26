<script lang="ts">
  import { page } from '$app/state';
</script>

<svelte:head>
  <title>Stránka nenalezena – It's Time</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<div class="page">
  <div class="container stack" style="gap: 32px; align-items: center; text-align: center">
    <header class="page-head">
      <h1>{page.status === 404 ? 'Tuto stránku jsme nenašli' : 'Něco se pokazilo'}</h1>
      <div class="bar"></div>
      <p>Zkuste se vrátit na úvodní stránku nebo nám rovnou zavolejte.</p>
    </header>
    <div style="display: flex; flex-wrap: wrap; gap: 16px; justify-content: center">
      <a href="/" class="btn btn-red btn-shadow" style="--h: 60px; --px: 32px; --fs: 21px">Na úvodní stránku</a>
      <a href="/sluzby" class="btn btn-outline" style="--h: 60px; --px: 32px; --fs: 21px">Ceník služeb</a>
    </div>
  </div>
</div>
