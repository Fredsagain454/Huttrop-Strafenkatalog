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

## Versionen
Die App zählt Versionen im Format **X.Y.Z**:
- **Z** (1.10.**1**) – kleine Korrekturen
- **Y** (1.**11**.0) – neue Funktionen
- **X** (**2**.0.0) – große Umbauten

Die aktuelle Version steht in der App unter **Optionen → Über die App**, dort auch „Was ist neu?“.
Ist eine neuere Version online, erscheint oben ein oranger Balken **„Aktualisieren“**.

Bei einer neuen Version anpassen: `<meta name="app-version">` und `CHANGELOG` in `index.html`, `CACHE` in `sw.js` und – wenn sich die Bedienung ändert – `anleitung.html`.

Die Anleitung (`anleitung.html`) ist gleichzeitig die Vorlage für das PDF: Druckansicht im Handyformat, ein Kapitel pro Seite.

| Version | Neu |
|---|---|
| 1.14.0 | Anleitung als Seite in der App |
| 1.13.6 | Verspätung Spiel 3 € / Training 2 € je 5 Min. |
| 1.13.5 | Spielgeld-Hinweis korrigiert |
| 1.13.4 | Verzugszinsen unter Mitspieler |
| 1.13.3 | Verzugszinsen in den Optionen nach oben |
| 1.13.2 | Optionen neu sortiert |
| 1.13.1 | Zinsen monatlich auf gesamte offene Summe |
| 1.13.0 | Automatische Verzugszinsen (Schalter) |
| 1.12.1 | Bild ohne Gesamtsummen |
| 1.12.0 | Monatsbericht als Bild |
| 1.11.1 | Import-Feld geleert |
| 1.11.0 | Versionsnummern, „Was ist neu?“, Update-Hinweis |
| 1.10.0 | Auslagen und Überzahlungen als Guthaben oder Spende |
| 1.9.0 | Schnellzugriff Phrase / Phrase Deluxe |
| 1.8.1 | Kompakte Mitspielerliste |
| 1.8.0 | Berichte: Top 3 |
| 1.7.0 | Neue Saison, alle Daten löschen |
| 1.6.0 | Monatsbericht als PDF |
| 1.5.0 | Erst Strafe, dann Spieler |
| 1.4.2 | W!N-Fried-Logo |
| 1.4.1 | Huttrop-Logo |
| 1.4.0 | Installierbar, offline, Eintragen-Leiste |
| 1.3.0 | Teilzahlungen, Monatsberichte |
| 1.2.0 | Einladungslink und QR-Code |
| 1.1.1 | App-Key fest eingebaut |
| 1.1.0 | Import alter Stand |
| 1.0.0 | Erste Version |
