import { parseTracked } from '../src/parser.js';
const input = `# a\nhttps://x 100 USD\n`;
const items = parseTracked(input);
console.log(items.length === 1 && items[0].threshold === 100 ? 'ok' : 'fail');
