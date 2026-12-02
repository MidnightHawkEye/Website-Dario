# DARIO.exe · Technischer Audit und SEO

**02. Dezember 2026 · v1.6 · dario-exe.ch · EN und DE-CH**  
Ausgangscommit `950511a` auf `main`. Die bereits geänderte `index.html` wurde in die Ausgangskopie übernommen und im Repository unverändert gelassen.

## Bestandsaufnahme

87 Arbeitsdateien. Die statische Website besteht aus 10 Seitendateien, 16 CSS- und 17 JavaScript-Dateien, einem Generator für drei deutsche Seiten, einem eigenen Hub-Generator, Zertifikaten, Favicons, Manifest und historischen Berichten. Es gibt kein versioniertes npm-Paketmanifest und keinen Workflow im geprüften Dateibestand. Drei zusätzliche HTML-Dateien sind historische Messberichte. Die WebP-Screenshots gehören zur README. Es wurden keine bytegleichen Dateien gefunden. Die grössten Einzeldateien sind der Desktop-Screenshot der README (1,17 MB) und das öffentliche PNG für Social Media (1,16 MB). Letzteres wird als Metadatum referenziert und nicht mit jedem normalen Portfolioaufruf als Inhaltsbild geladen.

Die Codeprüfung umfasste Referenzen und Anker, doppelte IDs und Meta-Tags, Alt-Attribute, Bilddimensionen, Asset-Pfade, Manifest sowie die DOM-Ausgaben, Initialisierung und Lifecycles der UI-Skripte. Lighthouse meldete bei einer einzelnen Startseitenmessung ungenutzte CSS- und JS-Anteile. Das ist keine Grundlage zur Löschung. Win98, Winter, Modals, Tastatur-/Touchzustände und Reveal-Effekte belegen, warum die Abdeckung einer einzelnen Ansicht nicht für das ganze Projekt gilt.

## Technisches SEO

Statische HTML-/XML-Analyse mit Python und öffentlicher GET-Abgleich. Alle neun Sitemap-URLs lieferten HTTP 200 und besitzen einen selbstreferenzierenden Canonical. Die Sprachverweise auf den vier Paaren sind gegenseitig und verwenden `en`, `de-CH` und `x-default`. Der einsprachige Hub bleibt unter `/links/` erreichbar. `robots.txt` verweist auf die gültige Sitemap und lässt Crawling zu. Die Rechtstexte stehen bereits in der öffentlichen Sitemap. Das ist eine vorhandene Indexierungsentscheidung.

| Pfad | Sprache | Live | Titel | Canonical-Pfad | hreflang | Indexierungshinweis |
| --- | --- | ---: | --- | --- | --- | --- |
| `/` | en | 200 | DARIO.exe, Developer Portfolio by Dario Hasler | `/` | en, de-CH, x-default | Sitemap |
| `/de/` | de-CH | 200 | DARIO.exe, Entwickler-Portfolio von Dario Hasler | `/de/` | en, de-CH, x-default | Sitemap |
| `/devlog.html` | en | 200 | DEVLOG, DARIO.exe | `/devlog.html` | en, de-CH, x-default | Sitemap |
| `/de/devlog.html` | de-CH | 200 | DEVLOG, DARIO.exe | `/de/devlog.html` | en, de-CH, x-default | Sitemap |
| `/privacy.html` | en | 200 | Privacy Policy, DARIO.exe | `/privacy.html` | en, de-CH, x-default | Sitemap |
| `/de/privacy.html` | de-CH | 200 | Datenschutzerklärung, DARIO.exe | `/de/privacy.html` | en, de-CH, x-default | Sitemap |
| `/legal-notice/` | en | 200 | Legal Notice, DARIO.exe | `/legal-notice/` | en, de-CH, x-default | Sitemap |
| `/impressum/` | de-CH | 200 | Impressum, DARIO.exe | `/impressum/` | en, de-CH, x-default | Sitemap |
| `/links/` | de-CH | 200 | DARIO.exe – Project Hub | `/links/` | — | Sitemap |
| `/404.html` | en | 200 bei Direktaufruf, 404 auf fehlender URL | 404, DARIO.exe | — | — | noindex |

Bei fehlendem Testpfad und `/DE/` wurde 404 geliefert. HTTP leitete auf HTTPS, `/de` und `/links` auf die Pfade mit Slash. `/index.html` lieferte 200 mit Canonical auf `/`. In den übrigen lokalen Verweisen gab es keine defekten lokalen Ziele. Auf den Inhaltsseiten war je eine H1 vorhanden. Portfolio, DEVLOG und Hub haben öffentliche Open-Graph-Bilder. Portfolio-PNG (1731 × 909) und Hub-JPEG (1200 × 630) entsprechen den Bilddateien und lieferten HTTP 200. X-Kartenangaben und JSON-LD wurden auf den geprüften Seiten nicht gefunden. Person/WebSite wäre optional, sofern öffentliche Angaben aus dem Portfolio übernommen werden. Social-Media-Rendering und Suchmaschinenindexierung wurden nicht gemessen. Search Console und CrUX-Felddaten standen nicht zur Verfügung.

## Sicherheit und Qualität

Das Formspree-Formular verwendet POST, native Validierung, Honeypot, Cooldown, Timeout und Fehler-/Offlinebehandlung. Der öffentliche Formular-Endpoint ist für den Client vorgesehen. Die Winterdekoration weist über `innerHTML` ausschliesslich eine statische Vorlage zu. Kein offensichtlicher unsicherer Fluss von Eingaben zu HTML-Ausgabe in den untersuchten Pfaden. Die Live-Startseite hatte keine CSP als HTTP-Header oder Meta-Angabe. Eine Richtlinie müsste Inline-Initialisierung, JSON, Formspree und generierte Seiten separat berücksichtigen. Externe Kontaktübermittlungen wurden ausschliesslich simuliert.

| Prüfung | Vorher | Nachher |
| --- | --- | --- |
| Node-Wintertests | 2 bestanden | 2 bestanden |
| Syntax und Builds | Ausgangsdateien gelesen; keine zusätzliche Lint-Konfiguration | JS-Syntax geprüft, DE- und Hub-Build laufen. DE-Generator übernimmt die aktuelle zusätzliche Leerzeile beim Neuaufbau. Beide geprüften Originaldateien blieben im Repository erhalten. |
| Statische Verweise | 283 Referenzen in der statischen Prüfung, plus ein defekter JS-Aufruf aus der Laufzeitprüfung | 283 Referenzen, der defekte Laufzeitaufruf ist entfernt |
| Funktionsprüfung | 14 von 15 Gruppen bestanden. Fehler wegen alter Blackridge-Ressource. | 15 von 15 Gruppen bestanden. Desktop, Tablet und Smartphone bei 360, 390, 768, 1024, 1440 und 1920 px, kein horizontaler Überlauf bei den geprüften Seiten. |
| axe-core | 11 Ansichten ohne gemeldete WCAG-A-/AA-Verstösse | Dieselben 11 Ansichten ohne gemeldete Verstösse. Kein Ersatz für Screenreader- oder manuelle Kontrastprüfung. |

In Chrome zusätzlich geprüft wurden Skip-Link und Fokus, Sprachumschaltung, Mobilmenü, Scrollfortschritt, Return-to-System, der Hub mit deaktiviertem JavaScript, die Formularpfade für ungültige Eingaben, Erfolg, Fehler, Offline und Mehrfachklick, die Dezembergrenzen inklusive Januar, Schnee, Win98-Wechsel, Reduced Motion und das in drei Runden gelöste Entschlüsselungs-Easter-Egg. Der Formspree-Mailversand, echte Touch-Geräte und Safari wurden nicht getestet.

## Performance und Verlauf

Lighthouse 13.4.1, Chrome 158 headless unter Windows, jeweils ein lokaler Startseitenlauf pro Zustand mit Standardprofil für Mobile und Desktop. Es handelt sich um Laborwerte von localhost. Die Live-Startseite meldete `Cache-Control: max-age=600`. Die Cache-Diagnosen von Lighthouse betreffen die lokale Vorschau. INP und reale Core Web Vitals wurden nicht gemessen.

| Prüfung | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT | Übertragen |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Desktop vorher | 100 | 100 | 100 | 100 | 0,7 s | 0,003 | 30 ms | 427 KiB |
| Desktop nachher | 100 | 100 | 100 | 100 | 0,7 s | 0,003 | 0 ms | 427 KiB |
| Mobile vorher | 89 | 100 | 100 | 100 | 3,5 s | 0,016 | 50 ms | 427 KiB |
| Mobile nachher | 88 | 100 | 100 | 100 | 3,5 s | 0,019 | 60 ms | 427 KiB |

Der frühere [Audit vom 28. November](../WEBSITE-AUDIT.md) dokumentierte ebenfalls 3,5 s in Mobile-Läufen. Winterzustand, technische Änderungen und Einzelmessungen variieren. Aus den Score-Abweichungen lässt sich kein belastbarer Trend ableiten. Der v1.5-Historienabschnitt in [LIGHTHOUSE.md](../LIGHTHOUSE.md) bleibt erhalten. Im aktuellen Audit blieb der mobile LCP bei ca. 3,5 s. Eine wiederholte Messreihe sollte Loader, Renderzeiten und CSS-Pfad einzeln isolieren, bevor die Startanimation geändert wird.

## Bereinigung und Empfehlungen

`404.html` verlor ausschliesslich den verwaisten Inline-Skriptaufruf von `/blackridge/js/signal-lost.js` sowie dessen zwei Inline-CSS-Regeln. Das Skript antwortete live mit 404 und war im lokalen Repository nicht vorhanden. Der alte Pfad zeigt nach der Änderung direkt die allgemeine Fehlerseite mit HTTP 404. Keine Dateien gelöscht. Screenshot-Assets, Sprach-Fallbacks, Animationen, Link Hub, Wintermodus, Retro-Modus und Easter Eggs bleiben erhalten.

| Priorität | Problem oder Potenzial | Konkrete Massnahme und Nutzen | Aufwand / Risiko | Zeitpunkt |
| --- | --- | --- | --- | --- |
| P2 | Historischer Lighthouse-HTML-Bericht liefert öffentlich 200 ohne noindex. | Archiv erhalten und versehentliche Suchindexierung der erzeugten HTML-Berichte prüfen. Für künftige Berichte Markdown verwenden. | Klein; Änderung an alten Nachweisen oder Deployment vorher abstimmen. | Vor dem nächsten Release |
| P2 | Fehlende CSP auf dem geprüften Live-Portfolio. | Eine Richtlinie erst in Vorschau mit Canvas, Inline-Initialisierung, Hub und Formspree testen. Reduziert den Spielraum bei späteren Einbettungsfehlern. | Mittel; ohne Tests können Funktionen blockiert werden. | Vor dem nächsten Release planen |
| P2 | Mobiler LCP 3,5 s und renderblockierende Ressourcen. | Startseite mit mehrfachen Läufen und identischem Winterzustand messen, Loader und Rendering getrennt untersuchen. | Mittel; Änderungen an der Wahrnehmung des Starts benötigen Freigabe. | Nächste Performance-Runde |
| P3 | Gleicher DEVLOG-Titel für DE und EN, fehlendes geeignetes JSON-LD und fehlende X-Karte. | Sprachvariante im DEVLOG-Titel deutlicher machen, bei Bedarf eine X-Karte oder verifizierte Person/WebSite-Daten ergänzen. | Klein; Snippets separat testen. | Bei der nächsten redaktionellen Überarbeitung |
| P3 | DEVLOG und Lernpfade wachsen. | Erst bei Bedarf verlinkte Themenfilter und eindeutig erkennbare Projektzuordnungen planen. Ein FAQ-Chatbot bringt dem Portfolio derzeit wenig. | Klein bis mittel; zusätzliche Navigation erst mit tatsächlicher Nachfrage. | Wenn die Dichte der Einträge steigt |

Kein P1-Befund im gemessenen Umfang. Die Berichtsdateien sind lokale Arbeitsunterlagen. Die Plattform und die Git-Historie wurden nicht veröffentlicht oder geändert.

