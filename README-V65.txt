NOTENBLATT V0.9.65 TEST — Motorik-Varianten und DSLV-Sprachmodell
Basis: V0.9.64 TEST. Neuer lokaler Prüfungsspeicher (notenblatt-v0965-exams);
keine Prüfungsmigration, keine Löschung der Daten aus V64. Die Einstellungen und
bereits installierte DSLV-Sprachmodell-Assets werden weiterverwendet.

PRÜFUNG ANLEGEN
In den Prüfungsdetails für Motorik den Bewertungsmodus wählen:
  Klassisch: bisherige V64-Motorik, einschließlich bisheriger Handschrift.
  Abschnittsbezogen (TEST): alle Kriterien je Abschnitt; drei Kommentarfelder
  bei zwei Abschnitten, zwei bei einem Abschnitt. Bei Level 1 ohne BA.
Der Modus ist nach Bewertungsbeginn gesperrt. Methodik unverändert.
Nur Abweichungen von 0 aktiv bewerten. A2 übernimmt Bewertungen und Tempo-/
Korridorrichtung aus A1 bis zur ersten eigenen Bewertung dieses Kriteriums in A2.
Eine eigenständige A2-Bewertung ist weiß/dunkel umrandet (Design abhängig).
Kommentare und Notizen werden nie automatisch nach A2 kopiert.
Bei geerbtem Minus genügt der Pflichtkommentar in A1; bei eigenständigem Minus
in A2 gilt die bisherige Kommentar-/Richtungsanforderung für A2.
Für das Regelwerk gelten Abschnittsregeln für die jeweilige Bewertung. Bei
Regeln für die gesamte Fahrt zählt ein Bewegungskriterium einmal, mit der
schlechteren A1/A2-Bewertung. Tempo, Korridor und BA bleiben abschnittsbezogen.
Das verhindert unbeabsichtigtes Verdoppeln der Anzahl von Bewegungskriterien.
Excel enthält beide Bewertungen und Kriterienkommentare; freie Abschnitts-
kommentare stehen mit Abschnittskennzeichnung in der allgemeinen Kommentarspalte.

BEDIENUNG ABSCHNITTSBEZOGEN
Bewertung tippen und diktieren: Kriterium im jeweiligen Abschnitt kommentieren.
Abschnittskommentar direkt tippen: freier Kommentar; lang tippen: Tastatur.
Bewertungsbutton lang tippen: Kriterienkommentar bearbeiten. Kurvenuhr Q1–Q4:
kurz tippen = Diktat, lang tippen = Tastatur. Allgemeines Feld direkt tippen
für freien Kommentar. Doppeltippen auf eines der drei Felder = Handschrift.
Bewertungszeichen werden aus der aktuellen Bewertung als Referenz angezeigt.

HANDSCHRIFT
Feste Referenzplätze: nur positiv/negativ bewertete Kriterien, rechts – für
referenzfreie Notiz; im allgemeinen Feld Q1–Q4 und –. Referenzwechsel fügt
unter der bisherigen Handschrift einen Marker ein; bei Platzmangel neue Seite.
Mit ↑ und ↓ blättern; Speichern, Rückgängig, Wiederholen und Radierer.
Handschrift sperrt das Diktat für den Teilnehmer in der Erfassung. Nächster
Teilnehmer erhält bei Übergang aus Handschriftmodus wieder das Mikrofon,
sofern er nicht selbst im Handschriftmodus ist. Nachbearbeitung per Sprache
oder Tastatur jederzeit möglich. Ein Notizverweis je Kommentarbereich.
Notiz antippen = direkt in Übertragung; doppelt antippen = weiterschreiben.
Teilnehmerliste: Symbol + Anzahl offener Bereiche; zentrale Übertragung aller
Notizen. Wiederholte Einträge derselben Referenz werden gemeinsam chronologisch
zusammengefasst. Übernehmen & Weiter speichert Text, löscht nur die erfolgreich
übertragene Handschrift und ergänzt vorhandene Kommentare. Entwürfe bleiben
bei Wechsel oder regulärem Schließen der Übertragungsmaske erhalten.

SPRACHERKENNUNG
DSLV-Sprachmodell: Fachlich optimiert · offline nutzbar (technisch M10/Ski 50).
Standard-Sprachmodell: Browser-Erkennung. DSLV bleibt Standard, der automatische
Modell-Download und die Bereitschaftsanzeige bleiben unverändert. Technische
Modell-ID, Cache und Fachwortkorrektur entsprechen V64. Eine zuvor bewusst
gewählte Standard-Erkennung wird respektiert.

TESTSTATUS
JS-Syntax, Chromium-DOM-Test mit inline geladenen Assets, simuliertem Speicher
und ohne echtes Mikrofon: beide Motorik-Layouts und Methodik rendern, A1/A2
Übernahme und Richtungspfeile, Überschreiben, getrennte Kommentarzuordnung,
Pflichtkommentar/Regellogik, Excel-Daten und gültiges XLSX-ZIP, mehrseitige
Handschrift mit echten Pointer-Ereignissen im Desktop-Browser, Gruppierung,
Notizverweis, Teilnehmerliste, Entwurfsspeicherung, Übertragung und Modussperre.
Viewport-Tests 390×844, 375×667 und 320×568 mit Level 1 Testdaten ohne BA.
Keine echte Safari/iOS- oder Android-Prüfung, kein realer Modell-/Audiotest,
kein Service-Worker-Netzwerktest in dieser Umgebung (Browser-Netzwerk gesperrt).
Testversion ohne aktualisierte Tutorials und PDF-Hilfsdokumente; V64 sichern.
