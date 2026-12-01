# Project Hub

Die statische Seite liegt unter `/links/`. Der spätere QR-Code verweist dauerhaft auf https://dario-exe.ch/links/.

## Projekte pflegen

1. In `projects.json` einen Eintrag mit `title`, `description` und vollständiger HTTPS-Adresse ergänzen. Die Reihenfolge der Einträge bestimmt die Kartenreihenfolge.
2. Optional `accent` auf `green`, `blue` oder `neutral` setzen und bei `icon` den relativen Pfad aus Sicht von `/links/` eintragen. Neue Logos können direkt in diesem Ordner liegen. DARIO.exe nutzt sein vorhandenes Apple-Touch-Icon. Das originale Blackridge-Favicon liegt als lokale Kopie im Hub.
3. Im Repository `node links/build.cjs` ausführen. Der Befehl aktualisiert die Karten in `links/index.html`, die GitHub Pages direkt ausliefert.

## Rechtliche Verweise

Der Footer verlinkt auf die bestehende deutsche Datenschutzerklärung von DARIO.exe. Das Impressum im Blackridge-Ordner ist auf Blackridge Technical ausgerichtet. Vor einer Veröffentlichung prüfen, ob der Hub einen eigenen Impressumsverweis oder einen Hinweis zur Reichweite der bestehenden Datenschutzerklärung braucht.
