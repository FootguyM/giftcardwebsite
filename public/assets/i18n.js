// Übersetzungen DE / EN
const DICT = {
  de: {
    'reg.worldwide': 'weltweit',
    'reg.tr': 'Türkei',
    'reg.pl': 'Polen',
    'reg.nl': 'Niederlande',
    'reg.es': 'Spanien',
    'reg.fr': 'Frankreich',
    'reg.uk': 'Großbritannien',
    'reg.ch': 'Schweiz',
    'reg.at': 'Österreich',
    'reg.de': 'Deutschland',
    'card.caption': 'Der Code steht auf der Rückseite deiner Karte.',
    'card.fine': 'Einlösbar auf wahlkarte.vercel.app · ohne Ablaufdatum',
    'card.code': 'Code',
    'facts': 'Kein Ablaufdatum · ab 5 € aufteilbar · Gutschein innerhalb von {days} Tagen',
    'nav.shops': 'Shops',
    'nav.faq': 'Fragen',
    'trust.1': 'Kein Ablaufdatum',
    'trust.2': 'Frei aufteilbar ab 5 €',
    'trust.3': 'Gutschein in max. {days} Tagen',
    'shops.title': 'Wo du einlösen kannst',
    'shops.sub': '{n} Shops. Die Kürzel zeigen, in welchen Ländern ein Gutschein gilt.',
    'faq.title': 'Häufige Fragen',
    'faq.1q': 'Wie lange dauert es, bis mein Gutschein da ist?',
    'faq.1a': 'Höchstens {days} Tage nach dem Einlösen. Du siehst den Stand jederzeit in deinem Verlauf und auf der Status-Seite.',
    'faq.2q': 'Verfällt mein Guthaben?',
    'faq.2a': 'Nein. Dein Guthaben bleibt auf deinem Konto, bis du es nutzt.',
    'faq.3q': 'Kann ich mein Guthaben auf mehrere Shops aufteilen?',
    'faq.3a': 'Ja. Du wählst bei jeder Einlösung Shop und Betrag (ab 5 €) – der Rest bleibt für später.',
    'faq.4q': 'Brauche ich ein Benutzerkonto?',
    'faq.4a': 'Nein. Beim ersten Aufladen bekommst du automatisch einen persönlichen Konto-Link. Speichere ihn gut – damit kommst du von jedem Gerät an dein Guthaben.',
    'faq.5q': 'Was ist, wenn ich meinen Konto-Link verliere?',
    'faq.5a': 'Auf dem Gerät, mit dem du aufgeladen hast, findest du dein Guthaben unter „Mein Guthaben". Sonst wende dich an die Person, von der du den Code hast.',
    'faq.6q': 'In welchen Ländern kann ich die Gutscheine nutzen?',
    'faq.6a': 'Das hängt vom Shop ab. In der Liste steht bei jedem Shop, in welchen Ländern der Gutschein gilt („weltweit" oder Länderkürzel wie DE, AT, US).',
    'nav.wallet': 'Mein Guthaben',
    'nav.how': "So geht's",
    'hero.kicker': 'Die Gutscheinkarte mit freier Wahl',
    'hero.title': 'Wahlkarte einlösen',
    'hero.sub': 'Gib den Code von der Rückseite deiner Karte ein. Das Guthaben landet auf deinem Konto, und du tauschst es bei einem von {n} Shops gegen einen Gutschein – ganz oder in Teilen, jetzt oder später.',
    'top.label': 'Code',
    'top.btn': 'Einlösen',
    'top.hasWallet': 'Dein Guthaben',
    'top.open': 'Konto öffnen',
    'top.newHint': 'Beim ersten Einlösen bekommst du ein Guthabenkonto – ohne Anmeldung.',
    'how.title': "So funktioniert's",
    'how.1t': 'Code aufladen',
    'how.1d': 'Gib den Code von deiner Karte ein. Der Betrag landet auf deinem Wahlkarte-Guthaben – mehrere Codes addieren sich.',
    'how.2t': 'Guthaben sammeln',
    'how.2d': 'Lass das Guthaben stehen, so lange du willst – es verfällt nicht.',
    'how.3t': 'Gutscheine wählen',
    'how.3d': 'Tausche beliebige Beträge gegen Shop-Gutscheine. Sie kommen innerhalb von bis zu {days} Tagen.',
    'footer': 'Fragen zu deinem Code? Wende dich an die Person, von der du die Karte hast.',

    'w.title': 'Dein Guthaben',
    'w.available': 'Verfügbar',
    'w.link': 'Dein Konto-Link',
    'w.linkHint': 'Speichere diesen Link – damit kommst du von jedem Gerät an dein Guthaben. Wer den Link hat, kann das Guthaben nutzen.',
    'w.toppedUp': '{amount} gutgeschrieben.',
    'w.newWallet': 'Dein Guthabenkonto wurde erstellt. Speichere dir unten den Konto-Link.',
    'w.tabRedeem': 'Gutschein holen',
    'w.tabTopup': 'Aufladen',
    'w.tabHistory': 'Verlauf',
    'w.step1': 'Wo möchtest du einkaufen?',
    'w.step2': 'Wie viel möchtest du umwandeln?',
    'w.step3': 'Wohin dürfen wir den Gutschein schicken?',
    'w.amount': 'Betrag (€)',
    'w.all': 'Alles',
    'w.minHint': 'Mindestens {min}, höchstens dein Guthaben.',
    'w.next': 'Weiter',
    'w.summary': '{value} bei {shop}',
    'w.hint': 'Der Betrag wird sofort von deinem Guthaben abgezogen. Dein Gutschein kommt innerhalb von bis zu {days} Tagen.',
    'w.confirm': 'Verbindlich einlösen',
    'w.doneTitle': 'Dein Gutschein ist unterwegs!',
    'w.doneText': 'Dein {shop}-Gutschein über {value} kommt spätestens am <b>{date}</b>. Du findest ihn dann im Verlauf und unter dem Status-Link.',
    'w.another': 'Weiteren Gutschein holen',
    'w.empty': 'Dein Guthaben ist leer. Lade einen Gutscheincode auf, um loszulegen.',
    'w.tooLow': 'Du brauchst mindestens {min} Guthaben, um einen Gutschein zu holen.',
    'w.noHistory': 'Noch keine Buchungen.',
    'w.evTopup': 'Aufgeladen',
    'w.evRedeem': '{shop}-Gutschein',
    'w.evRefund': 'Erstattung ({shop})',
    'w.open': 'Status',
    'w.notFound': 'Dieses Guthabenkonto gibt es nicht. Prüfe deinen Konto-Link oder lade einen Code auf, um ein neues Konto zu erstellen.',
    'w.toStart': 'Zur Startseite',
    'w.forget': 'Auf diesem Gerät abmelden',
    'w.forgetConfirm': 'Konto auf diesem Gerät vergessen? Ohne deinen Konto-Link kommst du dann nicht mehr an dein Guthaben.',
    'w.toWallet': 'Zu meinem Guthaben',
    'cur.note': 'Umrechnung nur zur Orientierung (EZB-Kurs vom {date}). Abgerechnet wird in Euro.',
    'cur.label': 'Währung',

    'step3.name': 'Dein Name',
    'step3.email': 'Deine E-Mail-Adresse',
    'step2.search': 'Suchen …',
    'step2.none': 'Kein Shop gefunden.',
    'back': 'Zurück',
    'change': 'ändern',
    'copy': 'Kopieren',
    'copied': 'Kopiert ✓',
    'cat.all': 'Alles', 'cat.fashion': 'Mode', 'cat.home': 'Wohnen', 'cat.tech': 'Technik',
    'cat.gaming': 'Gaming', 'cat.entertainment': 'Streaming', 'cat.books': 'Bücher',
    'cat.beauty': 'Beauty & Drogerie', 'cat.food': 'Essen', 'cat.sport': 'Sport',
    'cat.apps': 'Apps', 'cat.travel': 'Reisen & Freizeit',
    'f.allCats': 'Alle',
    'f.allRegions': 'Alle Länder',
    'f.region': 'Land',
    'reg.global': 'Weltweit', 'reg.de': 'Deutschland', 'reg.at': 'Österreich', 'reg.ch': 'Schweiz',
    'reg.us': 'USA', 'reg.uk': 'Großbritannien', 'reg.fr': 'Frankreich', 'reg.es': 'Spanien',
    'reg.it': 'Italien', 'reg.nl': 'Niederlande', 'reg.pl': 'Polen', 'reg.tr': 'Türkei',

    'err.invalid': 'Diesen Code kennen wir leider nicht. Bitte prüfe deine Eingabe.',
    'err.redeemed': 'Dieser Code wurde bereits aufgeladen.',
    'err.rate_limited': 'Zu viele Versuche. Bitte versuche es in einer Stunde erneut.',
    'err.email': 'Bitte gib eine gültige E-Mail-Adresse ein.',
    'err.name': 'Bitte gib deinen Namen ein.',
    'err.shop': 'Bitte wähle einen Shop.',
    'err.amount': 'Bitte gib einen gültigen Betrag ein (mindestens {min}).',
    'err.balance': 'Dafür reicht dein Guthaben nicht.',
    'err.nowallet': 'Dieses Guthabenkonto gibt es nicht.',
    'err.state': 'Das geht in diesem Zustand nicht mehr. Bitte neu laden.',
    'err.storage': 'Die Datenbank ist noch nicht eingerichtet.',
    'err.server': 'Da ist etwas schiefgelaufen. Bitte versuche es später erneut.',
    'err.unauthorized': 'Falscher Admin-Schlüssel.',
    'err.admin_not_configured': 'ADMIN_SECRET ist auf dem Server nicht gesetzt (mind. 8 Zeichen).',
    'err.notfound': 'Diesen Gutschein-Status gibt es nicht.',
    'err.voucher': 'Bitte gib den Gutscheincode oder Link ein.',

    'status.title': 'Dein Gutschein',
    'status.received': 'Bestellt',
    'status.processing': 'In Bearbeitung',
    'status.delivered': 'Zugestellt',
    'status.canceled': 'Storniert',
    'status.pendingText': 'Wir besorgen gerade deinen Gutschein. Er erscheint spätestens am <b>{date}</b> hier auf dieser Seite.',
    'status.canceledText': 'Diese Bestellung wurde storniert. Der Betrag wurde deinem Guthaben wieder gutgeschrieben.',
    'status.deliveredText': 'Viel Spaß beim Einkaufen!',
    'status.voucher': 'Gutscheincode / Link',
    'status.pin': 'PIN',
    'status.note': 'Hinweis',
    'status.redeemedOn': 'Bestellt am {date}',
    'status.bookmark': 'Tipp: Speichere dir diese Seite als Lesezeichen.',

    'admin.title': 'Admin',
    'admin.key': 'Admin-Schlüssel',
    'admin.login': 'Anmelden',
    'admin.logout': 'Abmelden',
    'admin.copyLink': 'Admin-Link kopieren',
    'admin.tabReds': 'Bestellungen',
    'admin.tabCodes': 'Codes',
    'admin.tabWallets': 'Konten',
    'admin.gen': 'Neue Codes erzeugen',
    'admin.count': 'Anzahl',
    'admin.value': 'Wert (€)',
    'admin.note': 'Notiz (optional, z. B. „Für Lisa")',
    'admin.noteShort': 'Notiz',
    'admin.genBtn': 'Codes erzeugen',
    'admin.newCodes': '{n} neue Codes',
    'admin.copyAll': 'Alle kopieren',
    'admin.csv': 'CSV herunterladen',
    'admin.filterAll': 'Alle',
    'admin.open': 'Offen',
    'admin.redeemed': 'Aufgeladen',
    'admin.revoked': 'Gesperrt',
    'admin.revoke': 'Sperren',
    'admin.revokeConfirm': 'Code {code} wirklich sperren? Er kann danach nicht mehr aufgeladen werden.',
    'admin.copyCode': 'Code',
    'admin.copyRedeemLink': 'Auflade-Link',
    'admin.empty': 'Noch nichts da.',
    'admin.pending': 'Offen',
    'admin.overdue': 'Überfällig',
    'admin.dueOn': 'fällig bis {date}',
    'admin.deliveredOn': 'zugestellt am {date}',
    'admin.canceledOn': 'storniert am {date}',
    'admin.voucher': 'Gutscheincode oder Link',
    'admin.pin': 'PIN (optional)',
    'admin.dNote': 'Hinweis (optional)',
    'admin.send': 'Als zugestellt markieren',
    'admin.undo': 'Zurücksetzen',
    'admin.cancel': 'Stornieren & erstatten',
    'admin.cancelConfirm': 'Bestellung stornieren? {value} gehen zurück auf das Guthabenkonto.',
    'admin.statusPage': 'Status-Seite',
    'admin.wallet': 'Konto',
    'admin.stats': '{pending} offen · {overdue} überfällig · {done} zugestellt · {balance} Guthaben offen',
    'admin.created': 'erstellt',
    'admin.balance': 'Guthaben',
    'admin.openWallet': 'Öffnen',
  },
  en: {
    'reg.worldwide': 'worldwide',
    'reg.tr': 'Turkey',
    'reg.pl': 'Poland',
    'reg.nl': 'Netherlands',
    'reg.es': 'Spain',
    'reg.fr': 'France',
    'reg.uk': 'United Kingdom',
    'reg.ch': 'Switzerland',
    'reg.at': 'Austria',
    'reg.de': 'Germany',
    'card.caption': 'The code is on the back of your card.',
    'card.fine': 'Redeem at wahlkarte.vercel.app · no expiry date',
    'card.code': 'Code',
    'facts': 'No expiry date · split from €5 · voucher within {days} days',
    'nav.shops': 'Shops',
    'nav.faq': 'FAQ',
    'trust.1': 'No expiry date',
    'trust.2': 'Split freely from €5',
    'trust.3': 'Voucher within {days} days',
    'shops.title': 'Where you can spend it',
    'shops.sub': '{n} shops. The codes show in which countries a voucher is valid.',
    'faq.title': 'Frequently asked questions',
    'faq.1q': 'How long until my voucher arrives?',
    'faq.1a': 'At most {days} days after redeeming. You can check the status any time in your history and on the status page.',
    'faq.2q': 'Does my balance expire?',
    'faq.2a': 'No. Your balance stays in your account until you use it.',
    'faq.3q': 'Can I split my balance across several shops?',
    'faq.3a': 'Yes. Each time you redeem you choose the shop and the amount (from €5) – the rest stays for later.',
    'faq.4q': 'Do I need to register?',
    'faq.4a': 'No. The first time you top up you automatically get a personal account link. Keep it safe – it gives you access to your balance from any device.',
    'faq.5q': 'What if I lose my account link?',
    'faq.5a': 'On the device you topped up with, your balance is under "My balance". Otherwise contact the person who gave you the code.',
    'faq.6q': 'In which countries can I use the vouchers?',
    'faq.6a': 'That depends on the shop. The list shows for each shop where the voucher is valid ("worldwide" or country codes like DE, AT, US).',
    'nav.wallet': 'My balance',
    'nav.how': 'How it works',
    'hero.kicker': 'The gift card you choose yourself',
    'hero.title': 'Redeem your Wahlkarte',
    'hero.sub': 'Enter the code from the back of your card. The balance goes to your account, and you swap it for a voucher at one of {n} shops – all at once or in parts, now or later.',
    'top.label': 'Code',
    'top.btn': 'Redeem',
    'top.hasWallet': 'Your balance',
    'top.open': 'Open account',
    'top.newHint': 'The first time you redeem, you get a balance account – no sign-up needed.',
    'how.title': 'How it works',
    'how.1t': 'Top up a code',
    'how.1d': 'Enter the code from your card. The amount goes to your Wahlkarte balance – several codes add up.',
    'how.2t': 'Collect balance',
    'how.2d': 'Keep your balance as long as you like – it does not expire.',
    'how.3t': 'Pick vouchers',
    'how.3d': 'Swap any amount for shop vouchers. They arrive within up to {days} days.',
    'footer': 'Questions about your code? Contact the person who gave you the card.',

    'w.title': 'Your balance',
    'w.available': 'Available',
    'w.link': 'Your account link',
    'w.linkHint': 'Save this link – it gives you access to your balance from any device. Anyone with the link can use the balance.',
    'w.toppedUp': '{amount} added.',
    'w.newWallet': 'Your balance account has been created. Save your account link below.',
    'w.tabRedeem': 'Get a voucher',
    'w.tabTopup': 'Top up',
    'w.tabHistory': 'History',
    'w.step1': 'Where would you like to shop?',
    'w.step2': 'How much would you like to use?',
    'w.step3': 'Where should we send the voucher?',
    'w.amount': 'Amount (€)',
    'w.all': 'All',
    'w.minHint': 'At least {min}, at most your balance.',
    'w.next': 'Continue',
    'w.summary': '{value} at {shop}',
    'w.hint': 'The amount is deducted from your balance right away. Your voucher arrives within up to {days} days.',
    'w.confirm': 'Redeem now',
    'w.doneTitle': 'Your voucher is on its way!',
    'w.doneText': 'Your {shop} voucher worth {value} will arrive by <b>{date}</b> at the latest. You will find it in your history and via the status link.',
    'w.another': 'Get another voucher',
    'w.empty': 'Your balance is empty. Top up a voucher code to get started.',
    'w.tooLow': 'You need at least {min} balance to get a voucher.',
    'w.noHistory': 'No transactions yet.',
    'w.evTopup': 'Top-up',
    'w.evRedeem': '{shop} voucher',
    'w.evRefund': 'Refund ({shop})',
    'w.open': 'Status',
    'w.notFound': "This balance account doesn't exist. Check your account link or top up a code to create a new account.",
    'w.toStart': 'Go to start page',
    'w.forget': 'Sign out on this device',
    'w.forgetConfirm': 'Forget this account on this device? Without your account link you will no longer be able to access your balance.',
    'w.toWallet': 'Go to my balance',
    'cur.note': 'Conversion for guidance only (ECB rate of {date}). All amounts are charged in euros.',
    'cur.label': 'Currency',

    'step3.name': 'Your name',
    'step3.email': 'Your email address',
    'step2.search': 'Search …',
    'step2.none': 'No shop found.',
    'back': 'Back',
    'change': 'change',
    'copy': 'Copy',
    'copied': 'Copied ✓',
    'cat.all': 'Everything', 'cat.fashion': 'Fashion', 'cat.home': 'Home', 'cat.tech': 'Tech',
    'cat.gaming': 'Gaming', 'cat.entertainment': 'Streaming', 'cat.books': 'Books',
    'cat.beauty': 'Beauty & drugstore', 'cat.food': 'Food', 'cat.sport': 'Sports',
    'cat.apps': 'Apps', 'cat.travel': 'Travel & leisure',
    'f.allCats': 'All',
    'f.allRegions': 'All countries',
    'f.region': 'Country',
    'reg.global': 'Worldwide', 'reg.de': 'Germany', 'reg.at': 'Austria', 'reg.ch': 'Switzerland',
    'reg.us': 'USA', 'reg.uk': 'United Kingdom', 'reg.fr': 'France', 'reg.es': 'Spain',
    'reg.it': 'Italy', 'reg.nl': 'Netherlands', 'reg.pl': 'Poland', 'reg.tr': 'Turkey',

    'err.invalid': "We don't recognise this code. Please check your input.",
    'err.redeemed': 'This code has already been used.',
    'err.rate_limited': 'Too many attempts. Please try again in an hour.',
    'err.email': 'Please enter a valid email address.',
    'err.name': 'Please enter your name.',
    'err.shop': 'Please pick a shop.',
    'err.amount': 'Please enter a valid amount (at least {min}).',
    'err.balance': "Your balance isn't enough for that.",
    'err.nowallet': "This balance account doesn't exist.",
    'err.state': 'This is no longer possible. Please reload.',
    'err.storage': 'The database has not been set up yet.',
    'err.server': 'Something went wrong. Please try again later.',
    'err.unauthorized': 'Wrong admin key.',
    'err.admin_not_configured': 'ADMIN_SECRET is not set on the server (min. 8 characters).',
    'err.notfound': 'This voucher status does not exist.',
    'err.voucher': 'Please enter the voucher code or link.',

    'status.title': 'Your voucher',
    'status.received': 'Ordered',
    'status.processing': 'Processing',
    'status.delivered': 'Delivered',
    'status.canceled': 'Cancelled',
    'status.pendingText': "We're getting your voucher ready. It will appear on this page by <b>{date}</b> at the latest.",
    'status.canceledText': 'This order was cancelled. The amount has been credited back to your balance.',
    'status.deliveredText': 'Happy shopping!',
    'status.voucher': 'Voucher code / link',
    'status.pin': 'PIN',
    'status.note': 'Note',
    'status.redeemedOn': 'Ordered on {date}',
    'status.bookmark': 'Tip: bookmark this page.',

    'admin.title': 'Admin',
    'admin.key': 'Admin key',
    'admin.login': 'Sign in',
    'admin.logout': 'Sign out',
    'admin.copyLink': 'Copy admin link',
    'admin.tabReds': 'Orders',
    'admin.tabCodes': 'Codes',
    'admin.tabWallets': 'Accounts',
    'admin.gen': 'Generate new codes',
    'admin.count': 'Quantity',
    'admin.value': 'Value (€)',
    'admin.note': 'Note (optional, e.g. "For Lisa")',
    'admin.noteShort': 'Note',
    'admin.genBtn': 'Generate codes',
    'admin.newCodes': '{n} new codes',
    'admin.copyAll': 'Copy all',
    'admin.csv': 'Download CSV',
    'admin.filterAll': 'All',
    'admin.open': 'Open',
    'admin.redeemed': 'Topped up',
    'admin.revoked': 'Revoked',
    'admin.revoke': 'Revoke',
    'admin.revokeConfirm': 'Really revoke code {code}? It can no longer be used afterwards.',
    'admin.copyCode': 'Code',
    'admin.copyRedeemLink': 'Top-up link',
    'admin.empty': 'Nothing here yet.',
    'admin.pending': 'Open',
    'admin.overdue': 'Overdue',
    'admin.dueOn': 'due by {date}',
    'admin.deliveredOn': 'delivered on {date}',
    'admin.canceledOn': 'cancelled on {date}',
    'admin.voucher': 'Voucher code or link',
    'admin.pin': 'PIN (optional)',
    'admin.dNote': 'Note (optional)',
    'admin.send': 'Mark as delivered',
    'admin.undo': 'Reset',
    'admin.cancel': 'Cancel & refund',
    'admin.cancelConfirm': 'Cancel this order? {value} will go back to the balance account.',
    'admin.statusPage': 'Status page',
    'admin.wallet': 'Account',
    'admin.stats': '{pending} open · {overdue} overdue · {done} delivered · {balance} balance outstanding',
    'admin.created': 'created',
    'admin.balance': 'Balance',
    'admin.openWallet': 'Open',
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

const loc = () => (lang === 'de' ? 'de-DE' : 'en-GB');

export function money(value, currency = 'EUR', { approx = true } = {}) {
  const base = new Intl.NumberFormat(loc(), { style: 'currency', currency }).format(value);
  const extra = approx && currency === 'EUR' ? approxText(value) : '';
  return extra ? `${base} (${extra})` : base;
}

// ---- Anzeige-Währung (nur Umrechnung, gebucht wird in €) ----
let rates = null;
let displayCur = 'EUR';
const REGION_CUR = { US: 'USD', GB: 'GBP', CH: 'CHF', PL: 'PLN', CZ: 'CZK', SE: 'SEK', DK: 'DKK', NO: 'NOK', HU: 'HUF', TR: 'TRY', CA: 'CAD', AU: 'AUD', JP: 'JPY' };

export function approxText(eur) {
  if (!rates || displayCur === 'EUR' || !rates[displayCur]) return '';
  const v = eur * rates[displayCur];
  return '≈ ' + new Intl.NumberFormat(loc(), { style: 'currency', currency: displayCur, maximumFractionDigits: v >= 1000 ? 0 : 2 }).format(v);
}

export function initCurrency(r) {
  if (!r) return;
  rates = r;
  let saved = '';
  try { saved = localStorage.getItem('displayCur') || ''; } catch {}
  const region = (navigator.language || '').split('-')[1]?.toUpperCase();
  displayCur = rates[saved] ? saved : REGION_CUR[region] && rates[REGION_CUR[region]] ? REGION_CUR[region] : 'EUR';
  document.querySelectorAll('.cur-switch').forEach((sel) => {
    sel.innerHTML = Object.keys(rates).map((c) => `<option value="${c}"${c === displayCur ? ' selected' : ''}>${c}</option>`).join('');
    sel.hidden = false;
    sel.onchange = () => {
      displayCur = sel.value;
      try { localStorage.setItem('displayCur', displayCur); } catch {}
      window.dispatchEvent(new Event('langchange'));
    };
  });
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

// ---- Guthabenkonto auf diesem Gerät merken ----
export function getWalletId() {
  try { return localStorage.getItem('walletId') || ''; } catch { return ''; }
}
export function setWalletId(id) {
  try { id ? localStorage.setItem('walletId', id) : localStorage.removeItem('walletId'); } catch {}
}
export const cents = (c, currency = 'EUR', opts) => money(c / 100, currency, opts);
export const getDisplayCur = () => displayCur;

export function regionFlags(regions = []) {
  if (regions.includes('global')) return t('reg.worldwide');
  const codes = regions.map((r) => (r === 'uk' ? 'GB' : r.toUpperCase()));
  return codes.length > 5 ? `${codes.slice(0, 5).join(' ')} +${codes.length - 5}` : codes.join(' ');
}

export function shopTile(s, selected) {
  return `<button type="button" class="shop${selected ? ' sel' : ''}" data-id="${esc(s.id)}" role="option">
    <span class="sname">${esc(s.name)}</span>
    <span class="scat">${esc(t(`cat.${s.cat}`))}</span>
    <span class="sreg">${esc(regionFlags(s.regions))}</span>
  </button>`;
}
