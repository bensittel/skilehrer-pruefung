V0.9.70 TEST
- Methodik: Bei gewähltem Aufgabentitel oder Variationstitel gilt dieselbe
  grün gestrichelte Aufnahmebereit-Markierung wie beim Kommentarfeld.
  Korrektur des CSS-Spezifitätskonflikts; M10-Diktierziel und Speicherung unverändert.
- Motorik Level 1: Abschnittwechsel ist weiterhin vorausgewählt, aber bei
  editierbaren Prüfungen abwählbar. Roter Hinweis „Nicht Level 1 Standard“.
  Änderung erfordert erneute Bestätigung der Bewertungskriterien.
  Schreibschutz nach Bewertungsbeginn bleibt bestehen.
- Methodik: Nach Bestätigung der Unterrichtsführung (Tippen oder Sprachbefehl)
  wird der Unterrichtsverlauf mit eingeklappten Aufgaben/Variationen angezeigt.
  Auch beim erneuten Öffnen eines bereits bestätigten Teilnehmers ist die
  Übersicht sichtbar. Manuelles Ein-/Ausklappen bleibt möglich.
- Methodik: Bei pausierter Lehrprobe zeigt das sichtbare Chart oben rechts
  den orangefarbenen Hinweis „PAUSIERT“ mit Pausezeichen. Die angehaltene
  Zeitlinie ist orange; nach Fortsetzen oder Stopp wieder blau.
- DSLV-P1: S-Kurven, M-Kurven, L-Kurven, S3, S5, M8, M13 und L21 inklusive
  eindeutiger Aussprachevarianten. Keine phonetische Annäherung bei diesen
  Kürzeln; „macht“ darf nicht als M8 interpretiert werden.
- DSLV-P1: 38 zusätzliche Fachbegriffe/Formen aus den Lehrprobenthemen
  Level 1 bis 3 (29 Themen), 40 weitere Regeln. Insgesamt 208 Zielbegriffe
  und 229 Regeln. Neue Begriffe nur mit exakten oder grammatikabhängigen
  Regeln, keine neuen unscharfen phonetischen Ersetzungen. Schutz auch
  bei mehrteiligen Fachbegriffen; „Schema zwanzig plus“ → „Schema 20+“.
  Satzzeichen bleiben bei Korrekturen außerhalb des ersetzten Textes erhalten.
  Regelwerk-Fachbegriffe unverändert. Staatlich: nur Platzhalterthemen.
- Prüfungsliste: Sprachmodellstatus bei Verfügbarkeit zweizeilig und
  rechtsbündig direkt links neben dem Theme-Schalter. Helleres Grün im
  Dunkelmodus. Titel/Versionsnummer in separaten Grid-Zeilen, kein
  absolut positionierter Modellhinweis. Bei fehlendem Modell oder
  Fehler: größerer orangefarbener Warnhinweis über die gesamte Headerbreite.
  Statuswechsel und Grid-Regeln automatisiert geprüft; Browser-Layouttest
  vorbereitet, in dieser Umgebung mangels Chromium-Binary nicht ausgeführt.
- Anleitung: Tutorials als erste Aktionen, PDF-Anleitungen und Spickzettel
  übersichtlich nach Disziplin gruppiert, PDF-Stand V0.9.68 gekennzeichnet,
  kompakte Bedienhinweise und Sprachmodell-Einrichtung. Änderungen der
  aktuellen Version mit Abstand und Trennlinie als letzter Abschnitt.
  Vorhandene Tutorial- und Dialogaktionen sowie alle fünf PDF-Links geprüft.
- Prüfungsvorbereitung: Level- und Disziplin-Kacheln nach bestätigter Wahl
  160 ms sichtbar hervorheben, anschließend 350 ms Animation der echten
  Panelhöhe in normalem Layoutfluss. Gewählte Zusammenfassungszeilen mit
  Häkchen, Panelhintergrund und Pfeil. Auswahl/Validierung sofort unverändert,
  Wiederholungsklicks während des Übergangs abgefangen, Header bleiben
  antippbar; bei reduzierter Bewegung direkte Zustandswechsel. Animation im Mock getestet,
  tatsächliche mobile Darstellung noch nicht geprüft.
- Methodik: Bei Introabschluss, Aufgaben-/Variationsbestätigung, Wechsel
  der aktiven Aufgabe, Stopp der Lehrprobe und Bestätigen der Unterrichts-
  führung kurze visuelle Rückmeldung (180 ms, nur Deckkraft und kleine
  Translation betroffener Header; Detailbereich nur Deckkraft). Kein
  Animieren von Höhe, Chart, Zeitmessung oder Diktierlogik, kein Warten.
  Unveränderte Rerenders und Teilnehmerwechsel ohne Animation, reduzierte
  Bewegung oder fehlende Browser-API führen zum direkten Zustandswechsel.
  Übergänge mit Mock-DOM geprüft; Messung auf älteren Endgeräten offen.
- Kein neues Decoder-Modell, keine Daten- oder PDF-Änderungen.
- Automatisierte Tests; Mobilgeräteabnahme offen.
