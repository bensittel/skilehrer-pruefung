# Nächste Version – Änderungen nach V0.9.78 TEST
Referenz V0.9.78 TEST: Spracheingabe und Querformatwechsel vom Nutzer erfolgreich getestet; unverändert übernehmen (insbesondere speech63.js, m10-capture.js, m10-p1.js, m10-vosk.js und die aktive Diktierziel-Logik).

1. Methodik: Intro-Bearbeiten-Symbol nur bei aufgeklapptem, bereits abgeschlossenem Intro, analog zu Aufgaben/Variationen. Gemeinsames Stift-Symbol vergrößern (22 CSS-px, in bestehender 29-px-Zeile), Aktion direkt vor dem Einklapp-Pfeil. Zeilenhöhe nicht ändern. Im Entwurf umgesetzt; iPhone-Sichtprüfung bei nächster Test-/Vollversion.

2. Methodik: einheitlicher grauer Streifen links bei Intro, Aufgaben und Variationen (gleicher Grauton #8b98a4), unabhängig von Anspruchsniveau oder Bewertung. Diagramm, Bewertungsfarben und Warnhinweise bleiben unverändert. Im Entwurf umgesetzt.

Verbindlicher Standard für alle künftigen Versionen: Trainingsnotenblätter Motorik und Methodik nutzen dieselben Notenblatt-Renderer, Kriterien, Bewertungen, Kommentare, Diagramm-, Sprach- und Notizfunktionen wie reguläre Prüfungen. Änderungen am Notenblatt immer auch im Training prüfen. Zulässige Unterschiede: Header (T, optional Name), untere Navigations-/Reset-Buttons (Training ohne Teilnehmerwechsel), vereinbarte Beispielthemen und isolierte, nicht persistierte Übungsdaten. Bestehende Trainings-Sonderlayouts bleiben bestehen; keine Umstellung der unteren Buttons.

3. Motorik-Training: Header nur T, optionaler Name (Name +), Menü … und standardmäßiger Zurück-Pfeil. Level, Disziplin, Korridor, Zusatzlabel Training und separates Bearbeiten-Symbol ausblenden; Kriterien und Bearbeiten bestätigter Bewertungen weiterhin über … verfügbar. Methodik- und regulärer Prüfungsheader, untere Buttons sowie Sprachlogik unverändert. Im Entwurf umgesetzt.
   Ergänzung: Namensfeld nutzt die gesamte verfügbare Breite zwischen T und Menü.

4. Methodik-Training: links von der Stoppuhr nur Zurück-Pfeil, T, optionaler Name (volle restliche Breite, maximal zwei Zeilen) und kleiner Farbpunkt der gewählten Lernebene Grün/Blau statt Themenname. Kein Zusatzlabel Training. Vor dem Start bleibt der Themenpunkt zusammen mit der Stoppuhr ausgeblendet. Der Punkt behält den vollständigen Thementitel in der zugänglichen Beschriftung sowie die vorhandene Themenaktion. Zeit, Pause/Fortsetzen, Menü und untere Buttons wie bisher. Reguläre Prüfungen und Sprachlogik unverändert. Im Entwurf umgesetzt; iPhone-Sichtprüfung ausstehend.
