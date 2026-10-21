/**
 * Génère les variantes WebP responsives utilisées par src/utils/imageLoader.js
 * à partir des images de public/images.
 *
 * Sortie : public/images/opt/<nom>-<largeur>.webp
 * Lancer : npm run images  (aussi exécuté avant dev/build)
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, 'public', 'images');
const OUT_DIR = path.join(SRC_DIR, 'opt');

// Doit rester synchronisé avec next.config.mjs (deviceSizes + imageSizes)
const WIDTHS = [64, 96, 128, 256, 384, 400, 640, 828, 1080, 1280, 1920];

const IMAGE_EXT = /\.(webp|png|jpe?g)$/i;
// Décor répété (masque CSS) : pas besoin de variantes, juste une version légère
const SILHOUETTE = 'silhouette-foret-pins-petits-grands-arbres-feuilles-persistantes-blanc';

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'opt') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (IMAGE_EXT.test(entry.name)) out.push(full);
  }
  return out;
}

function isFresh(src, dest) {
  try {
    return fs.statSync(dest).mtimeMs >= fs.statSync(src).mtimeMs;
  } catch {
    return false;
  }
}

async function main() {
  if (!fs.existsSync(SRC_DIR)) {
    console.warn('[images] public/images introuvable, rien à faire.');
    return;
  }

  const files = walk(SRC_DIR);
  let created = 0;
  let skipped = 0;
  let bytes = 0;

  for (const file of files) {
    const rel = path.relative(SRC_DIR, file);
    const dir = path.dirname(rel);
    const base = path.basename(rel, path.extname(rel));
    const outDir = path.join(OUT_DIR, dir);
    fs.mkdirSync(outDir, { recursive: true });

    // Silhouette décorative : une seule tuile 2x (120px de haut à l'écran)
    if (base === SILHOUETTE) {
      const dest = path.join(outDir, `${base}.webp`);
      if (!isFresh(file, dest)) {
        await sharp(file).resize({ height: 240 }).webp({ quality: 60, effort: 6 }).toFile(dest);
        created++;
      } else skipped++;
      continue;
    }

    // Icônes (favicon + apple-touch-icon) : éviter de servir le JPEG 414x480 (186 Ko)
    if (base === 'logo_FAPPK') {
      for (const size of [32, 180]) {
        const png = path.join(OUT_DIR, `logo_FAPPK-${size}.png`);
        if (!isFresh(file, png)) {
          await sharp(file).resize(size, size, { fit: 'cover' }).png({ compressionLevel: 9 }).toFile(png);
          created++;
        } else skipped++;
      }
    }

    for (const width of WIDTHS) {
      // On génère toutes les largeurs annoncées dans le srcset (sans agrandir)
      // pour qu'aucune requête du navigateur ne tombe en 404.
      const dest = path.join(outDir, `${base}-${width}.webp`);
      if (isFresh(file, dest)) {
        skipped++;
        continue;
      }
      await sharp(file)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: width <= 256 ? 82 : 72, effort: 5 })
        .toFile(dest);
      created++;
      bytes += fs.statSync(dest).size;
    }
  }

  console.log(
    `[images] ${created} variantes générées (${(bytes / 1024 / 1024).toFixed(1)} Mo), ${skipped} déjà à jour.`
  );
}

main().catch((err) => {
  console.error('[images] échec :', err);
  process.exit(1);
});
