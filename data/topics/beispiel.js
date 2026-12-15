// Beispielthema – wird ersetzt, sobald echte PDFs hochgeladen sind.
registerTopic({
  id: "beispiel",
  title: "Beispiel: So funktioniert die Seite",
  description: "Demo-Thema, um die Bedienung zu testen.",
  source: "–",
  questions: [
    {
      q: "Wie viele Antwortmöglichkeiten hat jede Frage?",
      options: ["2", "3", "4", "5"],
      answer: 2,
      explanation: "Jede Frage hat genau vier Antwortmöglichkeiten, von denen eine richtig ist."
    },
    {
      q: "Woraus werden die Fragen erzeugt?",
      options: ["Aus hochgeladenen PDFs", "Aus Wikipedia", "Zufällig", "Aus Videos"],
      answer: 0,
      explanation: "Du lädst PDFs hoch, daraus werden die Fragen pro Thema generiert."
    },
    {
      q: "Wo wird dein Lernfortschritt gespeichert?",
      options: ["Auf einem Server", "Im Browser (localStorage)", "In einer PDF", "Gar nicht"],
      answer: 1,
      explanation: "Der Fortschritt bleibt lokal im Browser gespeichert – ohne Login."
    },
    {
      q: "Mit welchen Tasten kann man auch antworten?",
      options: ["F1–F4", "Pfeiltasten", "1–4 oder A–D", "Nur mit der Maus"],
      answer: 2,
      explanation: "Tasten 1–4 bzw. A–D wählen eine Antwort, Enter geht zur nächsten Frage."
    }
  ]
});
