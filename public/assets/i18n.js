// Übersetzungen DE / EN
const DICT = {
  de: {
    'nav.redeem': 'Einlösen',
    'nav.how': "So geht's",
    'hero.kicker': 'Wunsch-Gutschein',
    'hero.title': 'Ein Gutschein.<br><em>Deine Wahl.</em>',
    'hero.sub': 'Gib deinen Code ein, such dir einen Shop aus – und dein Gutschein ist innerhalb von höchstens {days} Tagen bei dir.',
    'step1.label': 'Dein Gutscheincode',
    'step1.btn': 'Code prüfen',
    'step1.valid': 'Gültig! Dein Guthaben:',
    'step2.title': 'Wo möchtest du einkaufen?',
    'step2.search': 'Shop suchen …',
    'step2.none': 'Kein Shop gefunden.',
    'step3.title': 'Wohin dürfen wir ihn schicken?',
    'step3.name': 'Dein Name',
    'step3.email': 'Deine E-Mail-Adresse',
    'step3.summary': '{value} bei {shop}',
    'step3.hint': 'Nach dem Einlösen dauert es bis zu {days} Tage, bis dein Gutschein ankommt. Du bekommst einen Link, unter dem du den Stand jederzeit siehst.',
    'step3.btn': 'Jetzt verbindlich einlösen',
    'back': 'Zurück',
    'change': 'ändern',
    'done.title': 'Geschafft – dein Gutschein ist unterwegs!',
    'done.text': 'Dein {shop}-Gutschein über {value} kommt spätestens am <b>{date}</b>.',
    'done.mailed': 'Wir haben dir eine Bestätigung per E-Mail geschickt.',
    'done.save': 'Speichere dir diesen Link – dort erscheint dein Gutschein:',
    'done.open': 'Status öffnen',
    'done.again': 'Weiteren Code einlösen',
    'copy': 'Kopieren',
    'copied': 'Kopiert ✓',
    'how.title': "So funktioniert's",
    'how.1t': 'Code eingeben',
    'how.1d': 'Den Code findest du auf deiner Karte oder in deiner Nachricht.',
    'how.2t': 'Shop wählen',
    'how.2d': 'Du entscheidest, wo du dein Guthaben ausgeben möchtest.',
    'how.3t': 'Gutschein erhalten',
    'how.3d': 'Innerhalb von bis zu {days} Tagen ist dein Gutschein da.',
    'footer': 'Fragen? Wende dich an die Person, von der du den Gutschein bekommen hast.',
    'cat.all': 'Alles', 'cat.fashion': 'Mode', 'cat.home': 'Wohnen', 'cat.tech': 'Technik',
    'cat.gaming': 'Gaming', 'cat.entertainment': 'Streaming', 'cat.books': 'Bücher',
    'cat.beauty': 'Beauty', 'cat.food': 'Essen', 'cat.sport': 'Sport',
    'err.invalid': 'Diesen Code kennen wir leider nicht. Bitte prüfe deine Eingabe.',
    'err.redeemed': 'Dieser Code wurde bereits eingelöst.',
    'err.rate_limited': 'Zu viele Versuche. Bitte versuche es in einer Stunde erneut.',
    'err.email': 'Bitte gib eine gültige E-Mail-Adresse ein.',
    'err.name': 'Bitte gib deinen Namen ein.',
    'err.shop': 'Bitte wähle einen Shop.',
    'err.storage': 'Die Datenbank ist noch nicht eingerichtet.',
    'err.server': 'Da ist etwas schiefgelaufen. Bitte versuche es später erneut.',
    'err.unauthorized': 'Falscher Admin-Schlüssel.',
    'err.admin_not_configured': 'ADMIN_SECRET ist auf dem Server nicht gesetzt (mind. 8 Zeichen).',
    'err.notfound': 'Diesen Gutschein-Status gibt es nicht.',
    'err.voucher': 'Bitte gib den Gutscheincode oder Link ein.',
    'status.title': 'Dein Gutschein',
    'status.received': 'Eingelöst',
    'status.processing': 'In Bearbeitung',
    'status.delivered': 'Zugestellt',
    'status.pendingText': 'Wir besorgen gerade deinen Gutschein. Er erscheint spätestens am <b>{date}</b> hier auf dieser Seite.',
    'status.deliveredText': 'Viel Spaß beim Einkaufen!',
    'status.voucher': 'Gutscheincode / Link',
    'status.pin': 'PIN',
    'status.note': 'Hinweis',
    'status.redeemedOn': 'Eingelöst am {date}',
    'status.bookmark': 'Tipp: Speichere dir diese Seite als Lesezeichen.',
    'admin.title': 'Admin',
    'admin.key': 'Admin-Schlüssel',
    'admin.login': 'Anmelden',
    'admin.logout': 'Abmelden',
    'admin.copyLink': 'Admin-Link kopieren',
    'admin.tabReds': 'Einlösungen',
    'admin.tabCodes': 'Codes',
    'admin.gen': 'Neue Codes erzeugen',
    'admin.count': 'Anzahl',
    'admin.value': 'Wert (€)',
    'admin.note': 'Notiz (optional, z. B. „Für Lisa")',
    'admin.genBtn': 'Codes erzeugen',
    'admin.newCodes': '{n} neue Codes',
    'admin.copyAll': 'Alle kopieren',
    'admin.csv': 'CSV herunterladen',
    'admin.filterAll': 'Alle',
    'admin.open': 'Offen',
    'admin.redeemed': 'Eingelöst',
    'admin.revoked': 'Gesperrt',
    'admin.revoke': 'Sperren',
    'admin.revokeConfirm': 'Code {code} wirklich sperren? Er kann danach nicht mehr eingelöst werden.',
    'admin.copyCode': 'Code',
    'admin.copyRedeemLink': 'Einlöse-Link',
    'admin.empty': 'Noch nichts da.',
    'admin.pending': 'Offen',
    'admin.overdue': 'Überfällig',
    'admin.dueOn': 'fällig bis {date}',
    'admin.deliveredOn': 'zugestellt am {date}',
    'admin.deliver': 'Gutschein zustellen',
    'admin.voucher': 'Gutscheincode oder Link',
    'admin.pin': 'PIN (optional)',
    'admin.dNote': 'Hinweis (optional)',
    'admin.send': 'Als zugestellt markieren',
    'admin.undo': 'Zurücksetzen',
    'admin.statusPage': 'Status-Seite',
    'admin.stats': '{pending} offen · {overdue} überfällig · {done} zugestellt',
    'admin.mailed': 'E-Mail wurde verschickt.',
    'admin.created': 'erstellt',
    'admin.noteShort': 'Notiz',
  },
  en: {
    'nav.redeem': 'Redeem',
    'nav.how': 'How it works',
    'hero.kicker': 'Choice voucher',
    'hero.title': 'One voucher.<br><em>Your choice.</em>',
    'hero.sub': 'Enter your code, pick a shop – and your voucher will be with you within {days} days at most.',
    'step1.label': 'Your voucher code',
    'step1.btn': 'Check code',
    'step1.valid': 'Valid! Your balance:',
    'step2.title': 'Where would you like to shop?',
    'step2.search': 'Search shops …',
    'step2.none': 'No shop found.',
    'step3.title': 'Where should we send it?',
    'step3.name': 'Your name',
    'step3.email': 'Your email address',
    'step3.summary': '{value} at {shop}',
    'step3.hint': 'After redeeming, it takes up to {days} days for your voucher to arrive. You will get a link where you can check its status any time.',
    'step3.btn': 'Redeem now',
    'back': 'Back',
    'change': 'change',
    'done.title': 'Done – your voucher is on its way!',
    'done.text': 'Your {shop} voucher worth {value} will arrive by <b>{date}</b> at the latest.',
    'done.mailed': 'We have sent you a confirmation email.',
    'done.save': 'Save this link – your voucher will appear there:',
    'done.open': 'Open status',
    'done.again': 'Redeem another code',
    'copy': 'Copy',
    'copied': 'Copied ✓',
    'how.title': 'How it works',
    'how.1t': 'Enter code',
    'how.1d': 'You will find the code on your card or in your message.',
    'how.2t': 'Pick a shop',
    'how.2d': 'You decide where to spend your balance.',
    'how.3t': 'Get your voucher',
    'how.3d': 'Your voucher arrives within up to {days} days.',
    'footer': 'Questions? Contact the person who gave you the voucher.',
    'cat.all': 'Everything', 'cat.fashion': 'Fashion', 'cat.home': 'Home', 'cat.tech': 'Tech',
    'cat.gaming': 'Gaming', 'cat.entertainment': 'Streaming', 'cat.books': 'Books',
    'cat.beauty': 'Beauty', 'cat.food': 'Food', 'cat.sport': 'Sports',
    'err.invalid': "We don't recognise this code. Please check your input.",
    'err.redeemed': 'This code has already been redeemed.',
    'err.rate_limited': 'Too many attempts. Please try again in an hour.',
    'err.email': 'Please enter a valid email address.',
    'err.name': 'Please enter your name.',
    'err.shop': 'Please pick a shop.',
    'err.storage': 'The database has not been set up yet.',
    'err.server': 'Something went wrong. Please try again later.',
    'err.unauthorized': 'Wrong admin key.',
    'err.admin_not_configured': 'ADMIN_SECRET is not set on the server (min. 8 characters).',
    'err.notfound': 'This voucher status does not exist.',
    'err.voucher': 'Please enter the voucher code or link.',
    'status.title': 'Your voucher',
    'status.received': 'Redeemed',
    'status.processing': 'Processing',
    'status.delivered': 'Delivered',
    'status.pendingText': "We're getting your voucher ready. It will appear on this page by <b>{date}</b> at the latest.",
    'status.deliveredText': 'Happy shopping!',
    'status.voucher': 'Voucher code / link',
    'status.pin': 'PIN',
    'status.note': 'Note',
    'status.redeemedOn': 'Redeemed on {date}',
    'status.bookmark': 'Tip: bookmark this page.',
    'admin.title': 'Admin',
    'admin.key': 'Admin key',
    'admin.login': 'Sign in',
    'admin.logout': 'Sign out',
    'admin.copyLink': 'Copy admin link',
    'admin.tabReds': 'Redemptions',
    'admin.tabCodes': 'Codes',
    'admin.gen': 'Generate new codes',
    'admin.count': 'Quantity',
    'admin.value': 'Value (€)',
    'admin.note': 'Note (optional, e.g. "For Lisa")',
    'admin.genBtn': 'Generate codes',
    'admin.newCodes': '{n} new codes',
    'admin.copyAll': 'Copy all',
    'admin.csv': 'Download CSV',
    'admin.filterAll': 'All',
    'admin.open': 'Open',
    'admin.redeemed': 'Redeemed',
    'admin.revoked': 'Revoked',
    'admin.revoke': 'Revoke',
    'admin.revokeConfirm': 'Really revoke code {code}? It can no longer be redeemed afterwards.',
    'admin.copyCode': 'Code',
    'admin.copyRedeemLink': 'Redeem link',
    'admin.empty': 'Nothing here yet.',
    'admin.pending': 'Open',
    'admin.overdue': 'Overdue',
    'admin.dueOn': 'due by {date}',
    'admin.deliveredOn': 'delivered on {date}',
    'admin.deliver': 'Deliver voucher',
    'admin.voucher': 'Voucher code or link',
    'admin.pin': 'PIN (optional)',
    'admin.dNote': 'Note (optional)',
    'admin.send': 'Mark as delivered',
    'admin.undo': 'Reset',
    'admin.statusPage': 'Status page',
    'admin.stats': '{pending} open · {overdue} overdue · {done} delivered',
    'admin.mailed': 'Email sent.',
    'admin.created': 'created',
    'admin.noteShort': 'Note',
  },
};

function detect() {
  try {
    const saved = localStorage.getItem('lang');
    if (saved === 'de' || saved === 'en') return saved;
  } catch {}
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'de' || q === 'en') return q;
  return (navigator.language || 'de').toLowerCase().startsWith('de') ? 'de' : 'en';
}

let lang = detect();
const globals = {};

export const getLang = () => lang;
export const setGlobals = (g) => Object.assign(globals, g);

export function t(key, vars = {}) {
  const s = DICT[lang][key] ?? DICT.de[key] ?? key;
  const all = { ...globals, ...vars };
  return s.replace(/\{(\w+)\}/g, (_, k) => (all[k] ?? `{${k}}`));
}

export function money(value, currency = 'EUR') {
  return new Intl.NumberFormat(lang === 'de' ? 'de-DE' : 'en-GB', { style: 'currency', currency }).format(value);
}

export function fmtDate(ts, opts = { dateStyle: 'long' }) {
  return new Intl.DateTimeFormat(lang === 'de' ? 'de-DE' : 'en-GB', opts).format(new Date(ts));
}

export function apply(root = document) {
  document.documentElement.lang = lang;
  root.querySelectorAll('[data-i18n]').forEach((el) => (el.textContent = t(el.dataset.i18n)));
  root.querySelectorAll('[data-i18n-html]').forEach((el) => (el.innerHTML = t(el.dataset.i18nHtml)));
  root.querySelectorAll('[data-i18n-ph]').forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
  document.querySelectorAll('.lang-switch button').forEach((b) => b.classList.toggle('active', b.dataset.lang === lang));
}

export function setLang(l) {
  lang = l === 'en' ? 'en' : 'de';
  try { localStorage.setItem('lang', lang); } catch {}
  apply();
  window.dispatchEvent(new Event('langchange'));
}

export function initLangSwitch() {
  document.querySelectorAll('.lang-switch button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  apply();
}

export async function api(path, { method = 'GET', body, key } = {}) {
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  if (key) headers.Authorization = `Bearer ${key}`;
  let r;
  try {
    r = await fetch(path, { method, headers, body: body ? JSON.stringify(body) : undefined });
  } catch {
    throw Object.assign(new Error('server'), { code: 'server' });
  }
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(data.error || 'server'), { code: data.error || 'server' });
  return data;
}

export const errText = (e) => t(`err.${e.code || 'server'}`);

export async function copyText(text, btn) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch {}
    ta.remove();
  }
  if (btn) {
    const old = btn.textContent;
    btn.textContent = t('copied');
    setTimeout(() => (btn.textContent = old), 1500);
  }
}

export const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export function shopHue(id) {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 360;
  return h;
}
