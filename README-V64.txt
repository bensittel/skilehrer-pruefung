NOTENBLATT V0.9.64 TEST — M10 Standard & automatischer Download
Basis: V0.9.63 TEST. Der V63-Prüfungsspeicher bleibt unverändert zugänglich. Kein Import und keine Migration.
Bewertungslogik, Layout, Notizen und Hybridbedienung aus V62 bleiben erhalten.

INSTALLATION
1. ZIP entpacken; alle App-Dateien gemeinsam wie gewohnt über HTTPS/GitHub Pages veröffentlichen.
2. Notenblatt neu laden (V0.9.64 TEST prüfen). In einer Prüfung den Mikrofonbutton
   ca. 0,55 s gedrückt halten. Desktop: Rechtsklick oder F2 bei Fokus auf Mikrofon.
3. M10 ist Standard. Beim App-Start wird automatisch das lokale Modell geprüft und bei Bedarf
   heruntergeladen. Status auf Startseite, Prüfungsliste und am Mikrofon; Fehler antippen für erneuten Versuch.
   Bestehende V63-Erkennungswahl wird einmalig auf M10 gesetzt; danach bleibt eine manuelle Wahl erhalten.
   Es wird nur Ski 50 (Mischgewicht 0,5) aus dem V10/V11-Sprachtest-Katalog bezogen,
   plus Vosk-Laufzeit 0.0.8. Downloadgröße und SHA-256 werden geprüft; anschließender Decoder-Test.
4. P1 geschützt bleibt standardmäßig aktiv und separat abschaltbar. Browser bleibt manuell auswählbar.
   Bereits geprüftes Modell wird nicht erneut heruntergeladen. Offline fehlendes Modell: automatischer Versuch
   bei Wiederverbindung. Keine automatische Mikrofonfreigabe durch den Download.
5. Mikrofoneingang Systemstandard oder explizit einen vom Browser angebotenen Eingang
   auswählen; „Mikrofon prüfen“ zeigt Browser-Gerätename, Verbindungsstatus und Pegel.
   Ein abweichender expliziter Eingang wird nicht stillschweigend akzeptiert.
6. Einstellungen schließen. Bewertungsfeld antippen, auf grünen Rand warten, sprechen,
   nächstes Feld antippen. Orange = noch nicht bereit; Grün = Browser-Audiostart bzw.
   erstes Audiopaket an M10-Decoder übergeben. Nicht gleichbedeutend mit erkannten Wörtern.
   M10-Pegel am bestehenden Mikrofonbutton. Kurzer Tipp auf Mikrofon schaltet es wie bisher ein/aus.
7. Flugmodus aktivieren, App vollständig schließen und erneut starten; M10-Diktat testen.
   Offline-Funktion erst nach diesem realen Endgerätetest als bestätigt betrachten.

MODELL-DOWNLOAD
Der Modell-Build und das Vosk-Bundle sind nicht in diesem ZIP enthalten. Die App versucht zuerst
lokale, danach die veröffentlichten Original-Assets aus https://bensittel.github.io/ski-sprachtest/.
Falls der Browser einen projektübergreifenden Download verhindert (CORS, Zugriff etc.),
prepare_m10.py einmal auf einem Rechner mit Internet und Python 3 ausführen. Anschließend den
entstandenen Ordner m10-dist/ mit der App veröffentlichen und Schritt 3 wiederholen. Keine anderen
Modelle werden heruntergeladen. Die Modellversion wird nicht durch ein Standardmodell ersetzt.

VERHALTEN
Browser: unveränderte Web-Speech-Erkennung. Eingangssteuerung über Betriebssystem; die API
stellt keinen verlässlich prüfbaren Audiotrack zur Verfügung. Ein Mikrofontest ist nicht der Nachweis,
dass Web Speech denselben Eingang verwendet.
M10: unveränderte V11-Audiokonfiguration, keine zusätzlichen Filter. AudioWorklet, je Diktierziel
separater Decoder und samplegenaue Feldgrenzen gemäß AudioContext-Zeit. Der alte Decoder kann
parallel finalisieren; Text wird über V62-Zielzuordnung gespeichert. Bei nicht mehr bearbeitbarem
Ziel bleibt der Text im vorhandenen Wiederherstellungspfad (Sprachdiagnose) statt im falschen Feld.
M10-P1 nutzt die geschützte Korrektur/Fachwortliste des Sprachtests; P1 aus = Rohtext ohne zusätzliche
V62-Fachwortkorrektur. Keine Sprachtest-Prompts, Vergleiche oder andere Modelle übernommen.
Handschrift: M10 ist auch in der Übertragungsmaske auswählbar. Mikrofon beim Wechsel/Schließen der
Notiz beendet; Text vor „Übernehmen & Weiter“ prüfen. Kein Audioarchiv, keine Tonaufnahmen gespeichert.

TESTSTATUS
V64: automatischer Modellbezug und Fortschrittsanzeige werden mit simulierten Modellassets geprüft.
Kein realer Modell-/iOS-/Android-/Flugmodus-Test in dieser Umgebung.
