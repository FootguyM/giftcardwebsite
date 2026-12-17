import { SITE, SHOPS, REGIONS, DISPLAY_CURRENCIES } from '../lib/config.js';

// Wechselkurse (EZB, über frankfurter.dev) – nur zur Anzeige. Alles wird weiterhin in € gebucht.
let cache = { at: 0, rates: null, date: null };

async function getRates() {
  if (cache.rates && Date.now() - cache.at < 3 * 3600_000) return cache;
  try {
    const r = await fetch(`https://api.frankfurter.dev/v1/latest?base=EUR&symbols=${DISPLAY_CURRENCIES.filter((c) => c !== 'EUR').join(',')}`, {
      signal: AbortSignal.timeout(2500),
    });
    if (!r.ok) throw new Error(`rates ${r.status}`);
    const d = await r.json();
    cache = { at: Date.now(), rates: { EUR: 1, ...d.rates }, date: d.date };
  } catch (e) {
    console.error('Wechselkurse nicht verfügbar:', e.message);
  }
  return cache;
}

export default async function handler(req, res) {
  const { rates, date } = await getRates();
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400');
  res.end(JSON.stringify({ ...SITE, shops: SHOPS, regions: REGIONS, rates, ratesDate: date }));
}
