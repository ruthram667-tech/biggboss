import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const constantsPath = resolve(process.cwd(), 'src/lib/constants.ts');
const content = readFileSync(constantsPath, 'utf8');

const normalizeSlug = (v = '') =>
  v
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

// 1. Parse defined folder slugs per category from SHIRT_FOLDERS, PANT_FOLDERS, CATEGORY_SUBCATEGORIES
const shirtFolderIds = Array.from(
  content
    .slice(content.indexOf('export const SHIRT_FOLDERS'), content.indexOf('export const PANT_FOLDERS'))
    .matchAll(/id:\s*'([^']+)'/g),
  (m) => m[1]
);

const pantFolderIds = Array.from(
  content
    .slice(content.indexOf('export const PANT_FOLDERS'), content.indexOf('export const CATEGORY_SUBCATEGORIES'))
    .matchAll(/id:\s*'([^']+)'/g),
  (m) => m[1]
);

const subcatBlock = content.slice(
  content.indexOf('export const CATEGORY_SUBCATEGORIES'),
  content.indexOf('export const FOLDER_LABELS')
);

const allowedByCategory = {
  shirts: new Set(shirtFolderIds),
  pants: new Set(pantFolderIds),
};

for (const cat of ['tshirts', 'jackets', 'kurta']) {
  const m = subcatBlock.match(new RegExp(`${cat}:\\s*\\[([\\s\\S]*?)\\]`, 'm'));
  const ids = m ? Array.from(m[1].matchAll(/id:\s*'([^']+)'/g), (x) => x[1]) : [];
  allowedByCategory[cat] = new Set(ids);
}

// 2. Parse SAMPLE_PRODUCTS
const startIdx = content.indexOf('export const SAMPLE_PRODUCTS');
const endIdx = content.indexOf('export const getProductsByCategory');

if (startIdx === -1 || endIdx === -1) {
  console.error('Could not locate SAMPLE_PRODUCTS in src/lib/constants.ts');
  process.exit(1);
}

const block = content.slice(startIdx, endIdx);
const productBlockRegex =
  /\{\s*id:\s*'([^']+)'[\s\S]*?name:\s*'([^']+)'[\s\S]*?category:\s*'([^']+)'[\s\S]*?(?:subCategory:\s*'([^']+)',[\s\S]*?)?price:\s*\d+[\s\S]*?image:\s*'([^']+)'([\s\S]*?)branchStock:/g;

const seenImages = new Map();
const imageDuplicates = [];
const invalidSlugs = [];
const productsCount = [];

for (const match of block.matchAll(productBlockRegex)) {
  const [, id, name, category, subCategory, rawImage, rest] = match;
  productsCount.push(id);

  // Check image & images[] uniqueness across products
  const urls = [rawImage];
  const imagesMatch = rest.match(/images:\s*\[([\s\S]*?)\]/);
  if (imagesMatch) {
    for (const u of imagesMatch[1].matchAll(/'([^']+)'/g)) {
      urls.push(u[1]);
    }
  }

  const uniqueForProduct = new Set(urls.map((u) => u.split('?')[0]));
  for (const normalizedUrl of uniqueForProduct) {
    if (seenImages.has(normalizedUrl)) {
      imageDuplicates.push({
        url: normalizedUrl,
        first: seenImages.get(normalizedUrl),
        second: { id, name },
      });
    } else {
      seenImages.set(normalizedUrl, { id, name });
    }
  }

  // Check subCategory slug matches an allowed folder slug for its category
  const allowed = allowedByCategory[category];
  if (!subCategory || !allowed || !allowed.has(subCategory) || subCategory !== normalizeSlug(subCategory)) {
    invalidSlugs.push({
      id,
      name,
      category,
      subCategory: subCategory || '(missing)',
      allowed: allowed ? Array.from(allowed).join(', ') : '(unknown category)',
    });
  }
}

if (productsCount.length === 0) {
  console.error('ERROR: No products parsed from SAMPLE_PRODUCTS.');
  process.exit(1);
}

let failed = false;

if (imageDuplicates.length > 0) {
  failed = true;
  console.error(`ERROR: Found ${imageDuplicates.length} duplicate image URL(s) across products:`);
  for (const dup of imageDuplicates) {
    console.error(
      `  - ${dup.url}\n      used by: ${dup.first.id} (${dup.first.name})\n      and:     ${dup.second.id} (${dup.second.name})`
    );
  }
}

if (invalidSlugs.length > 0) {
  failed = true;
  console.error(`ERROR: Found ${invalidSlugs.length} invalid or mismatched subCategory slug(s):`);
  for (const item of invalidSlugs) {
    console.error(
      `  - ${item.id} (${item.name}) [${item.category}]: subCategory='${item.subCategory}' (expected one of: ${item.allowed})`
    );
  }
}

if (failed) {
  process.exit(1);
}

console.log(
  `OK: Verified ${productsCount.length} products — all image URLs are unique and all subCategory slugs match folder definitions.`
);
