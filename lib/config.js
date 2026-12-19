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
// regions: wo der Gutschein einlösbar ist – 'global' oder Ländercodes (de, at, ch, us, uk, fr, es, it, nl, pl, tr)
// Du besorgst den gewählten Gutschein selbst und trägst ihn im Admin-Bereich ein.
export const SHOPS = [
  // --- Gaming ---
  { id: 'steam', name: 'Steam', cat: 'gaming', regions: ['global'] },
  { id: 'playstation', name: 'PlayStation Store', cat: 'gaming', regions: ['global'] },
  { id: 'xbox', name: 'Xbox', cat: 'gaming', regions: ['global'] },
  { id: 'nintendo', name: 'Nintendo eShop', cat: 'gaming', regions: ['global'] },
  { id: 'roblox', name: 'Roblox (Robux)', cat: 'gaming', regions: ['global'] },
  { id: 'fortnite', name: 'Fortnite (V-Bucks)', cat: 'gaming', regions: ['global'] },
  { id: 'riot', name: 'Riot Games (Valorant, LoL)', cat: 'gaming', regions: ['global'] },
  { id: 'battlenet', name: 'Battle.net', cat: 'gaming', regions: ['global'] },
  { id: 'ea', name: 'EA Play / EA App', cat: 'gaming', regions: ['global'] },
  { id: 'razer', name: 'Razer Gold', cat: 'gaming', regions: ['global'] },
  // --- Apps & Streaming ---
  { id: 'apple', name: 'Apple (App Store & iTunes)', cat: 'apps', regions: ['global'] },
  { id: 'googleplay', name: 'Google Play', cat: 'apps', regions: ['global'] },
  { id: 'spotify', name: 'Spotify', cat: 'entertainment', regions: ['global'] },
  { id: 'netflix', name: 'Netflix', cat: 'entertainment', regions: ['global'] },
  { id: 'disneyplus', name: 'Disney+', cat: 'entertainment', regions: ['de', 'at', 'ch', 'us', 'uk', 'fr', 'es', 'it', 'nl'] },
  { id: 'twitch', name: 'Twitch', cat: 'entertainment', regions: ['global'] },
  { id: 'dazn', name: 'DAZN', cat: 'entertainment', regions: ['de', 'at', 'ch', 'es', 'it'] },
  // --- Alles / Marktplätze ---
  { id: 'amazon', name: 'Amazon.de', cat: 'all', regions: ['de', 'at'] },
  { id: 'amazon-us', name: 'Amazon.com', cat: 'all', regions: ['us'] },
  { id: 'amazon-uk', name: 'Amazon.co.uk', cat: 'all', regions: ['uk'] },
  { id: 'amazon-fr', name: 'Amazon.fr', cat: 'all', regions: ['fr'] },
  { id: 'amazon-es', name: 'Amazon.es', cat: 'all', regions: ['es'] },
  { id: 'amazon-it', name: 'Amazon.it', cat: 'all', regions: ['it'] },
  { id: 'otto', name: 'OTTO', cat: 'all', regions: ['de'] },
  { id: 'bol', name: 'bol.', cat: 'all', regions: ['nl'] },
  { id: 'allegro', name: 'Allegro', cat: 'all', regions: ['pl'] },
  { id: 'trendyol', name: 'Trendyol', cat: 'all', regions: ['tr'] },
  { id: 'walmart', name: 'Walmart', cat: 'all', regions: ['us'] },
  { id: 'target', name: 'Target', cat: 'all', regions: ['us'] },
  { id: 'argos', name: 'Argos', cat: 'all', regions: ['uk'] },
  // --- Mode & Sport ---
  { id: 'zalando', name: 'Zalando', cat: 'fashion', regions: ['de', 'at', 'ch', 'nl', 'pl', 'fr', 'it', 'es'] },
  { id: 'aboutyou', name: 'ABOUT YOU', cat: 'fashion', regions: ['de', 'at', 'ch', 'nl', 'pl'] },
  { id: 'hm', name: 'H&M', cat: 'fashion', regions: ['global'] },
  { id: 'zara', name: 'Zara', cat: 'fashion', regions: ['global'] },
  { id: 'asos', name: 'ASOS', cat: 'fashion', regions: ['global'] },
  { id: 'nike', name: 'Nike', cat: 'sport', regions: ['global'] },
  { id: 'adidas', name: 'adidas', cat: 'sport', regions: ['global'] },
  { id: 'decathlon', name: 'Decathlon', cat: 'sport', regions: ['global'] },
  // --- Technik ---
  { id: 'mediamarkt', name: 'MediaMarkt', cat: 'tech', regions: ['de', 'at', 'ch', 'nl', 'es', 'it', 'pl', 'tr'] },
  { id: 'saturn', name: 'Saturn', cat: 'tech', regions: ['de'] },
  { id: 'bestbuy', name: 'Best Buy', cat: 'tech', regions: ['us'] },
  { id: 'coolblue', name: 'Coolblue', cat: 'tech', regions: ['nl'] },
  { id: 'fnac', name: 'Fnac', cat: 'tech', regions: ['fr', 'es'] },
  // --- Wohnen & Drogerie ---
  { id: 'ikea', name: 'IKEA', cat: 'home', regions: ['global'] },
  { id: 'hornbach', name: 'Hornbach', cat: 'home', regions: ['de', 'at', 'ch', 'nl'] },
  { id: 'dm', name: 'dm', cat: 'beauty', regions: ['de', 'at'] },
  { id: 'rossmann', name: 'Rossmann', cat: 'beauty', regions: ['de', 'pl', 'tr'] },
  { id: 'douglas', name: 'Douglas', cat: 'beauty', regions: ['de', 'at', 'ch', 'nl', 'pl', 'it', 'es', 'fr'] },
  { id: 'sephora', name: 'Sephora', cat: 'beauty', regions: ['us', 'fr', 'es', 'it', 'pl'] },
  { id: 'boots', name: 'Boots', cat: 'beauty', regions: ['uk'] },
  // --- Bücher ---
  { id: 'thalia', name: 'Thalia', cat: 'books', regions: ['de', 'at', 'ch'] },
  { id: 'hugendubel', name: 'Hugendubel', cat: 'books', regions: ['de'] },
  // --- Essen & Lebensmittel ---
  { id: 'lieferando', name: 'Lieferando', cat: 'food', regions: ['de', 'at', 'ch', 'pl'] },
  { id: 'ubereats', name: 'Uber / Uber Eats', cat: 'food', regions: ['global'] },
  { id: 'doordash', name: 'DoorDash', cat: 'food', regions: ['us'] },
  { id: 'deliveroo', name: 'Deliveroo', cat: 'food', regions: ['uk', 'fr', 'it'] },
  { id: 'starbucks', name: 'Starbucks', cat: 'food', regions: ['us', 'uk', 'de'] },
  { id: 'rewe', name: 'REWE', cat: 'food', regions: ['de'] },
  { id: 'tesco', name: 'Tesco', cat: 'food', regions: ['uk'] },
  // --- Reisen & Erlebnisse ---
  { id: 'db', name: 'Deutsche Bahn', cat: 'travel', regions: ['de'] },
  { id: 'flixbus', name: 'FlixBus', cat: 'travel', regions: ['global'] },
  { id: 'airbnb', name: 'Airbnb', cat: 'travel', regions: ['global'] },
  { id: 'cinemaxx', name: 'CinemaxX', cat: 'travel', regions: ['de'] },
];

// Länder für den Filter in der Shop-Auswahl (Reihenfolge = Anzeige)
export const REGIONS = ['global', 'de', 'at', 'ch', 'us', 'uk', 'fr', 'es', 'it', 'nl', 'pl', 'tr'];

// Währungen, die Besucher zusätzlich zur Anzeige wählen können (Umrechnung zum EZB-Tageskurs).
// Gebucht wird immer in SITE.currency (€).
export const DISPLAY_CURRENCIES = ['EUR', 'USD', 'GBP', 'CHF', 'PLN', 'CZK', 'SEK', 'DKK', 'NOK', 'HUF', 'TRY', 'CAD', 'AUD', 'JPY'];
