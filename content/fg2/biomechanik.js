/* FG 2 – Angewandte Physik und Biomechanik
 * Quellen: Folien Biomechanik Teil I und Hydrostatik/-dynamik (A. Goltzsch), eigene Mitschrift Biomechanik, Übungsaufgaben Kinematik */

(PHYSIO.subjects.find(s => s.id === 'physik-biomechanik') || {}).lpe = [
  { nr: 1, title: 'Grundlagen und Mechanik fester Körper' },
  { nr: 2, title: 'Gleichgewicht, Hebel, Gelenkkräfte' },
  { nr: 3, title: 'Mechanik der Flüssigkeiten und Gase' }
];

PHYSIO.topic({
  id: 'bm-groessen',
  subject: 'physik-biomechanik', lpe: 1, section: 'Grundbegriffe',
  title: 'Physikalische Größen, Einheiten, Skalare und Vektoren',
  focus: 'Größe = Maßzahl × Einheit, SI-Einheiten, Vorsätze, Skalar vs. Vektor, Koordinatensysteme.',
  body: `
## Grundbegriffe
- Physik ist eine **empirische und quantitative** Wissenschaft – Erkenntnisse beruhen auf **Messung und Experiment**.
- **Physikalische Größe = Maßzahl × Maßeinheit** (z. B. 1,80 · m)
- Grundlage sind die **sieben SI-Basiseinheiten** (u. a. Meter, Kilogramm, Sekunde, Ampere, Kelvin, Mol, Candela).

## Umrechnungen (Übungen)
| | | Beispiel |
|---|---|---|
| 10.000 cm | 0,1 km | 100-m-Sprint |
| 0,025 mm | 25 µm | Hautzelle |
| 700 nm | 0,0007 mm | Wellenlänge rotes Licht |
| 180.000 ml | 180 l | Badewanne (1 l = 0,001 m³) |
| 2.500 m³ | 2.500.000 l | Olympiabecken 50 × 25 × 2 m |
| 0,5 ha | 5.000 m² | Fußballfeld |
| 31.500 s | 8,75 h | Arbeitstag |

> **1 m/s = 3,6 km/h**

## Skalar und Vektor
| | Skalar | Vektor |
|---|---|---|
| Definition | Maßzahl + Einheit **ohne Richtung** | **gerichtete** Größe (Betrag + Richtung), Kennzeichnung mit **Pfeil** |
| Beispiele | Zeit, Masse, Temperatur, Leistung | **Kraft**, Geschwindigkeit, Beschleunigung, Impuls, Ortsvektor |

## Koordinatensysteme
- **kartesisch:** Punkt durch Abstände vom Bezugspunkt (x, y)
- **polar:** Punkt durch **Winkel und Abstand**
- **absolute Koordinaten:** Lage gegenüber festen, unbewegten Bezugspunkten (Inertialsystem) – z. B. Unterschenkel gegenüber der Horizontalen
- **relative Koordinaten:** Lage gegenüber bewegten Bezugspunkten – z. B. Unterschenkel gegenüber dem Oberschenkel (Ganganalyse)
`,
  cards: [
    ['Physikalische Größe = ?', 'Maßzahl × Maßeinheit'],
    ['Wie viele SI-Basiseinheiten gibt es?', 'Sieben (u. a. m, kg, s, A, K, mol, cd)'],
    ['Skalar vs. Vektor?', 'Skalar: ohne Richtung (Zeit, Masse, Temperatur, Leistung). Vektor: mit Richtung (Kraft, Geschwindigkeit, Beschleunigung, Impuls)'],
    ['1 m/s = ? km/h', '3,6 km/h'],
    ['Kartesisches vs. polares Koordinatensystem?', 'Kartesisch: Abstände vom Bezugspunkt. Polar: Winkel und Abstand'],
    ['Absolute vs. relative Koordinaten?', 'Absolut: gegenüber feststehenden Bezugspunkten (Inertialsystem). Relativ: gegenüber bewegten Bezugspunkten']
  ],
  quiz: [
    { q: 'Welche Größe ist ein Vektor?', o: ['Masse', 'Temperatur', 'Kraft', 'Zeit'], a: 2 },
    { q: '25 µm entsprechen …', o: ['0,025 mm', '2,5 mm', '0,25 mm', '0,0025 mm'], a: 0 },
    { q: 'Der Kniewinkel zwischen Ober- und Unterschenkel ist eine …', o: ['absolute Koordinate', 'Masse', 'skalare Kraft', 'relative Koordinate'], a: 3 },
    { q: '1 Liter entspricht …', o: ['0,1 m³', '0,001 m³', '1 m³', '0,01 m³'], a: 1 }
  ],
  oral: [],
  sources: 'Folien Biomechanik Teil I (Goltzsch); eigene Mitschrift.'
});

PHYSIO.topic({
  id: 'bm-kinematik',
  subject: 'physik-biomechanik', lpe: 1, section: 'Mechanik fester Körper',
  title: 'Kinematik: Translation und Rotation mit Rechenaufgaben',
  focus: 'Teilgebiete der Mechanik, Weg, Zeit, Geschwindigkeit, Beschleunigung, gleichmäßig beschleunigte Bewegung, Winkelgeschwindigkeit, Bahngeschwindigkeit, Rechenbeispiele.',
  body: `
## Mechanik – Teilgebiete
- **Mechanik:** Bewegungen von Körpern und die Kräfte, die sie auslösen
- **Bewegung:** Orts- oder Lageänderung gegenüber einem **Bezugssystem** – Bewegung ist **relativ** (Person im fahrenden Zug)
- **Kinematik:** Lehre von den Bewegungen **ohne** Masse und Kraft (räumliche Bewegung über die Zeit)
- **Kinetik:** Zusammenhang **Kraft ↔ Bewegung**; unterteilt in **Statik** (Gleichgewicht) und **Dynamik**

## 1. Translation (geradlinige Bewegung)
Alle Punkte eines Körpers bewegen sich um **dieselbe Strecke** (Parallelverschiebung) – Eisenbahn, Turmspringer, Kiste anheben.

| Größe | Formel | Einheit |
|---|---|---|
| Weg s | – | m |
| Zeit t | – | s |
| Geschwindigkeit | **v = Δs / Δt** | m/s, km/h |
| Beschleunigung | **a = Δv / Δt** | m/s² |
| gleichmäßig beschleunigt | **v = a · t** und **s = ½ · a · t² = ½ · v · t** | – |
| Erdbeschleunigung | **g = 9,81 m/s²** | – |

## 2. Rotation (Drehbewegung)
Bewegung um eine **Drehachse/Drehpunkt** (auch außerhalb des Körpers) – Karussell, Felge, Pirouette. Bei gleichförmiger Kreisbewegung ändert sich ständig die **Richtung** → Rotationen sind immer **beschleunigte** Bewegungen.

| Größe | Formel |
|---|---|
| Winkel φ | in ° oder rad (360° = 2π) |
| Winkelgeschwindigkeit | **ω = Δφ / Δt**, für eine Umdrehung **ω = 2π / T** |
| Drehzahl n | Umdrehungen pro min |
| Bahngeschwindigkeit | **v = ω · r = 2π · r / T** (tangential) |
| Zentripetalkraft | zum Mittelpunkt gerichtet; Gegenstück **Zentrifugalkraft** (Trägheitskraft) |

Im Alltag und an Gelenken überlagern sich **Translation und Rotation** (→ Arthrokinematik: Rollen und Gleiten).

## Rechenbeispiele (Übungsblatt)
1. **Läuferin, 11 km in 58 min:** v = 11 km : (58/60) h ≈ **11,4 km/h**. Skaterin 21 min schneller (37 min): v = 11 : (37/60) ≈ **17,8 km/h**.
2. **Usain Bolt, 100 m in 9,58 s:** v = 10,44 m/s ≈ **37,6 km/h**. Erste 20 m in 2,89 s (aus dem Stand, gleichmäßig beschleunigt): a = 2s/t² = 40 m / (2,89 s)² ≈ **4,8 m/s²**. Mit dieser Beschleunigung über 100 m: t = √(2s/a) ≈ **6,5 s**, Endgeschwindigkeit v = a · t ≈ 31 m/s ≈ 111 km/h.
3. **Licht Sonne → Erde:** t = s/v = 150.000.000 km : 300.000 km/s = **500 s** (≈ 8 min 20 s).
4. **Erde um die Sonne:** v = 940.000.000 km : 8760 h ≈ **107.300 km/h**.
5. **Sprung aus 5 m:** t = √(2h/g) = √(10/9,81) ≈ **1,01 s**; v = g · t ≈ **9,9 m/s ≈ 35,7 km/h**.

> **Hinweis zu Aufgabe 2b:** Für den Start aus dem Stand gilt s = ½ · a · t², also a = 2s/t². Wer stattdessen die mittlere Geschwindigkeit der ersten 20 m durch die Zeit teilt (6,92 m/s : 2,89 s ≈ 2,4 m/s²), erhält nur die Hälfte.
`,
  cards: [
    ['Kinematik vs. Kinetik?', 'Kinematik: Bewegung ohne Masse und Kraft. Kinetik: Zusammenhang von Kraft und Bewegung (Statik, Dynamik)'],
    ['Warum ist Bewegung relativ?', 'Sie wird immer gegenüber einem Bezugssystem beschrieben (Person im fahrenden Zug ruht gegenüber dem Zug)'],
    ['Translation – Definition und Beispiele?', 'Alle Punkte bewegen sich um dieselbe Strecke (Parallelverschiebung) – Eisenbahn, Turmspringer'],
    ['Formeln Geschwindigkeit und Beschleunigung?', 'v = Δs/Δt (m/s); a = Δv/Δt (m/s²)'],
    ['Gesetze der gleichmäßig beschleunigten Bewegung?', 'v = a · t; s = ½ · a · t² = ½ · v · t'],
    ['Wert der Erdbeschleunigung?', 'g = 9,81 m/s²'],
    ['Warum ist jede Rotation eine beschleunigte Bewegung?', 'Weil sich die Richtung der Geschwindigkeit ständig ändert'],
    ['Formeln Winkel- und Bahngeschwindigkeit?', 'ω = Δφ/Δt bzw. 2π/T; v = ω · r = 2π · r/T'],
    ['Zentripetal- vs. Zentrifugalkraft?', 'Zentripetal: zum Mittelpunkt gerichtet. Zentrifugal: nach außen wirkende Trägheitskraft'],
    ['Fallzeit aus 5 m Höhe?', 't = √(2h/g) ≈ 1,01 s; Aufprall mit ≈ 9,9 m/s']
  ],
  quiz: [
    { q: 'Wie lautet das Weg-Zeit-Gesetz der gleichmäßig beschleunigten Bewegung?', o: ['s = v · a', 's = ½ · a · t²', 's = a / t', 's = m · g'], a: 1 },
    { q: 'Eine Läuferin schafft 11 km in 58 min. Etwa wie schnell ist sie?', o: ['5,2 km/h', '19 km/h', '11,4 km/h', '3,2 km/h'], a: 2 },
    { q: 'In welcher Einheit wird die Winkelgeschwindigkeit angegeben?', o: ['rad/s', 'm/s²', 'N', 'J'], a: 0 },
    { q: 'Welche Bewegung ist eine reine Translation?', o: ['Karussell', 'Pirouette', 'Felge am Reck', 'Kiste senkrecht anheben'], a: 3 },
    { q: 'Wie lange braucht das Licht von der Sonne zur Erde?', o: ['ca. 1 s', 'ca. 500 s', 'ca. 1 Stunde', 'ca. 1 Tag'], a: 1 }
  ],
  oral: [],
  sources: 'Folien Biomechanik Teil I (Goltzsch); Übungsaufgaben Kinematik mit eigenen Lösungen.'
});

PHYSIO.topic({
  id: 'bm-kinetik-energie',
  subject: 'physik-biomechanik', lpe: 1, section: 'Mechanik fester Körper',
  title: 'Kinetik, Newton\'sche Axiome, Kräfte als Vektoren, Arbeit, Energie, Leistung',
  focus: 'Kraftbegriff und Wirkung, drei Newton\'sche Axiome, Kräfteaddition und Parallelogramm, schiefe Ebene, Arbeit/Energie/Leistung mit Herzbeispiel.',
  body: `
## Kraft
- gibt an, wie stark zwei Körper aufeinander **einwirken**; **Wechselwirkungs-** und **Vektorgröße**
- Einheit **Newton: 1 N = 1 kg · m/s²**; Gewichtskraft **F_G = m · g**
- Wirkung hängt von **Betrag, Richtung und Angriffspunkt** ab → Richtungsänderung, Beschleunigung, Verformung

## Newton'sche Axiome
| | Gesetz | Inhalt |
|---|---|---|
| 1 | **Trägheitsgesetz** | Ein Körper bleibt in Ruhe oder gleichförmiger Bewegung, solange keine äußere Kraft wirkt |
| 2 | **Kraftgesetz** | **F = m · a** – Beschleunigung in Richtung der Kraft |
| 3 | **Wechselwirkungsgesetz** | **actio = reactio** – zu jeder Kraft gibt es eine gleich große Gegenkraft |

## Kräfte als Vektoren
- Gleiche oder entgegengesetzte Richtung: **Beträge addieren/subtrahieren**. Summe = 0 → **Kräftegleichgewicht** (Tauziehen ohne Sieger).
- Verschiedene Richtungen: **resultierende Kraft** über das **Kräfteparallelogramm** bzw. Vektoraddition (F_R = F₁ + F₂ + …).
- **Anwendungen:** Kraft auf die **Patella** (Zug von Quadriceps- und Patellarsehne), **resultierende Kraft am Hüftgelenk** (normal, Coxa valga, Coxa vara), **schiefe Ebene** (Gewichtskraft zerlegt in Normalkraft und Hangabtriebskraft).

## Arbeit, Energie, Leistung
| Größe | Formel | Einheit |
|---|---|---|
| **Arbeit** | **W = ΔE** (Hubarbeit W = m · g · Δh) | **Joule: 1 J = 1 Nm** |
| **Leistung** | **P = W / Δt** | **Watt: 1 W = 1 J/s** |

> **Herzenssache:** Das Herz pumpt pro Minute ca. 5 kg Blut „1 m hoch“: W = 5 kg · 9,81 m/s² · 1 m ≈ **49 J/min** → pro Tag 1440 · 49 J ≈ **70.560 J**. Damit könnte man einen 70-kg-Felsbrocken Δh = W/(m · g) ≈ **103 m** hoch heben.

- Wärmeabgabe des Menschen in Ruhe ca. **60–100 W** (≈ 2,9 kWh pro Tag)
- Pulskontrolle (Folie): Männer 220 − Alter, Frauen 226 − Alter; Trainingsbereich × 0,5 bis × 0,6
`,
  cards: [
    ['Einheit der Kraft?', 'Newton: 1 N = 1 kg · m/s²'],
    ['Wovon hängt die Wirkung einer Kraft ab?', 'Betrag, Richtung, Angriffspunkt'],
    ['Die drei Newton\'schen Axiome?', '1. Trägheitsgesetz, 2. Kraftgesetz F = m · a, 3. Wechselwirkungsgesetz actio = reactio'],
    ['Was ist Kräftegleichgewicht?', 'Die Summe aller Kräfte ist null – nach außen keine Wirkung'],
    ['Wie ermittelt man die resultierende Kraft zweier Kräfte unterschiedlicher Richtung?', 'Über das Kräfteparallelogramm bzw. Vektoraddition'],
    ['Zerlegung der Gewichtskraft an der schiefen Ebene?', 'Normalkraft (senkrecht zur Ebene) und Hangabtriebskraft (parallel zur Ebene)'],
    ['Formel und Einheit der Arbeit?', 'W = ΔE, Hubarbeit m · g · Δh; Joule (1 J = 1 Nm)'],
    ['Formel und Einheit der Leistung?', 'P = W/Δt; Watt (1 W = 1 J/s)'],
    ['Hubarbeit des Herzens pro Tag (Unterrichtsbeispiel)?', 'Ca. 49 J/min → ca. 70.560 J pro Tag']
  ],
  quiz: [
    { q: 'Welches Axiom beschreibt F = m · a?', o: ['Trägheitsgesetz', 'Wechselwirkungsgesetz', 'Kraftgesetz', 'Hebelgesetz'], a: 2 },
    { q: 'Welche Einheit hat die Arbeit?', o: ['Joule', 'Watt', 'Newton', 'Pascal'], a: 0 },
    { q: '„actio = reactio“ ist …', o: ['das 1. Axiom', 'das Hebelgesetz', 'das Archimedische Prinzip', 'das 3. Axiom'], a: 3 },
    { q: 'Wie viel Wärme gibt ein Mensch in Ruhe etwa ab?', o: ['5 W', '60–100 W', '1000 W', '10 kW'], a: 1 }
  ],
  oral: [],
  sources: 'Folien Biomechanik Teil I (Goltzsch); Hüter-Becker (1999) Biomechanik.'
});

PHYSIO.topic({
  id: 'bm-gleichgewicht',
  subject: 'physik-biomechanik', lpe: 2, section: 'Mechanisches Gleichgewicht',
  title: 'Schwerpunkt, Schwerelinie, Unterstützungsfläche, stabile und instabile Ausgangsstellung',
  focus: 'Definitionen, Lage des KSP, Teilschwerpunkte und Segmentgewichte, Kriterien der Stabilität, posturale Kontrolle – Testinhalt.',
  body: `
## Definitionen
| Begriff | Definition |
|---|---|
| **Schwerpunkt** (Massenmittelpunkt) | Punkt eines Körpers, in dem man sich sein **Gewicht bzw. seine Masse vereinigt** denkt; beim Menschen im aufrechten Stand etwa vor dem **Promontorium** (Vorderkante des Kreuzbeins) |
| **Schwerelinie** (Schwerelot) | gedachte Verbindungslinie vom **Schwerpunkt zum Erdmittelpunkt** |
| **Unterstützungsfläche** | die von den **Auflagepunkten eingerahmte Fläche** |
| **posturale Kontrolle** | Schlüsselpunkte (nach Bobath) bzw. Teilschwerpunkte zueinander positionieren, um die **aufrechte Haltung gegen die Schwerkraft** zu sichern |

> Der Schwerpunkt kann auch **außerhalb** des Körpers liegen und **verschiebt sich** bei Bewegung (z. B. Arme heben → KSP höher). Ziel ist nicht die exakte Berechnung, sondern das **Herleiten der Verschiebung**.

## Stabile vs. instabile Ausgangsstellung
| | stabil | instabil |
|---|---|---|
| Unterstützungsfläche | **groß** | **klein** |
| Schwerpunkt zur UF | **tief** | **hoch** |
| Schwerelinie in der UF | **zentriert** | **randständig** |

- Für eine stabile ASTE sollen **Teilschwerpunkte und Gelenkdrehpunkte gut in der Schwerelinie** angeordnet sein (Statikbefund).
- Ist das nicht der Fall, muss die Stellung **aktiv (muskulär) unter Energieverbrauch** gesichert werden.

**Beispiele:** Sitz auf dem Tisch mit hängenden Füßen – UF sind nur **Gesäß und Oberschenkel** (Tischbeine zählen nicht). Greift man weit zur Seite, wandert die Schwerelinie zum Rand der UF → Gegenbewegung von Rumpf/Beinen. **Slackline:** sehr kleine **und** instabile UF – schwerer als ein Seil am Boden.

## Gewichtsanteile der Körpersegmente
| Kopf | Rumpf | Oberarm | Unterarm | Hand | Oberschenkel | Unterschenkel | Fuß |
|---|---|---|---|---|---|---|---|
| 7 % | 43 % | 3 % | 2 % | 1 % | 12 % | 5 % | 2 % |
→ **1 Arm = 6 %**, **1 Bein = 19 %** des Körpergewichts.
`,
  cards: [
    ['Definition Schwerpunkt?', 'Punkt, in dem man sich Gewicht bzw. Masse eines Körpers vereinigt denkt (Massenmittelpunkt)'],
    ['Wo liegt der KSP im aufrechten Stand?', 'Etwa vor dem Promontorium (Vorderkante des Kreuzbeins)'],
    ['Definition Schwerelinie?', 'Gedachte Linie vom Schwerpunkt zum Erdmittelpunkt (Schwerelot)'],
    ['Definition Unterstützungsfläche?', 'Die von den Auflagepunkten eingerahmte Fläche'],
    ['Was ist posturale Kontrolle?', 'Schlüsselpunkte/Teilschwerpunkte zueinander positionieren, um die aufrechte Haltung gegen die Schwerkraft zu sichern'],
    ['Kriterien einer stabilen Ausgangsstellung?', 'Große UF, tiefer Schwerpunkt, Schwerelinie zentriert in der UF'],
    ['Was passiert, wenn Teilschwerpunkte nicht in der Schwerelinie liegen?', 'Die Stellung muss aktiv muskulär unter Energieverbrauch gesichert werden'],
    ['Gewichtsanteil eines Beins und eines Arms?', 'Bein 19 % (OS 12, US 5, Fuß 2), Arm 6 % (OA 3, UA 2, Hand 1)'],
    ['Gewichtsanteil Rumpf und Kopf?', 'Rumpf 43 %, Kopf 7 %'],
    ['Unterstützungsfläche beim Sitzen auf dem Tisch mit hängenden Füßen?', 'Gesäß und Oberschenkel – die Tischbeine gehören nicht dazu']
  ],
  quiz: [
    { q: 'Welches Merkmal kennzeichnet eine instabile Ausgangsstellung?', o: ['große Unterstützungsfläche', 'tiefer Schwerpunkt', 'randständige Schwerelinie', 'zentrierte Schwerelinie'], a: 2 },
    { q: 'Wie viel Prozent des Körpergewichts macht ein Bein aus?', o: ['19 %', '6 %', '12 %', '43 %'], a: 0 },
    { q: 'Was ist die Schwerelinie?', o: ['die Körperlängsachse', 'Verbindung Kopf–Fuß', 'Grenze der Unterstützungsfläche', 'Linie vom Schwerpunkt zum Erdmittelpunkt'], a: 3 },
    { q: 'Warum ist Balancieren auf der Slackline schwerer als auf einem Seil am Boden?', o: ['größere Unterstützungsfläche', 'kleine und zusätzlich instabile Unterstützungsfläche', 'tieferer Schwerpunkt', 'kein Unterschied'], a: 1 }
  ],
  oral: [
    { q: 'Wie machen Sie eine Übung schwerer, indem Sie die Ausgangsstellung verändern?', a: '**Unterstützungsfläche verkleinern** (Zweibein- → Tandem- → Einbeinstand), **Schwerpunkt erhöhen** (Arme hochnehmen, Stand statt Sitz), **Schwerelinie an den Rand** der UF bringen (Vorlage, Greifen zur Seite), **instabile Unterlage** (Kreisel, Slackline). Umgekehrt für Stabilität: große UF, tiefer KSP, zentrierte Schwerelinie.' }
  ],
  sources: 'Eigene Mitschrift Biomechanik (Test); Übungen Schwerpunkt/Unterstützungsfläche (Goltzsch).'
});

PHYSIO.topic({
  id: 'bm-hebel-huefte',
  subject: 'physik-biomechanik', lpe: 2, section: 'Biomechanik der Gelenke',
  title: 'Hebelgesetz, Einbeinstand, Trendelenburg und Duchenne, Gelenkkräfte',
  focus: 'Kraft × Kraftarm = Last × Lastarm, Hebelarten, Rechenbeispiel Hüftabduktoren, Sicherung des Standes in der Frontalebene, Gelenkschluss, gelenkresultierende Kraft, Belastung vs. Beanspruchung, Kraftzerlegung.',
  body: `
## Hebelgesetz
> **Kraft × Kraftarm = Last × Lastarm** → **F_M · L_M = F_G · L_G**

| Symbol | Bedeutung |
|---|---|
| F_G | **Last** – wirkt entsprechend der Schwerelinie |
| L_G | **Lastarm** – Hebelarm, an dem das Gewicht wirkt |
| F_M | **Kraft** – wirkt entsprechend dem Muskelverlauf |
| L_M | **Kraftarm** – Hebelarm, an dem die Muskelkraft wirkt |

**Hebelarten:** **einarmig** (Drehpunkt am Ende, Kraft und Last auf derselben Seite – Schubkarre, Knoblauchpresse) · **zweiarmig** (Drehpunkt zwischen Kraft und Last – Wippe).
> ! Bei Berechnungen immer **ASTE** und **Muskelwirkung** einbeziehen.

## Rechenbeispiel Einbeinstand (Hüftabduktoren)
Gegeben: m = 88 kg, L_M = 6 cm, L_G = 17 cm. Das Standbein (19 %) zählt nicht zur Last → m₂ = 88 kg · 0,81 = **71,28 kg**.
:::flow Rechenweg
Gewichtskraft :: F_G = 71,28 kg · 9,81 m/s² = 699,26 N.
Hebelgesetz umstellen :: F_M = F_G · L_G / L_M.
Einsetzen :: F_M = 699,26 N · 0,17 m / 0,06 m.
Ergebnis :: F_M ≈ 1980,5 N isometrische Abduktorenkraft, um das Becken horizontal zu halten – fast das Dreifache der Last.
:::

## Sicherung des Standes in der Frontalebene
- **Zweibeinstand:** Abduktoren und Adduktoren in ausgewogener **Kokontraktion**. Beispiel verkürzte Adduktoren rechts → mehr Belastung rechts, Kompensation durch Verschiebung des Oberkörpers nach links.
- **Einbeinstand:** KSP verschiebt sich zur **Spielbeinseite**; **Mm. gluteus medius und minimus** des Standbeins halten das Becken.

| | Befund (Abduktoren rechts = Standbein schwach) | Mechanik |
|---|---|---|
| **Trendelenburg-Hinken** | Becken **kippt auf der Spielbeinseite ab** (links ↓) | Abduktoren reichen nicht |
| **Duchenne-Hinken** | Becken kippt ab **und KSP/Oberkörper wird über das Standbein verschoben** | **Lastarm wird kürzer** → weniger Muskelkraft nötig – spart Kraft und mindert Schmerz |

## Gelenkschluss-Sicherung (Hüftgelenk)
- **Adhäsionskräfte** der Synovia
- **Kapsel und Bänder:** dicke, straffe Kapsel; **Lig. iliofemorale, ischiofemorale, pubofemorale** hemmen v. a. die **Extension**
- **Muskelkraft (F_M) + Gewichtskraft (F_G) → gelenkresultierende Kraft F_res**

## Gelenkresultierende Kraft
= **geometrische Summe aus Muskel- und Gewichtskraft**, wirkt immer auf den **Drehpunkt** des Gelenks.
:::flow Konstruktion
1 :: Muskelwirklinie und Gewichtskraft einzeichnen.
2 :: Vektoren verbinden.
3 :: Parallelogramm durch Parallelverschiebung bilden.
4 :: F_res ist die Diagonale des Parallelogramms.
5 :: F_res auf dem Drehpunkt kennzeichnen.
:::
Bei **Coxa valga** trifft F_res steiler, bei **Hüftdysplasie + Coxa valga** kann der Kopf „herausrutschen“.

- **Belastung:** Summe aller Kräfte, die auf ein Gelenk wirken
- **Beanspruchung:** einwirkende Kraft auf die **tatsächliche Gelenk-/Kontaktfläche** (kleinere Fläche → höhere Beanspruchung)

## Muskelkraft zerlegen (Parallelogramm)
1 Ursprungsfläche, 2 Ansatzfläche markieren · 3 Muskelwirklinie · 4 Muskelkraft F_M (Länge vorgegeben) · 5 Drehpunkt · 6 **longitudinale Wirklinie** (Drehpunkt–Ansatz) · 7 **rotatorische Wirklinie** (senkrecht dazu am Ansatz) · 8 Parallelverschiebung · 9 **F_long** (komprimiert/stabilisiert das Gelenk) und **F_rot** (bewegt) einzeichnen → Wirkung des Muskels.

## Arthrokinematik
- **Rollen (Rotation):** Kontaktstellen ändern sich, Gelenkpartner wandert auf der Fläche (Femur auf Tibiaplateau, Humeruskopf bei Abduktion)
- **Gleiten (Translation):** Bewegung in eine Richtung ohne Streckengewinn; bei der Kniebeugung gleitet das Femur zusätzlich zum Rollen
- Osteokinematik (Knochenbewegung) vs. Arthrokinematik (Bewegung der Gelenkflächen) → Manuelle Therapie
`,
  cards: [
    ['Hebelgesetz?', 'Kraft × Kraftarm = Last × Lastarm (F_M · L_M = F_G · L_G)'],
    ['Einarmiger vs. zweiarmiger Hebel – Beispiele?', 'Einarmig: Schubkarre, Knoblauchpresse. Zweiarmig: Wippe'],
    ['Warum zählt das Standbein im Einbeinstand nicht zur Last?', 'Es trägt sich selbst; die Last ist das übrige Körpergewicht (100 % − 19 % = 81 %)'],
    ['Ergebnis der Abduktoren-Rechnung (88 kg, L_M 6 cm, L_G 17 cm)?', 'F_G = 699,26 N; F_M ≈ 1980,5 N'],
    ['Welche Muskeln sichern das Becken im Einbeinstand?', 'M. gluteus medius und minimus des Standbeins'],
    ['Trendelenburg-Hinken?', 'Bei schwachen Abduktoren des Standbeins kippt das Becken auf der Spielbeinseite ab'],
    ['Duchenne-Hinken und sein Zweck?', 'Oberkörper/KSP wird über das Standbein verlagert → kürzerer Lastarm, weniger Muskelkraft, weniger Schmerz'],
    ['Was sichert den Gelenkschluss der Hüfte?', 'Adhäsion der Synovia, Kapsel und Bänder (Lig. iliofemorale, ischiofemorale, pubofemorale), Muskel- und Gewichtskraft'],
    ['Was ist die gelenkresultierende Kraft?', 'Geometrische Summe aus Muskel- und Gewichtskraft; wirkt immer auf den Drehpunkt des Gelenks'],
    ['Belastung vs. Beanspruchung?', 'Belastung: Summe aller Kräfte auf ein Gelenk. Beanspruchung: Kraft bezogen auf die tatsächliche Kontaktfläche'],
    ['F_long und F_rot eines Muskels?', 'F_long: entlang Drehpunkt–Ansatz, stabilisiert/komprimiert. F_rot: senkrecht dazu, erzeugt die Drehbewegung'],
    ['Rollen vs. Gleiten?', 'Rollen: Kontaktstellen ändern sich, Fortbewegung auf der Fläche. Gleiten: gleicher Kontaktpunkt des einen Partners, kein Streckengewinn']
  ],
  quiz: [
    { q: 'Lastarm 17 cm, Kraftarm 6 cm, Last 700 N. Wie groß ist die Muskelkraft etwa?', o: ['250 N', '700 N', '1980 N', '4200 N'], a: 2 },
    { q: 'Was ist ein zweiarmiger Hebel?', o: ['Wippe', 'Schubkarre', 'Knoblauchpresse', 'Pinzette'], a: 0 },
    { q: 'Welcher Hinkmechanismus verkürzt den Lastarm?', o: ['Trendelenburg', 'Steppergang', 'Spitzfußgang', 'Duchenne'], a: 3 },
    { q: 'Worauf wirkt die gelenkresultierende Kraft?', o: ['auf den Muskelursprung', 'auf den Drehpunkt des Gelenks', 'auf den KSP', 'auf die Haut'], a: 1 },
    { q: 'Welche Bänder hemmen am Hüftgelenk vor allem die Extension?', o: ['Kreuzbänder', 'Seitenbänder', 'Lig. iliofemorale, ischiofemorale, pubofemorale', 'Lig. patellae'], a: 2 }
  ],
  oral: [
    { q: 'Erklären Sie mit dem Hebelgesetz, warum Patienten mit Coxarthrose duchennehinken und warum ein Gehstock auf der Gegenseite hilft.', a: 'Im Einbeinstand gilt F_M · L_M = F_G · L_G. Der Lastarm (KSP bis Hüftdrehpunkt) ist fast dreimal so lang wie der Kraftarm der Abduktoren → hohe Muskel- und damit Gelenkkraft (ca. das 3-Fache der Last). Beim **Duchenne-Hinken** verlagert der Patient den Oberkörper über das Standbein, der **Lastarm wird kürzer**, die nötige Abduktorenkraft und damit die gelenkresultierende Kraft sinken → weniger Schmerz. Ein **Stock auf der Gegenseite** erzeugt ein zusätzliches Gegenmoment mit langem Hebel und entlastet die Abduktoren ebenfalls (ergänzend).' }
  ],
  sources: 'Eigene Mitschrift Biomechanik (Hebel, Frontalebene, Gelenkkräfte); Hüter-Becker (1999).'
});

PHYSIO.topic({
  id: 'bm-hydrostatik',
  subject: 'physik-biomechanik', lpe: 3, section: 'Hydro-/Aerostatik',
  title: 'Ruhende Flüssigkeiten und Gase: Kohäsion, Adhäsion, Druck, Auftrieb',
  focus: 'Aggregatzustände, Eigenschaften von Flüssigkeiten und Gasen, Oberflächenspannung, Viskosität, Kapillarität, Gasgesetz, Druck und Einheiten, Schweredruck, Auftrieb nach Archimedes.',
  body: `
## Aggregatzustände
**fest** = formstabil · **flüssig** = nicht formstabil, aber volumenstabil · **gasförmig** = weder form- noch volumenstabil (außerdem Plasma, Bose-Einstein-Kondensat).

| Flüssigkeiten | Gase |
|---|---|
| Masse (Trägheit) und **bestimmtes Volumen** | Masse, aber **kein bestimmtes Volumen**, geringe Dichte |
| keine feste Gestalt, **freie waagerechte Oberfläche** | keine Oberfläche |
| **gering kompressibel** | **stark kompressibel** |
| leicht transportierbar (Strömung) | leicht transportierbar |

## Molekularkräfte
- **Kohäsion:** Zusammenhalt der Teilchen **desselben** Stoffes → **Oberflächenspannung** („Hauteffekt“, Wasserläufer) und **Viskosität** (Zähigkeit durch innere Reibung)
- Körperflüssigkeiten mit unterschiedlicher Viskosität: Tränenflüssigkeit, Schweiß, Urin (dünn) … Speichel, Galle, **Synovia**, Sperma, Ohrenschmalz (zäh)
- **Adhäsion:** Zusammenhalt **verschiedener** Stoffe an Grenzflächen (z. B. Synovia hält Gelenkflächen zusammen)
- **Kapillarität:** ist die Adhäsion groß genug, steigt Flüssigkeit in engen Röhren auf – **je enger, desto höher**

## Gase: Zustandsgleichung
Druck p, Volumen V, Temperatur T: **p · V / T = konstant** (p₁V₁/T₁ = p₂V₂/T₂) – je größer p, desto kleiner V; je größer T, desto größer V.

## Druck
**p = F / A**, Einheit **Pascal (1 Pa = 1 N/m²)**
| Einheit | in Pa |
|---|---|
| 1 kPa | 1.000 Pa |
| 1 bar | 100.000 Pa |
| 1 atm | ≈ 101.300 Pa (Folie: 98.100) |
| 1 mmHg = 1 Torr | 133,32 Pa |
> **Blutdruck 120 mmHg** ≈ 120 · 133,32 Pa ≈ **16.000 Pa = 16 kPa**

- **Schweredruck in Flüssigkeiten:** durch die Gewichtskraft der darüberliegenden Säule; in Wasser **+100 kPa (≈ 1 atm) je 10 m Tiefe**; unabhängig von der Gefäßform = **hydrostatisches Paradoxon**; **p = ρ · g · h**
- **hydrostatischer Druck (Medizin):** Druck der stehenden Blutsäule auf die Gefäßwand (im Stehen in den Beinen am höchsten)
- **Stempeldruck:** Druck auf/durch Kolben (Spritze)
- **Luftdruck:** Gase sind komprimierbar → Druck und Dichte nehmen **exponentiell** mit der Höhe ab; Höhenaufenthalt → mehr **EPO** und Erythrozyten

## Auftrieb – Archimedisches Gesetz
Die **Auftriebskraft** ist gleich der **Gewichtskraft der verdrängten Flüssigkeit**: **F_A = V_K · ρ_F · g**.
> **Physiotherapie:** Im **Bewegungsbad** wird das Körpergewicht scheinbar verringert → **Entlastung** von Gelenken (z. B. nach TEP, Arthrose), Bewegungen gegen die Schwerkraft werden leichter; Auftriebskörper können unterstützen oder Widerstand geben.
`,
  cards: [
    ['Aggregatzustände mit Stabilität?', 'Fest: formstabil. Flüssig: volumen-, nicht formstabil. Gasförmig: weder form- noch volumenstabil'],
    ['Kohäsion vs. Adhäsion?', 'Kohäsion: Zusammenhalt gleicher Teilchen (Oberflächenspannung, Viskosität). Adhäsion: Zusammenhalt verschiedener Stoffe an Grenzflächen'],
    ['Was ist Kapillarität?', 'Aufsteigen von Flüssigkeit in engen Röhren bei ausreichender Adhäsion – je enger, desto höher'],
    ['Zustandsgleichung idealer Gase?', 'p · V / T = konstant'],
    ['Formel und Einheit des Drucks?', 'p = F/A; Pascal (1 Pa = 1 N/m²)'],
    ['1 mmHg = ? Pa; 120 mmHg = ?', '133,32 Pa; ca. 16 kPa'],
    ['Wie nimmt der Schweredruck im Wasser zu?', 'Um ca. 100 kPa (1 atm) pro 10 m Tiefe; p = ρ · g · h'],
    ['Was ist das hydrostatische Paradoxon?', 'Der Schweredruck hängt nur von der Tiefe ab, nicht von der Form des Gefäßes'],
    ['Archimedisches Gesetz?', 'Auftriebskraft = Gewichtskraft der verdrängten Flüssigkeit (F_A = V · ρ · g)'],
    ['Physiotherapeutische Nutzung des Auftriebs?', 'Bewegungsbad: Gewichtsentlastung der Gelenke, Bewegung gegen die Schwerkraft wird leichter']
  ],
  quiz: [
    { q: 'Welcher Effekt beruht auf Kohäsion?', o: ['Kapillarität', 'Oberflächenspannung', 'Auftrieb', 'Diffusion'], a: 1 },
    { q: 'Wie viel Pascal entspricht 1 mmHg?', o: ['133,32 Pa', '1 Pa', '1000 Pa', '100.000 Pa'], a: 0 },
    { q: 'Wie verändert sich der Druck in 10 m Wassertiefe?', o: ['kaum', 'halbiert sich', 'verzehnfacht sich', 'steigt um ca. 1 atm'], a: 3 },
    { q: 'Was besagt das Archimedische Gesetz?', o: ['Druck = Kraft/Fläche', 'Widerstand steigt mit r⁴', 'Auftrieb = Gewichtskraft der verdrängten Flüssigkeit', 'actio = reactio'], a: 2 }
  ],
  oral: [],
  sources: 'Folien Biomechanik Hydrostatik/-dynamik (Goltzsch).'
});

PHYSIO.topic({
  id: 'bm-hydrodynamik',
  subject: 'physik-biomechanik', lpe: 3, section: 'Hydro-/Aerodynamik',
  title: 'Bewegte Flüssigkeiten: Transportvorgänge, Ruhemembranpotenzial, Strömung',
  focus: 'Diffusion, Osmose, aktiver Transport, Na⁺-K⁺-Pumpe, Ionenverteilung, Kontinuitätsgesetz, Hagen-Poiseuille, laminare und turbulente Strömung, Kontrollfragen Blutkreislauf.',
  body: `
## Passive Transportvorgänge („bergab“)
- **Diffusion:** spontane, gleichmäßige Verteilung von Teilchen (**Brown'sche Molekularbewegung**) entlang des **Konzentrationsgradienten**; nur über **kurze Strecken** effektiv (10 cm dauern ca. 53 Tage!) → **Fick'sches Gesetz**
- **Permeabilität** von Lipidmembranen: hoch für Wasser, O₂, CO₂ und lipidlösliche Stoffe; gering für hydrophile (Glukose) und geladene Teilchen (Na⁺, K⁺, Cl⁻)
- **erleichterte Diffusion** über **Carrier** (z. B. GLUT-Uniporter für Glukose)
- **Osmose:** Lösungsmittel (Wasser) wandert durch eine semipermeable Membran von der **schwächeren zur stärkeren Lösung**; Durchlass über **Aquaporine**. Erythrozyt: **hyperton** → schrumpft · **isoton** → normal · **hypoton** → schwillt/platzt

## Aktiver Transport („bergauf“)
Energieabhängig (ATP) **gegen** das Konzentrations- bzw. elektrochemische Gefälle.
- **primär aktiv:** **Na⁺-K⁺-ATPase** – **3 Na⁺ hinaus, 2 K⁺ hinein**, hält die intrazelluläre Na⁺-Konzentration niedrig (elektrogen)
- **sekundär aktiv:** Symport von **Glukose mit Na⁺** (Dünndarmmukosa)

## Ruhemembranpotenzial
| Ion (mmol/l) | Na⁺ | K⁺ | Cl⁻ | A⁻ |
|---|---|---|---|---|
| innen | 18 | 135 | 7 | > 400 |
| außen | 145 | 3 | 120 | 0 |
| Leitfähigkeit | sehr gering | **sehr hoch** | gering | keine Kanäle |
→ Kaliumdiffusion (ca. **90 %**) und elektrogene Pumpe (ca. 10 %) erzeugen ein **RMP von ca. −70 mV** (je nach Zelltyp −50 bis −100 mV).

## Strömung
- Blutkreislauf = **konvektives** Transportsystem (Mitführen von Materie durch strömendes Fluid)
- **Stromstärke I = ΔV/Δt = v · Q** → **Kontinuitätsgesetz:** kleinerer Querschnitt → **höhere Strömungsgeschwindigkeit**
- **Hagen-Poiseuille:** Strömungswiderstand **R = 8 · η · l / (π · r⁴)** – Radius halbieren → Widerstand **16-fach**; kleine Arterien und **Arteriolen** regulieren so die Organdurchblutung
| | laminar | turbulent |
|---|---|---|
| Profil | parabelförmig, geordnet, innen am schnellsten | abgeflacht, verwirbelt |
| Bedeutung | **physiologisch** im Gefäßsystem | **höherer Widerstand**, Problem bei Atherosklerose |

## Kontrollfragen (mit eigenen Antworten)
1. Kleinster Gefäßdurchmesser? **Kapillaren**, ca. 0,009 mm (≈ 5–10 µm).
2. Abfall der Strömungsgeschwindigkeit im Kapillargebiet? **fast 99 %** (riesiger Gesamtquerschnitt → Zeit für Stoffaustausch).
3. Warum sinkt der mittlere Blutdruck kontinuierlich? **Reibung/Widerstände** durch lange Strecken und Verzweigungen; Venen nutzen Muskelpumpe und Klappen.
4. Warum haben kleine Arterien/Arteriolen den größten Anteil am peripheren Widerstand? Kleiner Radius (r⁴!) bei hoher Geschwindigkeit – dort wird das Blut am stärksten „gebremst“.
`,
  cards: [
    ['Was ist Diffusion?', 'Spontane gleichmäßige Verteilung von Teilchen entlang des Konzentrationsgradienten (Brown\'sche Molekularbewegung)'],
    ['Warum funktioniert Diffusion nur über kurze Strecken?', 'Sie ist sehr langsam – 10 cm dauern ca. 53 Tage'],
    ['Was ist Osmose?', 'Wanderung des Lösungsmittels durch eine semipermeable Membran von der schwächeren zur stärkeren Lösung (Aquaporine)'],
    ['Erythrozyt in hypertoner, isotoner, hypotoner Lösung?', 'Hyperton: schrumpft; isoton: unverändert; hypoton: schwillt an/platzt'],
    ['Primär vs. sekundär aktiver Transport?', 'Primär: direkt ATP (Na⁺-K⁺-ATPase). Sekundär: nutzt Na⁺-Gradienten (Glukose-Na⁺-Symport)'],
    ['Arbeitsweise der Na⁺-K⁺-Pumpe?', '3 Na⁺ hinaus, 2 K⁺ hinein unter ATP-Verbrauch'],
    ['Wie entsteht das Ruhemembranpotenzial und wie hoch ist es?', 'Hauptsächlich K⁺-Diffusion (90 %) plus elektrogene Pumpe (10 %); ca. −70 mV'],
    ['Kontinuitätsgesetz?', 'I = v · Q – kleinerer Querschnitt → höhere Strömungsgeschwindigkeit'],
    ['Aussage des Hagen-Poiseuille-Gesetzes?', 'Widerstand ∝ 1/r⁴ – halber Radius → 16-facher Widerstand'],
    ['Laminare vs. turbulente Strömung?', 'Laminar: geordnet, parabelförmig, physiologisch. Turbulent: verwirbelt, höherer Widerstand (Atherosklerose)'],
    ['Wo sinkt die Strömungsgeschwindigkeit am stärksten und warum?', 'In den Kapillaren (fast 99 %) wegen des riesigen Gesamtquerschnitts – Zeit für Stoffaustausch']
  ],
  quiz: [
    { q: 'Wie viele Na⁺-Ionen transportiert die Na⁺-K⁺-Pumpe pro Zyklus nach außen?', o: ['1', '2', '3', '4'], a: 2 },
    { q: 'Halbiert man den Gefäßradius, steigt der Widerstand um das …', o: ['16-Fache', '2-Fache', '4-Fache', '8-Fache'], a: 0 },
    { q: 'Welches Ion bestimmt das Ruhemembranpotenzial hauptsächlich?', o: ['Na⁺', 'Cl⁻', 'Ca²⁺', 'K⁺'], a: 3 },
    { q: 'Welche Strömung ist im gesunden Gefäß physiologisch?', o: ['turbulent', 'laminar', 'pulsierend-turbulent', 'keine'], a: 1 },
    { q: 'Was passiert mit einem Erythrozyten in hypotoner Lösung?', o: ['er schrumpft', 'nichts', 'er schwillt an und kann platzen', 'er teilt sich'], a: 2 }
  ],
  oral: [],
  sources: 'Folien Biomechanik Hydrostatik/-dynamik (Goltzsch); eigene Antworten zu den Kontrollfragen.'
});
