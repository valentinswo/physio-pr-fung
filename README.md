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
| Anatomie (LPE 1–5) | 60 Themen · 996 Karten · 386 Quizfragen · 119 mündliche Fragen – inkl. Inhalte aus deinen Heften (Allgemeine Anatomie, Innere Organe/Respiration, Neuroanatomie) |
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
```

Neue Inhalte hinzufügen: siehe [CONTRIBUTING.md](CONTRIBUTING.md).

> Lernhilfe ohne Gewähr – maßgeblich sind Unterricht, Lehrbuch und die Vorgaben der Schule.
