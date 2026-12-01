# DARIO.exe – Technischer Audit

Stand 28. November 2026 · Arbeitsbranch `main` · Ausgangscommit `a008bf0` · Website-Version **v1.5**

Geprüft wurde der lokale Arbeitsstand von `MidnightHawkEye/Website-Dario` einschliesslich der vorhandenen uncommitteten Änderungen, des Projekt-Hubs und der Zertifikate. Vor den Änderungen wurde eine Kopie der Arbeitsdateien erstellt. Öffentliche URLs wurden separat per HTTP geprüft. Der Ordner `blackridge/` und das eigenständige Blackridge-Repository waren von den Änderungen ausgenommen.

## A. Gefundene Probleme

| Einstufung | Befund | Ergebnis |
| --- | --- | --- |
| Kritisch | In den durchgeführten lokalen Prüfungen trat kein kritischer Fehler auf. | Die echte E-Mail-Zustellung ist als Freigabeprüfung offen. |
| Wichtig | Ohne aktiven JavaScript-Handler verwendete das Kontaktformular die HTML-Standardmethode GET. Eingaben konnten so in die URL gelangen. Parallel ausgelöste Submit-Events konnten dieselbe Anfrage mehrfach starten. | Formular erst bei aktivem Handler sichtbar, Methode POST, Versand während laufender Anfrage gesperrt. |
| Wichtig | Einige Portfolio-Inhalte blieben bei deaktiviertem JavaScript durch Reveal-CSS unsichtbar. Das Mobilmenü und der primäre Hero-Einstieg waren auf JavaScript angewiesen. | Inhalte, Navigation, Hero-Link und direkte E-Mail-Option sind in der HTML-Version erreichbar. |
| Wichtig | Der Saisonstatus wurde nach Zeitänderung oder Wiederherstellung einer pausierten Seite erst beim nächsten Timer sicher synchronisiert. | Datum bei Sichtbarkeitswechsel und Wiederherstellung neu auswerten. |
| Wichtig | Der externe EmailJS-Browsercode war nur auf die Hauptversion eingegrenzt. | Exakte Version 4.4.1 und Integritäts-Hash. |
| Geringfügig | Der Portfolio-Quellcode-Link führte zum GitHub-Profil. Das Profilbild hatte eine WebP-Endung und enthielt PNG-Daten. | Direkter Repository-Link und tatsächlich als WebP gespeichertes Profilbild. |
| Geringfügig | Ein abgebrochener Scrollvorgang konnte die Rückkehr-Sequenz in einer laufenden Warteabfrage halten. Ein Frame konnte mehrere Fortschritts-Updates erhalten. | Begrenzte Wartezeit und maximal ein geplantes Update pro Frame. |
| Geringfügig | Sichtbare Kürzel und zugängliche Namen von Sprach- und Versionssteuerungen stimmten nicht überall überein. Die Datenschutzerklärung erwähnte die lokalen Spracheinstellungen und die Zeitmaschine nicht. | Namen angepasst und Browser-Speicherung in DE/EN erklärt. |

## B. Durchgeführte Änderungen

- `index.html` und `de/index.html` haben einen Inhaltsbereich mit Sprunglink, einen normalen Anker für den Hero, ein progressiv aktiviertes Kontaktformular, einen direkten E-Mail-Ausweichweg und einen Datenschutzlink beim Formular. Der Projekt-Button öffnet das DARIO.exe-Repository. Die zweite Sprachfassung wird wie bisher generiert.
- `privacy.html`, `de/privacy.html` und `js/i18n.js` dokumentieren Sprach- und Designauswahl im lokalen Browserspeicher und liefern die neuen Texte. `404.html`, beide DEVLOG-Dateien und die Datenschutzerklärung laden die aktualisierten gemeinsamen Skripte. Die je zehn Artikel der DE- und EN-DEVLOG-Timeline sind gegenüber der Ausgangskopie inhaltsgleich.
- `js/spam-protection.js` blockiert parallele Übermittlungen, zeigt Fehler und bietet bei fehlendem SDK den Direktkontakt an. Das SDK wird asynchron und mit Subresource Integrity geladen. [SRI-Dokumentation](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Subresource_Integrity)
- `js/era-init.js` synchronisiert die Saison beim erneuten Anzeigen der Seite. `scripts/winter-mode.test.cjs` prüft die Datumsgrenzen und die Timer-Logik ohne zusätzliche Node-Abhängigkeit.
- `assets/images/Dario-profile.webp` hat weiterhin 866 × 1085 Pixel. Das korrekt kodierte Bild ist von 1’226’545 auf 70’842 Byte geschrumpft, etwa 94 Prozent weniger.
- `CHANGELOG.md` dokumentiert die technischen Änderungen unter «Unreleased». DARIO.exe steht weiterhin auf v1.5.

## C. Entfernte Dateien

| Datei | Nachweis |
| --- | --- |
| `links/terminal.svg` | Das frühere Platzhalter-Icon des Hubs wurde von keiner aktiven HTML-, CSS-, JS- oder Build-Datei referenziert. `links/projects.json` und die daraus generierte Seite verwenden das DARIO.exe-Site-Icon und das Blackridge-Favicon. Beide laden in der Vorschau. |

## D. CSS- und JavaScript-Cleanup

- `css/animations.css` blendet Reveal-Elemente nur bei aktiviertem Motion-Controller aus. `css/nav-bar.css` liefert den fokussierbaren Sprunglink und die sichtbare mobile Navigation ohne JavaScript. `css/hero-section.css` erhält das Aussehen des Hero-Links. `css/contact-terminal.css` steuert Formularsichtbarkeit und Linkdarstellung.
- `css/winter-preview.css` verliert eine unbenutzte Variable. Die Prüfung berücksichtigte dynamisch zusammengesetzte Klassennamen, unter anderem die Varianten im Easter Egg, sowie die Winter-, Retro-, Fokus- und Reveal-Zustände. Die von Lighthouse als unbenutzt markierten Regeln sind Momentaufnahmen einzelner Seitenaufrufe.
- `js/motion-animations.js` benötigt nach dem semantischen Hero-Anker den Inline-Scroll-Helfer nicht mehr. `js/progress-bar.js` bündelt Updates. `js/return-button.js` beendet den Wartevorgang bei unterbrochenem Scrollen. `js/loader.js` beendet seine Initialisierung mit DOM-Bereitschaft und wartet dadurch unabhängig vom externen SDK.
- Die Matrix-, Partikel-, Winter- und Easter-Egg-Skripte wurden mit ihren dynamischen Selektoren geprüft. Die Canvas-Skripte verfügen über Stop-Pfade für inaktive Tabs und reduzierte Bewegung. Die beiden `innerHTML`-Stellen der DARIO.exe-Winterdekoration verwenden statische Vorlagen. Die untersuchten dynamischen Textausgaben verwenden Textknoten beziehungsweise Texteigenschaften. Eine umfassende Prüfung des gesonderten Blackridge-Codes war nicht Teil dieses Audits.

## E. Performance

Lighthouse 13.4.1, Chrome 158 headless unter Windows, lokale HTTP-Vorschau mit Lighthouse-Standardprofilen für Mobile und Desktop. Der Winterlauf verwendet eine lokale Kopie mit simulierter Uhr auf Mitte Dezember. Öffentliche GitHub-Pages-Antworten, Nutzergeräte und Felddaten sind in diesen lokalen Messungen nicht enthalten.

| Lauf | Performance | Accessibility | Best Practices | SEO | LCP | TBT | CLS | Übertragen |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Vorher, Desktop | 100 | 100 | 100 | 100 | 0,7 s | 0 ms | 0,003 | 1’566 KiB |
| Nachher, Desktop | 100 | 100 | 100 | 100 | 0,7 s | 0 ms | 0,003 | 441 KiB |
| Vorher, Mobile | 89 | 100 | 100 | 100 | 3,5 s | 0 ms | 0,016 | 1’566 KiB |
| Nachher, Mobile | 85 | 100 | 100 | 100 | 3,5 s | 210 ms | 0,017 | 441 KiB |
| Vorher, Winter Mobile | 72 | 100 | 100 | 100 | 3,5 s | 660 ms | 0,017 | 1’566 KiB |
| Nachher, Winter Mobile | 84 | 100 | 100 | 100 | 3,5 s | 250 ms | 0,019 | 442 KiB |
| Nachher, Winter Desktop | 97 | 100 | 100 | 100 | 0,7 s | 140 ms | 0,003 | 442 KiB |

Das Profilbild war die grösste einzelne Einsparung. Im regulären Lauf sank die übertragene Datenmenge um rund 72 Prozent. Die mobile Performance blieb bei beiden finalen Läufen unter dem Zielwert 90. Ein früherer regulärer Lauf nach den Kernkorrekturen erreichte 89. Die Streuung und der unveränderte mobile LCP von 3,5 Sekunden erlauben keine belastbare Aussage über eine Beschleunigung des sichtbaren Starts. Im isolierten Wintervergleich sank die Total Blocking Time von 660 auf 250 ms. Die Hinweise zu Caching und Back/Forward-Cache aus der lokalen Python-Vorschau sind keine Messung der öffentlichen GitHub-Pages-Caches. Die aktiven Portfoliobereiche verwenden System-/Monospace-Schriften. Es wurden keine früheren Lighthouse-Berichte entfernt.

## F. Funktionstests

| Ergebnis | Prüfbereich | Umfang |
| --- | --- | --- |
| Bestanden | Responsive und Navigation | DE/EN-Portfolio, DEVLOG, Datenschutz und Hub in Chrome bei 360, 390, 768, 1024, 1440 und 1920 px. Keine horizontalen Seiten-Scrollbalken. Mobile Menübedienung, Anker zu Kompetenzen und Zertifikaten, Hero, Sprachwechsel und Return to System. |
| Bestanden | Portfolio-Inhalte | Sechs Kompetenzbereiche, zwei Zertifikate und zwei Ausbildungskarten. Techniker HF Elektrotechnik mit geplantem Start im April 2027, berufsbegleitend mit geplanter Zusatzqualifikation. Cybersecurity ist als fortlaufende Weiterbildung mit Verweis auf die Zertifikate beschrieben. |
| Bestanden | Zertifikate | Beide PDFs wurden gerendert und per SHA-256 mit den bereitgestellten Originalen abgeglichen. Die Karten unterscheiden die SEC0-Prüfungszertifizierung vom Abschluss des Pre Security Learning Path. Ausstellungsdaten, Vorschauen und Dauer des Lernpfads stimmen mit den Dokumenten überein. |
| Bestanden | Projekte, Hub und DEVLOG | Projektbereich und Footer verweisen in beiden Sprachen auf `/links/`. Die lokale Hub-Seite zeigt beide Ziele ohne JavaScript und lädt deren Icons. Blackridge verlinkt in Portfolio und Hub auf die bestätigte eigenständige Domain. Die beiden DEVLOG-Seiten, Einträge und internen Links sind vorhanden. |
| Bestanden | Kontaktformular | Originales EmailJS-SDK mit SRI in Chrome geladen, API-Aufrufe lokal abgefangen. Pflichtfelder, ungültige E-Mail, gleichzeitiges Absenden, Honeypot, Cooldown, Offline-Modus, Fehler und Erfolg mit Zurücksetzen geprüft. |
| Bestanden | Barrierefreiheit | Tab, Skip-Link, Fokusrückgabe am Modal, reduzierte Bewegung und DE/EN-Nutzung ohne JavaScript. axe meldete in neun geprüften Ansichten keine automatisiert erkennbaren Verstösse gegen die gewählten WCAG-2.0/2.1-A/AA-Regeln. |
| Bestanden | Animationen und Easter Egg | Scroll-Reveal mit normaler und reduzierter Bewegung, Desktop- und Mobile-Zeitmaschine, Versions-Trigger, Modal, Escape, Fokusrückgabe und erfolgreicher Durchlauf mit drei Runden. |
| Bestanden | Links, Assets und SEO | Acht HTML-Ansichten, 253 lokale Referenzen und sieben Sitemap-Ziele statisch geprüft. Interne Ziel-IDs, Metadaten, Canonicals, hreflang, OG-Bilder, Favicons, Apple Touch Icon, robots.txt und Manifest geprüft. Die Browsertests meldeten keine JavaScript-Laufzeitfehler oder fehlenden lokalen Browser-Ressourcen. |
| Bestanden | 404 und Migration | Unbekannte URL liefert Status 404 und die DARIO.exe-Fehlerseite. Eine unbekannte Unterseite unter dem Legacy-Pfad liefert 404 und die bisherige Blackridge-Fehleransicht. Der bestehende Legacy-Einstieg liefert 200. GitHub Pages verwendet die zentrale `404.html`. [GitHub-Dokumentation](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site) |
| Nicht durchgeführt | Echte Zustellung | Kein Kontaktversand an das Produktionspostfach. Auswertung der Tests endet an der lokal abgefangenen EmailJS-API. |
| Nicht durchgeführt | Weitere Browser und Endgeräte | Kein aktueller Safari-/Firefox-/Opera-Lauf auf physischen Smartphones, kein Test mit einem eigenständigen Screenreader und kein Langzeit-Speicherprofil. |

### Live separat verifiziert

Am Prüftag lieferten beide Startseiten, DEVLOG- und Datenschutzseiten HTTP 200. Die neue Blackridge-Domain lieferte ebenfalls 200. `/links/` und die beiden Zertifikat-PDFs lieferten auf der aktuellen öffentlichen DARIO.exe-Version 404 und sind im lokalen Stand vorhanden. Die unerreichbaren öffentlichen URLs sind gegenüber dem noch unveröffentlichten Arbeitsstand zu beurteilen.

## G. Wintermodus

| Lokales Datum in Europe/Zurich | Erwartung | Test |
| --- | --- | --- |
| 30. November 2026 | Aus | Bestanden |
| 1. Dezember 2026 | An, früher Dezember | Bestanden |
| 15. Dezember 2026 | An, früher Dezember | Bestanden |
| 24.–26. Dezember 2026 | An, Feiertagsphase | Bestanden im Datumstest, 24. zusätzlich im Browser |
| 27. Dezember 2026 | An, später Dezember | Bestanden im Datumstest |
| 31. Dezember 2026 | An, später Dezember | Bestanden |
| 1. Januar 2027 | Aus | Bestanden |

Die Zeit-Simulation verwendet den lokalen Kalendertag des Besuchers. Getestet wurden Startzustand, Mitternacht, Wiederkehr zu einem sichtbaren Tab und Wiederherstellung einer Seite nach Datumswechsel. Der Test prüft einen aktiven Kalender-Timer sowie saisonale Events nur bei einer tatsächlichen Änderung. Chrome zeigte einen Dekorationssatz mit Lichtern, Frost-Gestaltung und aktivem Schnee in beiden Oberflächen. Reduzierte Bewegung wechselt zum statischen Schnee. Die Bilder der mobilen und der Retro-Ansicht wurden visuell geprüft. Die Systemzeit wurde für den Audit nicht geändert.

```sh
node --test scripts/winter-mode.test.cjs
```

## H. Offene Punkte

1. **Zustellung und Release.** Die reale Zustellung in das vorgesehene DARIO.exe-Postfach und die EmailJS-Konfiguration für die Produktionsdomain müssen für die Freigabe geprüft werden. Die Client-Sperren schützen vor versehentlichen Wiederholungen auf derselben Seite. Anbieter-Einstellungen wie Domain-Allowlist und serverseitige Limits wurden nicht im Dashboard verifiziert. Der Browser verwendet den von EmailJS vorgesehenen öffentlichen Schlüssel. [EmailJS Public Key](https://www.emailjs.com/docs/faq/is-it-okay-to-expose-my-public-key/)
2. **Öffentliche Ressourcen.** Nach Freigabe und Veröffentlichung müssen Hub, Zertifikat-PDFs, deren Vorschaubilder sowie die aktualisierte Sitemap zusammen aus derselben Ausgabe geprüft werden. Die PDFs enthalten den Namen, Zertifikatskennungen und sichtbare Signaturen. Diese Angaben sind bei der Freigabe zur öffentlichen Bereitstellung zu berücksichtigen.
3. **Security und Datenschutz.** Die öffentliche Pages-Antwort enthält derzeit keine Content Security Policy. Eine geprüfte Richtlinie erfordert einen eigenen Testlauf für externe Ressourcen, Inline-Verhalten und die gemeinsame 404. Die technische Datenschutzerklärung nennt Pages, EmailJS, jsDelivr und jetzt die lokale Browserspeicherung. Die geschäftlichen Impressumsanforderungen und die rechtliche Vollständigkeit wurden nicht beurteilt. [EDÖB zur Informationspflicht](https://www.edoeb.admin.ch/de/informationspflicht)
4. **Projektstatus.** DARIO.exe führt Blackridge Technical weiterhin als v0.4 «Im Aufbau» mit Mission v1.0. Das separate Projekt bezeichnet v1.0 lokal als Release Candidate. Der öffentlich erreichbare Domain-Einstieg allein bestätigt kein freigegebenes v1.0-Release.

## I. Gesamtbewertung

**NOT READY FOR RELEASE.** Der lokale Arbeitsstand hat die Funktions- und Regressionstests bestanden. Für die endgültige Freigabe fehlen die echte DARIO.exe-Mailzustellung sowie die Freigabe zur gemeinsamen Veröffentlichung von Portfolio-Änderungen, Hub und Zertifikaten. Es wurde keine neue Version erstellt oder veröffentlicht.
