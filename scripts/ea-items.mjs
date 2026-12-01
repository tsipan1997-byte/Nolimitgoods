// Друкує JSON {"<auction id>": ["<item>", ...]} — відкриті лоти Euro Auctions, які зараз показуються на сайті
// (той самий список AUCTION_LOTS, що й на nolimitgoods.com/aukciony: без закритих торгів і заборонених домів).
// Використання: node scripts/ea-items.mjs   → вивід передати у window.__EA_ITEMS для scripts/ea-scrape.js
import { register } from 'node:module';
register('data:text/javascript,' + encodeURIComponent(`
export async function resolve(s, c, next) {
  try { return await next(s, c); } catch (e) {
    if (s.startsWith('.') && !/\\.[a-z]+$/.test(s)) return next(s + '.ts', c);
    throw e;
  }
}`));
const { AUCTION_LOTS } = await import('../lib/auction-lots.ts');
const out = {};
for (const l of AUCTION_LOTS) {
  if (!l.auction.startsWith('ea-') || !l.item) continue;
  (out[l.auction] ??= []).push(l.item);
}
for (const k in out) out[k] = [...new Set(out[k])];
console.log(JSON.stringify(out));
