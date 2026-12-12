NOTENBLATT V0.9.59 TEST – Fachwortkontext in Whisper
===================================================
Auf V58 basierend, keine Prüfungsmigration, keine neuen PDF-Dokumente.
V54–58 bleiben im Menü „…“ > Hybrid-Sprachlogik auswählbar. V59 ist
Standard bei fehlender gespeicherter Auswahl; bei einem Update bitte
V0.9.59 (Whisper + Fachbegriffe) explizit auswählen.

Einrichtung wie V58: Startseite > Whisper offline einrichten > Modell
laden / prüfen. Gleiches mehrsprachiges Tiny-Modell und Cache wie V58,
kein erneuter vollständiger Download nötig, sofern alle Dateien vorhanden
sind und dieselbe Website/PWA verwendet wird. Modell-Dateien:
https://huggingface.co/onnx-community/whisper-tiny/tree/main
Download in der App, nicht einzeln im Browser herunterladen.

V59: je Audioabschnitt kurze Kontextliste aus dem aktuellen Lexikon,
abhängig von Motorik oder Methodik. Eigene Begriffe werden begrenzt
priorisiert. Decoder-Präfix mit max. 64 Kontexttokens; kein Neutraining.
Die verwendete Transformers.js-Version 3.8.1 unterstützt decoder_input_ids,
aber keinen direkten initial_prompt. Präfix wird vor Textausgabe anhand
seiner Tokenfolge entfernt. Das vollständige Lexikon bleibt für die
nachträgliche Korrektur aktiv. Bei deaktiviertem Wörterbuch kein Kontext
und keine Korrektur. Kontext kann Erkennung beeinflussen, nicht garantieren;
bitte auch auf unbeabsichtigte Wörter und Erkennungsdauer achten.

V58 bleibt der Vergleich ohne Kontext. Audioaufnahme und parallele
Warteschlange unverändert. Kein Server nötig für V58/59. Flugmodus-Test
nach erfolgreichem Modell-Setup erforderlich. V58 README gilt weiterhin
für die Einrichtung und bekannte Einschränkungen, insbesondere RAM,
Browser-Speicher und ausstehende Diktate beim vollständigen Schließen.

Teststatus: JavaScript-Syntax; Mock-Modell für Kontextauswahl, eigene
Begriffe, Abschaltung, Präfixentfernung und lange Audiosegmente; alte
Mock-Worker- und AudioWorklet-Tests bestanden. Echte Modellinferenz,
Download und Offline-Betrieb nicht verifiziert. Keine Produktivfreigabe.
