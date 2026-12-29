import { cp, mkdir, rm } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = resolve(root, 'public');

const files = [
  'main.html',
  'image.png',
  'google5a1af35510745a13.html',
  'secret-pathways-assets/fonts.css',
  'secret-pathways-assets/three.min.js',
  'secret-pathways-assets/foreground/png/basalt-stones.webp',
  'secret-pathways-assets/foreground/png/garden-bush.webp',
  'secret-pathways-assets/foreground/png/hill.webp',
  'secret-pathways-assets/foreground/png/maple-leaves.webp',
  'secret-pathways-assets/foreground/png/pine-tree.webp',
  'secret-pathways-assets/foreground/png/sakura-branch.webp',
  'secret-pathways-assets/foreground/png/shrine-ruins.webp',
  'secret-pathways-assets/foreground/png/stone-lantern.webp',
  'secret-pathways-assets/foreground/png/tall-grass.webp',
  'secret-pathways-assets/foreground/png/temple-wall.webp'
];

await rm(publicDir, { recursive: true, force: true });
await mkdir(publicDir, { recursive: true });

for (const file of files) {
  const target = resolve(publicDir, file);
  await mkdir(dirname(target), { recursive: true });
  await cp(resolve(root, file), target);
}

await cp(resolve(root, 'main.html'), resolve(publicDir, 'index.html'));
