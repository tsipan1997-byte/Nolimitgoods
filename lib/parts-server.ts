// Тільки для сервера (збірка сторінок і sitemap): читаємо повний каталог з диска.
import fs from 'fs';
import path from 'path';
import { CATALOG, partSlug, type CatalogItem } from './catalog';

let cache: CatalogItem[] | null = null;

export function allParts(): CatalogItem[] {
  if (cache) return cache;
  const extra: CatalogItem[] = [];
  for (const f of ['public/data/catalog-kramp.json', 'public/data/catalog-pall.json']) {
    try {
      extra.push(...JSON.parse(fs.readFileSync(path.join(process.cwd(), f), 'utf8')));
    } catch {
      // файл відсутній — пропускаємо
    }
  }
  const seen = new Set<string>();
  const out: CatalogItem[] = [];
  for (const i of [...CATALOG, ...extra]) {
    const s = partSlug(i);
    if (!s || seen.has(s)) continue;
    seen.add(s);
    out.push(i);
  }
  cache = out;
  return out;
}

export function findPart(slug: string): CatalogItem | undefined {
  return allParts().find((i) => partSlug(i) === slug);
}

// Схожі позиції: той самий бренд і група, потім та сама група й категорія
export function relatedParts(item: CatalogItem, n = 8): CatalogItem[] {
  const all = allParts().filter((i) => i.id !== item.id);
  const a = all.filter((i) => i.brand === item.brand && i.group === item.group);
  const b = all.filter((i) => i.brand !== item.brand && i.group === item.group && i.category === item.category);
  return [...a, ...b].slice(0, n);
}

// Позиції Pall певних лінійок (для сторінок /pall/...): спочатку за порядком лінійок, далі дешевші
export function pallItems(series: string[]): CatalogItem[] {
  const order = new Map(series.map((s, i) => [s, i]));
  return allParts()
    .filter((i) => i.brand === 'Pall' && i.series && order.has(i.series))
    .sort((a, b) => (order.get(a.series!)! - order.get(b.series!)!) || a.supplierPrice - b.supplierPrice);
}
