# V0.9.76 – Vollversion (17.12.2026)

Basis: V0.9.75 und freigegebene Änderungsliste zum Entwicklungszweig V0.9.76.

## Geänderte Funktionen
- Motorik und Methodik: Kommentare auch im Bearbeitungsmodus diktieren. Isolierter Korrekturentwurf; Speichern wartet auf finale Erkennung, Fehler lässt Entwurf offen, Abbrechen verwirft auch verspätete Ergebnisse. Langdruck für Tastatur, Doppeltippen zum Löschen unverändert.
- Aktives Diktierziel: vorhandener Rahmen der gesamten Kommentarbox wird grün gestrichelt (einschließlich der Außenbox der Motorik-Matrix; kein zusätzlicher Innen-/Außenrahmen). Nur bei Aufnahmebereitschaft, sonst normaler Rahmen. Gleiches Verhalten im Sprachtest.
- Hybrid: Ziel antippen, dann sprechen. Ein bewusst ausgeschaltetes Mikrofon bleibt im aktuellen Notenblatt aus; beim Wechsel zu einem neuen Notenblatt wieder freigegeben, nicht ohne Diktierziel gestartet. Alternative Sprachmodus / Notfall-Handschrift bleiben.
- Sprachtest: Modell und Mikrofon oben unverändert. Abgesetzter Übungsbereich mit 30 px Abstand und Trennlinie, Überschrift „Spracherkennung ausprobieren“, „Nur zum Testen – keine echte Prüfung.“, „Zum Start eine Bewertung antippen, dann sprechen.“, „Grüner Kasten = Diktierziel bereit.“ Hoher Kontrast; reale Statusmeldungen bleiben.
- Teilnehmer bearbeiten: eigener Screen vom Teilnehmerraster. Nummern geschützt, rechtsbündig und fett; Vor-/Nachname optional. + Teilnehmer hinzufügen; Startnummer 1–99, keine Duplikate, 99 Motorik / 20 Methodik. Neue Nummern in numerische Erfassungsrichtung einfügen, bei gemischter Reihenfolge anhängen. Bestehende Bewertungen, Notizen und Themen bleiben. Neue Methodikteilnehmer erhalten je Grün/Blau ein Thema nach dem vorhandenen ausgewogenen Auslosungsprinzip. Fehlt ein Themenpool, wird nicht gespeichert. Übernehmen speichert gemeinsam, Zurück verwirft. Startliste kopieren weiterhin möglich.
- Bestehende Prüfungsdetails zeigen die Startliste nur an; keine nachträgliche Ergänzung oder Import dort. Neuanlage mit Bereich/Einzeln/Import unverändert. Abgeschlossene Prüfungen schreibgeschützt.
- Bereinigt: alte Namensdialoge, ungenutzte Suche, alte Motorik-Layouts und Vorschau, konfligierende Bereitschaftsstile, alte Release-Dokumente und nicht mehr genutzte Sprachmodule aus aktivem Release. Git-Historie bleibt.
- Alle fünf Dokumente, Hilfe und Cache-Assets auf V0.9.76 aktualisiert.

## Einmaliger Datenreset (ausdrücklich bestätigt)
V0.9.76 entfernt beim ersten Start auf jedem Gerät vorherige lokale Prüfungsarchive und prüfungsbezogene offene Diktate. Kein Import alter Prüfungen. Neue Prüfungen bleiben in eigener Version dauerhaft gespeichert. Vorhandene Exporte, DSLV-Sprachmodellcache und nicht prüfungsbezogene Einstellungen bleiben unverändert.

## Abnahme
Automatisierte Node-Regressionen, Syntax, lokale Assetreferenzen; neue Tests für Korrekturdiktat, vollständiges Rahmenrouting, Teilnehmergrenzen, Einfügerichtung, Erhalt der Datensätze, Themenzuweisung, einmaligen Reset. Die Tests simulieren Aufnahme und Speicherung; reale Mikrofonhardware/Offline-Kaltstart und Layout auf iPhone/iPad/Android bleiben zur praktischen Abnahme. Browser-Test mangels lokalem Chromium-Binary, WASM-Smoke mangels lokalem Modellpaket nicht ausführbar.
