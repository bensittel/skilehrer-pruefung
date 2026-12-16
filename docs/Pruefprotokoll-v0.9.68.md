# Technisches Prüfprotokoll – V0.9.68
Stand 15.12.2026. Geprüfte Basis: V0.9.67 TEST (Git-Commit im README).

## Erfolgreich
- Download des Originalkatalogs, Modell DSLV-50 (Index 4, Gewicht 0,5): 46.390.812 Byte; SHA-256 323b6519f4e35fcb8ad4ecc4f68933441b37f7150c250ad84e8e5610801eac9c.
- Originale Laufzeit Vosk: 5.804.767 Byte; SHA-256 29504515526e974f4cb053cf08811c4de5fb2a74007c0a5a957db50eaa8d5d0c.
- Echter WASM-Decodertest: Archiv entpackt, Modell geladen, Recognizer erstellt (16 kHz), Audiodaten (Stille) angenommen, Teil- und Endergebnis leer und fehlerfrei. Node-Testadapter nutzt RAM statt IndexedDB. Kein Beleg für Erkennungsqualität.
- Reproduzierbare JavaScript-Regressionstests: A2 bleibt unabhängig in drei Modi; Note/Richtung bleibt nach A1-Änderung unverändert; KW-/3h: bleibt bei späterer Änderung des Grades erhalten, 0h: legal; Kommentare in getrennten Feldern; Mock-Fassade: Feed/Teil-/Endergebnis.
- JavaScript-Syntax aller App-Module und eingebetteter Skripte; Service-Worker-Assetliste und Dokumentenpfade.

## Ausstehend – vor Produktiveinsatz als Prüfer
Der lokale Chromium-Installationspfad existiert nur als Verweis ohne ausführbare Browserdatei; Browser-Download verweigert, Cloud-Browser kann lokalen Server nicht erreichen. Daher keine behauptete Live-Browser-/Mobil-Abnahme. 
1. iOS Safari und installierte PWA, Android Chrome PWA, Mac Chrome: erstmalige Einrichtung; Warnung, Fortschritt, Wiederholen; Modellstatus; echter Flugmodus-Kaltstart.
2. 20 schnelle Zielwechsel mit kurzen DSLV-Fachausdrücken, 0–6h und P1 an/aus; endgültige Texte müssen ursprüngliches Feld und Referenz behalten. Teilnehmerwechsel: unzuordenbares Diktat in Diagnose, nicht bei anderem Prüfling. Mikrofonstop bei App-Hintergrund.
3. Je 3 Motorik-Modi, Abschnittwechsel an/aus; A1/A2 unabhängig, BA optional, A/B-Noten, DNS, Bestätigen, Rückbearbeitung, Export. CSV/XLSX-Import inklusive absichtlicher Doppelnummer, Reihenfolge und Namensschutz. Bestehende Prüfung unverändert laden; neues Testprofil ohne Beispieldaten.
4. Plus 320×568, 375×667, 390×844, größere Smartphones/Tablet: vollständiger Screen soweit möglich, kontrolliertes Scrollen sonst. Uhrpopup und Tippflächen, Tastatur-/Handschrift-Referenz, beide Abschnitte, Hell/Dunkel.
5. Methodik: Themenvergabe, Intro, Aufgaben/Variationen, AOVD, Q1–Q4, LP-Führung, Stopp/Bestätigung, Handschrift und Export. Kein Layout-Umbau der Methodik.
6. App-Icon im tatsächlichen iOS-/Android-Launcher; Update von Service Worker, Cache und vorhandene Prüfungen. Erst dann Produktivversion freigeben.
