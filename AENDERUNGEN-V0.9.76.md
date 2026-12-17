# V0.9.76 – Entwicklungsstand (17.12.2026)

Basis: veröffentlichte V0.9.75. Dieser Branch ist noch keine Freigabe und enthält noch keinen Versions-/Cache-Bump. Bei der nächsten Test- bzw. Vollversion übernehmen, nicht durch V0.9.75 ersetzen.

## Freigegebene Änderung
- Kommentare im Bearbeitungsmodus (Motorik und Methodik): Hybrid-Diktat über Antippen wie bei der ursprünglichen Bewertung. Grün umrandet bei Aufnahmebereitschaft wie bisher. Langes Antippen bleibt Tastatureingabe; manuell ausgeschaltetes Mikrofon bleibt ausgeschaltet.
- Änderungen an bestätigter Bewertung erfolgen in getrenntem Entwurf. Speichern wartet auf die finale Spracherkennung; bei Fehler bleibt der Entwurf offen. Abbrechen verwirft auch verspätete Ergebnisse; offene Diktate sind an ihre konkrete Korrektur gebunden.
- Andere Funktionen und bestehende Prüfungsspeicher bleiben unverändert.

## Prüfung vor Freigabe
- Syntax und simulierte Regressionen geprüft (tests/edit-dictation76.cjs). Vollständiger Browser-/Mobiltest noch offen, speziell DSLV-Modell, System-Spracherkennung, Mikrofon aus/ein, grüner Rahmen, Motorik/Methodik, Speichern direkt nach Sprechen, Abbrechen bei laufendem Diktat und Wechsel des Prüflings. Langdruck bleibt Tastaturfunktion.
- Vor Veröffentlichung Versionsnummer, Cache und vollständige Paket-/Regressionstests wie üblich aktualisieren.
