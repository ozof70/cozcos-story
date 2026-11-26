// Rebuild assets/art/manifest.json from the images in assets/art/ (run: node tools-art-manifest.mjs)
import { readdirSync, writeFileSync } from 'node:fs';
const files = readdirSync(new URL('./assets/art/', import.meta.url)).filter(f => /\.(webp|jpe?g|png)$/i.test(f)).sort();
writeFileSync(new URL('./assets/art/manifest.json', import.meta.url), JSON.stringify(files, null, 2) + '\n');
console.log(`manifest: ${files.length} image(s)`, files);
