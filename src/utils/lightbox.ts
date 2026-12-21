import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

/** data-* attributes that make an element open <Lightbox /> on an image. */
export async function lightboxAttrs(
  image: ImageMetadata,
  caption: string,
  group: string,
  options: { zoomable?: boolean } = {},
) {
  // SVG diagrams stay vector so they remain sharp when zoomed; bitmaps are
  // re-encoded at their original size.
  const full =
    image.format === 'svg' ? image.src : (await getImage({ src: image, format: 'webp' })).src;
  return {
    'data-lightbox': group,
    'data-full': full,
    'data-caption': caption,
    'data-width': image.width,
    'data-height': image.height,
    ...(options.zoomable ? { 'data-zoomable': '' } : {}),
  };
}
