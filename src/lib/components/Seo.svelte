<script lang="ts">
  import { page } from '$app/state';

  let { title, description }: { title: string; description: string } = $props();

  const SITE = 'https://www.itstime.cz';
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={SITE + page.url.pathname} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="cs_CZ" />
  <meta property="og:url" content={SITE + page.url.pathname} />
  <meta property="og:image" content={SITE + '/img/audi-a7.png'} />
</svelte:head>
