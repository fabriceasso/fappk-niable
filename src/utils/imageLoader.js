const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/**
 * Loader d'images pour `output: 'export'`.
 * Les variantes WebP sont pré-générées par scripts/generate-images.mjs
 * (public/images/opt/<nom>-<largeur>.webp).
 */
export default function imageLoader({ src, width }) {
  if (!src) return src;
  if (/^(https?:)?\/\//.test(src) || src.startsWith('data:')) return src;

  const clean = basePath && src.startsWith(basePath) ? src.slice(basePath.length) : src;
  const match = clean.match(/^\/images\/(.+)\.(?:webp|png|jpe?g)$/i);
  if (!match) return src;

  return `${basePath}/images/opt/${match[1]}-${width}.webp`;
}
