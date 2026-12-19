// ============================================================
//  Hier passt du die Seite an.
// ============================================================

export const SITE = {
  // Name der Seite (kann auch per Umgebungsvariable SITE_NAME gesetzt werden)
  name: process.env.SITE_NAME || 'Wahlkarte Vercel',
  currency: 'EUR',
  // Wie viele Tage es maximal dauert, bis ein Gutschein ankommt
  deliveryDays: 3,
  // Kleinster Betrag, der auf einmal in einen Gutschein umgewandelt werden kann (in €)
  minAmount: 5,
};

// Shops, aus denen beim Einlösen gewählt werden kann.
// id:      eindeutig, nur Kleinbuchstaben/Zahlen/Bindestrich (nicht ändern, wenn schon bestellt wurde)
// cat:     Kategorie (Übersetzungen in public/assets/i18n.js unter cat.*)
// payout:  'paypal' oder 'cashapp' = Auszahlung statt Gutschein; beim Einlösen wird die Empfänger-Angabe abgefragt
// regions: wo der Gutschein einlösbar ist – 'global' oder Ländercodes (de, at, ch, us, uk, fr, es, it, nl, pl, tr)
// Du besorgst den gewählten Gutschein selbst und trägst ihn im Admin-Bereich ein.
export const SHOPS = [
  // --- Streaming ---
  { id: 'netflix', name: 'Netflix', cat: 'entertainment', regions: ['global'] },
  { id: 'spotify', name: 'Spotify', cat: 'entertainment', regions: ['global'] },
  { id: 'disneyplus', name: 'Disney+', cat: 'entertainment', regions: ['de', 'at', 'ch', 'us', 'uk', 'fr', 'es', 'it', 'nl'] },
  // --- Gutscheinkarten ---
  { id: 'amazon', name: 'Amazon Gutscheinkarte', cat: 'cards', regions: ['de', 'at'] },
  { id: 'paysafecard', name: 'paysafecard', cat: 'cards', regions: ['global'] },
  { id: 'apple', name: 'Apple Gift Card', cat: 'cards', regions: ['global'] },
  // --- Auszahlung (payout: welche Empfänger-Angabe beim Einlösen nötig ist) ---
  { id: 'paypal', name: 'PayPal Auszahlung', cat: 'payout', regions: ['global'], payout: 'paypal' },
  { id: 'cashapp', name: 'Cash App Auszahlung', cat: 'payout', regions: ['us', 'uk'], payout: 'cashapp' },
];

// Länder für den Filter in der Shop-Auswahl (Reihenfolge = Anzeige)
export const REGIONS = ['global', 'de', 'at', 'ch', 'us', 'uk', 'fr', 'es', 'it', 'nl', 'pl', 'tr'];

// Währungen, die Besucher zusätzlich zur Anzeige wählen können (Umrechnung zum EZB-Tageskurs).
// Gebucht wird immer in SITE.currency (€).
export const DISPLAY_CURRENCIES = ['EUR', 'USD', 'GBP', 'CHF', 'PLN', 'CZK', 'SEK', 'DKK', 'NOK', 'HUF', 'TRY', 'CAD', 'AUD', 'JPY'];
