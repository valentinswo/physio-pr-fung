# Neue Lernordner einpflegen

Jeder neue Lernordner (z. B. Physiologie, Spezielle Krankheitslehre) kommt als **eigener Pull Request**.

## Ablauf
1. Ordner/Dateien (GoodNotes-Export als **PDF**, Karteikarten-Decks, Folien) bereitstellen.
2. Inhalte nach dem sächsischen Lehrplan (Fach → LPE) gliedern; Prüfungsschwerpunkte aus Testaten/Orientierungsfragen übernehmen.
3. Fach in `content/faecher.js` um seine `lpe`-Liste ergänzen.
4. Neue Datei `content/<fach>/<lpe>-<thema>.js` anlegen und in `index.html` einbinden.
5. `node tools/validate.js` ausführen (prüft IDs, Antworten, Karten).
6. Pull Request mit Liste der neuen Themen.

## Format eines Themas
```js
PHYSIO.topic({
  id: 'phys-herz-erregung',          // eindeutig, Präfix je Fach
  subject: 'physiologie',            // id aus content/faecher.js
  lpe: 2, section: 'Herz-Kreislauf', // Lehrplaneinheit + Zwischenüberschrift
  title: 'Erregungsbildung und -leitung',
  focus: 'Was in der Prüfung typischerweise gefragt wird',
  body: `
## Überschrift
Text mit **fett**, Listen (- …), Tabellen (| a | b |) und Merkkästen (> **Merke:** …)
`,
  cards: [['Frage?', 'Antwort']],
  quiz: [{ q: 'Frage?', o: ['A', 'B', 'C', 'D'], a: 1, e: 'Erklärung' }], // a = Index der richtigen Option
  oral: [{ q: 'Prüfungsfrage', a: 'Stichpunkte der Musterantwort' }],
  sources: 'Abgleich mit …'
});
```
Antwortoptionen werden in der App gemischt; Karten-IDs entstehen aus dem Fragetext – Fragen also nicht nachträglich umformulieren, sonst geht der Lernstand dieser Karte verloren.
