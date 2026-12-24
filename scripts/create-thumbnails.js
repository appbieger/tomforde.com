#!/usr/bin/env node

/**
 * Erzeugt kleine WebP-Vorschaubilder für alle Bilder in site/images.
 *
 *   site/images/luna/foto.jpeg -> site/thumbs/800/luna/foto.jpeg.webp
 *   site/images/kopf.jpg       -> zusätzlich site/thumbs/1600/kopf.jpg.webp
 *
 * Bereits vorhandene, aktuelle Vorschaubilder werden übersprungen. Fehlt ein
 * Vorschaubild, zeigt die Website automatisch das Original.
 *
 * Usage: node scripts/create-thumbnails.js
 */

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const SOURCE = path.join(__dirname, '..', 'site', 'images');
const TARGET = path.join(__dirname, '..', 'site', 'thumbs');
// 1600 brauchen nur Kopf- und Artikelbilder direkt in images/, Galerien kommen mit 800 aus
const WIDTHS = [800];
const WIDTHS_TOP_LEVEL = [800, 1600];
const QUALITY = 78;

function findImages(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return findImages(full);
    return /\.(jpe?g|png)$/i.test(entry.name) ? [full] : [];
  });
}

async function main() {
  let created = 0;

  for (const file of findImages(SOURCE)) {
    const widths = path.dirname(file) === SOURCE ? WIDTHS_TOP_LEVEL : WIDTHS;
    for (const width of widths) {
      const target = path.join(TARGET, String(width), `${path.relative(SOURCE, file)}.webp`);
      if (fs.existsSync(target) && fs.statSync(target).mtimeMs >= fs.statSync(file).mtimeMs)
        continue;

      fs.mkdirSync(path.dirname(target), { recursive: true });
      // rotate() übernimmt die EXIF-Ausrichtung, bevor die Metadaten entfallen
      await sharp(file)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: QUALITY })
        .toFile(target);
      created++;
    }
  }

  console.log(`${created} Vorschaubilder erzeugt.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
