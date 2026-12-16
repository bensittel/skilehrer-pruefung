# Notenblatt App V0.9.72
Stand: 16.12.2026. Basis: V0.9.71, Commit 2131bf9f06f0507419a210125144cb30faffbdf1. **Eigenes Prüfungsarchiv `notenblatt-v0972-exams`; keine Datenmigration.** Frühere Archive bleiben unverändert. Abschnittsbezogen Plus ist der Standard für neue Motorik-Prüfungen. Methodik wie V67, keine neue Benotungslogik, Level 2/3/Staatlich bleiben in der Vorbereitung wie bisher gesperrt.

## Inbetriebnahme
Dateien in das bestehende GitHub-Pages-Webroot übernehmen (nicht per file:// öffnen). HTTPS, Service Worker und Mikrofonberechtigung sind nötig. Vor dem ersten Außeneinsatz auf dem Zielgerät online starten, DSLV-Sprachmodell vollständig laden und Decoderprüfung abwarten. Danach im Flugmodus App wirklich schließen und neu starten, Diktat testen. Speicherung hängt vom Browser/OS und verfügbarem Gerätespeicher ab. Bei fehlendem Modell Internet und Einrichtung erneut wählen; kein automatischer Wechsel zu Browser-Erkennung. Browser-Erkennung bleibt nur explizite Diagnoseoption. Die PWA lädt nur das fest definierte M10-Modell DSLV-50 (46.390.812 Byte) und die Vosk-Laufzeit (5.804.767 Byte), zusätzlich entpackte lokale Decoderdaten. Fachwortkorrektur P1 ist standardmäßig aktiv und separat abwählbar. Mikrofon- und Prüfungsdaten werden lokal verarbeitet; bei expliziter Wahl der Browser-Diagnose kann die Browser-Erkennung anders arbeiten. Keine Audiodateien gespeichert.

## Änderungsschwerpunkte
- Kompakter Motorik-Header mit Kriterienzugang; Startnummer bleibt Anwesenheitsschalter.
- Klassisch, Abschnittsbezogen, Abschnittsbezogen Plus; keine Vererbung A1→A2.
- Plus: 2-/5-Zeilen-Kommentare pro Abschnitt, gemeinsames Feld, Uhrreferenzen wie KW-/3h:, 0h:, eigene Notizbereiche.
- Sprachmodellstatus im Verwaltungsheader und unten im Startbildschirm; Warnstatus bei fehlendem Modell.
- Level-1-Abschnittwechsel abwählbar, roter Abweichungshinweis; drei Startnummerntabs; keine Beispieldaten in realen neuen Prüfungen.
- Freigegebene Icons und VisuaIs; lokale Namensliste und expliziter Namensexport bleiben erhalten.
- Vosk-Cache und App-Cache getrennt. SHA-256-Pin für M10 und Vosk, erneute Prüfung mit Invalidierung des Status. Ladepfad mit Cache-Blob als Fehleralternative. Diktatkontext und Reihenfolge bei Zielwechsel erhalten; nicht sicher zuordenbare Diktate unter Offene Diktate prüfen.

## Modellbereitstellung
Live-Bereitstellung erfolgt wie bisher aus dem öffentlich erreichbaren Ski-Sprachtest der App. Die 52 MB Modell/Laufzeit sind nicht im schlanken App-ZIP enthalten. Wer eine selbst gehostete Modellkopie braucht, führt online `python prepare_m10.py` aus und veröffentlicht optional `m10-dist/` im selben Webroot. Hashes sind in Installer und Bereitstellungsskript fixiert. Der Service Worker lädt das Modell nicht bei Installation des App-Shell-Caches; das Einrichtungsmodul lädt und prüft es getrennt. Bei Update bleibt der bestehende Model-Cache erhalten.

## Tests und offene Abnahme
`node tests/regression.cjs` prüft unabhängige Bewertungen, Feldbezüge, Stundenreferenz 0/3 und Decoder-Fassade mit Mock. Nach `python prepare_m10.py` läuft `node tests/wasm-smoke.cjs` mit der originalen WASM-Laufzeit im Node-Testadapter ohne persistentes IndexedDB. Browser-/OS-spezifische Offline-Speicherung, reale Mikrofonqualität und das Layout auf echten Geräten sind **noch nicht end-to-end abgenommen**. Siehe Prüfprotokoll. Veröffentlichung V0.9.72 auf ausdrückliche Freigabe. Sprachmodus ist Alternative; Hardware-/Mobilgeräteabnahme bleibt offen.

## V0.9.71
- Maximal 99 Motorik-Starter bzw. 20 Methodik-Starter; Startnummern 1–99, alte Prüfungen unverändert, Namenspflege in Teilnehmerliste.
- Hybrid: Aufnahme mit aktivem Diktierziel; Sprachmodus unter … als Alternative, M10 und Diagnose unterstützt; tatsächliche Sprachqualität auf Endgeräten noch zu testen.
- Teilnehmerliste ↔ Prüfungsdetails ↔ Prüfungsliste; einheitliche Floating Labels und Statushaken; Safe Area und kompakte Abschnittslabels.
- Fünf PDF-Dokumente und Anleitungs-/Tutorialtexte aktualisiert.
- Tests: bisherige Node-Tests (außer Browser/WASM) und neue release71.cjs bestanden. Chromium-Binary fehlt; kein realer Layout-/Mikrofontest.


## V0.9.72
- Startliste (Datei/Einfügen, Vorschau, Kopieren), keine Testdaten in der regulären Vorbereitung. Namen in der Teilnehmerliste.
- Grundlagen mit schreibgeschütztem DSLV-Sprachmodellinhalt (208 Korrekturziele aus 229 Regeln).
- Training: zwei frei nutzbare Übungsnotenblätter, optionaler Name, Zurücksetzen, keine Speicherung im Prüfungsarchiv.
- Spracherkennung Test mit Mikrofonwahl, zwei getrennten Diktierzielen, tatsächlichem M10-Decoder und Aufnahmebereitschaft; technische Optionen nur unter ….
- Notfall-Handschrift: Motorik allgemeiner Kommentar, Methodik Unterrichtsführung; ein Stift-Symbol, eine Notiz pro Feld, später als Text übernehmen.
- Adaptives allgemeines Kommentarfeld, kompakter Moduswechsel, Level-Hinweise. Fünf aktualisierte PDFs.
- Testabnahme: JavaScript-Syntax; Node-Regressionsprüfungen einschließlich Startlisten, Datenisolation, Lexikon und Notizzielen. Reale iOS/Android-, Offline-Kaltstart- und Mikrofonabnahme weiterhin offen.
