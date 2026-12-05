import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const constantsPath = resolve(process.cwd(), 'src/lib/constants.ts');
const content = readFileSync(constantsPath, 'utf8');

const startIdx = content.indexOf('export const SAMPLE_PRODUCTS');
const endIdx = content.indexOf('export const getProductsByCategory');

if (startIdx === -1 || endIdx === -1) {
  console.error('Could not locate SAMPLE_PRODUCTS in src/lib/constants.ts');
  process.exit(1);
}

const block = content.slice(startIdx, endIdx);
const productRegex = /id:\s*'([^']+)'[\s\S]*?name:\s*'([^']+)'[\s\S]*?image:\s*'([^']+)'/g;

const seen = new Map();
const duplicates = [];
let count = 0;

for (const match of block.matchAll(productRegex)) {
  const [, id, name, rawUrl] = match;
  count++;
  const normalizedUrl = rawUrl.split('?')[0];

  if (seen.has(normalizedUrl)) {
    duplicates.push({
      url: normalizedUrl,
      first: seen.get(normalizedUrl),
      second: { id, name },
    });
  } else {
    seen.set(normalizedUrl, { id, name });
  }
}

if (count === 0) {
  console.error('No products parsed from SAMPLE_PRODUCTS.');
  process.exit(1);
}

if (duplicates.length > 0) {
  console.error(`ERROR: Found ${duplicates.length} duplicate product image URL(s):`);
  for (const dup of duplicates) {
    console.error(
      `  - ${dup.url}\n      used by: ${dup.first.id} (${dup.first.name})\n      and:     ${dup.second.id} (${dup.second.name})`
    );
  }
  process.exit(1);
}

console.log(`OK: Verified ${count} products in SAMPLE_PRODUCTS — all image URLs are unique.`);
