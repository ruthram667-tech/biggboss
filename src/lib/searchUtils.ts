import type { Product } from '@/lib/constants';

const TAMIL_KEYWORD_MAP: Record<string, string[]> = {
  'சட்டை': ['shirt', 'shirts'],
  'சட்டைகள்': ['shirt', 'shirts'],
  'பேண்ட்': ['pant', 'pants', 'trouser', 'jeans'],
  'பேண்ட்கள்': ['pant', 'pants', 'trouser', 'jeans'],
  'டி-சர்ட்': ['tshirt', 'tshirts', 'tee'],
  'டிசர்ட்': ['tshirt', 'tshirts', 'tee'],
  'ஜாக்கெட்': ['jacket', 'jackets', 'bomber', 'blazer'],
  'ஜாக்கெட்டுகள்': ['jacket', 'jackets', 'bomber', 'blazer'],
  'குர்தா': ['kurta', 'ethnic', 'festive'],
  'ஜீன்ஸ்': ['jeans', 'denim'],
  'காட்டன்': ['cotton', 'linen'],
  'பட்டு': ['silk', 'kurta'],
};

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  const curr = new Array<number>(b.length + 1);

  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(
        prev[j] + 1,
        curr[j - 1] + 1,
        prev[j - 1] + cost
      );
    }
    for (let j = 0; j <= b.length; j++) {
      prev[j] = curr[j];
    }
  }
  return prev[b.length];
}

export function expandQueryTokens(rawQuery: string): string[] {
  const trimmed = rawQuery.trim().toLowerCase();
  if (!trimmed) return [];

  const tokens = trimmed.split(/\s+/);
  const expanded = new Set<string>(tokens);

  for (const token of tokens) {
    for (const [taKey, enList] of Object.entries(TAMIL_KEYWORD_MAP)) {
      if (token.includes(taKey) || taKey.includes(token)) {
        enList.forEach((w) => expanded.add(w));
      }
    }
  }

  return Array.from(expanded);
}

export function searchProducts(products: Product[], rawQuery: string): Product[] {
  const tokens = expandQueryTokens(rawQuery);
  if (tokens.length === 0) return [];

  const scored: { product: Product; score: number }[] = [];

  for (const product of products) {
    const haystack = [
      product.name,
      product.category,
      product.subCategory ?? '',
      product.fabric ?? '',
      product.fit ?? '',
      product.description ?? '',
      ...product.colors,
    ]
      .join(' ')
      .toLowerCase();

    const words = haystack.split(/[\s,/.-]+/).filter(Boolean);
    let score = 0;

    for (const token of tokens) {
      if (product.name.toLowerCase().includes(token)) {
        score += 10;
        continue;
      }
      if (haystack.includes(token)) {
        score += 6;
        continue;
      }
      // Fuzzy tolerance (Levenshtein <= 2 for tokens of length >= 4)
      if (token.length >= 4) {
        const hasFuzzyMatch = words.some(
          (w) => Math.abs(w.length - token.length) <= 2 && levenshtein(token, w) <= 2
        );
        if (hasFuzzyMatch) {
          score += 3;
        }
      }
    }

    if (score > 0) {
      scored.push({ product, score });
    }
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.product);
}

export function getAvailableBranches(product: Product): string[] {
  if (!product.branchStock) {
    return ['Periyakulam', 'Theni', 'Batlagundu'];
  }
  return Object.entries(product.branchStock)
    .filter(([, count]) => count > 0)
    .map(([branch]) => branch);
}
