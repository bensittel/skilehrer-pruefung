NOTENBLATT V0.9.58 TEST – Whisper lokal im Browser
================================================
Die neue Standardvariante im Hybridmodus verarbeitet Audio lokal im
Smartphone. Kein eigener Server, kein Konto, kein API-Schlüssel.
V57 bleibt als optionale Server-Vergleichsvariante enthalten. V54–56
bleiben als Browser-Vergleichsvarianten erhalten. Keine Prüfungsmigration.

EINRICHTUNG (einmalig, online)
1. ZIP vollständig entpacken und alle Webdateien wie bisher über HTTPS
   bereitstellen. Auf dem Smartphone öffnen, bei Bedarf als PWA installieren.
   Für V58 ist kein Python-Dienst erforderlich.
2. Auf Startseite „Whisper offline einrichten“ wählen (auch über Anleitung
   oder … im Notenblatt). Zwei Worker sind die Standardoption; bei wenig
   RAM einen Worker vor der Initialisierung wählen. App neu laden, um die
   Worker-Anzahl später zu ändern.
3. „Modell laden / prüfen“ wählen. WLAN empfohlen: ca. 65–75 MB einmaliger
   Download von jsDelivr und Hugging Face. Modell: multilingual whisper-tiny
   q8, Transformers.js 3.8.1, ONNX Runtime / WASM. Kein Audiodaten-Upload.
   Alle benötigten Dateien werden im Browser-Cache gespeichert. Der Status
   zeigt die Anzahl geladener Erkennungs-Worker nach Initialisierung an.
4. Tutorial oder Prüfung öffnen. Hybrid / V58 wählen. Mikrofon aktivieren,
   bei erster Nutzung Berechtigung erteilen und auf Bereitschaft warten.
   Danach tippen, sprechen, tippen, sprechen. Beim Antippen wird der
   Audioabschnitt auf dem Audio-Thread getrennt; die Erkennung läuft für
   abgeschlossene Abschnitte parallel, während das Mikro weiter aufnimmt.
5. Vor dem Einsatz: Flugmodus einschalten (auch WLAN aus), App schließen und
   neu öffnen, Modell-/Mikrofonbereitschaft prüfen und mehrere echte Diktate
   testen. Erst dann ist Offline-Nutzung auf diesem Gerät bestätigt.

Die PWA/Worker/Modell-Dateien werden offline vorgehalten. Der Browser kann
sie allerdings bei Speichermangel oder Löschen von Website-Daten entfernen.
Eine dauerhafte Speicherung wird beim Setup angefragt, nicht garantiert.
Nach Löschen des Caches ist ein erneuter Download erforderlich. Auf iOS
Setup in genau der installierten PWA durchführen, die später benutzt wird.

VERHALTEN
- Ein getUserMedia-Stream mit AudioWorklet. Keine Neustarts bei Zielwechsel.
- Diktate werden bei Tipp, nach ca. 650 ms Stille oder nach max. 45 s
  abgeschlossen. Keine Live-Wortvorschau; Text erst nach finaler Erkennung.
- Zwei unabhängige WASM-Worker, je ein geladenes Modell; bei Fehler des
  zweiten Workers wird auf einen zurückgefallen. Weitere Audioabschnitte
  werden im Arbeitsspeicher gepuffert. Keine Warnung „Diktat unklar“.
- 16 kHz PCM; deutsch, Transkription. Korrektur über vorhandenes Wörterbuch.
- Ziel-ID bleibt fest, Ergebnisse dürfen in anderer Reihenfolge eintreffen.
  Kommentare zum gleichen Ziel werden in Diktierreihenfolge übernommen.
- Mikrofontracks werden im Hintergrund / bei pagehide gestoppt; Rückkehr
  versucht den bisherigen aktiven Status wiederherzustellen.
- Bei vollständigem Schließen, Browserabbruch, Workerfehler oder zu früh
  abgeschlossenem Datensatz können ausstehende Diktate verloren gehen.
  Audio-Puffer liegen nur im RAM. Noch keine dauerhafte Audio-Warteschlange.
- V58 benötigt deutlich mehr RAM und Rechenleistung als Browser-Diktat;
  Geschwindigkeit, Akkubelastung und Erkennungsqualität sind offen.

TESTSTATUS
Node: 10/10 simulierte Kommentare mit vertauschten Ergebnissen, zwei
parallele Worker, gleiche-Ziel-Reihenfolge, keine Duplikate, 16-kHz-
Resampling, Ein-Worker-Fallback sowie Cache-Prüfung aller 15 Dateien
mit Mock-Fetch. Bestehende AudioWorklet- und Warteschlangentests bestanden.
JavaScript-Syntax geprüft. Echter Download/Modelllauf hier wegen fehlender
externer Netzwerkverbindung nicht möglich. Browsernavigation lokal durch
Umgebung blockiert; daher kein verifizierter Offline-/Mikrofon-Browsertest.
Diese Version ist ein technischer Praxistest, keine Produktivfreigabe.

QUELLEN / DRITTKOMPONENTEN (beim Setup geladen, nicht im ZIP enthalten)
https://huggingface.co/docs/transformers.js/index
https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/
https://huggingface.co/onnx-community/whisper-tiny/tree/main
Transformers.js: Apache-2.0; Whisper: MIT. ONNX Runtime: MIT.
