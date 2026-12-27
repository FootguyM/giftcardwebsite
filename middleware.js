// Alte Adressen sind abgeschaltet – die Seite ist nur noch unter wahlkarte-online.vercel.app erreichbar.
// Die Domains bleiben am Projekt hängen, damit niemand anderes sie übernehmen kann.
const OLD_HOSTS = ['kartenwahl.vercel.app', 'meinewahlkarte.vercel.app', 'wkarte.vercel.app', 'wahlkarte-de.vercel.app', 'wahlkartee.vercel.app', 'wahlkarte.vercel.app', 'wunschschein.vercel.app', 'giftcardwebsite.vercel.app'];

const PAGE = `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Nicht mehr verfügbar</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f7f2ea;color:#2a2420;font:17px/1.5 system-ui,sans-serif;text-align:center;padding:24px}h1{font-size:24px;margin:0 0 8px}p{margin:0;color:#6f655c}</style></head>
<body><div><h1>Diese Adresse ist nicht mehr verfügbar.</h1><p>This address is no longer available.</p></div></body></html>`;

export default function middleware(request) {
  const host = (request.headers.get('host') || '').toLowerCase().split(':')[0];
  if (!OLD_HOSTS.includes(host)) return;
  const isApi = new URL(request.url).pathname.startsWith('/api/');
  return new Response(isApi ? JSON.stringify({ error: 'gone' }) : PAGE, {
    status: 410,
    headers: {
      'Content-Type': isApi ? 'application/json; charset=utf-8' : 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex',
    },
  });
}
