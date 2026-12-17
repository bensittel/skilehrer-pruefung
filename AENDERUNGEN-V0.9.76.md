# V0.9.76 – Entwicklungsstand (17.12.2026)

Basis: veröffentlichte V0.9.75. Dieser Branch ist noch keine Freigabe und enthält noch keinen Versions-/Cache-Bump. Bei der nächsten Test- bzw. Vollversion übernehmen, nicht durch V0.9.75 ersetzen.

## Freigegebene Änderung
- Kommentare im Bearbeitungsmodus (Motorik und Methodik): Hybrid-Diktat über Antippen wie bei der ursprünglichen Bewertung. Grün umrandet bei Aufnahmebereitschaft wie bisher. Langes Antippen bleibt Tastatureingabe; manuell ausgeschaltetes Mikrofon bleibt ausgeschaltet.
- Änderungen an bestätigter Bewertung erfolgen in getrenntem Entwurf. Speichern wartet auf die finale Spracherkennung; bei Fehler bleibt der Entwurf offen. Abbrechen verwirft auch verspätete Ergebnisse; offene Diktate sind an ihre konkrete Korrektur gebunden.
- Andere Funktionen und bestehende Prüfungsspeicher bleiben unverändert.

## Prüfung vor Freigabe
- Syntax und simulierte Regressionen geprüft (tests/edit-dictation76.cjs). Vollständiger Browser-/Mobiltest noch offen, speziell DSLV-Modell, System-Spracherkennung, Mikrofon aus/ein, grüner Rahmen, Motorik/Methodik, Speichern direkt nach Sprechen, Abbrechen bei laufendem Diktat und Wechsel des Prüflings. Langdruck bleibt Tastaturfunktion.
- Vor Veröffentlichung Versionsnummer, Cache und vollständige Paket-/Regressionstests wie üblich aktualisieren.

## Beschlossen für V0.9.76 – noch umzusetzen
- Screen „Spracherkennung Test“: oberen Modell- und Mikrofonbereich unverändert lassen. Testbereich mit 30 px Abstand unterhalb des Mikrofonfelds und einer dezenten Trennlinie absetzen.
- Überschrift „Spracherkennung ausprobieren“, direkt darunter „Nur zum Testen – keine echte Prüfung.“ Anschließend „Zum Start eine Bewertung antippen, dann sprechen.“ und „Grüner Kasten = Diktierziel bereit.“ Keine redundanten Start-Hinweise unter den Testfeldern; tatsächliche Status-/Fehlermeldungen dort bei Bedarf weiterhin sichtbar.
- Hinweise in normaler kontrastreicher Schriftfarbe (schwarz im Hellmodus, weiß im Dunkelmodus), nur deaktivierte Buttons abgeschwächt. KB/DB-Testfelder, Mikrofon und Reset unverändert. Responsive Skalierung beibehalten, kleines Smartphone und Tablet prüfen.

## Zusätzliche Abnahme: Diktierziel und Mikrofon (17.12.2026)
- Code- und simulierte Zielroutingprüfung: Motorik Abschnittsbezogen Plus (Aufgabenstellung 1/2, Bewegungen 1/2, allgemein), Abschnittsbezogen (1/2, allgemein), Motorik klassisch (Gruppenfeld, allgemein), Methodik (Intro, Aufgabe/Variation, Unterrichtsführung) jeweils vollständiger Button mit 2 px grün gestrichelter Kontur bei tatsächlicher Aufnahmebereitschaft. Trainingsnotenblätter verwenden dieselbe Logik. Zusätzlich echte Prüfung und Bearbeitungsmodus jeweils auf Endgerät abnehmen.
- Hybrid: Bei Auswahl eines gültigen Diktierziels startet das Mikrofon; kein automatischer Start ohne Ziel. Bewusst manuell ausgeschaltetes Mikrofon bleibt aktuell auch beim nächsten Notenblatt aus (prüfen/Entscheidung vor Freigabe); Sprache/Handschrift-Modus unterscheiden. Sprachmodus: Start beim Öffnen, sofern nicht manuell ausgeschaltet. Stopp bei Hintergrund/Sperre prüfen.
- Alt-Layout renderLegacySheet: Mehrdeutiges data-cell (Bewertungsbutton und Kommentarbutton) in commentNode956 bereinigen, falls Altprüfungen unterstützt werden; explizit Kommentarbutton auswählen. Normales aktuelles klassisches Motorik-Layout ist mixed und verwendet gruppierte Kommentarbuttons.
- Aktualisierung alter Tests erforderlich: tests/correction74.cjs enthält noch keinen Mock für neue Korrekturfunktionen (simple956 etc.); tests/release71.cjs verlangt alten, inzwischen ersetzten commit956-Quelltext. Neue tests/edit-dictation76.cjs und tests/target70.cjs laufen erfolgreich. Vollständigen Regressionstest vor Freigabe erneut ausführen.
- Kein echter Browser-/Mikrofontest möglich (lokaler Chromium-Browser nicht verfügbar); Aufnahmebereitschaft/Umrandung und M10-Audio auf iPhone/iPad/Android vor Freigabe praktisch prüfen, insbesondere Training, Bearbeitungsmodus, Wechsel und Neuöffnen des Notenblatts.

## Rahmen und Bereinigung – nächste Version
- Aktiviertes, aufnahmebereites Diktierziel: regulären Feldrahmen direkt durch grün gestrichelten Rahmen an derselben Position ersetzen (keine zusätzliche, versetzte Linie). Feldgröße und Innenabstand beim Zustandswechsel unverändert; vollständiger Rahmen aller Kommentarfelder in Motorik/Methodik inkl. Training und Bearbeitungsmodus. Normaler Rahmen wieder sichtbar, wenn Ziel nicht bereit/aktiv ist. Hell-/Dunkelmodus prüfen.
- **Vom Nutzer ausdrücklich bestätigt:** V0.9.76 startet auf jedem Gerät mit leerer Prüfungsliste. Alle bisher lokal gespeicherten Test- und echten Prüfungen samt Teilnehmerdaten, Bewertungen, Text-/Handschriftnotizen, prüfungsbezogenen offenen Diktaten und sonstigen prüfungsbezogenen Altdaten einmalig bei der Aktualisierung löschen; keine Übernahme/Migration. Nicht bei jedem Start löschen: Neuprüfungen unter V0.9.76 müssen normal erhalten bleiben. Reset vor Datenladen und vor automatischer Wiederherstellung ausführen, alle aktiven und älteren prüfungsbezogenen Speicherpfade prüfen. Bereits exportierte Dateien nicht löschen; DSLV-Sprachmodell und nicht prüfungsbezogene Einstellungen nicht unnötig zurücksetzen. Vor Veröffentlichung in der Freigabe ausdrücklich auf einmaligen irreversiblen Datenverlust hinweisen und Offline-/Update-/Mehrfachstart prüfen.
- Alte Layout-/Kompatibilitätsreste und veraltete Release-Artefakte aus aktiver App/aktuellem Release entfernen. GitHub-Versionshistorie samt vereinbarten Rücksprungpunkten unverändert als Rückfallmöglichkeit erhalten. Kein Löschen der Git-Historie. Noch nicht umgesetzt, noch nicht veröffentlicht.
