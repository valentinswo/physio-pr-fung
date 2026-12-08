# Physio Examen Sachsen

Lern-App für die staatliche Prüfung Physiotherapie (PhysTh-APrV) – aufgebaut nach dem
**Lehrplan für die Berufsfachschule Physiotherapeut/Physiotherapeutin des Freistaates Sachsen (2005/2020)**
und abgeglichen mit den eigenen Unterrichtsunterlagen.

## Funktionen
- **Lerntexte** je Thema, gegliedert nach Fach → Lehrplaneinheit (LPE) → Abschnitt, mit Prüfungsschwerpunkt
- **Karteikarten** mit Spaced Repetition (Nochmal / Schwer / Gut / Leicht)
- **Quiz** (Multiple Choice mit Erklärungen, Fehlerfragen-Wiederholung, Prüfungsmodus mit Timer)
- **Mündliche Prüfungssimulation** (Fragen im Stil der Testate/Orientierungsfragen + Musterantwort)
- Suche, Fortschrittsanzeige, Export/Import des Lernstands
- läuft offline und lässt sich auf den Homescreen installieren (PWA)

## Stand der Inhalte
| Fach | Stand |
|---|---|
| Allgemeine Anatomie (LPE 1) | 9 Themen – inkl. Heft „Allgemeine Anatomie“ und Leistungskontrolle |
| Anatomie – Bewegungssystem (LPE 2) | 36 Themen, davon 7 Muskeltabellen (195 Muskeln mit U/A/I/F) – inkl. der 5 Hefte „Anatomie-Bewegungssystem“ und der Numbers-Datei |
| Innere Anatomie (LPE 3) | 9 Themen – inkl. Heft „Innere Organe“ (Respiration) |
| Neuroanatomie (LPE 4–5) | 13 Themen – inkl. Heft „Neuroanatomie“ |
| **Anatomie gesamt** | 67 Themen · 1635 Karten · 541 Quizfragen · 136 mündliche Fragen; in der Prüfung ein gemeinsames mündliches Fach → eigene Simulation „Anatomie gesamt“ |
| Physiologie (Blöcke 1–6) | 17 Themen · 336 Karten · 131 Quizfragen · 40 mündliche Fragen – Energie-/Wärmehaushalt, Muskel, Bindegewebe/Wundheilung, Niere/Wasser/Säure-Basen, Blut/Immunabwehr, Hormone; Orientierungsfragen als mündliche Fragen. Vegetatives NS und Verdauung folgen |
| Methodische Anwendung (7 Fachgebiete) | 30 Themen · 505 Karten · 182 Quizfragen · 78 mündliche/praktische Fragen – Chirurgie/Traumatologie, Orthopädie, Innere Medizin, Neurologie (inkl. Hemiparese-Testat), Gynäkologie, Pädiatrie, Geriatrie |
| alle weiteren Prüfungsfächer | Platzhalter – folgen mit den nächsten Lernordnern |

## Nutzung
- **Online**: GitHub Pages (Settings → Pages → „Deploy from a branch“ → `main` / `root`)
- **Lokal**: `index.html` im Browser öffnen (ohne Server funktioniert alles außer Offline-Cache)

## Aufbau
```
index.html            App-Hülle, bindet alle Inhaltsdateien ein
css/style.css         Gestaltung (hell/dunkel)
js/registry.js        Register für Fächer und Themen
js/app.js             Router, Ansichten, Karteikarten, Quiz, Prüfung
js/srs.js             Spaced Repetition + Fortschritt (localStorage)
js/md.js              kleiner Markdown-Renderer für Lerntexte
content/faecher.js    Fächer + Lehrplaneinheiten + Prüfungsform
content/<fach>/*.js   Themen eines Fachs
content/anatomie/unterricht-*.js  Ergänzungen aus den Unterrichtsheften (PHYSIO.extend, laden nach den Grundthemen)
content/anatomie/muskeltabellen.js  erzeugt aus der Numbers-Datei (tools/parse_numbers.py → tools/gen_muskeltabellen.py)
```

Neue Inhalte hinzufügen: siehe [CONTRIBUTING.md](CONTRIBUTING.md).

> Lernhilfe ohne Gewähr – maßgeblich sind Unterricht, Lehrbuch und die Vorgaben der Schule.
