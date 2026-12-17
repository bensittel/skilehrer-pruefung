# Notenblatt App V0.9.76
Stand: 17.12.2026. Vollversion auf Basis V0.9.75. Änderungsliste: [AENDERUNGEN-V0.9.76.md](AENDERUNGEN-V0.9.76.md), fachliche Anforderungen: [ANFORDERUNGEN.md](ANFORDERUNGEN.md).

**Achtung: Beim ersten Start von V0.9.76 werden alle älteren lokalen Prüfungen und offenen prüfungsbezogenen Diktate gelöscht.** Keine Migration; neue Prüfungen bleiben erhalten. Exporte, Sprachmodell und nicht prüfungsbezogene Einstellungen bleiben erhalten.

## Installation
Dateien im bestehenden GitHub-Pages-Webroot bereitstellen, nicht per file:// öffnen. HTTPS, Service Worker und Mikrofonberechtigung sind nötig. Vor dem ersten Außeneinsatz online starten, DSLV-Sprachmodell vollständig laden und Decoderprüfung abwarten. Danach im Flugmodus App schließen und neu starten; Diktat testen. Speicherung hängt von Browser/OS und verfügbarem Gerätespeicher ab. Bei fehlendem Modell Internet und Einrichtung erneut wählen; kein automatischer Wechsel zu Browser-Erkennung.
Das M10-Modell DSLV-50 (46.390.812 Byte) und die Vosk-Laufzeit (5.804.767 Byte) werden getrennt geladen und kryptografisch geprüft. Fachwortkorrektur P1 standardmäßig aktiv. Lokale Verarbeitung; bei explizitem Browser-Erkennungsmodus kann die Browser-Erkennung anders arbeiten. Keine Audiodateien gespeichert.

## Modellbereitstellung
Live-Bereitstellung wie bisher aus dem öffentlich erreichbaren Ski-Sprachtest. Modell/Laufzeit nicht im schlanken App-ZIP enthalten. Selbst gehostete Modellkopie optional mit python prepare_m10.py und Veröffentlichung von m10-dist/ im Webroot. Hashes sind in Installer und Bereitstellungsskript fixiert. Der Modell-Cache bleibt unabhängig vom App-Cache.

## Tests
Node-Regressionstests in tests/: regression.cjs, roster76.cjs, edit-dictation76.cjs und weitere. Nach python prepare_m10.py ist tests/wasm-smoke.cjs mit Original-WASM möglich. Der Browser-Test tests/header70.cjs benötigt Chromium. Reale Geräteabnahme (u.a. iOS, Android, iPad, Mikrofon und Offline-Kaltstart) bleibt offen.

## Bedienungsunterlagen
- [Motorik – Anleitung A4](docs/Notenblatt-Motorik-Anleitung-v0.9.76.pdf)
- [Methodik – Anleitung A4](docs/Notenblatt-Methodik-Anleitung-v0.9.76.pdf)
- [Motorik – Spickzettel A6](docs/Notenblatt-Motorik-Spickzettel-v0.9.76.pdf)
- [Methodik – Spickzettel A6](docs/Notenblatt-Methodik-Spickzettel-v0.9.76.pdf)
- [Prozessübersicht](docs/Notenblatt-Prozess-v0.9.76.pdf)

Frühere Pakete und Rücksprungpunkte bleiben in der Git-Historie verfügbar. Keine alten Release-Dateien im aktiven Webroot.
