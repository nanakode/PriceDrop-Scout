export function parseTracked(text){
  return text.split(/\n+/)
    .map(l=>l.trim())
    .filter(l=>l && !l.startsWith('#'))
    .map(l=>{
      const [url, thr, cur] = l.split(/\s+/);
      const threshold = Number(thr);
      if(!url || !Number.isFinite(threshold)) throw new Error('Malformed tracked entry: '+l);
      return { url, threshold, currency: cur || 'USD' };
    });
}
