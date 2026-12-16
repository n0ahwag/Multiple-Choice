// Fächer und ihre Themen-Dateien (Reihenfolge = Anzeige-Reihenfolge).
// Jede Datei liegt in <dir>/ und ruft registerTopic({...}) auf.
window.SUBJECTS = [
  {
    id: "commercial-distribution",
    title: "Commercial Distribution",
    icon: "🏬",
    dir: "data/topics/",
    files: [
      "ch01-intro.js",
      "ch02-channel-design.js",
      "ch03-channel-dynamics.js",
      "ch04-wholesalers.js",
      "ch05-retailers-1.js",
      "ch06-retailers-2.js",
      "ch07-retail-management.js",
      "ch08-consumer.js",
      "ch09-ethics-legal.js",
      "ch11-location.js",
      "ch12-logistics.js",
      "ch13-merchandising.js",
      "ch14-15-service-audit.js",
    ],
  },
  {
    id: "economic-policy",
    title: "Economic Policy",
    icon: "💶",
    dir: "data/economic-policy/",
    files: [
      "l04-monetary-policy.js",
      "l05-fiscal-policy.js",
      "l06-trade-policy.js",
    ],
  },
];
