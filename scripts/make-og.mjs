// Renders scripts/og.svg to public/og.png (1200x630). Run: npm run og
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const src = fileURLToPath(new URL('./og.svg', import.meta.url));
const out = fileURLToPath(new URL('../public/og.png', import.meta.url));
await sharp(src).resize(1200, 630).png({ compressionLevel: 9, palette: true }).toFile(out);
console.log('wrote', out);
