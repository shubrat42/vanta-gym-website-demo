import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const raw = path.resolve('source-images');
const out = path.resolve('public/images');
await mkdir(out, { recursive: true });

const quality = { quality: 76, effort: 5, smartSubsample: true };

/** @param {string} name @param {string} source @param {number} width @param {number} [height] */
async function exportImage(name, source, width, height) {
  let pipeline = sharp(path.join(raw, source)).rotate();
  pipeline = height
    ? pipeline.resize(width, height, { fit: 'cover', position: 'attention' })
    : pipeline.resize({ width, withoutEnlargement: true });
  await pipeline.webp(quality).toFile(path.join(out, name));
  return name;
}

const jobs = [];

// Hero
jobs.push(exportImage('hero-1392.webp', 'hero.jpg', 1392));
jobs.push(exportImage('hero-960.webp', 'hero.jpg', 960));
jobs.push(exportImage('hero-640.webp', 'hero.jpg', 640));

// Intro
jobs.push(exportImage('intro-1568.webp', 'intro2.jpg', 1568));
jobs.push(exportImage('intro-1100.webp', 'intro2.jpg', 1100));
jobs.push(exportImage('intro-700.webp', 'intro2.jpg', 700));

// Categories
for (const slug of ['cardio', 'strength', 'freeweights', 'benches', 'functional']) {
  jobs.push(exportImage(`cat-${slug}.webp`, `cat-${slug}.jpg`, 880));
  jobs.push(exportImage(`cat-${slug}-560.webp`, `cat-${slug}.jpg`, 560));
}

// Product / catalogue imagery
const products = {
  treadmill: 'p-treadmill.jpg',
  chest: 'p-chest.jpg',
  legpress: 'p-legpress.jpg',
  cable: 'p-cable.jpg',
  bench: 'p-bench.jpg',
  dumbbell: 'p-dumbbell.jpg',
};
for (const [slug, file] of Object.entries(products)) {
  jobs.push(exportImage(`product-${slug}.webp`, file, 1024));
  jobs.push(exportImage(`product-${slug}-700.webp`, file, 700));
}

// Services (3:2 crops)
jobs.push(exportImage('service-setup.webp', 'intro2.jpg', 1200, 800));
jobs.push(exportImage('service-setup-900.webp', 'intro2.jpg', 900, 600));
jobs.push(exportImage('service-install.webp', 'cat-benches.jpg', 1000, 667));
jobs.push(exportImage('service-install-900.webp', 'cat-benches.jpg', 900, 600));
jobs.push(exportImage('service-consult.webp', 'hero.jpg', 1200, 800));
jobs.push(exportImage('service-consult-900.webp', 'hero.jpg', 900, 600));
jobs.push(exportImage('service-care.webp', 'cat-functional.jpg', 1000, 667));
jobs.push(exportImage('service-care-900.webp', 'cat-functional.jpg', 900, 600));

const names = await Promise.all(jobs);
console.log(`Optimized ${names.length} images.`);
