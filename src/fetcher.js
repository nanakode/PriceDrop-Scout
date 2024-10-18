export async function fetchPrice(url){
  // stub: pretend to fetch; return random price for now
  const base = 150 + Math.floor(Math.random()*120);
  return { price: base + Math.random(), currency: 'USD', url };
}
