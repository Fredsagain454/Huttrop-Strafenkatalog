# Huttrop Strafenkasse

Web-App für den Strafenkatalog („Der kleine Strafenführer“, Rev. 3). Strafen werden pro Mitspieler und nach Kategorie erfasst und in einer Dropbox gespeichert.

## Funktionen
- Kompletter Strafenkatalog (§2 Trikots bis §10 Sonstiges) mit Suche
- Strafen für einen oder mehrere Spieler eintragen, Einheiten-Strafen werden berechnet (je 5 Min., je °C, je Tag, Tordifferenz)
- „Alle zahlen“-Strafen wählen automatisch alle Spieler
- Übersicht pro Spieler, gegliedert nach Kategorie, Strafen als bezahlt markieren
- Sync über Dropbox (Datei `strafen.json` im App-Ordner), funktioniert auch offline
- Export als CSV und JSON-Backup

## Veröffentlichen mit GitHub Pages
1. Im Repository: **Settings → Pages**
2. Source: **Deploy from a branch**, Branch: `main`, Ordner: `/ (root)` → Save
3. Nach ca. 1 Minute ist die App erreichbar unter
   `https://fredsagain454.github.io/Huttrop-Strafenkatalog/`

## Dropbox einrichten (einmalig)
1. Auf <https://www.dropbox.com/developers/apps> **Create app** → **Scoped access** → **App folder**
2. Unter **Permissions**: `files.content.read`, `files.content.write`, `files.metadata.read` anhaken → Submit
3. Unter **Settings → OAuth 2 → Redirect URIs** die Pages-Adresse eintragen (genau so, mit `/` am Ende):
   `https://fredsagain454.github.io/Huttrop-Strafenkatalog/`
4. **Allow public clients (Implicit Grant & PKCE)** auf „Allow“
5. In der App unter **Einstellungen** den App-Key eintragen und „Mit Dropbox verbinden“

Alle, die Strafen eintragen sollen, melden sich mit demselben Dropbox-Konto an. Es gibt keinen Server; die Zugangsdaten bleiben im Browser des jeweiligen Geräts.

## Aufs Handy bringen
- **Android (Chrome):** Seite öffnen → Menü ⋮ → „App installieren“ bzw. „Zum Startbildschirm hinzufügen“.
- **iPhone (Safari):** Seite öffnen → Teilen-Symbol → „Zum Home-Bildschirm“.

Die App funktioniert danach auch offline; Einträge werden beim nächsten Netz synchronisiert.

## Weitere Geräte verbinden (ohne Dropbox-Anmeldung)
1. Der Kassenwart verbindet sich einmal mit Dropbox (Optionen → „Selbst mit Dropbox anmelden“).
2. Unter Optionen erscheint dann ein QR-Code / Einladungslink.
3. Andere öffnen den Link – fertig.

**iPhone mit App auf dem Home-Bildschirm:** Die Home-Bildschirm-App hat einen eigenen Speicher, getrennt von Safari. Deshalb den Einladungslink kopieren und in der App unter **Optionen → Einladungslink einfügen** einsetzen.
Das gilt auch für den Kassenwart: in Safari bei Dropbox anmelden, dort den Einladungslink kopieren und in der Home-Bildschirm-App einfügen.

Wer den Link hat, kann eintragen und löschen – nur an Berechtigte weitergeben. Widerrufen: in Dropbox unter Einstellungen → Verbundene Apps „Strafenkatalog“ entfernen und neu verbinden.
