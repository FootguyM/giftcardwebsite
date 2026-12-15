// ============================================================
//  Hier passt du die Seite an.
// ============================================================

export const SITE = {
  // Name der Seite (kann auch per Umgebungsvariable SITE_NAME gesetzt werden)
  name: process.env.SITE_NAME || 'Freiwahl',
  currency: 'EUR',
  // Wie viele Tage es maximal dauert, bis ein Gutschein ankommt
  deliveryDays: 3,
  // Kleinster Betrag, der auf einmal in einen Gutschein umgewandelt werden kann (in €)
  minAmount: 5,
};

// Shops, aus denen beim Einlösen gewählt werden kann.
// id: eindeutig, nur Kleinbuchstaben/Zahlen/Bindestrich
// Du besorgst den gewählten Gutschein selbst und trägst ihn im Admin-Bereich ein.
export const SHOPS = [
  { id: 'amazon', name: 'Amazon', cat: 'all' },
  { id: 'zalando', name: 'Zalando', cat: 'fashion' },
  { id: 'hm', name: 'H&M', cat: 'fashion' },
  { id: 'ikea', name: 'IKEA', cat: 'home' },
  { id: 'mediamarkt', name: 'MediaMarkt', cat: 'tech' },
  { id: 'steam', name: 'Steam', cat: 'gaming' },
  { id: 'playstation', name: 'PlayStation Store', cat: 'gaming' },
  { id: 'nintendo', name: 'Nintendo eShop', cat: 'gaming' },
  { id: 'roblox', name: 'Roblox (Robux)', cat: 'gaming' },
  { id: 'spotify', name: 'Spotify', cat: 'entertainment' },
  { id: 'netflix', name: 'Netflix', cat: 'entertainment' },
  { id: 'thalia', name: 'Thalia', cat: 'books' },
  { id: 'douglas', name: 'Douglas', cat: 'beauty' },
  { id: 'lieferando', name: 'Lieferando', cat: 'food' },
  { id: 'decathlon', name: 'Decathlon', cat: 'sport' },
];

// Währungen, die Besucher zusätzlich zur Anzeige wählen können (Umrechnung zum EZB-Tageskurs).
// Gebucht wird immer in SITE.currency (€).
export const DISPLAY_CURRENCIES = ['EUR', 'USD', 'GBP', 'CHF', 'PLN', 'CZK', 'SEK', 'DKK', 'NOK', 'HUF', 'TRY', 'CAD', 'AUD', 'JPY'];
