# Multiple Choice – Lernseite

Statische Website zum Lernen mit Multiple-Choice-Fragen (je 4 Antwortmöglichkeiten), sortiert nach Fächern und Themen.
Die Fragen werden aus hochgeladenen PDFs generiert.

## Benutzen
- `index.html` im Browser öffnen (funktioniert auch lokal ohne Server) oder über GitHub Pages.
- Fach wählen → Thema wählen → Fragen durchklicken → sofort sehen, ob richtig oder falsch, inkl. Erklärung.
- Modi: alle Fragen, nur falsche & offene, nur falsche. Reihenfolge von Fragen und Antworten wird gemischt.
- Pro Fach gibt es „Alle Themen gemischt“ und eine Probeprüfung mit 40 zufälligen Fragen.
- Fortschritt wird im Browser gespeichert. Tastatur: `1–4`/`A–D` antworten, `Enter` weiter.

## Inhalt
Alle Fragen sind auf Englisch, passend zu den englischen Folien.

### Commercial Distribution (Kapitel 1–9, 11–15) – 483 Fragen
Gemäß den *Exam Content Guidelines 2026/27* wurden ausgeschlossene Inhalte **nicht** abgefragt
(u. a. Ch. 2 Abschnitt 5.1–5.3 und Service Channel, Ch. 3 Arten von Buying Groups und Consortia, Ch. 7 Block 4,
Ch. 8 Reference Prices, Einstellungsdetails, 7.2 und 8, Ch. 9 nur Abschnitt 1 + 3.1.1–3.1.3, Ch. 10 komplett,
Ch. 11 Abschnitte 1, 2.2, 6, 7, Huff-Modell und alle Formeln, Ch. 13 Abschnitte 3.3.2 und 3.4, Ch. 14 nur GAPS, Ch. 15 nur Marketing Audit).

### Economic Policy (Lessons 4–6) – 333 Fragen
- Lesson 4 – Monetary Policy (128)
- Lesson 5 – Fiscal Policy (105)
- Lesson 6 – International Trade Policy (100)

## Aufbau
```
index.html, style.css, app.js     Website
data/topics.js                    Liste der Fächer und ihrer Themen-Dateien
data/topics/<thema>.js            Fragen Commercial Distribution
data/economic-policy/<thema>.js   Fragen Economic Policy
pdfs/                             Quell-PDFs (optional)
```

## Neues Thema hinzufügen
1. Datei im Ordner des Fachs anlegen, z. B. `data/economic-policy/<thema>.js`:
   ```js
   registerTopic({
     id: "thema-id",
     title: "Titel",
     description: "Kurzbeschreibung",
     source: "dateiname.pdf",
     questions: [
       { q: "Frage?", options: ["A", "B", "C", "D"], answer: 0, explanation: "Warum A richtig ist." }
     ]
   });
   ```
   `answer` ist der Index (0–3) der richtigen Antwort.
2. Dateinamen beim passenden Fach in `data/topics.js` eintragen (neues Fach = neuer Eintrag in `window.SUBJECTS`).
