# Wahlkarte Vercel – Gutschein-Website mit freier Shop-Wahl (DE/EN)

Kleine Website nach dem Wunschgutschein-Prinzip – mit Guthabenkonto:

1. Jemand lädt einen **Gutscheincode** auf → der Betrag landet auf seinem **Guthabenkonto** (wird beim ersten Mal automatisch angelegt, erreichbar über einen persönlichen Konto-Link). Mehrere Codes addieren sich.
2. Vom Guthaben holt er sich jederzeit **Gutscheine für Shops seiner Wahl** – beliebige Beträge (ab 5 €), auch aufgeteilt auf mehrere Shops.
3. Du besorgst den Gutschein und trägst ihn im Admin-Bereich ein → er erscheint auf der Status-Seite und im Verlauf . Stornierst du eine Bestellung, geht der Betrag zurück aufs Guthaben.

Alles auf **Deutsch und Englisch** (Umschalter oben rechts, Sprache wird automatisch erkannt).

## Aufbau

```
public/            Statische Seiten (index, status, admin) + CSS/JS
api/               Vercel-Funktionen (Code prüfen, einlösen, Status, Admin)
lib/config.js      ← Shops, Name, Lieferzeit anpassen
dev-server.mjs     Lokaler Testserver
```

Keine npm-Abhängigkeiten, kein Build-Schritt. Daten liegen in **Upstash Redis** (kostenloser Plan reicht).

---

## Online stellen (GitHub + Vercel)

### 1. Auf GitHub hochladen
- Auf github.com → **New repository** (z. B. `gutschein`, gern *Private*) → erstellen
- „uploading an existing file" anklicken und den **Inhalt** dieses Ordners hineinziehen (nicht den Ordner selbst) → *Commit changes*

Oder per Terminal:
```bash
git init && git add . && git commit -m "Gutschein-Website"
git branch -M main
git remote add origin https://github.com/DEIN-NAME/gutschein.git
git push -u origin main
```

### 2. Bei Vercel importieren
- vercel.com → **Add New… → Project** → GitHub-Repo auswählen → **Import**
- Framework Preset: **Other** (alles andere so lassen) → **Deploy**

### 3. Datenbank verbinden
- Im Vercel-Projekt: **Storage** → **Create Database** → **Upstash for Redis** → kostenloser Plan → Region *Frankfurt* → **Connect to project**
- Dadurch werden `KV_REST_API_URL` und `KV_REST_API_TOKEN` automatisch gesetzt.

### 4. Admin-Schlüssel setzen
- **Settings → Environment Variables** → `ADMIN_SECRET` = langer Zufallswert, z. B. von
  `openssl rand -hex 24` oder einem Passwort-Generator (mind. 8, besser 30+ Zeichen)
- Optional: `SITE_NAME` = Name der Seite
- **Deployments → … → Redeploy**, damit die Variablen greifen

### 5. Fertig – dein Admin-Link
```
https://meinewahlkarte.vercel.app/admin#key=DEIN_ADMIN_SECRET
```
Der Schlüssel steht hinter dem `#` und wird deshalb nie an den Server oder in Logs geschickt. Nach dem Öffnen verschwindet er aus der Adresszeile. Behandle den Link wie ein Passwort.

---

## Admin-Bereich

**Codes**
- Anzahl (1–200), Wert und Notiz eingeben → *Codes erzeugen*
- Jeder Code hat einen **Auflade-Link** (`/?code=XXXX-XXXX-XXXX`), bei dem der Code schon eingetragen ist – praktisch zum Verschicken
- Offene Codes können gesperrt werden, CSV-Export für alle Codes

**Bestellungen**
- Offene zuerst, sortiert nach Frist; **überfällige** (interne Frist: 3 Tage, siehe `deliveryDays`) rot markiert
- Gutscheincode/Link + optional PIN und Hinweis eintragen → *Als zugestellt markieren* → erscheint sofort auf der Status-Seite und im Verlauf der Person
- *Stornieren & erstatten* bucht den Betrag zurück aufs Guthabenkonto; *Zurücksetzen* macht eine Zustellung rückgängig

**Konten**
- **Alle Konten werden manuell geprüft:** Jedes Guthabenkonto (mit oder ohne Benutzerkonto) kann sofort Codes aufladen, aber erst auszahlen, wenn du es freigibst. Bis dahin sieht die Person auf ihrer Guthaben-Seite den Hinweis „Dein Konto wird geprüft“. Wartende Konten stehen oben mit *Prüfung offen*; die Zahl am Reiter zeigt, wie viele es sind. *Freigeben* schaltet das Auszahlen frei, *Freigabe entziehen* sperrt es wieder. Das gilt auch für Konten, die es schon vor dieser Funktion gab.
- Zeigt Inhaber (Name, E-Mail) bei Benutzerkonten; *Passwort zurücksetzen* erzeugt ein neues Einmal-Passwort, das du weitergibst
- Alle Guthabenkonten mit aktuellem Stand; *Öffnen* zeigt das Konto, ohne es in deinem Browser zu speichern

## Benutzerkonten
- Besucher können unter `/login` ein Konto mit E-Mail und Passwort anlegen. Guthaben, das sie auf dem Gerät schon aufgeladen haben, wird übernommen; beim Anmelden auf einem anderen Gerät wird dortiges Guthaben übertragen.
- Guthaben, das zu einem Konto gehört, ist nur nach Anmeldung sichtbar (Konto-Links ohne Konto funktionieren weiter).
- Passwörter werden mit scrypt gehasht, Sitzungen laufen über ein HttpOnly-Cookie (30 Tage).
- Passwort vergessen: im Admin-Bereich unter *Konten* zurücksetzen.

## Optional: E-Mails verschicken
Ohne Einrichtung bekommt die Person nur den Status-Link angezeigt. Mit [Resend](https://resend.com) (kostenloser Plan) werden zusätzlich E-Mails beim Einlösen und bei der Zustellung verschickt:

- `RESEND_API_KEY` = API-Key aus Resend
- `MAIL_FROM` = z. B. `Wahlkarte <gutschein@deine-domain.de>` (Domain muss in Resend verifiziert sein)

## Anpassen
- **Angebote, Name, Lieferzeit, Mindestbetrag:** `lib/config.js` – derzeit Netflix, Spotify, Disney+, Amazon, paysafecard, Apple sowie Auszahlung per PayPal und Cash App (`payout`: dann wird beim Einlösen die PayPal-E-Mail bzw. der $Cashtag abgefragt). Ab 13 Angeboten erscheinen Such- und Länderfilter.
- **Texte DE/EN:** `public/assets/i18n.js`
- **Farben/Design:** Variablen oben in `public/assets/style.css`
- **Eigene Domain:** Vercel → Settings → Domains
- **Adresse:** Die Seite läuft unter `meinewahlkarte.vercel.app`. Die alten Adressen (`wkarte`, `wahlkarte-de`, `wahlkartee`, `wahlkarte`, `wunschschein`, `giftcardwebsite`.vercel.app) sind in `middleware.js` abgeschaltet und zeigen nur „nicht mehr verfügbar“. Sie bleiben trotzdem am Projekt, damit niemand anderes die Namen übernehmen kann.

## Lokal testen
```bash
node dev-server.mjs
```
→ http://localhost:3000 · Admin: http://localhost:3000/admin#key=dev-secret
(ohne Redis-Variablen werden die Daten nur im Arbeitsspeicher gehalten)

## Sicherheit
- Codes: 12 Zeichen aus 32 Zeichen (~60 Bit) – nicht erratbar
- Max. 30 Code-Versuche pro IP und Stunde
- Ein Code kann nur genau einmal aufgeladen werden (atomare Sperre in Redis)
- Guthaben wird atomar abgebucht – auch bei gleichzeitigen Anfragen kann es nie ins Minus gehen
- Konto-Links enthalten eine zufällige 128-Bit-ID
- Status-Links enthalten eine zufällige 128-Bit-ID
- Admin-API nur mit `ADMIN_SECRET`

Hinweis: Die Shop-Namen sind nur eine Auswahlliste. Die Seite verkauft nichts und ist mit keinem der Shops verbunden – du besorgst die Gutscheine selbst.
