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
| Allgemeine Anatomie (LPE 1) | 13 Themen – inkl. Heft „Allgemeine Anatomie“, Leistungskontrolle und deiner Einstiegs-Karteikarten (Gelenke, Knochen, Lage/Richtung, Muskeln) |
| Anatomie – Bewegungssystem (LPE 2) | 54 Themen: 7 Muskeltabellen (195 Muskeln, je eigene Karten für Ursprung, Ansatz, Innervation und Funktion je Gelenk, ca. 900 MC-Fragen), 12 Themen mit allen Goodnotes-Karteikarten der Testate OE/UE/Truncus (1:1), 6 Themen „Zusammenhänge verstehen“ (Plexus brachialis/lumbosacralis, Funktionsgruppen OE/UE/Rumpf, Segmente) mit eigenen Grafiken in img/ – inkl. der 5 Hefte „Anatomie-Bewegungssystem“ und der Numbers-Datei |
| Innere Anatomie (LPE 3) | 9 Themen – inkl. Heft „Innere Organe“ (Respiration), vertieft (Herz, Gefäße, Lymphe, Blut, Verdauung, Niere/Beckenboden, Hormone) |
| Neuroanatomie (LPE 4–5) | 13 Themen – inkl. Heft „Neuroanatomie“, vertieft (Rückenmark, Bahnen, Gehirn, Hirnnerven, VNS, Reflexe, Sinnesorgane) |
| **Anatomie gesamt** | 89 Themen · 3318 Karten · 2319 Quizfragen · 154 mündliche Fragen; in der Prüfung ein gemeinsames mündliches Fach → eigene Simulation „Anatomie gesamt“ |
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
content/anatomie/karteikarten.js    erzeugt aus den Goodnotes-Karteikarten (tools/gen_karteikarten.py)
content/anatomie/zusammenhaenge-*.js  funktionelle Zusammenhänge mit Grafiken
content/anatomie/vertiefung-*.js    zusätzliche Fragen/Karten zu bestehenden Themen (PHYSIO.extend)
js/muskelmann-data.js  Muskelmann-Ansichten (tools/gen_muskelmann.py → auch content/anatomie/muskelmann-karten.js; Bilder werden aus js/mm-svg.js gezeichnet)
js/themenkarten.js    baut Themen-Karten (vorne Thema, hinten Stichpunkte) aus den Lerntexten; alte Q&A-Karten als Detailkarten (Einstellung)
content/physiologie/fliessschemata.js  Fließschemata (:::flow … :::) mit Abbildungen aus img/phy/
img/kk/               Bilder deiner Goodnotes-Bildkarten (tools/gen_bildkarten.py) – Repo privat halten!
img/                  eigene SVG-Schemata (Plexus, Antagonisten-Tafeln; tools/gen_funktionsgruppen_svg.py); im Lerntext: ![Bildunterschrift](img/datei.svg)
```

Neue Inhalte hinzufügen: siehe [CONTRIBUTING.md](CONTRIBUTING.md).

> Lernhilfe ohne Gewähr – maßgeblich sind Unterricht, Lehrbuch und die Vorgaben der Schule.
