/* SKL Neurologie (Unterrichtsfolien) */

PHYSIO.topic({
  id: 'skl-ne-gbs',
  subject: 'spez-krankheitslehre', lpe: 3, section: 'Periphere Nerven / Neuromuskuläre Erkrankungen',
  title: 'Guillain-Barré-Syndrom (GBS)',
  focus: 'Molekulare Mimikry, Subtypen AIDP/AMAN/AMSAN, Notaufnahme-Diagnostik mit Liquorbefund, Verlauf und Fallbeispiel.',
  body: `
## Entstehung: molekulare Mimikry
:::flow Vom Infekt zur Nervenschädigung
Infektion :: Z. B. Campylobacter jejuni (Durchfall). Das Bakterium trägt Antigene, die körpereigenen Strukturen ähneln.
Antikörperbildung :: B-Zellen bilden mit Hilfe von T-Helferzellen Antikörper gegen das Bakterien-Antigen.
Kreuzreaktion :: Die Antikörper erkennen auch Ganglioside an Myelin und Axon der peripheren Nerven („Mimikry“).
Schädigung :: Demyelinisierung bzw. axonale Schädigung → aufsteigende schlaffe Lähmungen.
:::

## Klinische Subtypen
| | **AIDP** (akute entzündliche demyelinisierende PNP, **90 %**) | **AMAN** (akute motorisch axonale PNP, < 10 %) | **AMSAN** (akute motorisch-sensorische axonale PNP, < 1 %) |
|---|---|---|---|
| Nerven | motorisch, sensibel, autonom, Hirnnerven | motorisch | motorisch, sensibel |
| Klinik | progrediente Para-/Tetraparese, aufsteigende sensible Defizite, Hypo-/Areflexie, ± Hirnnerven; Remission über Monate | überwiegend motorisch, selten Hirnnerven (20 %), Reflexverlust (anfangs evtl. fehlend), kein Schmerz, keine sensiblen Defizite; schnelle Remission möglich | sensorische Defizite, Schmerzen; häufig schwerer Verlauf |
| Elektrophysiologie | verzögerte Nervenleitgeschwindigkeit, F-Wellen, Leitungsblocks | Leitungsverzögerung geringer, Leitungsblocks, Amplituden reduziert | Zeichen axonaler PNP, sensible Antworten stark reduziert/fehlend |
| Antikörper | häufig keine | GM1, GD1a | GM1, GD1a |

**Atypische Varianten:** **Miller-Fisher-Syndrom** (Ophthalmoplegie, Ataxie, Areflexie), Polyneuritis cranialis, pharyngeal-zervikal-brachiale, paraparetische, sensibel-ataktische Form, akute Dysautonomie.

## In der Notaufnahme
- **Anamnese:** 60–70 % nach einer **Infektion** (Atemwege 50 %, Magen-Darm 20 %): Campylobacter jejuni (20–30 %), Zytomegalievirus (5–15 %), EBV (2–10 %), Mycoplasma pneumoniae (1–5 %), Corona (?), seltener nach Impfung.
- **Befund:** akutes, **aufsteigendes** polyneuropathisches Syndrom, Hirnnervenbeteiligung (30–50 %), **autonome Störungen**.
- **Labor:** Antikörper, Mikrobiologie (Campylobacter), ggf. HIV, Borrelien (Differenzialdiagnose).
- **Liquor:** **zytoalbuminäre Dissoziation** – isoliert erhöhtes Eiweiß bei normaler Zellzahl (selten > 2500 mg/l). In **20 % anfangs noch normal!** Eiweißhöhe korreliert nicht mit der Schwere.

## Verlauf
:::flow Typischer Verlauf
Progression :: Zunahme der Lähmungen bis ca. Tag 14.
Plateauphase :: Bis etwa Tag 30.
Rückbildung :: Mit Therapie deutlich schneller (ca. 90–120 Tage), ohne Therapie bis etwa 1 Jahr.
Sonderform CIDP :: Chronische Form mit schubweisem bzw. fluktuierendem Verlauf.
:::

## Fallbeispiel (männlich, 44 Jahre)
- Notarzt nach **Synkope**; seit einer Woche **aufsteigende Beinschwäche**, distal betonte Gefühlsstörungen und Schmerzen, Kreislaufbeschwerden, Blasenschwäche, Herzrasen, leichte Atemnot.
- Vor 2–3 Wochen **Durchfall und leichtes Fieber**.
- Befund: distal und beinbetonte **schlaffe Paresen**, **Areflexie**, keine Pyramidenbahnzeichen, distal betonte sensible Störungen, beidseitige **Fazialisschwäche**, leichte Dysarthrie und Dysphagie.
- Verlauf: gute Rückbildung nach **6-monatiger Reha**, selbständig gehfähig, weiterhin Schmerztherapie.

> **Für die Physiotherapie (ergänzend):** In der Akutphase Atmung überwachen (Vitalkapazität!), Kontrakturprophylaxe, Lagerung, Thromboseprophylaxe, Kreislauf beachten (autonome Störungen). In der Rückbildung dosiert aufbauen – keine Überlastung der reinnervierenden Muskulatur.
`,
  cards: [
    ['Was ist molekulare Mimikry beim GBS?', 'Antikörper gegen Erreger-Antigene (z. B. Campylobacter jejuni) reagieren kreuz mit Gangliosiden der peripheren Nerven → Demyelinisierung/axonale Schädigung'],
    ['Häufigster GBS-Subtyp?', 'AIDP – akute entzündliche demyelinisierende Polyneuropathie (90 %)'],
    ['AIDP – Klinik?', 'Progrediente Para-/Tetraparese, aufsteigende sensible Defizite, Hypo-/Areflexie, ± Hirnnerven, autonome Störungen; Remission über Monate'],
    ['AMAN vs. AMSAN?', 'AMAN: rein motorisch axonal, kein Schmerz, schnelle Remission möglich (< 10 %). AMSAN: motorisch und sensibel axonal, Schmerzen, schwerer Verlauf (< 1 %); Antikörper GM1, GD1a'],
    ['Miller-Fisher-Syndrom?', 'Atypische GBS-Variante mit Ophthalmoplegie, Ataxie, Areflexie'],
    ['Vorausgehende Infektionen beim GBS?', '60–70 %: Atemwege 50 %, Magen-Darm 20 %; Campylobacter jejuni, CMV, EBV, Mycoplasma; selten nach Impfung'],
    ['Typischer Liquorbefund beim GBS?', 'Zytoalbuminäre Dissoziation: Eiweiß erhöht, Zellzahl normal; in 20 % anfangs normal; Eiweiß korreliert nicht mit Schwere'],
    ['Verlauf des GBS?', 'Progression bis ca. Tag 14, Plateau bis ca. Tag 30, Rückbildung mit Therapie ca. 3–4 Monate, ohne bis ca. 1 Jahr; chronische Form CIDP']
  ],
  quiz: [
    { q: 'Welcher Erreger ist klassisch mit dem GBS assoziiert?', o: ['Borrelia burgdorferi', 'Campylobacter jejuni', 'Staphylococcus aureus', 'Pseudomonas'], a: 1 },
    { q: 'Welcher GBS-Subtyp ist am häufigsten?', o: ['AIDP', 'AMAN', 'AMSAN', 'Miller-Fisher'], a: 0 },
    { q: 'Was beschreibt die zytoalbuminäre Dissoziation?', o: ['viele Zellen, normales Eiweiß', 'Blut im Liquor', 'erhöhtes Eiweiß bei normaler Zellzahl', 'erniedrigter Zucker'], a: 2 },
    { q: 'Wie breiten sich die Lähmungen beim GBS typischerweise aus?', o: ['absteigend vom Kopf', 'nur einseitig', 'nur an den Armen', 'aufsteigend von den Beinen'], a: 3 },
    { q: 'Welche Trias kennzeichnet das Miller-Fisher-Syndrom?', o: ['Ophthalmoplegie, Ataxie, Areflexie', 'Rigor, Tremor, Akinese', 'Fieber, Nackensteife, Kopfschmerz', 'Spastik, Hyperreflexie, Babinski'], a: 0 },
    { q: 'Was ist beim GBS-Patienten in der Akutphase besonders zu überwachen?', o: ['Blutzucker', 'Atmung und Kreislauf', 'Sehschärfe', 'Hautfarbe der Zehen allein'], a: 1 }
  ],
  oral: [
    { q: 'Ein 44-jähriger Patient hatte vor 3 Wochen Durchfall und entwickelt nun eine aufsteigende Beinschwäche mit Areflexie. Woran denken Sie und was ist wichtig?', a: 'Verdacht auf **Guillain-Barré-Syndrom** (postinfektiös, z. B. Campylobacter jejuni, molekulare Mimikry). Befunde: aufsteigende schlaffe Paresen, Areflexie, distal betonte Sensibilitätsstörungen, ggf. Hirnnerven (Fazialisparese, Schluckstörung), autonome Störungen (Synkope, Herzrasen, Blase). Diagnostik: Liquor mit zytoalbuminärer Dissoziation, Elektrophysiologie, Antikörper. Gefahr: Atemlähmung und Herzrhythmusstörungen → Überwachung. PT: Atemtherapie, Lagerung, Kontrakturprophylaxe, später dosierter Aufbau; Rückbildung über Monate.' }
  ],
  sources: 'Unterrichtsfolien SKL Neurologie; Deutsche Polyneuropathie Selbsthilfe e.V.; Abb. J. Berrouschot.'
});

PHYSIO.topic({
  id: 'skl-ne-myasthenie',
  subject: 'spez-krankheitslehre', lpe: 3, section: 'Periphere Nerven / Neuromuskuläre Erkrankungen',
  title: 'Myasthene Syndrome: Myasthenia gravis und Lambert-Eaton-Syndrom',
  focus: 'Störungen der neuromuskulären Übertragung an der motorischen Endplatte: prä- vs. postsynaptische Antikörper.',
  body: `
## Neuromuskuläre Impulsübertragung
Das Motoneuron setzt an der **motorischen Endplatte** Acetylcholin (ACh) frei. ACh bindet an die **Acetylcholin-Rezeptoren** der Muskelmembran → Muskelaktivierung. Die Ausschüttung wird präsynaptisch durch **spannungsgesteuerte Calcium-Kanäle** ausgelöst.

## Endplatten-Pathologie
- **Autoantikörper-vermittelte** Autoimmunerkrankungen der neuromuskulären Synapse
- **Komplement-vermittelte Schädigung** der Muskelendplatte: Antikörper (IgG) aktivieren die Komplementkaskade → Membranangriffskomplex → Zerstörung der Muskelmembran-Struktur

## Vergleich
| | **Lambert-Eaton-Syndrom** | **Myasthenia gravis** |
|---|---|---|
| Angriffsort | **präsynaptisch** | **postsynaptisch** |
| Antikörper gegen | spannungsgesteuerte **Calcium-Kanäle (P/Q-Typ)** | **Acetylcholin-Rezeptoren** oder andere Rezeptorproteine, z. B. muskelspezifische Kinase (**MuSK**) |
| Typisch (ergänzend) | proximale Beinschwäche, **Besserung** bei wiederholter Anstrengung, oft paraneoplastisch (kleinzelliges Bronchialkarzinom) | **belastungsabhängige Ermüdbarkeit**, Zunahme im Tagesverlauf, Ptosis und Doppelbilder |

> **Für die Physiotherapie (ergänzend):** Bei Myasthenia gravis Therapie in der Medikamenten-Wirkphase und eher morgens, viele Pausen, keine Ausbelastung; Warnzeichen einer myasthenen Krise: Schluck- und Atemstörung.
`,
  cards: [
    ['Myasthenia gravis – Antikörper und Angriffsort?', 'Postsynaptisch: gegen Acetylcholin-Rezeptoren oder andere Proteine wie MuSK'],
    ['Lambert-Eaton-Syndrom – Antikörper und Angriffsort?', 'Präsynaptisch: gegen spannungsgesteuerte Calcium-Kanäle vom P/Q-Typ'],
    ['Wie schädigen Antikörper die Endplatte bei Myasthenie?', 'Autoantikörper blockieren Rezeptoren und aktivieren das Komplement (Membranangriffskomplex) → Zerstörung der Muskelmembran'],
    ['Leitsymptom der Myasthenia gravis?', 'Belastungsabhängige Muskelschwäche, Zunahme im Tagesverlauf, Ptosis und Doppelbilder (ergänzend)']
  ],
  quiz: [
    { q: 'Wogegen richten sich die Antikörper bei Myasthenia gravis meist?', o: ['Calcium-Kanäle', 'Myelin', 'Acetylcholin-Rezeptoren', 'Natrium-Kanäle'], a: 2 },
    { q: 'Wo liegt die Störung beim Lambert-Eaton-Syndrom?', o: ['präsynaptisch', 'postsynaptisch', 'im Rückenmark', 'im Muskel selbst'], a: 0 },
    { q: 'Welches Protein ist neben dem ACh-Rezeptor ein Antikörperziel bei Myasthenie?', o: ['HLA-B27', 'CFTR', 'Dystrophin', 'MuSK'], a: 3 }
  ],
  oral: [],
  sources: 'Unterrichtsfolien SKL Neurologie.'
});

PHYSIO.topic({
  id: 'skl-ne-hoehenlokalisation',
  subject: 'spez-krankheitslehre', lpe: 3, section: 'Rückenmark',
  title: 'Motorische Ausfälle nach Höhe der Rückenmarksläsion (Kennmuskeln)',
  focus: 'Funktion, Kennmuskel und Segment von Zwerchfell bis Sphinkter ani.',
  body: `
| Funktion | Kennmuskel | Segment |
|---|---|---|
| Inspiration | Zwerchfell | **C3–C5** |
| Schulterabduktion, Ellenbogenflexion | M. deltoideus, M. biceps brachii, M. brachialis | **C5–C6** |
| Handgelenksstreckung | Mm. extensores carpi radiales longus und brevis | **C6–C7** |
| Ellenbogenstreckung | M. triceps brachii | **C6–C8** |
| Intrinsische Handmuskeln | Mm. interossei, Thenar | **C8–Th1** |
| Hüftadduktion | Mm. adductores longus und brevis | **L2–L3** |
| Kniestreckung | M. quadriceps femoris | **L3–L4** |
| Fußdorsalextension | M. tibialis anterior | **L4–L5** |
| Großzehenstreckung | M. extensor hallucis longus | **L5–S1** |
| Fußplantarflexion | Mm. gastrocnemius und soleus | **S1–S2** |
| Analschluss | M. sphincter ani externus | **S2–S4** |

> **Merke:** Eine Querschnittläsion **oberhalb C4** gefährdet die Zwerchfellatmung („C3, 4, 5 keeps the diaphragm alive“ – ergänzend).
`,
  cards: [
    ['Kennmuskel und Segment der Inspiration?', 'Zwerchfell, C3–C5'],
    ['Segment für Schulterabduktion/Ellenbogenflexion?', 'C5–C6 (Deltoideus, Biceps, Brachialis)'],
    ['Segment für Handgelenksstrecker?', 'C6–C7 (Extensores carpi radiales)'],
    ['Segment für M. triceps brachii?', 'C6–C8'],
    ['Segment für die intrinsischen Handmuskeln?', 'C8–Th1 (Interossei, Thenar)'],
    ['Segmente Hüftadduktoren / Kniestrecker?', 'L2–L3 / L3–L4 (Quadriceps)'],
    ['Segmente M. tibialis anterior / M. extensor hallucis longus?', 'L4–L5 / L5–S1'],
    ['Segmente Plantarflexoren / Sphinkter ani externus?', 'S1–S2 (Gastrocnemius, Soleus) / S2–S4']
  ],
  quiz: [
    { q: 'Aus welchen Segmenten wird das Zwerchfell versorgt?', o: ['C1–C2', 'C3–C5', 'C6–C8', 'Th1–Th4'], a: 1 },
    { q: 'Welcher Kennmuskel gehört zu L3–L4?', o: ['M. tibialis anterior', 'M. triceps surae', 'M. quadriceps femoris', 'Hüftadduktoren'], a: 2 },
    { q: 'Welches Segment ist der M. extensor hallucis longus?', o: ['L5–S1', 'L2–L3', 'S2–S4', 'C8–Th1'], a: 0 },
    { q: 'Welche Segmente versorgen den äußeren Analsphinkter?', o: ['L4–L5', 'Th12–L1', 'S1', 'S2–S4'], a: 3 }
  ],
  oral: [],
  sources: 'Unterrichtsfolien SKL Neurologie.'
});
