// Übersetzungen DE / EN
const DICT = {
  de: {
    'nav.payout': 'Auszahlen',
    'w.payNow': 'Jetzt auszahlen',
    'cat.cards': 'Gutscheinkarten', 'cat.payout': 'Auszahlung',
    'w.step3Payout': 'Wohin sollen wir das Geld schicken?',
    'status.titlePayout': 'Deine Auszahlung',
    'po.paypal.label': 'Deine PayPal-E-Mail-Adresse', 'po.paypal.ph': 'name@beispiel.de', 'po.paypal.hint': 'An diese Adresse schicken wir das Geld per PayPal.', 'po.paypal.to': 'PayPal an',
    'po.cashapp.label': 'Dein Cash App $Cashtag', 'po.cashapp.ph': '$deinname', 'po.cashapp.hint': 'Cash App gibt es nur in den USA und Großbritannien. Ausgezahlt wird der Gegenwert in US-Dollar bzw. Pfund.', 'po.cashapp.to': 'Cash App an',
    'w.hintPayout': 'Der Betrag wird sofort von deinem Guthaben abgezogen.',
    'w.doneTextPayout': 'Deine Auszahlung über {value} ({shop}) ist beauftragt. Den Stand siehst du im Verlauf und unter dem Status-Link.',
    'status.voucherPayout': 'Auszahlung / Hinweis',
    'status.pendingPayout': 'Wir bereiten deine Auszahlung vor. Den Stand siehst du hier.',
    'status.deliveredPayout': 'Die Auszahlung ist raus. Schau in deine App.',
    'admin.voucherPayout': 'Transaktions-ID oder Hinweis',
    'err.paypal': 'Bitte gib eine gültige PayPal-E-Mail-Adresse ein.',
    'err.cashtag': 'Bitte gib einen gültigen $Cashtag ein (z. B. $deinname).',
    'nav.login': 'Anmelden',
    'nav.account': 'Mein Konto',
    'auth.login': 'Anmelden',
    'auth.register': 'Konto erstellen',
    'auth.loginBtn': 'Anmelden',
    'auth.registerBtn': 'Konto erstellen',
    'auth.loginIntro': 'Melde dich an, um dein Guthaben auf jedem Gerät zu sehen.',
    'auth.registerIntro': 'Mit einem Konto ist dein Guthaben sicher und von jedem Gerät erreichbar. Guthaben, das du auf diesem Gerät schon aufgeladen hast, wird übernommen.',
    'auth.email': 'E-Mail-Adresse',
    'auth.password': 'Passwort',
    'auth.pwHint': 'Mindestens 8 Zeichen.',
    'auth.forgot': 'Passwort vergessen? Wende dich an die Person, von der du die Karte hast – sie kann dir ein neues Passwort geben.',
    'auth.loggedIn': 'Angemeldet als {name} ({email})',
    'auth.logout': 'Abmelden',
    'auth.welcomeLogin': 'Willkommen zurück, {name}!',
    'auth.welcomeRegister': 'Dein Konto ist erstellt, {name}. Dein Guthaben ist jetzt gesichert.',
    'auth.merged': '{amount} von diesem Gerät wurden auf dein Konto übertragen.',
    'auth.ctaTitle': 'Guthaben mit einem Konto sichern',
    'auth.ctaText': 'Mit E-Mail und Passwort kommst du von jedem Gerät an dein Guthaben – ganz ohne Konto-Link.',
    'auth.ctaBtn': 'Konto erstellen',
    'auth.ctaLogin': 'Ich habe schon ein Konto',
    'w.evTransfer': 'Übertrag von einem Gerät',
    'w.evTransferOut': 'Übertragen auf dein Konto',
    'err.login': 'Bitte melde dich an.',
    'err.forbidden': 'Dieses Guthaben gehört zu einem anderen Konto.',
    'err.credentials': 'E-Mail oder Passwort stimmt nicht.',
    'err.exists': 'Für diese E-Mail gibt es schon ein Konto. Bitte melde dich an.',
    'err.password': 'Das Passwort braucht mindestens 8 Zeichen.',
    'admin.owner': 'Inhaber',
    'admin.noOwner': 'ohne Konto',
    'admin.resetPw': 'Passwort zurücksetzen',
    'admin.resetConfirm': 'Neues Passwort für {email} erzeugen? Das alte gilt dann nicht mehr.',
    'admin.resetDone': 'Neues Passwort für {email}:\n\n{password}\n\nGib es der Person weiter.',
    'nav.shops': 'Shops',
    'nav.faq': 'Fragen',
    'trust.1': 'Kein Ablaufdatum',
    'trust.2': 'Frei aufteilbar ab 5 €',
    'trust.3': 'Auszahlung per PayPal oder Cash App',
    'shops.title': 'Das kannst du wählen',
    'shops.sub': 'Streaming, Gutscheinkarten oder Auszahlung – {n} Möglichkeiten.',
    'faq.title': 'Häufige Fragen',
    'faq.1q': 'Wie lange dauert es, bis mein Gutschein da ist?',
    'faq.1a': 'Höchstens {days} Tage nach dem Einlösen. Du siehst den Stand jederzeit in deinem Verlauf und auf der Status-Seite.',
    'faq.2q': 'Verfällt mein Guthaben?',
    'faq.2a': 'Nein. Dein Guthaben bleibt auf deinem Konto, bis du es nutzt.',
    'faq.3q': 'Kann ich mein Guthaben auf mehrere Shops aufteilen?',
    'faq.3a': 'Ja. Du wählst bei jeder Einlösung Shop und Betrag (ab 5 €) – der Rest bleibt für später.',
    'faq.4q': 'Brauche ich ein Benutzerkonto?',
    'faq.4a': 'Nein, aber es lohnt sich. Ohne Konto bekommst du beim ersten Aufladen einen persönlichen Konto-Link. Mit einem Konto (E-Mail und Passwort) kommst du von jedem Gerät an dein Guthaben, ganz ohne Link.',
    'faq.5q': 'Was ist, wenn ich meinen Konto-Link verliere?',
    'faq.5a': 'Mit einem Konto meldest du dich einfach an. Ohne Konto findest du dein Guthaben auf dem Gerät, mit dem du aufgeladen hast, unter „Mein Guthaben" – erstelle dort am besten gleich ein Konto.',
    'faq.6q': 'In welchen Ländern kann ich die Gutscheine nutzen?',
    'faq.6a': 'Das hängt vom Shop ab. Die Flaggen auf jeder Shop-Kachel zeigen, wo der Gutschein einlösbar ist; 🌍 heißt weltweit.',
    'nav.wallet': 'Mein Guthaben',
    'nav.how': "So geht's",
    'hero.kicker': 'Die Gutscheinkarte mit freier Wahl',
    'hero.title': 'Ein Gutschein.<br><em>Deine Wahl.</em>',
    'hero.sub': 'Lade deinen Code auf und entscheide selbst: Netflix, Spotify, Disney+, Gutscheinkarten von Amazon, Apple und paysafecard – oder Auszahlung per PayPal und Cash App. Auch aufgeteilt.',
    'top.label': 'Gutscheincode aufladen',
    'top.btn': 'Aufladen',
    'top.hasWallet': 'Dein Guthaben',
    'top.open': 'Auszahlen',
    'top.newHint': 'Beim ersten Aufladen wird automatisch dein persönliches Guthabenkonto erstellt.',
    'how.title': "So funktioniert's",
    'how.1t': 'Code aufladen',
    'how.1d': 'Gib den Code von deiner Karte ein. Der Betrag landet auf deinem Guthaben – mehrere Codes addieren sich.',
    'how.2t': 'Guthaben sammeln',
    'how.2d': 'Lass das Guthaben stehen, so lange du willst – es verfällt nicht.',
    'how.3t': 'Gutschein oder Auszahlung wählen',
    'how.3d': 'Tausche beliebige Beträge gegen einen Gutschein oder lass dir das Geld per PayPal oder Cash App auszahlen.',
    'footer': '© 2026 Wahlkarte Vercel · Fragen zu deinem Code? Wende dich an die Person, von der du ihn bekommen hast.',

    'w.title': 'Dein Guthaben',
    'w.available': 'Verfügbar',
    'w.link': 'Dein Konto-Link',
    'w.linkHint': 'Speichere diesen Link – damit kommst du von jedem Gerät an dein Guthaben. Wer den Link hat, kann das Guthaben nutzen.',
    'w.toppedUp': '{amount} aufgeladen! 🎉',
    'w.newWallet': 'Dein Guthabenkonto wurde erstellt. Speichere dir unten den Konto-Link.',
    'w.tabRedeem': 'Auszahlen',
    'w.tabTopup': 'Aufladen',
    'w.tabHistory': 'Verlauf',
    'w.step1': 'Was möchtest du?',
    'w.step2': 'Wie viel möchtest du umwandeln?',
    'w.step3': 'Wohin dürfen wir den Gutschein schicken?',
    'w.amount': 'Betrag (€)',
    'w.all': 'Alles',
    'w.minHint': 'Mindestens {min}, höchstens dein Guthaben.',
    'w.next': 'Weiter',
    'w.summary': '{value} bei {shop}',
    'w.hint': 'Der Betrag wird sofort von deinem Guthaben abgezogen.',
    'w.confirm': 'Verbindlich einlösen',
    'w.doneTitle': 'Dein Gutschein ist unterwegs!',
    'w.doneText': 'Dein {shop}-Gutschein über {value} ist bestellt. Sobald er da ist, findest du ihn im Verlauf und unter dem Status-Link.',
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
    'reg.global': '🌍 Weltweit', 'reg.de': '🇩🇪 Deutschland', 'reg.at': '🇦🇹 Österreich', 'reg.ch': '🇨🇭 Schweiz',
    'reg.us': '🇺🇸 USA', 'reg.uk': '🇬🇧 Großbritannien', 'reg.fr': '🇫🇷 Frankreich', 'reg.es': '🇪🇸 Spanien',
    'reg.it': '🇮🇹 Italien', 'reg.nl': '🇳🇱 Niederlande', 'reg.pl': '🇵🇱 Polen', 'reg.tr': '🇹🇷 Türkei',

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
    'err.review': 'Dein Konto wird noch geprüft. Auszahlen ist erst danach möglich – Aufladen geht schon jetzt.',
    'w.reviewTitle': 'Dein Konto wird geprüft',
    'w.reviewText': 'Jedes Konto prüfen wir einmal von Hand, bevor ausgezahlt werden kann. Gutscheincodes kannst du schon jetzt aufladen – dein Guthaben bleibt sicher gespeichert, und sobald dein Konto freigegeben ist, kannst du hier auszahlen.',
    'w.reviewBtn': 'Gutscheincode aufladen',
    'w.reviewPill': 'In Prüfung',
    'admin.review': 'Prüfung offen',
    'admin.verify': 'Freigeben',
    'admin.unverify': 'Freigabe entziehen',
    'admin.unverifyConfirm': 'Freigabe für dieses Konto entziehen? Danach kann es erst wieder auszahlen, wenn du es erneut freigibst.',
    'err.storage': 'Die Datenbank ist noch nicht eingerichtet.',
    'err.server': 'Da ist etwas schiefgelaufen. Bitte versuche es später erneut.',
    'err.unauthorized': 'Dieser Admin-Link ist nicht (mehr) gültig.',
    'err.admin_not_configured': 'ADMIN_SECRET ist auf dem Server nicht gesetzt (mind. 8 Zeichen).',
    'err.notfound': 'Diesen Gutschein-Status gibt es nicht.',
    'err.voucher': 'Bitte gib den Gutscheincode oder Link ein.',

    'status.title': 'Dein Gutschein',
    'status.received': 'Bestellt',
    'status.processing': 'In Bearbeitung',
    'status.delivered': 'Zugestellt',
    'status.canceled': 'Storniert',
    'status.pendingText': 'Wir besorgen gerade deinen Gutschein. Sobald er da ist, erscheint er hier auf dieser Seite.',
    'status.canceledText': 'Diese Bestellung wurde storniert. Der Betrag wurde deinem Guthaben wieder gutgeschrieben.',
    'status.deliveredText': 'Viel Spaß beim Einkaufen!',
    'status.voucher': 'Gutscheincode / Link',
    'status.pin': 'PIN',
    'status.note': 'Hinweis',
    'status.redeemedOn': 'Bestellt am {date}',
    'status.bookmark': 'Tipp: Speichere dir diese Seite als Lesezeichen.',

    'admin.title': 'Admin',
    'admin.key': 'Admin-Schlüssel',
    'admin.linkOnly': 'Der Admin-Bereich lässt sich nur über deinen persönlichen Admin-Link öffnen.',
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
    'nav.payout': 'Cash out',
    'w.payNow': 'Cash out now',
    'cat.cards': 'Gift cards', 'cat.payout': 'Payout',
    'w.step3Payout': 'Where should we send the money?',
    'status.titlePayout': 'Your payout',
    'po.paypal.label': 'Your PayPal email address', 'po.paypal.ph': 'name@example.com', 'po.paypal.hint': 'We will send the money to this address via PayPal.', 'po.paypal.to': 'PayPal to',
    'po.cashapp.label': 'Your Cash App $Cashtag', 'po.cashapp.ph': '$yourname', 'po.cashapp.hint': 'Cash App is only available in the US and UK. The equivalent is paid out in US dollars or pounds.', 'po.cashapp.to': 'Cash App to',
    'w.hintPayout': 'The amount is deducted from your balance right away.',
    'w.doneTextPayout': 'Your payout of {value} ({shop}) has been requested. Track it in your history and via the status link.',
    'status.voucherPayout': 'Payout / note',
    'status.pendingPayout': 'We are preparing your payout. Check the status here.',
    'status.deliveredPayout': 'The payout has been sent. Check your app.',
    'admin.voucherPayout': 'Transaction ID or note',
    'err.paypal': 'Please enter a valid PayPal email address.',
    'err.cashtag': 'Please enter a valid $Cashtag (e.g. $yourname).',
    'nav.login': 'Sign in',
    'nav.account': 'My account',
    'auth.login': 'Sign in',
    'auth.register': 'Create account',
    'auth.loginBtn': 'Sign in',
    'auth.registerBtn': 'Create account',
    'auth.loginIntro': 'Sign in to see your balance on any device.',
    'auth.registerIntro': 'With an account your balance is safe and available on any device. Balance you already topped up on this device is carried over.',
    'auth.email': 'Email address',
    'auth.password': 'Password',
    'auth.pwHint': 'At least 8 characters.',
    'auth.forgot': 'Forgot your password? Contact the person who gave you the card – they can give you a new one.',
    'auth.loggedIn': 'Signed in as {name} ({email})',
    'auth.logout': 'Sign out',
    'auth.welcomeLogin': 'Welcome back, {name}!',
    'auth.welcomeRegister': 'Your account has been created, {name}. Your balance is now secured.',
    'auth.merged': '{amount} from this device was moved to your account.',
    'auth.ctaTitle': 'Secure your balance with an account',
    'auth.ctaText': 'With email and password you can reach your balance from any device – no account link needed.',
    'auth.ctaBtn': 'Create account',
    'auth.ctaLogin': 'I already have an account',
    'w.evTransfer': 'Transfer from a device',
    'w.evTransferOut': 'Moved to your account',
    'err.login': 'Please sign in.',
    'err.forbidden': 'This balance belongs to another account.',
    'err.credentials': 'Email or password is incorrect.',
    'err.exists': 'There is already an account for this email. Please sign in.',
    'err.password': 'The password needs at least 8 characters.',
    'admin.owner': 'Owner',
    'admin.noOwner': 'no account',
    'admin.resetPw': 'Reset password',
    'admin.resetConfirm': 'Create a new password for {email}? The old one will stop working.',
    'admin.resetDone': 'New password for {email}:\n\n{password}\n\nPass it on to the person.',
    'nav.shops': 'Shops',
    'nav.faq': 'FAQ',
    'trust.1': 'No expiry date',
    'trust.2': 'Split freely from €5',
    'trust.3': 'Payout via PayPal or Cash App',
    'shops.title': 'What you can choose',
    'shops.sub': 'Streaming, gift cards or a payout – {n} options.',
    'faq.title': 'Frequently asked questions',
    'faq.1q': 'How long until my voucher arrives?',
    'faq.1a': 'At most {days} days after redeeming. You can check the status any time in your history and on the status page.',
    'faq.2q': 'Does my balance expire?',
    'faq.2a': 'No. Your balance stays in your account until you use it.',
    'faq.3q': 'Can I split my balance across several shops?',
    'faq.3a': 'Yes. Each time you redeem you choose the shop and the amount (from €5) – the rest stays for later.',
    'faq.4q': 'Do I need an account?',
    'faq.4a': 'No, but it helps. Without an account you get a personal account link the first time you top up. With an account (email and password) you can reach your balance from any device, no link needed.',
    'faq.5q': 'What if I lose my account link?',
    'faq.5a': 'With an account, just sign in. Without one, your balance is on the device you topped up with under "My balance" – best create an account there right away.',
    'faq.6q': 'In which countries can I use the vouchers?',
    'faq.6a': 'That depends on the shop. The flags on each shop tile show where the voucher can be used; 🌍 means worldwide.',
    'nav.wallet': 'My balance',
    'nav.how': 'How it works',
    'hero.kicker': 'The gift card you choose yourself',
    'hero.title': 'One voucher.<br><em>Your choice.</em>',
    'hero.sub': 'Top up your code and choose: Netflix, Spotify, Disney+, gift cards from Amazon, Apple and paysafecard – or a payout via PayPal and Cash App. Split it if you like.',
    'top.label': 'Top up a voucher code',
    'top.btn': 'Top up',
    'top.hasWallet': 'Your balance',
    'top.open': 'Cash out',
    'top.newHint': 'Your personal balance account is created automatically the first time you top up.',
    'how.title': 'How it works',
    'how.1t': 'Top up a code',
    'how.1d': 'Enter the code from your card. The amount goes to your balance – several codes add up.',
    'how.2t': 'Collect balance',
    'how.2d': 'Keep your balance as long as you like – it does not expire.',
    'how.3t': 'Pick a voucher or payout',
    'how.3d': 'Swap any amount for a voucher or get it paid out via PayPal or Cash App.',
    'footer': '© 2026 Wahlkarte Vercel · Questions about your code? Contact the person who gave it to you.',

    'w.title': 'Your balance',
    'w.available': 'Available',
    'w.link': 'Your account link',
    'w.linkHint': 'Save this link – it gives you access to your balance from any device. Anyone with the link can use the balance.',
    'w.toppedUp': '{amount} added! 🎉',
    'w.newWallet': 'Your balance account has been created. Save your account link below.',
    'w.tabRedeem': 'Cash out',
    'w.tabTopup': 'Top up',
    'w.tabHistory': 'History',
    'w.step1': 'What would you like?',
    'w.step2': 'How much would you like to use?',
    'w.step3': 'Where should we send the voucher?',
    'w.amount': 'Amount (€)',
    'w.all': 'All',
    'w.minHint': 'At least {min}, at most your balance.',
    'w.next': 'Continue',
    'w.summary': '{value} at {shop}',
    'w.hint': 'The amount is deducted from your balance right away.',
    'w.confirm': 'Redeem now',
    'w.doneTitle': 'Your voucher is on its way!',
    'w.doneText': 'Your {shop} voucher worth {value} has been ordered. Once it is ready, you will find it in your history and via the status link.',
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
    'reg.global': '🌍 Worldwide', 'reg.de': '🇩🇪 Germany', 'reg.at': '🇦🇹 Austria', 'reg.ch': '🇨🇭 Switzerland',
    'reg.us': '🇺🇸 USA', 'reg.uk': '🇬🇧 United Kingdom', 'reg.fr': '🇫🇷 France', 'reg.es': '🇪🇸 Spain',
    'reg.it': '🇮🇹 Italy', 'reg.nl': '🇳🇱 Netherlands', 'reg.pl': '🇵🇱 Poland', 'reg.tr': '🇹🇷 Turkey',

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
    'err.review': "Your account is still being reviewed. You can cash out once it's approved – topping up already works.",
    'w.reviewTitle': 'Your account is being reviewed',
    'w.reviewText': "We review every account by hand before you can cash out. You can already top up voucher codes – your balance is kept safe, and once your account is approved you can cash out here.",
    'w.reviewBtn': 'Top up a voucher code',
    'w.reviewPill': 'Under review',
    'admin.review': 'Review pending',
    'admin.verify': 'Approve',
    'admin.unverify': 'Revoke approval',
    'admin.unverifyConfirm': 'Revoke approval for this account? It cannot cash out again until you approve it once more.',
    'err.storage': 'The database has not been set up yet.',
    'err.server': 'Something went wrong. Please try again later.',
    'err.unauthorized': 'This admin link is not valid (anymore).',
    'err.admin_not_configured': 'ADMIN_SECRET is not set on the server (min. 8 characters).',
    'err.notfound': 'This voucher status does not exist.',
    'err.voucher': 'Please enter the voucher code or link.',

    'status.title': 'Your voucher',
    'status.received': 'Ordered',
    'status.processing': 'Processing',
    'status.delivered': 'Delivered',
    'status.canceled': 'Cancelled',
    'status.pendingText': 'We\'re getting your voucher ready. Once it is ready, it will appear on this page.',
    'status.canceledText': 'This order was cancelled. The amount has been credited back to your balance.',
    'status.deliveredText': 'Happy shopping!',
    'status.voucher': 'Voucher code / link',
    'status.pin': 'PIN',
    'status.note': 'Note',
    'status.redeemedOn': 'Ordered on {date}',
    'status.bookmark': 'Tip: bookmark this page.',

    'admin.title': 'Admin',
    'admin.key': 'Admin key',
    'admin.linkOnly': 'The admin area can only be opened with your personal admin link.',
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
  if (regions.includes('global')) return t('reg.global');
  const flags = regions.map((r) => t(`reg.${r}`).split(' ')[0]);
  return flags.length > 4 ? `${flags.slice(0, 4).join(' ')} +${flags.length - 4}` : flags.join(' ');
}

export function shopTile(s, selected) {
  return `<button type="button" class="shop${selected ? ' sel' : ''}" data-id="${esc(s.id)}" role="option">
    <span class="mono${s.domain ? ' has-logo' : ''}" style="background:hsl(${shopHue(s.id)} 55% 42%)">${esc(s.name[0])}${
      s.domain
        ? `<img src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(s.domain)}&sz=128" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.classList.remove('has-logo');this.remove()">`
        : ''
    }</span>
    <span class="sname">${esc(s.name)}</span>
    <span class="scat">${esc(t(`cat.${s.cat}`))}</span>
    <span class="sreg">${esc(regionFlags(s.regions))}</span>
  </button>`;
}

// ---- Benutzerkonto im Kopfbereich ----
let mePromise = null;
export function getMe() {
  mePromise ||= api('/api/auth').then((r) => r.user).catch(() => null);
  return mePromise;
}

export async function initAccountNav() {
  const user = await getMe();
  const hasWallet = Boolean(user || getWalletId());
  document.body.classList.toggle('has-wallet', hasWallet);
  document.querySelectorAll('.nav-payout').forEach((a) => {
    a.hidden = !hasWallet;
    a.textContent = t('nav.payout');
  });
  document.querySelectorAll('.account-link').forEach((a) => {
    a.hidden = false;
    a.href = user ? '/wallet' : '/login';
    a.dataset.i18n = user ? 'nav.account' : 'nav.login';
    a.textContent = t(a.dataset.i18n);
  });
  return user;
}

export async function logout() {
  try { await api('/api/auth', { method: 'POST', body: { action: 'logout' } }); } catch {}
  setWalletId('');
  location.href = '/';
}
