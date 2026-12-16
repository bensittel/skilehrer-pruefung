# Notenblatt – vereinbarte Anforderungen / V0.9.74 TEST
Stand 17.12.2026. Abgleich V0.9.73 → V0.9.74 TEST. Dies ist ein Teststand, keine Freigabe zur Vollversion. Prüfungsdaten und Modellcache bleiben unverändert.

## Funktionsumfang und Abnahme
| Bereich | Vereinbarung | Prüfstatus |
|---|---|---|
| Prüfungsliste | Einheitliche Fußleiste mit Training, Grundlagen, Prüfung erstellen; keine automatisch erzeugten Prüfungen; Prüfungsdetails zwischen Liste und Teilnehmerliste | Bestand + automatisierte Regression |
| Vorbereitung | Max. 99 Motorik-Starter, max. 20 Methodik-Starter; keine vorgefüllten Testdaten; Startnummern als Bereich, einzeln, Import; kopierte Startliste einfügen, Datei, Vorschau; Namen optional | Automatisiert |
| Vorbereitung | Statushaken einheitlich; Feldbeschriftung bleibt bei Eingabe sichtbar; Level 2/3/Staatlich „(noch deaktiviert)“; Level/Disziplin nur auf Prüfungsdaten, nicht auf weiteren Tabs | Layout anhand Quellcode, Geräteabnahme offen |
| Methodik | Ein Prüfer auf Level 1, künftig zwei bei Staatlich; Standard-Lehrprobenthemen unveränderlich in Grundlagen, individuelle Änderungen nur in jeweiliger Prüfung; keine Änderung alter Prüfungsdaten | Standardkatalog und Archivgrenze automatisiert |
| Themenpool | Schmale Farbauswahl als Farbfleck, 15 px Schrift auf Smartphones, mehrzeilig; Tablet proportional | Layout anhand Quellcode, Geräteabnahme offen |
| Teilnehmerliste | Zweistellige Nummern einzeilig, rechtsbündig, fett (20 px); Namen linksbündig; Namen pflegen in Teilnehmerliste; Überschrift Teilnehmer | Layout anhand Quellcode, Größenabnahme offen |
| Filter | Alle / Nicht konform / Nicht bestätigt / Nicht bestanden (4,5 bestanden, ab 5,0 nicht bestanden; DNS ausgeschlossen) | Automatisiert |
| Motorik | Abschnittsbezogen Plus als Standard; unabhängig je Abschnitt; 1.A/2.A in abgerundeter Box, kein Abschnittssymbol bei nur einem Abschnitt; Kommentarfelder 3/4 bevorzugen, allgemeines Kommentarfeld bei Platzmangel verkleinern; Uhr im Kommentar vergrößern | Bewertungslogik automatisiert; Geräteabnahme offen |
| Kommentarfelder | Einheitliche grüne Außenkontur am tatsächlichen Feld, erst wenn Diktierziel aufnahmebereit; keine grüne Kontur an Kriterien bei Kommentarziel | Zustandsprüfung automatisiert; visuell auf Zielgerät prüfen |
| Kommentarfelder | Doppeltippen → Löschen mit Bestätigung; nur Inhalt löschen, keine Bewertungen/Noten/Handschrift; Abbruch unverändert; veraltete Erkennung nicht erneut eintragen | Neue automatisierte V74-Tests |
| Sprache | Hybrid (Antippen = Diktierziel über Bewertung auswählen, dann sprechen), Sprachmodus (Alternative) im Menü, manuelle Eingabe/Notfall-Handschrift; Aufnahmebereitschaft klar; Mikro kann im Notenblatt warm bleiben ohne Diktierziel, ohne Zuordnung/Erkennung von zielungebundenem Hybrid-Diktat; explizit ausgeschaltet bleibt aus, Hintergrund/Verlassen beendet Aufnahme | Ziel- und Mikrofonzustände automatisiert; echte Aufnahme offen |
| Diktat | Späteres Ergebnis bleibt dem ursprünglichen Ziel/Teilnehmer zugeordnet, sofern eindeutig und noch bearbeitbar; sonst offene Diktate; gelöschten Text nicht wiederherstellen | Neue automatisierte V74-Tests, Hardware/Offline offen |
| Methodik | Intro, Verlauf, Führung: kompakte Bewertung; minimierter Verlauf ohne redundante Zusammenfassung oder Review; orangefarbene Pause auch beim Intro, Plausibilitätswarnung ohne Notenänderung | Code und Zustandsprüfungen, visuell prüfen |
| Handschrift | Notfall-Backup (Hinweis); Stift außerhalb Kommentarfeld, allgemeiner Motorik-Kommentar und Methodik-Führung/Intro; gemeinsames Teilnehmerblatt, ein Block je Quellfeld, vorhandenen Block wieder öffnen, keine zusätzlichen Referenzen; Handschrift-Modus Zugriff auf alle Felder; Rückgängig/Wiederholen, Radierer und Übernahme erst nach erfolgreicher Speicherung | Zusammenführen und Zuordnen automatisiert; Stift/Finger auf physischen Geräten offen |
| Training | Zwei Übungsnotenblätter, optional Name, Kennzeichnung T, kein Archiv-/Prüfungseintrag | Datenisolation automatisiert |
| Grundlagen | Inhalt DSLV Sprachmodell basierend auf DSLV Literatur, fachlich optimierte kurze Äußerungen; kein frei editierbares Regelwerk der Fachbegriffe; Spracherkennung Test mit zwei Feldern Bewertung/Kommentar, Mikrofonwahl, 15 px Abstand, technische Details separat | Quellcode + Regression; reales Mikrofon offen |
| Responsivität | Smartphone-Schriftgrößen als Basis, Tablet-Skalierung je Displaygröße; möglichst kompakt, nutzbare Touchflächen; Safe Areas, Hell-/Dunkelmodus | CSS geprüft; SE3/iPad/Android physische Abnahme offen |
| Versionierung | V0.9.74 TEST, separate App-Cache-Version, bestehendes Archiv/Modellcache bleibt; V0.9.73 als Rücksprungpunkt; keine aktualisierten PDF-Dokumente im Teststand | Statische Quellcode-/Assetprüfung |
 
## Prüfnachweis
15 ältere Node-Testdateien und neue correction74.cjs (isolierte Löschung, Abbruch, Speicherfehler, verspätete Erkennung, Notizblock-Zusammenführung, Standardthemen) werden vor Veröffentlichung ausgeführt. Die Unit-/Regressionstests simulieren UI- und Sprachzustände. Chromium fehlt lokal; WASM-Ressourcen liegen nicht lokal vor. Reale iOS-, Android-, iPad-, Hand- und Stifteingabe, Mikrofonqualität, Modellinstallation und Offline-Kaltstart bleiben separat abzunehmen. PDF-Anleitungen entsprechen weiterhin V0.9.73.
