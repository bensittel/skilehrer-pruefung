# V0.9.77 – Änderungen und Abnahme

Basis: V0.9.77 TEST. Vollversion mit aktualisierten fünf PDFs, App-Tutorials und neuer App-Cache-Version. Produktives Archiv und offene Diktate aus V0.9.76 bleiben erhalten; Testdaten bleiben getrennt.

## Sechs Änderungen
1. Aufgaben- und Variationstitel nachträglich bearbeiten: Stift oder Titel im Korrekturmodus öffnet einen vorbefüllten Editor. Speichern ersetzt den Titel, Abbrechen erhält ihn. Kommentare/Noten bleiben erhalten. Nach geänderter Eingabe ist die Aufgabe erneut zu bestätigen. Späte Ergebnisse einer ausdrücklich überschriebenen Titelaufnahme dürfen nicht erneut angehängt werden.
2. Intro vor dem separaten Abschließen mit demselben Button stoppen/fortsetzen. Die Lehrprobenuhr läuft unverändert weiter; Bewertungen bleiben erhalten. Bereits abgeschlossene Intros können nicht versehentlich zeitlich verlängert werden.
3. Variante G: Blauer Hintergrund (#B4D8FF / #254F7D) und durchgezogener 2-px-Rahmen (#0878E5 / #65B3FF) für tatsächlich aufnahmebereite Ziele in Hell-/Dunkelmodus; Mikrofon bereit/erfasst blau, einschließlich Sprachtest-Anzeige. Sprachtest erlaubt nun auch direktes Antippen der Kommentarfelder. Start-/Wartezustand weiterhin unterscheidbar.
4. Themenvergabe: alte 35-dvh-Begrenzung nur im integrierten Themenbereich aufgehoben. Äußerer Scrollcontainer nutzt den Platz, Auslosungsbuttons bleiben unten.
5. Unterrichtsführung: automatisch zum unteren Rand beim Öffnen, Wiederöffnen und wenn nach einer Korrektur die Bestätigung wieder sichtbar wird – kein Scrollen bei normalen Bewertungsrenderings.
6. Einheitliche Diktierzielanforderung für Methodik und Motorik (inkl. Bewertungsreferenzen und Kurvenuhr). Ein Aktivierungswunsch aus einem noch offenen Stoppdialog wird nach dessen Schließen nur bei identischem Teilnehmer/Datensatz/Ziel ausgeführt. Bewusst manuell ausgeschaltetes Mikrofon bleibt wie in V0.9.76 aus, ein Ziel kann ausgewählt werden und die App erklärt, wie wieder eingeschaltet wird. Kein unbeabsichtigter Mikrofonstart im Hintergrund/Handschriftmodus. Umschalten einer Kurvenuhrreferenz routet das Ziel in einem Schritt. Das eigentliche M10-Modell, Vosk, P1 und die Fachwortliste bleiben unverändert.

## Offene Geräteabnahme
- Hybrid: alle Kommentarfelder direkt antippen und sämtliche Bewertungskriterien durchgehen; Auftrag/Variation/Intro/Unterrichtsführung und alle Motorik-Varianten inkl. Kurvenuhr. Beginn und Ende des gesprochenen Textes prüfen; sofort zum Folgefeld wechseln, vorheriger Text darf nicht im neuen Feld landen.
- Nach Stoppdialog, Korrekturmodus, manuell aus/ein, Bildschirm sperren/entsperren, Teilnehmerwechsel, kurzer und längerem Feldwechsel prüfen. Die Anzeige darf blau erst bei tatsächlich weitergeleitetem Audio sein. Kalte Mikrofonaktivierung kann länger dauern, nicht vor Bereitschaft sprechen.
- Themenübersicht mit 10 und 20 Teilnehmern auf verschiedenen Bildschirmgrößen scrollen; Footer darf keine Zeilen verdecken. Unterrichtsführung bei erstmaligem Öffnen und erneuter Bearbeitung vollständig sichtbar prüfen.
- iPhone, Android und iPad im Hell-/Dunkelmodus, auch Flugmodus nach eingerichtetem Sprachmodell sowie draußen bei Wind und Kälte. Testen, ob erste Wörter vollständig erfasst werden. Die praktische Abnahme bleibt nach der ausdrücklich erteilten Veröffentlichungsfreigabe offen.

## Automatisierte Abnahme
Die Node-Tests prüfen die Aktivierungslogik, simulierte Audio-Paketgrenzen beim schnellen Feldwechsel, Zuordnung verzögerter Texte und Gültigkeit von Zielzuständen, Titelersatz, Intro-Uhr, Auto-Scroll-Logik sowie bestehende Funktionen. Keine Messung realer Audio-Latenz oder Wortfehlerrate. Chromium ist im Arbeitsumfeld nicht ausführbar (Binary fehlt); echter Layout-/Browser-Test bleibt offen. Der WASM-Smoke-Test ist ohne separat heruntergeladenes Modellpaket nicht ausführbar. Veröffentlichung vom Nutzer freigegeben.
Automatisierte Abnahme: 25/27 Skripte erfolgreich; Browser und WASM hier nicht ausführbar.
