NOTENBLATT V0.9.57 TEST – Audioabschnitte / parallele Erkennung
===========================================================

V56 bleibt unverändert. Keine Migration von Prüfungen, keine neuen PDFs.
Die neue Variante ist ausschließlich für den Hybridmodus vorgesehen.
Unter … → Hybrid-Sprachlogik sind V54, V55, V56 und V57 wählbar.
Die neue Einstellung startet standardmäßig mit V57.

WICHTIG: V57 benötigt einen zusätzlichen Whisper-Dienst. Ein reines
statisches Webhosting (z. B. GitHub Pages) kann den Dienst nicht ausführen.
Dort sind nur die bisherigen Vergleichsvarianten funktionsfähig. Es wird
nicht heimlich auf die alte Spracherkennung oder einen Cloud-Dienst gewechselt.

LOKALER TEST AUF EINEM PC/MAC
1. ZIP entpacken, Terminal im entpackten Verzeichnis öffnen.
2. Python 3.10–3.12 empfohlen; Internet beim ersten Setup erforderlich.
   python -m venv .venv
   Windows: .venv\Scripts\activate
   macOS/Linux: source .venv/bin/activate
   python -m pip install -r requirements-speech57.txt
3. python speech57-server.py
   Beim ersten Start lädt faster-whisper das mehrsprachige Modell 'base'.
4. Im Browser http://127.0.0.1:8765 öffnen. Mikrofon erlauben.
5. Tutorial Methodik oder Motorik öffnen; Hybrid, V57 wählen.
   Vor dem ersten Diktat Mikrofon einmal aktivieren und Bereitschaft abwarten.
   Danach: tippen, sprechen, tippen, sprechen – ohne auf Text zu warten.

SMARTPHONE
Der Dienst muss am Smartphone über vertrauenswürdiges HTTPS erreichbar
sein, z.B. über einen privaten HTTPS-Reverse-Proxy auf den lokalen Server.
Alternativ mit einem eigenen vertrauenswürdigen Zertifikat starten:
  python speech57-server.py --host 0.0.0.0 --cert zertifikat.pem --key schluessel.pem
Dann https://<Hostname-des-Rechners>:8765 öffnen. Das Zertifikat muss zum
Hostnamen passen und vom Smartphone akzeptiert werden. Der Server hat
keine Benutzeranmeldung; nur im geschützten privaten Netz verwenden,
nicht ins öffentliche Internet exponieren. Kein API-Schlüssel erforderlich.
Audio wird zur Erkennung an diesen eigenen Rechner übertragen, nicht an
einen vorgegebenen Cloud-Dienst. Der Server speichert keine Audiodateien
und protokolliert weder Audio noch Texte. Nach Modellinstallation ist
kein Internet nötig, solange der eigene Dienst erreichbar ist.

TECHNIK
Eine getUserMedia-Aufnahme + AudioWorklet. Zielwechsel trennen Audio auf
dem Audiothread (nächster verarbeiteter Audioblock). Ein Audioabschnitt
trägt eine feste Ziel-ID; bis zu drei Erkennungen laufen unabhängig.
Weitere Abschnitte werden aufgenommen und warten in einer Queue. Bei
wiederholtem Diktat ins gleiche Kriterium wird die Diktierreihenfolge
beim Speichern beibehalten, auch wenn Ergebnisse vertauscht eintreffen.
Kurze Stille (650 ms) schließt einen Abschnitt automatisch; ein Tipp
schließt ihn sofort. Kein Mikrofon-Neustart bei einem Bewertungswechsel.
V57 zeigt finalen Text, keine laufende Wortvorschau. Die Erkennung selbst
startet nach Abschnittsabschluss, nicht als Streaming-Worterkennung.
Beim App-Hintergrund werden die Mikrofontracks gestoppt; erneutes Öffnen
versucht, den vorherigen aktiven Status wiederherzustellen. Bereits
abgeschickte Erkennungen dürfen im geöffneten Dokument fertiglaufen.
Beim tatsächlichen Schließen/Browserabbruch können noch nicht gespeicherte
Diktate verloren gehen; Warteschlange/Fehleraudio liegen nur im RAM.
Bei Netzwerk-/Erkennungsfehlern wird einmal wiederholt; keine Diktat-unklar-
Warnungen in V57. Fehler bleiben im optionalen Diagnoseprotokoll sichtbar
(wenn vorher aktiviert). Abgeschlossene/gelöschte oder ersetzte Datensätze
werden nicht nachträglich überschrieben. Vor endgültigem Prüfungsabschluss
auf noch ausstehende Kommentare achten.

TESTSTATUS
Node: 10/10 simulierte Kommentare mit vertauschten Ergebnissen,
3 parallele Erkennungen, gleiche Ziel-ID in ursprünglicher Reihenfolge,
keine Duplikate. Simulierte Audioblöcke korrekt getrennt; Stille/Stop/WAV OK.
Lokaler HTTP-Endpunkt mit einem simulierten Modell erfolgreich geprüft.
JavaScript-Syntax und Python-Syntax geprüft. Vollständiger Browser- und
Mikrofontest nicht möglich (Browser-Navigation durch Umgebung blockiert).
Whisper-Modell ist nicht im ZIP enthalten und konnte hier nicht ausgeführt
werden. Geschwindigkeit, Erkennungsqualität, Safari/iPhone und Android
müssen daher erst in der Praxis geprüft werden. Keine Produktivfreigabe.
