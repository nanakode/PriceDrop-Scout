import { parseTracked } from './parser.js';
export async function run(argv){
  const args = argv.slice(2);
  if(args.includes('--help')){
    console.log('Usage: pds add <url> --threshold <price>');
    return;
  }
  console.log('PriceDrop Scout (stub)');
}
