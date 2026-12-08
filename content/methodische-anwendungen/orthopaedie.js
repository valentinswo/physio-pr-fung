/* Methodische Anwendung – Orthopädie
   Grundlage: Unterricht PT-Orthopädie (MBFS): Befund in der Orthopädie, Leitsymptome, statische Syndrome und Haltungsabweichungen (Gruppenpuzzle),
   Mitschrift FG3-Vorbereitung (Coxarthrose, HTEP, Schulter). Inhalte paraphrasiert. */

PHYSIO.topic({
  id: 'ma-ortho-befund',
  subject: 'methodische-anwendungen', lpe: 2, section: 'Befund',
  title: 'Befund in der Orthopädie: ICF-Anamnese, Inspektion, Funktionsuntersuchung, Strukturdifferenzierung',
  focus: 'Ablauf des orthopädischen Befundes als dynamischer Prozess, ICF-strukturierte Anamnese, Red und Yellow Flags, kontraktile vs. nichtkontraktile Strukturen (aktive/passive Bewegung, Widerstandstests), Provokation von Gelenkfläche, Kapsel, Band, Gleitlager, Nerv.',
  body: `
## Befund als dynamischer Prozess
**1. Untersuchen** (Befund) → **2. Defizite erkennen** (Befundauswertung) → **3. Beurteilen** (Behandlungswahl) → **4. Wiederbefund** (Pre-/Post-Test)

## Aufbau
1. **Allgemeine Daten**: Name, Alter, Verordnungsdiagnose, Art/Zeitpunkt der Therapie
2. **Jetzige Erkrankung**: ärztliche Befunde, OP (Zeitpunkt, Methode), **Belastbarkeit/Bewegungsverbote**, Vorerkrankungen, Medikamente
3. **Anamnese nach ICF**
   - **Aktivität**: Bei welchen Alltagsaktivitäten treten Beschwerden auf? Was geht nicht mehr? Kompensationen?
   - **Funktion**: Bewegungseinschränkungen? Was provoziert/lindert?
   - **Struktur**: Schmerz – wo, wann, wie, seit wann? (Bodychart, VAS/NRS, Fragebögen)
   - **Partizipation**: Beruf, Hobby, soziales Leben
   - **Kontextfaktoren**: Wohnung, Familie, Einstellung
4. **Inspektion**: Haltung/Statik in Sitz und Stand, Konstitution, Bewegungsübergänge (ADL), **Ganganalyse**, Haut/Narben/Schwellung
5. **Palpation**: Temperatur, Schwellung, Tonus, Triggerpunkte, Verschieblichkeit von Haut und Faszien
6. **Neurologische Untersuchung** (bei Verdacht): Sensibilität, Kennmuskeln, Reflexe (neurofunktional), **Neurodynamik** (z. B. SLR, ULNT)
7. **Bewegungsuntersuchung**: aktiv (ASTE angeben), passiv mit **Endgefühl**, translatorische **Gelenkspieltests**
8. **Muskulatur**: isolierte Kraft im Seitenvergleich (intramuskulär), Zusammenspiel der Synergisten (intermuskulär), **Muskellänge**
9. **Messungen**: anatomische/funktionelle Beinlänge, Umfänge
10. **Zusatz-/Funktionstests**
11. **Auswertung**: ICF-Befundsynopse, Hauptproblem, **SMARTe Ziele**, Maßnahmen, Dokumentation der Ergebnisse

## Red Flags und Yellow Flags
| **Red Flags** = Hinweise auf ernste Pathologie (Kontraindikation, Arzt!) | **Yellow Flags** = psychosoziale Risikofaktoren für Chronifizierung |
|---|---|
| Fieber, ungewollter Gewichtsverlust, Tumoranamnese | Angst vor den Folgen, Zukunftsangst |
| progredienter, nicht mechanisch erklärbarer Schmerz | Unzufriedenheit am Arbeitsplatz |
| starker Nachtschmerz | übermäßig fürsorglicher Partner |
| ausgedehnte neurologische Ausfälle (z. B. Reithosenanästhesie, Blasen-/Mastdarmstörung) | Depressivität, Unruhe |
| thorakaler Schmerz ohne mechanische Ursache | **Bewegungsangst** (Fear-Avoidance) |
| | passive Bewältigungsstrategien („Doctor-Hopping“) |

## Differenzierung schmerzhafter Strukturen
**kontraktil**: Muskel, Sehne, Insertion · **nichtkontraktil**: Gelenk, Kapsel, Bänder, Disci/Menisci, Bursen, Sehnenscheiden, Knochen, Nerven
- Schmerz **aktiv und passiv in dieselbe Richtung** → eher **nichtkontraktile** Struktur (Kapsel/Gelenk)
- Schmerz **aktiv, aber nicht passiv in dieselbe Richtung** (evtl. passiv in die Gegenrichtung = Dehnung) → eher **kontraktile** Struktur
- **Widerstandstest** (isometrisch, Gelenk in Mittelstellung) provoziert kontraktile Strukturen; Selektion aus einer Synergie über eine andere Funktion im selben Gelenk, das Nachbargelenk (zweigelenkige Muskeln) oder reziproke Hemmung

**Provokation nichtkontraktiler Strukturen**
| Struktur | adäquater Reiz | Beispiel |
|---|---|---|
| Gelenkfläche (subchondral) | **Kompression** senkrecht zur Behandlungsebene | Kompression Hüftgelenk, Fersenfalltest |
| Kapsel | **Traktion** (Stufe II–III, bis ca. 40 s) | Traktion Glenohumeralgelenk |
| Band | **Dehnung**/Gapping (bis ca. 30 s), Palpation | Valgusstress Lig. collaterale mediale |
| Schleimbeutel | Druck/Kompression | Humerus gegen Bursa subacromialis |
| Sehnenscheide | Zug/passive Dehnung | **Finkelstein** (M. de Quervain) |
| Meniskus | Druck + Zug | McMurray |
| Nerv | maximale Verlängerung | SLR, ULNT 1, Hoffmann-Tinel (N. medianus) |
`,
  cards: [
    ['Welche vier Schritte hat der Befund als dynamischer Prozess?', 'Untersuchen (Befund) → Defizite erkennen (Auswertung) → Beurteilen (Behandlungswahl) → Wiederbefund (Pre-/Post-Test).'],
    ['Wonach ist die Anamnese im orthopädischen Befund gegliedert?', 'Nach ICF: Aktivität, Funktion, Struktur, Partizipation, Kontextfaktoren.'],
    ['Was gehört zur Inspektion?', 'Haltung/Statik in Sitz und Stand, Konstitution, Bewegungsübergänge (ADL), Ganganalyse, Haut/Narben/Schwellung.'],
    ['Nenne Red Flags.', 'Fieber, ungewollter Gewichtsverlust, Tumoranamnese, progredienter nicht mechanischer Schmerz, starker Nachtschmerz, ausgedehnte neurologische Ausfälle, thorakaler Schmerz ohne mechanische Ursache.'],
    ['Nenne Yellow Flags.', 'Angst/Zukunftsangst, Unzufriedenheit am Arbeitsplatz, überfürsorglicher Partner, Depressivität, Bewegungsangst, passive Bewältigungsstrategien.'],
    ['Was bedeuten Red bzw. Yellow Flags für die Therapie?', 'Red Flags: Kontraindikation – ärztliche Abklärung. Yellow Flags: psychosoziale Risikofaktoren für Chronifizierung – aktiv angehen (Edukation, aktive Strategien).'],
    ['Welche Strukturen sind kontraktil?', 'Muskel, Sehne, Insertion.'],
    ['Schmerz aktiv und passiv in dieselbe Richtung – welche Struktur ist wahrscheinlich?', 'Eine nichtkontraktile Struktur (z. B. Kapsel, Gelenk).'],
    ['Schmerz aktiv, aber nicht passiv in dieselbe Richtung – welche Struktur?', 'Eine kontraktile Struktur (Muskel/Sehne); passiv kann die Dehnung in die Gegenrichtung schmerzen.'],
    ['Wie führt man einen Widerstandstest durch?', 'Isometrisch, Gelenk in Mittelstellung (oder Muskel auf Vorspannung), maximale Kraft.'],
    ['Wie provoziert man eine Gelenkfläche?', 'Durch Kompression senkrecht zur Behandlungsebene (z. B. Fersenfalltest, Kompression Hüftgelenk).'],
    ['Wie provoziert man die Kapsel?', 'Durch Traktion Stufe II–III, bis ca. 40 s gehalten.'],
    ['Wie provoziert man ein Band?', 'Durch Dehnung (Gapping) bis ca. 30 s und Schmerzpalpation.'],
    ['Was prüft der Finkelstein-Test?', 'Eine Tendovaginitis de Quervain (Sehnenscheide des 1. Strecksehnenfachs).'],
    ['Was ist das Hoffmann-Tinel-Zeichen?', 'Beklopfen des Nervs (z. B. N. medianus am Karpaltunnel) löst Kribbeln im Versorgungsgebiet aus.'],
    ['Welcher Nerv dominiert beim ULNT 1?', 'Der N. medianus (Hauptkomponente Schulterabduktion).']
  ],
  quiz: [
    { q: 'Schmerz bei aktiver und passiver Flexion in dieselbe Richtung spricht am ehesten für …', o: ['eine Sehnenreizung', 'einen Muskelfaserriss', 'eine Parese', 'eine nichtkontraktile Struktur'], a: 3 },
    { q: 'Welcher Reiz provoziert die Gelenkkapsel?', o: ['Traktion', 'Kompression', 'Widerstand', 'Kälte'], a: 0 },
    { q: 'Was ist eine Yellow Flag?', o: ['Nachtschmerz', 'Bewegungsangst', 'Fieber', 'Gewichtsverlust'], a: 1 },
    { q: 'Was ist eine Red Flag?', o: ['Unzufriedenheit am Arbeitsplatz', 'fürsorglicher Partner', 'Reithosenanästhesie', 'Doctor-Hopping'], a: 2 },
    { q: 'Wie wird ein Widerstandstest durchgeführt?', o: ['dynamisch exzentrisch', 'passiv endgradig', 'mit Traktion', 'isometrisch in Mittelstellung'], a: 3 },
    { q: 'Welcher Test prüft eine Sehnenscheide?', o: ['Finkelstein', 'Lachman', 'SLR', 'Fersenfalltest'], a: 0 }
  ],
  oral: [
    { q: 'Erläutern Sie den Aufbau eines orthopädischen Befundes!', a: `- Daten, ärztliche Vorgaben, Vorerkrankungen/Medikamente
- Anamnese nach ICF (Aktivität, Funktion, Struktur/Schmerz, Partizipation, Kontext), Flags
- Inspektion (Statik, Konstitution, ADL, Gang), Palpation, Neurologie/Neurodynamik
- aktiv/passiv mit Endgefühl, Gelenkspiel, Muskelkraft/-länge, Messungen, Spezialtests
- ICF-Synopse → Hauptproblem → SMART-Ziele → Maßnahmen → Wiederbefund` },
    { q: 'Wie differenzieren Sie kontraktile und nichtkontraktile Strukturen als Schmerzursache?', a: `- aktiv + passiv gleiche Richtung schmerzhaft → nichtkontraktil
- aktiv schmerzhaft, passiv nicht (passiv Gegenrichtung evtl.) → kontraktil
- Widerstandstest isometrisch in Mittelstellung; Selektion über Nachbargelenk, andere Funktion, reziproke Hemmung
- Provokation: Kompression (Gelenkfläche), Traktion (Kapsel), Gapping (Band), Druck (Bursa), Dehnung (Sehnenscheide), Neurodynamik (Nerv)` }
  ],
  sources: 'Unterricht PT-Orthopädie „Einführung und Befund“ (MBFS); Lehrbuch Physiotherapie in der Orthopädie (Hüter-Becker).'
});

PHYSIO.topic({
  id: 'ma-ortho-leitsymptome',
  subject: 'methodische-anwendungen', lpe: 2, section: 'Leitsymptome',
  title: 'Leitsymptome Schmerz, Hypomobilität, Hypermobilität, verändertes Bewegungsverhalten',
  focus: 'Schmerzdefinition und -einteilung (Waddell), periphere und zentrale Sensibilisierung, Schmerzdimensionen, Schmerzhemmung (Gate Control, supraspinal), Behandlung auf Struktur-, Aktivitäts- und Partizipationsebene; Ursachen und Behandlung der Hypomobilität; Hypermobilität vs. Instabilität.',
  body: `
## Leitsymptom Schmerz
- **Definition**: unangenehmes Sinnes- und Gefühlserlebnis, verknüpft mit aktueller oder potenzieller Gewebeschädigung oder in deren Begriffen beschrieben
- **Funktionen**: Schutz vor Gewebeschaden und Überlastung, „Wegweiser“ für die Belastbarkeit in der Wundheilung
- **Zeitliche Einteilung (Waddell)**: **akut < 6 Wochen**, **subakut 6–12 Wochen**, **chronisch > 3 Monate**
- **akuter Schmerz**: nützlich, meist Gewebeschädigung als Ursache
- **chronischer Schmerz**: eigenständige Erkrankung, Warnfunktion verloren
  - **periphere Sensibilisierung**: dauernde Reize erschöpfen die Hemmsysteme, „schlafende“ Nozizeptoren werden aktiv, Schwelle sinkt → **primäre Hyperalgesie**
  - **zentrale Sensibilisierung**: Rückenmark und Gehirn „lernen“ Schmerz → **Schmerzgedächtnis**; harmlose Reize werden als Schmerz erlebt
  - Psyche (limbisches System) beeinflusst die Chronifizierung
- **Dimensionen**: sensorisch-diskriminativ (Ort, Intensität, Qualität, Zeit) · affektiv-kognitiv (Gedanken, Angst, Wut, Hilflosigkeit, Erfahrungen) · vegetativ (Puls ↑, Schwitzen, Atemfrequenz ↑) · psychomotorisch (Schonhaltung, Schutzspannung, Vermeidung)
- **Messung**: **VAS**, **NRS** (0–10), **VRS** (Adjektive), Schmerzfragebögen, Bodychart
- **nozizeptiver Schmerz**: belastungs-/bewegungsabhängig (on/off), gut lokalisierbar, adäquat, nachvollziehbarer Auslöser

**Schmerzhemmung**
- **segmental – Gate Control**: mechanische Reize über schnelle Afferenzen hemmen die langsamen Schmerzafferenzen im Hinterhorn
- **supraspinal**: körpereigene Opioide (Endorphine, Enkephaline) über absteigende Bahnen
- Durchblutungsförderung beschleunigt den Abtransport von Entzündungsmediatoren
- **bei chronischem Schmerz** wirken die Hemmsysteme kaum; reine Hands-on-Therapie fördert **passives Coping** → **aktive Strategien**, Edukation, dosierte Belastung, multimodale Schmerzprogramme

**Behandlungsebenen**
- **Struktur**: phasengerecht (Entzündung: Schonung, Schmerz als Grenze, Matrixbelastung; Proliferation: dosierte Reize für Faserorganisation; Remodellierung: qualitativer Umbau), Entlastungslagerung (Stufenbett, Schienen, Schlingentisch, Bewegungsbad), **Traktion Stufe I–II** intermittierend zur Entlastung, **Kompression** intermittierend zur Knorpelernährung, TENS/Ultraschall, Kälte/Wärme, Massage, **Triggerpunktbehandlung** (Kompression, lokale Längsdehnung), **Querfriktion** (2–3 min Durchblutung, 15–20 min Reaktivierung der Heilung), **Sympathikusdämpfung** über die BWS (C8–Th2 Kopf/Hals, Th3–Th7 Arme, Th10–L2 Beine)
- **Aktivität**: Wahrnehmung, rückengerechtes Verhalten, Entspannung, Dehnung, Koordination, Kraft, Allgemeintraining
- **Partizipation**: aktive Coping-Strategien, Belastbarkeit steigern, freudebetontes Üben (Gruppe), multimodale Programme

**Turnover-Zeiten**: Kollagen III (erstes Reparaturgewebe) ca. 16 Tage · Kollagen II (Bandscheibe) ca. 150 Tage · Kollagen I (Sehne, Band, Kapsel) **300–500 Tage**
→ Ruhigstellung führt zu chaotischer Vernarbung mit geringer Belastbarkeit; funktionelle Belastung zu linearer, belastbarer Narbe

## Leitsymptom Hypomobilität
**Ursachen**: Ruhigstellung (Gips, Orthese), OP, reflektorische Schonung bei Schmerz, fehlende Ergonomie, Konstitution
**Strukturspezifisch** (8 Gruppen):
1. **Gelenkknorpel** (Degeneration, Krepitation)
2. **Kapsel** (**Kapselmuster** durch pathologische Crosslinks, verklebte Recessi)
3. **Weichteilschichten** (z. B. skapulothorakales Gleitlager)
4. Muskel – **reflektorische Verkürzung** (neurophysiologisch, keine Strukturänderung)
5. Muskel – **reversible strukturelle Verkürzung** (nach ca. 4 Wochen wasserlösliche, nach > 6 Wochen wasserunlösliche Crosslinks)
6. Muskel – **irreversible Verkürzung** (Kontraktur: kontraktiles Gewebe in Bindegewebe umgebaut)
7. **Neuralstrukturen** (intra-/extraneurale Gleitfähigkeit ↓)
8. **Paresen** (aktiv nicht möglich, passiv evtl. vergrößert)

**Behandlung**
- Gelenk: **Traktion Stufe III** (90° zur Behandlungsebene, intermittierend oder 10 s gehalten, submaximal vorpositioniert), **Gleitmobilisation** parallel zur Behandlungsebene nach **Konvex-Konkav-Regel**, **widerlagernde Mobilisation**, Kompression für den Knorpel
- Weichteile: Weichteiltechniken, **Narbenmassage** (täglich auch selbst)
- Nerv: neurale Mobilisation (Slider/Tensioner), z. B. ULNT 1
- Muskel reflektorisch: **postisometrische Relaxation**, reziproke Hemmung, Längs-/Querdehnung, Funktionsmassage
- Muskel strukturell: Dauerdehnung, Dehnlagerung, tiefe Querdehnung; irreversibel → evtl. OP, Quengelschiene

## Leitsymptom Hypermobilität
- vermehrte Beweglichkeit über die Norm, die **aktiv kontrolliert** werden kann; **Instabilität** = die vermehrte Beweglichkeit kann **nicht mehr kontrolliert** werden (z. B. Wegrutschen, Giving way)
- **3 stabilisierende Systeme** (Panjabi): **passiv** (Knochen, Bänder, Kapsel, Bandscheibe) · **aktiv** (Muskeln, Sehnen) · **neural/kontrollierend** (Rezeptoren, ZNS)
- Muskulatur funktionell: **lokale Stabilisatoren** (tief, eingelenkig, tonisch, segmental, z. B. M. transversus abdominis, Mm. multifidi) vs. **globale Mobilisatoren** (oberflächlich, mehrgelenkig, Kraft und Bewegung, z. B. M. rectus abdominis)
- Therapie: Stabilisation, Koordination, Wahrnehmung, kein endgradiges Dehnen

## Verändertes Bewegungsverhalten
abhängig von Leistungsfähigkeit, Bewegungsbereitschaft, Trainingszustand; beeinflusst durch Biomechanik (**Hinkmechanismen**), Konstitution (Längen, Breiten, Tiefen) und Erleben (**Angst-Vermeidung**) → motorisches Lernen, ökonomisches Alltagsverhalten
`,
  cards: [
    ['Definition Schmerz?', 'Unangenehmes Sinnes- und Gefühlserlebnis, das mit aktueller oder potenzieller Gewebeschädigung verknüpft ist oder in deren Begriffen beschrieben wird.'],
    ['Zeitliche Einteilung von Schmerz nach Waddell?', 'Akut < 6 Wochen, subakut 6–12 Wochen, chronisch > 3 Monate.'],
    ['Was ist periphere Sensibilisierung?', 'Dauernde Schmerzreize erschöpfen die Hemmsysteme, schlafende Nozizeptoren werden aktiv, die Schwelle sinkt (primäre Hyperalgesie).'],
    ['Was ist zentrale Sensibilisierung?', 'Rückenmark und Gehirn „lernen“ Schmerz (Schmerzgedächtnis) – auch harmlose Reize werden als Schmerz erlebt.'],
    ['Nenne die Dimensionen der Schmerzwahrnehmung.', 'Sensorisch-diskriminativ, affektiv-kognitiv, vegetativ, psychomotorisch.'],
    ['Welche Skalen messen die Schmerzintensität?', 'VAS (visuelle Analogskala), NRS (0–10), VRS (verbale Ratingskala).'],
    ['Was ist das Gate-Control-Prinzip?', 'Mechanische Reize über schnell leitende Afferenzen hemmen im Hinterhorn die langsamen Schmerzafferenzen.'],
    ['Wie wirkt die supraspinale Schmerzhemmung?', 'Über körpereigene Opioide (Endorphine, Enkephaline) und absteigende Hemmbahnen.'],
    ['Warum sollten chronische Schmerzpatienten nicht nur hands-on behandelt werden?', 'Passive Maßnahmen fördern passives Coping; aktive Strategien aktivieren das Endorphinsystem und das Vertrauen in Bewegung.'],
    ['Turnover-Zeiten von Kollagen I, II, III?', 'Kollagen III ca. 16 Tage, Kollagen II ca. 150 Tage, Kollagen I 300–500 Tage.'],
    ['Wie lange und wie wird eine Querfriktion durchgeführt?', 'Quer zur Struktur mit Tiefenkontakt ohne Hautrutschen; 2–3 min für Durchblutung, 15–20 min zur Reaktivierung der Heilung bei chronischen Schäden.'],
    ['Welche BWS-Segmente beeinflussen sympathisch Kopf/Hals, Arme, Beine?', 'C8–Th2 Kopf/Hals, Th3–Th7(9) Arme, Th10–L2 Beine.'],
    ['Nenne die 8 strukturspezifischen Ursachen der Hypomobilität.', 'Gelenkknorpel, Kapsel, Weichteilschichten, reflektorische, reversible und irreversible Muskelverkürzung, Neuralstrukturen, Paresen.'],
    ['Ab wann bilden sich bei Immobilisation wasserunlösliche Crosslinks im Muskel?', 'Nach mehr als 6 Wochen (wasserlösliche bereits nach ca. 4 Wochen).'],
    ['Parameter einer Traktion zur Kapseldehnung?', 'Stufe III, 90° zur Behandlungsebene, intermittierend oder 10 s gehalten, submaximal vorpositioniert.'],
    ['Wie wird eine Gleitmobilisation durchgeführt?', 'Parallel zur Behandlungsebene, Richtung nach der Konvex-Konkav-Regel, submaximal vorpositioniert.'],
    ['Wie behandelt man eine reflektorische Muskelverkürzung?', 'Postisometrische Relaxation, reziproke Hemmung, Längs-/Querdehnung, Funktionsmassage.'],
    ['Wie führt man eine Narbenmassage durch?', 'Haut neben der Narbe flächig mit den Fingerkuppen anhaken und mit Tiefenkontakt Richtung Narbe verschieben; täglich auch selbst.'],
    ['Unterschied Hypermobilität und Instabilität?', 'Hypermobilität: vermehrte Beweglichkeit, aktiv kontrollierbar. Instabilität: vermehrte Beweglichkeit, die nicht mehr kontrolliert werden kann.'],
    ['Welche drei Systeme stabilisieren ein Gelenk?', 'Passives System (Knochen, Bänder, Kapsel), aktives System (Muskeln, Sehnen), neurales Kontrollsystem.'],
    ['Unterschied lokale Stabilisatoren und globale Mobilisatoren?', 'Lokal: tief, eingelenkig, tonisch, segmentale Kontrolle (Transversus, Multifidi). Global: oberflächlich, mehrgelenkig, Kraft/Bewegung (Rectus abdominis).']
  ],
  quiz: [
    { q: 'Ab wann gilt ein Schmerz als chronisch?', o: ['nach 2 Wochen', 'nach mehr als 3 Monaten', 'nach 6 Wochen', 'nach 1 Jahr'], a: 1 },
    { q: 'Wie lange dauert der Turnover von Kollagen Typ I?', o: ['16 Tage', '50 Tage', '300–500 Tage', '150 Tage'], a: 2 },
    { q: 'Welche Maßnahme verbessert eine Kapselhypomobilität?', o: ['Traktion Stufe I', 'Kälte', 'TENS', 'Traktion Stufe III'], a: 3 },
    { q: 'Was ist eine Kontraktur?', o: ['irreversible Verkürzung durch Umbau in Bindegewebe', 'reflektorische Verkürzung', 'reversible Verkürzung', 'Parese'], a: 0 },
    { q: 'Welche Aussage zur chronischen Schmerztherapie stimmt?', o: ['nur passive Maßnahmen', 'aktive Coping-Strategien fördern', 'absolute Schonung', 'nur Medikamente'], a: 1 },
    { q: 'Welches Segment beeinflusst sympathisch die Beine?', o: ['C8–Th2', 'Th3–Th7', 'Th10–L2', 'S2–S4'], a: 2 },
    { q: 'Was unterscheidet Instabilität von Hypermobilität?', o: ['mehr Beweglichkeit', 'Schmerz', 'Alter', 'fehlende aktive Kontrolle'], a: 3 }
  ],
  oral: [
    { q: 'Erläutern Sie das Leitsymptom Schmerz: Einteilung, Chronifizierung und Behandlungsmöglichkeiten!', a: `- Def., Funktionen; akut < 6 Wo, subakut 6–12 Wo, chronisch > 3 Mo
- Chronifizierung: periphere (Schwelle ↓) und zentrale Sensibilisierung (Schmerzgedächtnis), Psyche/Yellow Flags
- Dimensionen: sensorisch, affektiv-kognitiv, vegetativ, psychomotorisch; Messung VAS/NRS/VRS
- Hemmung: Gate Control, supraspinal (Endorphine), Durchblutung
- Behandlung: Struktur (phasengerecht, Entlastung, Traktion I–II, TENS, Triggerpunkte, Querfriktion, Sympathikus BWS), Aktivität (Wahrnehmung, Kraft, Koordination), Partizipation (aktives Coping, multimodal)` },
    { q: 'Nennen Sie strukturspezifische Ursachen der Hypomobilität und ordnen Sie Behandlungstechniken zu!', a: `- Gelenk/Kapsel: Traktion III, Gleitmobilisation (Konvex-Konkav), widerlagernde Mobilisation, Kompression (Knorpel)
- Weichteile/Narben: WTT, Narbenmassage
- Nerv: neurale Mobilisation (ULNT, SLR)
- Muskel reflektorisch: PIR, reziproke Hemmung, Funktionsmassage
- Muskel strukturell: Dauerdehnung, Dehnlagerung, Querdehnung; irreversibel: OP/Quengel
- Paresen: Aktivierung` },
    { q: 'Erklären Sie den Unterschied zwischen Hypermobilität und Instabilität und die stabilisierenden Systeme!', a: `- Hypermobilität: vermehrt, aber kontrolliert; Instabilität: nicht kontrolliert
- passiv (Knochen, Bänder, Kapsel), aktiv (Muskeln), neural (Rezeptoren, ZNS)
- lokale Stabilisatoren vs. globale Mobilisatoren
- Therapie: Stabilisation, Koordination, Wahrnehmung` }
  ],
  sources: 'Unterricht PT-Orthopädie „Leitsymptome“ (MBFS); Hüter-Becker/Dölken, Physiotherapie in der Orthopädie.'
});

PHYSIO.topic({
  id: 'ma-ortho-haltung',
  subject: 'methodische-anwendungen', lpe: 2, section: 'Statische Syndrome',
  title: 'Haltung und statische Syndrome: Normalhaltung, Rundrücken, hohlrunder Rücken, Flachrücken, Wirbelsäulensyndrome',
  focus: 'Lotlinie der Referenzhaltung, Merkmale und Muskelbefund der Haltungsabweichungen (Gruppenpuzzle), Folgen am lumbosakralen Übergang (Spondylolisthese), PT-Ziele bei statischen Syndromen.',
  body: `
## Referenzhaltung (Normalhaltung)
- doppelte S-Form: Zervikallordose, Thorakalkyphose, Lumballordose (Scheitel ca. L3), Sakralkyphose – erhöht die axiale Belastbarkeit (Federung)
- **Lotlinie seitlich** (Kendall): Ohrläppchen – HWK-Körper – **Akromion** – LWK-Körper – knapp **hinter dem Hüftgelenk** (Trochanter major) – knapp **vor der Kniegelenkachse** – etwas **vor dem Außenknöchel**
- Becken neutral (SIAS und Symphyse etwa in einer Frontalebene), Beckenneigung ca. 15°
- Gleichgewicht mit minimaler Muskelarbeit; Hüfte (Lig. iliofemorale) und Knie passiv gesichert
- **Merke**: Ein Sichtbefund ist keine Diagnose – Verkürzung, Schwäche oder Schmerzursache müssen geprüft werden. Auch die ideale Haltung ermüdet bei Dauerhaltung.

## Haltungsabweichungen
| | **Rundrücken** | **Hohlrunder Rücken** | **Flachrücken** |
|---|---|---|---|
| BWS | **Kyphose ↑** | Kyphose ↑ (mittlere/obere BWS) | Kyphose ↓ |
| LWS | Lordose ↓ | **Lordose ↑** (Scheitel weiter kranial) | Lordose ↓ |
| Becken | Neigung **< 15°**, Hüfte in Extension, AR-Tendenz | Neigung **> 15°**, Hüfte in Flexion, IR-Tendenz | aufgerichtet |
| Kopf/HWS | Kopf vor dem Thorax, untere HWS-Lordose ↑, Kopfgelenke flach | wie Rundrücken | wenig Krümmung |
| verkürzt | Hamstrings, Hüft-AR, Bauchmuskeln, Pectorales, Halsstrecker | **Hüftflexoren** (Iliopsoas, Rectus femoris, TFL), LWS-Extensoren, Quadratus lumborum, Latissimus, Pectoralis major/minor, Scaleni, Schulter-IR, Trapezius descendens, Levator scapulae | – |
| abgeschwächt | LWS-Extensoren, ventrale Halsmuskeln | Bauchmuskeln (unten), Glutaeen, Interskapulärmuskeln, tiefe Halsflexoren | Rumpfmuskulatur allgemein |
| Besonderes | oft strukturell (M. Scheuermann, M. Bechterew, Osteoporose) → **kaum korrigierbar** | Schubbelastung im lumbosakralen Übergang | Wirbelsäule wenig federnd, oft hypermobil |

## Folgen am lumbosakralen Übergang
Die Sakrumbasis ist eine **schiefe Ebene** für L5. Bei verstärkter Lordose wird sie steiler → die **Hangabtriebskraft** nach ventral steigt → Druck auf die Facettengelenke L5/S1 (**Spondylarthrose**) bzw. bei Ermüdungsfraktur der Interartikularportion (**Spondylolyse**) Abrutschen des Wirbelkörpers nach ventral-kaudal (**Spondylolisthesis**).

## Statische Syndrome – Grundsätze
- entstehen durch Fehlhaltungen, Konstitution (Gewichte, Breiten) und unökonomisches Bewegungsverhalten; lange kompensiert, dann Überlastungsschmerz
- Teufelskreis: Fehlhaltung → Verkürzung/Abschwächung → veränderte Beweglichkeit → weitere Fehlbelastung; **hypomobile Regionen fördern hypermobile Nachbarregionen**
- Haltung ist auch Ausdruck der seelischen Verfassung (Körpersprache)
- Wirbelsäulensyndrome (LWS-, ISG-, BWS-, HWS-Syndrom): Schmerz aus Gelenken, Bändern, Muskeln, Wurzelscheide oder Dura; Ursache zunächst unklar
- Messungen: **Schober** (LWS), **Ott** (BWS), Finger-Boden-Abstand

**PT-Ziele und Maßnahmen**
- Beweglichkeit hypomobiler Abschnitte (MT, Automobilisation, neurale Mobilisation)
- symptomatischer Reizabbau (Druckinhibition, Querfriktion, Ultraschall, heiße Rolle) – plus Ursachenbehandlung
- **aktive Haltungskorrektur** in alltagsnahen Ausgangsstellungen (Schüler im Sitz am Tisch)
- Kraft und Ausdauer der korrigierenden Muskeln, aktive Zentrierung (z. B. Humeruskopf kaudalisieren)
- ökonomisches Bewegungsverhalten, Pausen mit dynamischen Übungen bei statischer Arbeit
- Motivation (v. a. beschwerdefreie Jugendliche), klare Vorgaben für Eigenübungen, regelmäßige Kontrolle, Eltern einbeziehen
`,
  cards: [
    ['Wie verläuft die Lotlinie der Referenzhaltung von der Seite?', 'Ohrläppchen – HWK-Körper – Akromion – LWK-Körper – knapp hinter dem Hüftgelenk – knapp vor der Kniegelenkachse – etwas vor dem Außenknöchel.'],
    ['Wie groß ist die normale Beckenneigung?', 'Ca. 15° nach ventral.'],
    ['Merkmale des Rundrückens?', 'BWS-Kyphose ↑, LWS-Lordose ↓, Beckenneigung < 15°, protrahierte Schultern, Kopf vor dem Thorax.'],
    ['Welche Erkrankungen führen zum strukturellen Rundrücken?', 'Morbus Scheuermann, Morbus Bechterew, Osteoporose.'],
    ['Merkmale des hohlrunden Rückens?', 'Lordosen und Kyphose verstärkt, Beckenneigung > 15°, Hüfte in Flexion/IR-Tendenz, Schultergürtel nach vorn-unten.'],
    ['Welche Muskeln sind beim hohlrunden Rücken typischerweise verkürzt?', 'Hüftflexoren, LWS-Extensoren, Quadratus lumborum, Latissimus, Pectorales, Scaleni, Schulter-Innenrotatoren, Trapezius descendens, Levator scapulae.'],
    ['Welche Muskeln sind beim Rundrücken typischerweise verkürzt?', 'Ischiokrurale Muskulatur, Hüftaußenrotatoren, Bauchmuskeln, Pectorales, Nackenstrecker.'],
    ['Warum fördert eine verstärkte LWS-Lordose eine Spondylolisthesis?', 'Die Sakrumbasis wird steiler, die Hangabtriebskraft auf L5 nach ventral steigt.'],
    ['Was ist eine Spondylolyse?', 'Eine Unterbrechung (Ermüdungsfraktur) der Interartikularportion des Wirbelbogens, meist L5.'],
    ['Was bedeutet „hypomobile Regionen fördern hypermobile Nachbarregionen“?', 'Steife Abschnitte geben Bewegung an benachbarte Segmente ab, die dadurch überbeweglich und überlastet werden.'],
    ['Welche Messungen prüfen die WS-Beweglichkeit?', 'Schober-Zeichen (LWS), Ott-Zeichen (BWS), Finger-Boden-Abstand.'],
    ['In welcher ASTE erlernen Schulkinder die Haltungskorrektur?', 'Im Sitz am Tisch – also in einer alltagsnahen Ausgangsstellung.'],
    ['Warum ist Motivation bei Jugendlichen mit Haltungsabweichung schwierig?', 'Sie haben meist keine Beschwerden – deshalb klare Übungsvorgaben, Kontrolle, Feedback und Eltern einbeziehen.']
  ],
  quiz: [
    { q: 'Wo verläuft die Lotlinie im Verhältnis zum Kniegelenk?', o: ['knapp davor', 'dahinter', 'genau durch die Patella', 'weit dahinter'], a: 0 },
    { q: 'Beckenneigung beim hohlrunden Rücken?', o: ['< 10°', '> 15°', 'genau 15°', '0°'], a: 1 },
    { q: 'Welche Muskelgruppe ist beim Hohlkreuz typischerweise verkürzt?', o: ['Bauchmuskeln', 'Glutaeen', 'Hüftflexoren', 'tiefe Halsflexoren'], a: 2 },
    { q: 'Welcher Haltungstyp ist meist kaum korrigierbar?', o: ['Normalhaltung', 'Haltungsschwäche', 'Flachrücken', 'struktureller Rundrücken'], a: 3 },
    { q: 'Was misst das Schober-Zeichen?', o: ['LWS-Beweglichkeit', 'BWS-Beweglichkeit', 'HWS-Rotation', 'Hüftflexion'], a: 0 }
  ],
  oral: [
    { q: 'Beschreiben Sie den Befund eines hohlrunden Rückens und leiten Sie Behandlungsziele ab!', a: `- Lordosen/Kyphose verstärkt, Becken > 15°, Hüfte Flex/IR, Schultergürtel vorn-unten, Kopf ventral
- verkürzt: Hüftflexoren, LWS-Extensoren, QL, Pectorales, Scaleni, Trapezius desc.
- abgeschwächt: untere Bauchmuskeln, Glutaeen, Interskapulärmuskeln, tiefe Halsflexoren
- Folgen: Hangabtrieb L5/S1, Facettenbelastung
- Ziele: Dehnung/Mobilisation, Kräftigung, aktive Haltungskorrektur im Alltag, Wahrnehmung, Eigenübungen` },
    { q: 'Erläutern Sie die Referenzhaltung und das Prinzip „Sichtbefund ≠ Diagnose“!', a: `- doppelte S-Form, Lotlinie Ohr – Akromion – hinter Hüfte – vor Knie – vor Außenknöchel
- minimale Muskelarbeit, passive Sicherung Hüfte/Knie
- Abweichungen sind Hypothesen – Verkürzung, Kraft und Schmerz müssen getestet werden` }
  ],
  sources: 'Unterricht PT-Orthopädie „Statische Syndrome und Haltungsabweichungen“ inkl. Gruppenpuzzle (MBFS); Hüter-Becker, Physiotherapie in der Orthopädie, Kap. 3.'
});

PHYSIO.topic({
  id: 'ma-ortho-coxarthrose-schulter',
  subject: 'methodische-anwendungen', lpe: 2, section: 'Krankheitsbilder',
  title: 'Coxarthrose (Schmerzentstehung, strukturelle Veränderungen) und Funktionsuntersuchung der Schulter',
  focus: 'Schwerpunkte der FG3-Vorbereitung: Coxarthrose – Pathomechanismus, Schmerzidentifikation, Schonhaltung, Kapselmuster, Hinken, PT; Funktionsuntersuchung des Glenohumeralgelenks.',
  body: `
## Coxarthrose
- **Missverhältnis zwischen Knorpelqualität und Beanspruchung**; entscheidend ist die Größe der tragenden Knorpelfläche
- Risiko ↑ bei angeborenen Fehlstellungen: **Hüftdysplasie**, **Coxa valga** (zu steiler Schenkelhals), Übergewicht, Überlastung
- das Hüftgelenk bildet mit **Knie und LWS** eine funktionelle Einheit – es kompensiert lange, ist es gestört, werden die Nachbargelenke schnell überlastet

**Schmerzentstehung (strukturelle Schmerzidentifikation)**
- **Knorpel hat keine Schmerzrezeptoren** – Schmerz entsteht, wenn der **subchondrale Knochen** Druck bekommt (Knorpelschicht zu dünn) → Entzündungsreaktion
- **Kapsel und Synovia** haben viele Nozizeptoren → Synovitis, Kapseldehnung → **diffuser, bewegungsabhängiger Schmerz**
- **Muskeln** reagieren mit Tonuserhöhung → weitere Bewegungseinschränkung
- **Ausstrahlung**: Leiste → ventraler/medialer Oberschenkel, Gesäß, bis ins **Knie** (Hüftkapsel und Knie werden u. a. aus **L3** versorgt)
- typisch: **Anlaufschmerz**, später Belastungs-, dann Ruhe-/Nachtschmerz

**Strukturelle Veränderungen und Schonhaltung** (ab Stadium 2)
- Gewicht auf die gesunde Seite; Hüfte zunehmend in **Flexion, Adduktion, Außenrotation** (Kapselentspannung)
- kompensatorische **Hyperlordose** der LWS, **Beckenschiefstand**, funktionelle Beinverkürzung, kompensatorische Skoliose
- verkürzte Standphase auf der betroffenen Seite, **Abduktorenatrophie** → **Trendelenburg-** und **Duchenne-Hinken**
- **Kapselmuster der Hüfte**: **IR > EXT > ABD** (> AR, FLEX gering)
- im akuten Schub: Haut gerötet/warm, Tonus ↑, Hyperalgesie

**Physiotherapie (konservativ)**
- Edukation (Belastungsdosierung, Gewicht, Gehstock auf der **Gegenseite**), Entlastung durch Traktion (Stufe I–II), **intermittierende Kompression/Bewegung** zur Knorpelernährung, Gleitmobilisation in IR/EXT, Dehnung der Flexoren/Adduktoren, Kräftigung der Abduktoren und Extensoren, Gangschule, Radfahren, Wassertherapie
- nach Endoprothese: siehe Gebote/Verbote nach HTEP (Chirurgie)

## Funktionsuntersuchung der Schulter (Art. humeri)
1. **Anamnese**: Schmerzort (Deltoideusregion = subakromial), Nachtschmerz (auf der Seite liegen), Überkopfarbeit, Trauma, Alter
2. **Inspektion**: Skapulastellung, Atrophie (Fossa supra-/infraspinata), Schwellung, Haltung (Protraktion, BWS-Kyphose)
3. **Palpation**: Tuberculum majus/minus, Sulcus bicipitalis, AC-Gelenk, Tonus (Trapezius, Levator)
4. **aktive Bewegungen**: Elevation (Flexion/Abduktion), AR/IR, Schürzengriff, Nackengriff; **skapulohumeraler Rhythmus** (ca. 2 : 1); **Painful Arc** 60–120° (subakromial) bzw. 160–180° (AC-Gelenk)
5. **passive Bewegungen** mit Endgefühl → **Kapselmuster: AR > ABD > IR**
6. **Widerstandstests** (isometrisch): ABD (Supraspinatus), AR (Infraspinatus/Teres minor), IR (Subscapularis), Flexion/Supination im Ellenbogen (Biceps)
7. **Spezialtests**: Impingement **Neer**, **Hawkins-Kennedy**; Supraspinatus **Jobe (Empty Can)**, **Drop-Arm**; Subscapularis **Lift-off/Belly-Press**; Infraspinatus **Außenrotations-Lag-Sign**; Biceps **Speed**, **Yergason**; AC-Gelenk **Cross-Body-Adduktion**; Instabilität **Apprehension**
8. **Gelenkspiel** (Traktion, Kaudal-/Dorsal-/Ventralgleiten), HWS- und BWS-Screening (Ausschluss Ausstrahlung)
`,
  cards: [
    ['Was ist die Ursache einer Coxarthrose?', 'Ein Missverhältnis zwischen Knorpelqualität und Beanspruchung – begünstigt durch Dysplasie, Coxa valga, Übergewicht, Überlastung.'],
    ['Warum tut Knorpel selbst nicht weh?', 'Er hat keine Nozizeptoren – Schmerz entsteht erst durch Druck auf den subchondralen Knochen sowie durch Synovitis/Kapseldehnung.'],
    ['Wohin strahlt Coxarthroseschmerz aus?', 'Leiste → ventraler/medialer Oberschenkel, Gesäß, bis ins Knie (gemeinsame Versorgung u. a. aus L3).'],
    ['Welche Schonhaltung nimmt die arthrotische Hüfte ein?', 'Flexion, Adduktion, Außenrotation – zur Entspannung der Kapsel.'],
    ['Kapselmuster der Hüfte?', 'Innenrotation > Extension > Abduktion.'],
    ['Welche Hinkmechanismen zeigen Coxarthrosepatienten?', 'Trendelenburg-Hinken (Becken sinkt zur Spielbeinseite) und Duchenne-Hinken (Oberkörper neigt zur Standbeinseite).'],
    ['Auf welcher Seite trägt der Coxarthrosepatient den Gehstock?', 'Auf der Gegenseite (gesunde Seite) – das entlastet die Abduktoren der betroffenen Hüfte.'],
    ['Welche Kompensationen zeigen sich an LWS und Becken bei Coxarthrose?', 'Hyperlordose, Beckenschiefstand, funktionelle Beinverkürzung, kompensatorische Skoliose.'],
    ['Kapselmuster der Schulter?', 'Außenrotation > Abduktion > Innenrotation.'],
    ['Was ist ein Painful Arc und was zeigt er an?', 'Schmerzhafter Bogen bei Abduktion zwischen 60° und 120° – subakromiale Problematik; 160–180° spricht für das AC-Gelenk.'],
    ['Welche Tests prüfen ein subakromiales Impingement?', 'Neer-Test und Hawkins-Kennedy-Test.'],
    ['Welche Tests prüfen den M. supraspinatus?', 'Jobe-Test (Empty Can), Drop-Arm-Test, Widerstand gegen Abduktion.'],
    ['Welche Tests prüfen den M. subscapularis?', 'Lift-off-Test und Belly-Press-Test, Widerstand gegen Innenrotation.'],
    ['Wie groß ist der skapulohumerale Rhythmus?', 'Ca. 2 : 1 (Glenohumeral : Skapulothorakal) bei der Elevation.']
  ],
  quiz: [
    { q: 'Wie lautet das Kapselmuster der Hüfte?', o: ['AR > ABD > IR', 'IR > EXT > ABD', 'FLEX > EXT > ADD', 'EXT > FLEX'], a: 1 },
    { q: 'Wie lautet das Kapselmuster der Schulter?', o: ['IR > AR > ABD', 'FLEX > EXT', 'AR > ABD > IR', 'ABD > IR > AR'], a: 2 },
    { q: 'Welche Schonhaltung zeigt die arthrotische Hüfte?', o: ['Extension/Abduktion/IR', 'Extension/Adduktion/AR', 'Neutral-Null', 'Flexion/Adduktion/AR'], a: 3 },
    { q: 'Welcher Test prüft den M. supraspinatus?', o: ['Jobe (Empty Can)', 'Lift-off', 'Speed', 'Apprehension'], a: 0 },
    { q: 'Warum kann Coxarthrose Knieschmerzen verursachen?', o: ['gemeinsame Innervation u. a. aus L3', 'Knorpelschaden im Knie', 'Meniskusriss', 'Bänderdehnung'], a: 0 }
  ],
  oral: [
    { q: 'Erläutern Sie die Schmerzentstehung und die strukturellen Veränderungen bei Coxarthrose!', a: `- Missverhältnis Knorpelqualität/Belastung; Risiko Dysplasie, Coxa valga
- Knorpel aneural → Schmerz über subchondralen Knochen, Synovitis, Kapsel, Muskeltonus
- Ausstrahlung Leiste/Oberschenkel/Gesäß/Knie (L3)
- Schonhaltung Flex/ADD/AR, Hyperlordose, Beckenschiefstand, Beinverkürzung
- Abduktorenatrophie → Trendelenburg/Duchenne; Kapselmuster IR > EXT > ABD` },
    { q: 'Demonstrieren Sie eine Funktionsuntersuchung des Schultergelenks!', a: `- Anamnese, Inspektion (Skapula, Atrophie), Palpation
- aktiv: Elevation, AR/IR, Schürzen-/Nackengriff, Painful Arc, skapulohumeraler Rhythmus
- passiv mit Endgefühl (Kapselmuster AR > ABD > IR)
- Widerstand: ABD, AR, IR, Biceps
- Spezialtests: Neer, Hawkins, Jobe, Lift-off, Lag-Sign, Speed, Apprehension
- Gelenkspiel, HWS-Screening` }
  ],
  sources: 'Mitschrift FG3-Vorbereitung (PT-Orthopädie); Unterricht PT-Orthopädie (MBFS); Hüter-Becker, Physiotherapie in der Orthopädie.'
});
