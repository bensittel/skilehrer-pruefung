# Notenblatt – vereinbarte Anforderungen / V0.9.77
Stand 17.12.2026. Abgleich V0.9.73 → V0.9.74. Freigabe zur Vollversion erteilt am 17.12.2026. Die Funktionsbasis entspricht V0.9.74 TEST. Prüfungsdaten und Modellcache bleiben unverändert.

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
| Kommentarfelder | Einheitliche blaue Füllung und durchgezogener 2-px-Rahmen am tatsächlichen Feld, erst wenn Diktierziel aufnahmebereit; keine Zielkontur an Kriterien bei Kommentarziel | Zustandsprüfung automatisiert; visuell auf Zielgerät prüfen |
| Kommentarfelder | Doppeltippen → Löschen mit Bestätigung; nur Inhalt löschen, keine Bewertungen/Noten/Handschrift; Abbruch unverändert; veraltete Erkennung nicht erneut eintragen | Neue automatisierte V74-Tests |
| Sprache | Hybrid (Antippen = Diktierziel über Bewertung auswählen, dann sprechen), Sprachmodus (Alternative) im Menü, manuelle Eingabe/Notfall-Handschrift; Aufnahmebereitschaft klar; Mikro kann im Notenblatt warm bleiben ohne Diktierziel, ohne Zuordnung/Erkennung von zielungebundenem Hybrid-Diktat; explizit ausgeschaltet bleibt aus, Hintergrund/Verlassen beendet Aufnahme | Ziel- und Mikrofonzustände automatisiert; echte Aufnahme offen |
| Diktat | Späteres Ergebnis bleibt dem ursprünglichen Ziel/Teilnehmer zugeordnet, sofern eindeutig und noch bearbeitbar; sonst offene Diktate; gelöschten Text nicht wiederherstellen | Neue automatisierte V74-Tests, Hardware/Offline offen |
| Methodik | Intro, Verlauf, Führung: kompakte Bewertung; minimierter Verlauf ohne redundante Zusammenfassung oder Review; orangefarbene Pause auch beim Intro, Plausibilitätswarnung ohne Notenänderung | Code und Zustandsprüfungen, visuell prüfen |
| Handschrift | Notfall-Backup (Hinweis); Auswahl ausschließlich im Notenblatt-Menü „…“ (Handschrift (Notfall)); keine Stift-Symbole auf dem Notenblatt; gemeinsames Teilnehmerblatt, ein Block je Quellfeld, vorhandenen Block wieder öffnen, keine zusätzlichen Referenzen; Handschrift-Modus Zugriff auf alle Felder; Rückgängig/Wiederholen, Radierer und Übernahme erst nach erfolgreicher Speicherung | Zusammenführen und Zuordnen automatisiert; Stift/Finger auf physischen Geräten offen |
| Training | Zwei Übungsnotenblätter, optional Name, Kennzeichnung T, kein Archiv-/Prüfungseintrag | Datenisolation automatisiert |
| Grundlagen | Inhalt DSLV Sprachmodell basierend auf DSLV Literatur, fachlich optimierte kurze Äußerungen; kein frei editierbares Regelwerk der Fachbegriffe; Spracherkennung Test mit zwei Feldern Bewertung/Kommentar, Mikrofonwahl, 15 px Abstand, technische Details separat | Quellcode + Regression; reales Mikrofon offen |
| Responsivität | Smartphone-Schriftgrößen als Basis, Tablet-Skalierung je Displaygröße; möglichst kompakt, nutzbare Touchflächen; Safe Areas, Hell-/Dunkelmodus | CSS geprüft; SE3/iPad/Android physische Abnahme offen |
| Versionierung | V0.9.74, separate App-Cache-Version, bestehendes Archiv/Modellcache bleibt; V0.9.73 als Rücksprungpunkt; fünf aktualisierte PDF-Dokumente | Statische Quellcode-/Assetprüfung |
 
## Prüfnachweis
15 ältere Node-Testdateien und neue correction74.cjs (isolierte Löschung, Abbruch, Speicherfehler, verspätete Erkennung, Notizblock-Zusammenführung, Standardthemen) werden vor Veröffentlichung ausgeführt. Die Unit-/Regressionstests simulieren UI- und Sprachzustände. Chromium fehlt lokal; WASM-Ressourcen liegen nicht lokal vor. Reale iOS-, Android-, iPad-, Hand- und Stifteingabe, Mikrofonqualität, Modellinstallation und Offline-Kaltstart bleiben separat abzunehmen. Die fünf PDF-Anleitungen sind auf V0.9.74 aktualisiert. Im zuvor veröffentlichten Teststand wurden Doppeltippen, Abbruch und Löschen in Motorik und Methodik über den Browser-Trainingsmodus nachgewiesen.

V0.9.75 (vorgemerkt): Training → Prozessübersicht als native App-Seite mit grafischem Ablauf, Motorik-/Methodik-Verzweigung, scrollbarem Inhalt, PDF optional zum Speichern und Zurück-Pfeil direkt zu Training. Navigation per `tests/process75.cjs` geprüft; Endgerätetest offen.

V0.9.75 (vorgemerkt): Start-Nr Import zeigt Einfügen/Dateiimport direkt im Tab. Inline-Vorschau, explizite Übernahme, Abbruch ohne Datenänderung; Startliste kopieren nur bei Teilnehmernamenpflege. Schriftgrößen auf Tablets skalieren. Disziplinspezifische Teilnehmergrenzen und Startnummern 1–99 auch in der UI; Bestandsreihenfolge und unabhängige Entwürfe erhalten.

V0.9.75: Methodik-Training nur Beispielthema Grün/Blau. NOTE-Spalte beide Disziplinen, Teilnehmerüberschrift mit Richtungspfeilen und numerischer Ansichts-Sortierung, initial Erfassungsreihenfolge und unveränderte Prüfungs-/Exportreihenfolge. Status: graues/grünes Hakenkästchen, Strich für nicht begonnen/nicht bewertet, DNS separat; Methodik laufend blaue Stoppuhr/pausiert orange Pause, direktes Öffnen beim Antippen. Automatisierte Abnahme: tests/practice-topics75.cjs und tests/list75.cjs.

## V0.9.76 – verbindlicher Stand (ersetzt widersprechende frühere Angaben)
- Einmaliger vollständiger Reset der älteren lokalen Prüfungsarchive und prüfungsbezogenen offenen Diktate; keine Migration, neue Prüfungen bleiben erhalten. Sprachmodellcache, nicht prüfungsbezogene Einstellungen und Exporte bleiben.
- Teilnehmer bearbeiten ausschließlich aus der Teilnehmerliste: Startnummern ergänzen, Namen pflegen, vorhandene Nummern und Bewertungen schützen; Startnummern 1–99, höchstens 99 Motorik / 20 Methodik. Neue Methodikstarter erhalten Grün/Blau aus bestehendem Themenpool. Prüfungsdetails zeigen Startliste nur an; Neuanlage bleibt unverändert.
- Kommentardiktat im Bearbeitungsmodus, Speichern erst nach Abschluss laufender Erkennung. In V0.9.76 grüner gestrichelter Rahmen; ab V0.9.77 blaue Füllung und blauer Rahmen der vollständigen Kommentarbox. Mikrofon beim Wechsel zum neuen Notenblatt wieder bereit für Zielauswahl.
- Sprachtest-Übungsbereich: 30 px Abstand, Trennlinie; klare Kennzeichnung nur zum Testen, normale kontrastreiche Texte.
- Fünf PDFs, Hilfe, Assetcache V0.9.76. Frühere Release-Artefakte entfernt, Git-Historie erhalten. Abnahme und Grenzen siehe Git-Historie V0.9.76.

## V0.9.77 – verbindlicher Stand
- Aufgaben-/Variationstitel im Bearbeitungsmodus ändern; expliziten Ersatz gegen verspätetes Diktat schützen.
- Intro mit demselben Button vor Bestätigung stoppen und fortsetzen; Lehrprobenuhr läuft weiter.
- Diktierziel Variante G: blaue Füllung und 2-px-Rahmen, Mikrofon blau bei Bereitschaft; beide Farbmodi und Sprachtest.
- Themenvergabe nutzt verfügbare Höhe; Unterrichtsführung beim Öffnen sichtbar.
- Einheitliche Diktierzielanforderung, auch bei Kurvenuhr und Bearbeitung.
- Kein erneuter Datenreset: produktiver V0.9.76-Speicher bleibt, Testdaten getrennt, M10-Cache bleibt. Fünf PDFs und Tutorials aktualisiert. Siehe AENDERUNGEN-V0.9.77.md.
