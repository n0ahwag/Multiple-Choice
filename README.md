# Multiple Choice – Lernseite

Statische Website zum Lernen mit Multiple-Choice-Fragen (je 4 Antwortmöglichkeiten), sortiert nach Themen.
Die Fragen werden aus hochgeladenen PDFs generiert.

## Benutzen
- `index.html` im Browser öffnen (funktioniert auch lokal ohne Server) oder über GitHub Pages.
- Thema wählen → Fragen durchklicken → sofort sehen, ob richtig oder falsch, inkl. Erklärung.
- Modi: alle Fragen, nur falsche & offene, nur falsche. Reihenfolge von Fragen und Antworten wird gemischt.
- Fortschritt wird im Browser gespeichert. Tastatur: `1–4`/`A–D` antworten, `Enter` weiter.

## Aufbau
```
index.html, style.css, app.js   Website
data/topics.js                  Liste der Themen-Dateien
data/topics/<thema>.js          Fragen eines Themas
pdfs/                           Quell-PDFs (optional)
```

## Neues Thema hinzufügen
1. Datei `data/topics/<thema>.js` anlegen:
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
2. Dateinamen in `data/topics.js` eintragen.
