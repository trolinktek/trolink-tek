import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

// Use the original logo symbol, excluding the wide wordmark. Keep its aspect
// ratio inside a square canvas so browsers never squeeze the full logo.
const symbol = await sharp('assets/trolinktek-logo.png')
  .extract({ left: 0, top: 0, width: 1380, height: 494 }).png().toBuffer();
const sizes = [16, 32, 48, 64, 128, 256];
const images = await Promise.all(sizes.map(size => {
  const inset = Math.max(1, Math.round(size / 16));
  return sharp(symbol).resize(size - inset * 2, size - inset * 2, {
    fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 }
  }).extend({ top: inset, bottom: inset, left: inset, right: inset,
    background: { r: 0, g: 0, b: 0, alpha: 0 }
  }).png().toBuffer();
}));
const directory = Buffer.alloc(6 + sizes.length * 16);
directory.writeUInt16LE(1, 2);
directory.writeUInt16LE(sizes.length, 4);
let offset = directory.length;
for (const [i, size] of sizes.entries()) {
  const entry = 6 + i * 16;
  directory[entry] = directory[entry + 1] = size === 256 ? 0 : size;
  directory.writeUInt16LE(1, entry + 4);
  directory.writeUInt16LE(32, entry + 6);
  directory.writeUInt32LE(images[i].length, entry + 8);
  directory.writeUInt32LE(offset, entry + 12);
  offset += images[i].length;
}
writeFileSync('favicon.ico', Buffer.concat([directory, ...images]));
writeFileSync('assets/trolinktek-favicon.png', images.at(-1));
