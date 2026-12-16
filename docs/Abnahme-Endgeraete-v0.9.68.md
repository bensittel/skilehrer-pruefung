# Abnahme V0.9.68 – Zielgeräte
**Bitte nur mit Testdaten. Die derzeit veröffentlichte V0.9.67 bleibt unverändert.**

## Auf dem Mac starten, ohne Produktivversion zu ändern
1. ZIP entpacken; Terminal in den entpackten Ordner öffnen (dort liegt index.html).
2. `python3 -m http.server 8768 --bind 127.0.0.1` ausführen.
3. In Chrome bzw. Safari `http://localhost:8768/` öffnen. Nicht per Doppelklick auf index.html starten: das ist kein sicherer PWA-Kontext.
4. App starten, Installation des DSLV-Modells abwarten, im Mikrofonmenü das tatsächlich genutzte Gerät und den Pegel prüfen.
5. Für einen Test ohne Internet WLAN und sonstige Netzverbindungen deaktivieren, den lokalen Server weiterlaufen lassen, Browser-Tab schließen und neu öffnen. Für einen Smartphone-PWA-Test ist eine **separate HTTPS-Testadresse** notwendig. Eine gewöhnliche LAN-http-Adresse reicht nicht für Service Worker und Mikrofon. Keine Produktivadresse ändern, bevor die Abnahme erfolgt ist.

## Testmatrix (je Zielgerät)
- Mac Chrome: online einrichten, erneute Prüfung, Offline-Kaltstart, 20 schnelle Zielwechsel.
- Mac Safari: gleicher Ablauf.
- iPhone Safari / installierte PWA und Android Chrome / installierte PWA: gleicher Ablauf über separate HTTPS-Testadresse; Icon, Hintergrundwechsel, Mikrofon und Offline-Kaltstart.
- Testprüfung Level 1, Abschnittwechsel zunächst an, bewusst abwählen, roter Hinweis, wieder wählen. Startnummern Bereich / Einzeln / Import (CSV und XLSX; synthetische Namen).
- Alle drei Motorik-Layouts: A1 setzen, A2 unverändert; A2 setzen, danach A1 ändern. Note A/B und Abschluss kontrollieren.
- Plus: KB--/3h: kein Fortsetzen der Kantbewegung. 0h: Start zu spät. A2: KW-/6h: zu spät gewechselt. Bereich wechseln, während letztes Diktat finalisiert. Kein Text in falschem Feld. Freitext, Tastatur, Handschrift und allg. Feld überprüfen.
- Methodik: Intro, AOVD, Q1-Q4, LP-Führung, Stopp, Note und Export als Regressionstest.
- Testdaten ohne Namen exportieren; optional mit Namen separat prüfen. Bestehende Prüfungen nicht migrieren.

## M10-Diktierprobe (5 Sätze)
1. Beim Kurvenwechsel fehlt die Hochbewegung.
2. Mehr Oberkörperausgleich bei der Kurvensteuerung.
3. Die Außenskibelastung ist zu gering.
4. Der Körperschwerpunkt bleibt zu weit hinten.
5. Beim Abschnittwechsel fehlt die Tempokontrolle.

Pro Satz: gewünschtes Feld antippen, auf Aufnahmebereitschaft achten, sprechen, sofort nächstes Feld wählen. Ergebnisse prüfen. Einmal P1 an und einmal aus testen. Im Flugmodus wiederholen. Keine Audioaufzeichnung; lediglich Resultate dokumentieren. Abweichungen möglichst mit Gerät, Browserversion, Modellstatus, gewähltem Feld und tatsächlichem Text melden.

## Freigabekriterium
Zielgerät muss M10 aus dem lokalen Speicher zuverlässig starten und alle Diktate korrekt zuordnen. Kein Produktiv-Rollout bei Modell-/Ladefehler, Datenverlust, falscher Zuordnung, abgeschnittenen Bedienelementen oder Fehlern in Benotung/Export. Der Git-Commit der V0.9.67 bleibt Rücksprungpunkt.
