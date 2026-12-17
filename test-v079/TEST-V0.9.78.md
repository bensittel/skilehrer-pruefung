# V0.9.78 TEST
Basis: veröffentlichte V0.9.77 (unverändert, Rücksprungpunkt). Test-Webroot /test-v078/ mit eigenem Prüfungsarchiv, offenen Diktaten, Einstellungen und App-Cache. Keine Migration und kein erneuter Datenreset. Das DSLV-Sprachmodell und Vosk/P1 bleiben unverändert. Fünf PDFs bleiben für die Testversion auf V0.9.77.

## Vereinbarte Änderungen
1. Startnummern: Enter beim ersten Feld fokussiert das letzte; Enter beim letzten und bei Einzelstartnummern schließt die Tastatur. Kein automatischer Tabwechsel.
2. Lehrprobenthemen-Fotoansicht: kompakte Kopfzeile wie Notenblatt, Startnummer, optional Name und Level; zwei farbliche Themenboxen, kleinere Zusatzinfos; drei Buttons in einer Reihe, Standardfarben. Keine Wiederholung der einheitlichen Aufgabenanweisung; Standard-Fachinhalt bleibt erhalten. Fit an verfügbare Höhe; für außergewöhnlich lange freie Texte sichere Überlauf-Ausnahme statt Abschneiden. Auf SE, Android und iPad visuell prüfen.
3. Bestätigen deaktiviert: abgeschwächtes Blau, nicht fast weiß.
4. Intro stoppen rot, fortsetzen sekundäre Standardfarbe, abschließen grün.
5. Kommentarbearbeitung und Aufgabentitel-Dialoge folgen der sichtbaren Tastaturfläche; Textfeld passt sich an, Speichern/Abbrechen bleiben sichtbar. Physische iOS-Tastatur noch testen.
6a. Querformat-Hinweis bleibt, Mikrofon und Diktierziel laufen weiter; Hintergrund/Sperre bleiben wie bisher getrennt.
6b. Experimentelle M10-Wiederherstellung: Überwachung der Audio-Pakete und Capture-Zustände, Blau nur bei realer Bereitschaft; einmaliger Wiederherstellungsversuch pro Störung, bei Fehler eindeutiger Hinweis. Unter Spracherkennung Test → … → Technische Diagnose "Automatische Mikrofon-Wiederherstellung (TEST)" deaktivieren: bisherige M10-Logik, 6a bleibt aktiv. Kein Modellwechsel; explizit ausgeschaltet, Hintergrund, ungültiges Ziel, Notfall-Handschrift respektiert.
7. Appweite farbsemantische deaktivierte Aktionsbuttons, insbesondere Lehrprobe starten, Intro abschließen und Kriterien bestätigen; Status, Noten und Bewertungsskalen bleiben unverändert.
Zusätzlich: konsistente Versionsanzeige V0.9.78 TEST.

## Abnahme auf dem Smartphone
Startnummern im Bereich und Einzeln; Fotoansicht mit Standardthemen und langen Namen auf SE3; Hell/Dunkel; Intro stoppen/fortsetzen/abschließen; alle Kommentarfelder und Aufgabentitel bei eingeblendeter Tastatur. Diktat im Querformat, beim Zurückdrehen, danach zum Folgeziel; Anruf/Siri, Kabelmikrofon, Sperren/Entsperren, schneller Teilnehmerwechsel. Vergleich mit abgeschalteter experimenteller Wiederherstellung. Prüfen, dass Ergebnisse ursprünglichem Ziel zugeordnet bleiben und dass ein manuell ausgeschaltetes Mikrofon nicht automatisch startet.
