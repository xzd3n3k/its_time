<script lang="ts">
  import { page } from '$app/state';

  let { title, description, image = '/img/og.jpg' }: { title: string; description: string; image?: string } = $props();

  const base = $derived(page.data.site?.siteUrl ?? '');
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={base + page.url.pathname} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="cs_CZ" />
  <meta property="og:url" content={base + page.url.pathname} />
  <meta property="og:image" content={base + image} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>
