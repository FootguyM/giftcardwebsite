// Minimaler Redis-Client über die Upstash-REST-API (keine Abhängigkeiten).
// Auf Vercel werden die Variablen von der Upstash-Integration automatisch gesetzt
// (KV_REST_API_URL / KV_REST_API_TOKEN). Lokal (LOCAL_DEV=1) ohne diese Variablen
// wird ein In-Memory-Speicher benutzt.

const URL_ = (process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || '').replace(/\/+$/, '');
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || '';
const useMemory = !URL_ || !TOKEN;

export function storeReady() {
  return !useMemory || process.env.LOCAL_DEV === '1';
}

async function rest(path, body) {
  const r = await fetch(URL_ + path, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || `Redis HTTP ${r.status}`);
  return data;
}

export async function cmd(...args) {
  if (useMemory) return memCmd(args);
  const d = await rest('', args.map(String));
  if (d.error) throw new Error(d.error);
  return d.result;
}

export async function pipeline(cmds) {
  if (!cmds.length) return [];
  if (useMemory) return cmds.map(memCmd);
  const d = await rest('/pipeline', cmds.map((c) => c.map(String)));
  return d.map((x) => {
    if (x.error) throw new Error(x.error);
    return x.result;
  });
}

// Transaktion: alle Befehle werden gemeinsam und ohne Unterbrechung ausgeführt (MULTI/EXEC).
// Entweder kommen alle an oder – bei einem Fehler im Request – keiner.
export async function tx(cmds) {
  if (!cmds.length) return [];
  if (useMemory) return cmds.map(memCmd);
  const d = await rest('/multi-exec', cmds.map((c) => c.map(String)));
  if (!Array.isArray(d)) throw new Error(d.error || 'Redis transaction failed');
  return d.map((x) => {
    if (x.error) throw new Error(x.error);
    return x.result;
  });
}

// ---------- In-Memory-Ersatz für die lokale Entwicklung ----------
const mem = globalThis.__giftMem || (globalThis.__giftMem = { kv: new Map(), exp: new Map() });

function alive(key) {
  const e = mem.exp.get(key);
  if (e && e <= Date.now()) {
    mem.kv.delete(key);
    mem.exp.delete(key);
  }
  return mem.kv.has(key);
}

function memCmd(args) {
  let [op, key, ...rest] = args;
  op = String(op);
  switch (op.toUpperCase()) {
    case 'GET':
      return alive(key) ? mem.kv.get(key) : null;
    case 'MGET':
      return [key, ...rest].map((k) => (alive(k) ? mem.kv.get(k) : null));
    case 'SET': {
      const [val, ...opts] = rest;
      const up = opts.map((o) => String(o).toUpperCase());
      if (up.includes('NX') && alive(key)) return null;
      mem.kv.set(key, String(val));
      mem.exp.delete(key);
      const ex = up.indexOf('EX');
      if (ex >= 0) mem.exp.set(key, Date.now() + Number(opts[ex + 1]) * 1000);
      const px = up.indexOf('PX');
      if (px >= 0) mem.exp.set(key, Date.now() + Number(opts[px + 1]));
      return 'OK';
    }
    case 'DEL':
      return [key, ...rest].filter((k) => mem.kv.delete(k)).length;
    case 'INCR':
    case 'INCRBY':
    case 'DECRBY': {
      const by = op.toUpperCase() === 'INCR' ? 1 : Number(rest[0]) * (op.toUpperCase() === 'DECRBY' ? -1 : 1);
      const v = (alive(key) ? Number(mem.kv.get(key)) : 0) + by;
      mem.kv.set(key, String(v));
      return v;
    }
    case 'EXPIRE':
      if (!alive(key)) return 0;
      mem.exp.set(key, Date.now() + Number(rest[0]) * 1000);
      return 1;
    case 'LPUSH': {
      const list = alive(key) ? mem.kv.get(key) : [];
      for (const v of rest) list.unshift(String(v));
      mem.kv.set(key, list);
      return list.length;
    }
    case 'LRANGE': {
      if (!alive(key)) return [];
      const list = mem.kv.get(key);
      const start = Number(rest[0]);
      const stop = Number(rest[1]);
      return list.slice(start, stop < 0 ? list.length + stop + 1 : stop + 1);
    }
    default:
      throw new Error(`Memory store: ${op} not supported`);
  }
}
