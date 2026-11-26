<script lang="ts">
  import { photoSrc, photoSrcset, type GalleryPhoto } from '$lib/content';

  let {
    photo,
    sizes,
    class: className = '',
    loading = 'lazy',
    alt,
  }: {
    photo: GalleryPhoto;
    /** atribut sizes – podle šířky, ve které se fotka vykresluje */
    sizes: string;
    class?: string;
    loading?: 'lazy' | 'eager';
    /** prázdný alt pro dekorativní použití */
    alt?: string;
  } = $props();
</script>

<img
  src={photoSrc(photo, 960)}
  srcset={photoSrcset(photo)}
  {sizes}
  alt={alt ?? photo.alt}
  width={photo.width}
  height={photo.height}
  class={className}
  {loading}
  decoding="async"
/>
