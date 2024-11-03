import fs from 'fs';
import { parseTracked } from './parser.js';
import { fetchPrice } from './fetcher.js';

export async function cmdCheck(file){
  const text = fs.readFileSync(file, 'utf8');
  const items = parseTracked(text);
  const results = [];
  for(const it of items){
    const r = await fetchPrice(it.url);
    const drop = r.price <= it.threshold;
    results.push({ ...it, current: r.price, hit: drop });
  }
  return results;
}
