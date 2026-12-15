# Freiwahl – Wunsch-Gutschein-Website (DE/EN)

Kleine Website nach dem Wunschgutschein-Prinzip:

1. Jemand gibt einen **Gutscheincode** ein → sieht das Guthaben
2. wählt einen **Shop** (Amazon, Zalando, Steam …)
3. gibt Name + E-Mail an → bekommt einen **Status-Link**
4. Du besorgst den Gutschein und trägst ihn im Admin-Bereich ein → er erscheint auf der Status-Seite (**innerhalb von bis zu 3 Tagen**)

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
https://DEIN-PROJEKT.vercel.app/admin#key=DEIN_ADMIN_SECRET
```
Der Schlüssel steht hinter dem `#` und wird deshalb nie an den Server oder in Logs geschickt. Nach dem Öffnen verschwindet er aus der Adresszeile. Behandle den Link wie ein Passwort.

---

## Admin-Bereich

**Codes**
- Anzahl (1–200), Wert und Notiz eingeben → *Codes erzeugen*
- Jeder Code hat einen **Einlöse-Link** (`/?code=XXXX-XXXX-XXXX`), bei dem der Code schon eingetragen ist – praktisch zum Verschicken
- Offene Codes können gesperrt werden, CSV-Export für alle Codes

**Einlösungen**
- Offene zuerst, sortiert nach Frist; **überfällige** (älter als 3 Tage) rot markiert
- Gutscheincode/Link + optional PIN und Hinweis eintragen → *Als zugestellt markieren* → erscheint sofort auf der Status-Seite der Person
- Mit *Zurücksetzen* lässt sich das rückgängig machen

## Optional: E-Mails verschicken
Ohne Einrichtung bekommt die Person nur den Status-Link angezeigt. Mit [Resend](https://resend.com) (kostenloser Plan) werden zusätzlich E-Mails beim Einlösen und bei der Zustellung verschickt:

- `RESEND_API_KEY` = API-Key aus Resend
- `MAIL_FROM` = z. B. `Freiwahl <gutschein@deine-domain.de>` (Domain muss in Resend verifiziert sein)

## Anpassen
- **Shops, Name, Lieferzeit:** `lib/config.js`
- **Texte DE/EN:** `public/assets/i18n.js`
- **Farben/Design:** Variablen oben in `public/assets/style.css`
- **Eigene Domain:** Vercel → Settings → Domains

## Lokal testen
```bash
node dev-server.mjs
```
→ http://localhost:3000 · Admin: http://localhost:3000/admin#key=dev-secret
(ohne Redis-Variablen werden die Daten nur im Arbeitsspeicher gehalten)

## Sicherheit
- Codes: 12 Zeichen aus 32 Zeichen (~60 Bit) – nicht erratbar
- Max. 30 Code-Versuche pro IP und Stunde
- Ein Code kann nur genau einmal eingelöst werden (atomare Sperre in Redis)
- Status-Links enthalten eine zufällige 128-Bit-ID
- Admin-API nur mit `ADMIN_SECRET`

Hinweis: Die Shop-Namen sind nur eine Auswahlliste. Die Seite verkauft nichts und ist mit keinem der Shops verbunden – du besorgst die Gutscheine selbst.
