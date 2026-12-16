/* Spezielle Krankheitslehre – Innere Medizin: Angiologie.
 * Quelle: Unterrichtsfolien Angiologie (Fotos vom 16.12.), Lehrbuch Conradi (S. 80 ff.), AWMF-S3-Leitlinie PAVK 2024 / ESC-Guidelines 2024.
 * Ergänzungen aus Standardliteratur sind im Text als solche erkennbar („ergänzend“). */

PHYSIO.topic({
  id: 'skl-in-synkope',
  subject: 'spez-krankheitslehre', lpe: 1, section: 'Angiologie / Herz-Kreislauf',
  title: 'Synkopen (Kollaps, Ohnmacht, Blackout)',
  focus: 'Definition, Ursachen, Klinik, Diagnostik (Schellong-Test), Akuttherapie und Prophylaxe.',
  body: `
## Definition
Eine **Synkope** ist eine **vorübergehende zerebrale Minderdurchblutung**, meist durch eine **Regulationsstörung im Herz-Kreislauf-System**. Sie führt zu einem kurzen Bewusstseinsverlust mit Tonusverlust.

- Jeder 2. Mensch erleidet mindestens einmal im Leben eine Synkope.
- Häufig bei **Kindern und Jugendlichen**, besonders in der **Pubertät** (große, schlanke Kinder, Wachstumsschub).

## Ursachen
| Form | Auslöser |
|---|---|
| **Orthostatische Hypotension** | Lagewechsel vom Liegen zum Stehen – das Blut versackt in den Beinen |
| **Vasovagale Dysregulation** | emotionale Belastung (z. B. Blutentnahme), körperliche Erschöpfung |
| **Pressorische Synkope** | Pressen: Husten, Lachen, Miktion im Stehen u. a. |
| **Kardiale Synkope** | Herzrhythmusstörungen, Klappenfehler – **gefährlich**, weitere Diagnostik nötig |

## Klinik
- **Prodromi (Präsynkope):** **Blässe, Kaltschweißigkeit**, Gähnen, Schwarzwerden vor den Augen, Schwindel, Übelkeit.
- **Bewusstseinsstörung:** einfache Ohnmacht für **wenige Sekunden**, Patient sinkt durch **Tonusverlust** zu Boden.
- Selten Streckkrämpfe (tonisch) oder kurze klonische Zuckungen = **konvulsive Synkope** (Abgrenzung zum epileptischen Anfall!).
- **Kurze Reorientierungszeit** (< 30 s).
- Vegetativ: Tachykardie, enge Pupillen, selten Einnässen.

## Diagnostik
- **Anamnese** (Differenzialdiagnose kardiale Ursache): kardiale Erkrankung bekannt? Plötzlicher Herztod in der Familie? **Synkope unter Belastung?** (Warnzeichen)
- **Fremdanamnese:** Begleitumstände (Tätigkeit, Körperposition, besondere Ereignisse, emotionale Belastung), Dauer der Bewusstlosigkeit, Prodromi, Reorientierungsdauer, Häufigkeit, Medikamente.
- **Untersuchung:** Größe/Gewicht, **Blutdruck und Puls im Liegen und Stehen (Schellong-Test)**.
- Bei Verdacht auf kardiale Störung: weitergehende Diagnostik (ggf. stationär).

> **Schellong-Test (ergänzend):** RR und Puls nach ca. 10 min Liegen, dann wiederholt über ca. 10 min im Stehen. Hinweis auf orthostatische Hypotonie: systolischer Abfall ≥ 20 mmHg bzw. diastolisch ≥ 10 mmHg.

## Therapie, Prophylaxe, Prognose
:::flow Vorgehen bei einer Synkope
Akut: flach lagern, Beine anheben :: „Autotransfusion“ – das Blut aus den Beinen fließt zum Herzen und Gehirn zurück.
Ursache klären :: Bei kardialer Störung wird die Ursache behandelt.
Prophylaxe bei orthostatischer Dysregulation :: physikalische Therapie: Kreislauftraining durch Ausdauersport, Bürstenmassagen, Kaltduschen (Kneipp).
Alltag :: ausreichend trinken, Frühstück nicht vergessen, bei Prodromi sofort hinsetzen oder hinlegen.
Prognose :: orthostatische und vasovagale Synkopen haben eine gute Prognose.
Komplikationen :: Commotio oder andere Verletzungen durch den Sturz.
:::

> **Für die Physiotherapie:** Bei der ersten Mobilisation (z. B. nach Bettruhe/OP) langsam über Sitz an der Bettkante in den Stand, Fußpumpe vorab, Vitalzeichen kontrollieren. Bei Prodromi sofort hinsetzen/hinlegen.
`,
  cards: [
    ['Synkope – Definition?', 'Vorübergehende zerebrale Minderdurchblutung, meist durch eine Regulationsstörung im Herz-Kreislauf-System, mit kurzem Bewusstseins- und Tonusverlust'],
    ['Ursachen einer Synkope?', '- Orthostatische Hypotension (Liegen → Stehen)\n- Vasovagale Dysregulation (emotionale Belastung, Erschöpfung)\n- Pressen (Husten, Lachen, Miktion im Stehen)\n- Kardial (Rhythmusstörungen) – gefährlich'],
    ['Prodromi einer Synkope?', 'Blässe, Kaltschweißigkeit, Gähnen, Schwarzwerden vor den Augen, Schwindel, Übelkeit'],
    ['Wie lange dauern Bewusstlosigkeit und Reorientierung bei einer einfachen Synkope?', 'Wenige Sekunden Bewusstlosigkeit, Reorientierung < 30 Sekunden'],
    ['Was ist eine konvulsive Synkope?', 'Synkope mit kurzen tonischen Streckkrämpfen oder klonischen Zuckungen – Abgrenzung zum epileptischen Anfall'],
    ['Warnzeichen für eine kardiale Synkope?', 'Synkope unter Belastung, bekannte Herzerkrankung, plötzlicher Herztod in der Familie'],
    ['Welcher Test prüft die orthostatische Regulation?', 'Schellong-Test: Blutdruck und Puls im Liegen und Stehen'],
    ['Akuttherapie einer Synkope?', 'Flach lagern und Beine hochlagern („Autotransfusion“)'],
    ['Prophylaxe bei orthostatischer Dysregulation?', 'Kreislauftraining (Ausdauersport), Bürstenmassagen, Kaltduschen, ausreichend trinken, frühstücken, bei Prodromi hinsetzen/hinlegen'],
    ['Komplikationen einer Synkope?', 'Commotio und andere Sturzverletzungen']
  ],
  quiz: [
    { q: 'Was ist die Akutmaßnahme bei einer Synkope?', o: ['Oberkörper hochlagern', 'flach lagern und Beine hochlagern', 'sofort aufstehen lassen', 'stabile Seitenlage im Sitzen'], a: 1 },
    { q: 'Welches Symptom gehört NICHT zu den typischen Prodromi?', o: ['Blässe', 'Schwarzwerden vor den Augen', 'hochroter Kopf', 'Kaltschweißigkeit'], a: 2 },
    { q: 'Welche Synkope ist am ehesten gefährlich und muss weiter abgeklärt werden?', o: ['Synkope bei Blutentnahme', 'Synkope nach langem Stehen', 'Synkope beim Husten', 'Synkope unter körperlicher Belastung'], a: 3 },
    { q: 'Wie lange dauert die Reorientierung nach einer einfachen Synkope typischerweise?', o: ['< 30 Sekunden', '5–10 Minuten', 'über 1 Stunde', 'mehrere Tage'], a: 0 },
    { q: 'Mit welchem Test prüft man Blutdruck und Puls im Liegen und Stehen?', o: ['Ratschow-Test', 'Schellong-Test', 'Allen-Test', 'Trendelenburg-Test'], a: 1 },
    { q: 'Welche Maßnahme gehört zur Prophylaxe orthostatischer Synkopen?', o: ['strikte Bettruhe', 'Flüssigkeitsrestriktion', 'Kreislauftraining, Bürstenmassage, Kaltduschen', 'Wärmeanwendungen an den Beinen'], a: 2 },
    { q: 'Welche Gruppe ist besonders häufig von Synkopen betroffen?', o: ['Säuglinge', 'Sportler im Training', 'Menschen mit Übergewicht', 'große, schlanke Jugendliche in der Pubertät'], a: 3 }
  ],
  oral: [
    { q: 'Ein Patient wird bei der ersten Mobilisation nach einer OP blass und kaltschweißig. Was tun Sie?', a: 'Prodromi einer (orthostatischen) Synkope: sofort hinsetzen bzw. hinlegen, Beine hochlagern (Autotransfusion), Puls und Blutdruck kontrollieren, Patienten ansprechen. Nach Erholung langsam erneut mobilisieren: Fußpumpe/Aktivierung vorab, Zwischenstopp an der Bettkante, ausreichend trinken lassen. Bei Bewusstlosigkeit > 30 s, Brustschmerz oder Rhythmusstörung: Arzt/Notruf.' }
  ],
  sources: 'Unterrichtsfolien Angiologie (SKL Innere Medizin); Schellong-Kriterien nach Leitlinie Synkope (DGK/ESC).'
});

PHYSIO.topic({
  id: 'skl-in-pavk',
  subject: 'spez-krankheitslehre', lpe: 1, section: 'Angiologie / Herz-Kreislauf',
  title: 'PAVK – chronische arterielle Verschlusskrankheit der Extremitäten',
  focus: 'Ursachen, Fontaine-Stadien, Diagnostik (Ratschow, Allen/Faustschluss, ABI), Differenzialdiagnosen, Therapie mit strukturiertem Gehtraining.',
  body: `
## Ursachen
- Meist **Arteriosklerose** – gehäuft bei **Rauchern** („Raucherbein“) und **Diabetes mellitus**.
- Nur ca. 2 % **Thrombangiitis obliterans** (Morbus Buerger).
- Weitere Risikofaktoren der Arteriosklerose: Hypertonie, Fettstoffwechselstörung, Bewegungsmangel, Alter.

## Stadien nach Fontaine
| Stadium | Beschwerden |
|---|---|
| I | keine (Befund ohne Symptome) |
| IIa | Claudicatio intermittens (zeitweiliges Hinken) nach **> 200 m** |
| IIb | Claudicatio intermittens nach **< 200 m** |
| III | (nächtliche) akrale **Ruheschmerzen** |
| IV | **Nekrose, Gangrän**, arterielles Ulkus |

> **Merke:** Claudicatio intermittens = „Schaufensterkrankheit“ – belastungsabhängiger Wadenschmerz, der nach kurzem Stehenbleiben verschwindet.

## Diagnostik
- **Anamnese** (Fontaine-Stadium, Risikofaktoren) und Untersuchung mit **Pulstastung** → Verschlusslokalisation.
- **Lagerungsprobe nach Ratschow**
- **Faustschlussprobe** (an der Hand: **Allen-Test**)
- **Doppler-Untersuchung** mit Knöchel-Arm-Druckquotient (**ABI**)
- **Farbduplex**
- **Angiographie** ab Stadium IIb (bei geplanter Intervention)

:::flow Lagerungsprobe nach Ratschow
Beine hochhalten :: Rückenlage, Beine senkrecht hoch; Patient bewegt die Füße (Fußkreisen) und aktiviert so die Wadenmuskulatur.
Beobachten der Fußsohlen :: Seitendifferentes **Abblassen** der Fußsohle zeigt ein Strombahnhindernis auf dieser Seite.
Beine hängen lassen :: Patient setzt sich auf, die Beine hängen herab.
Wiederanfärbung :: Auf der kranken Seite verzögerte Rötung („Anfärbung“) und verzögerte Venenfüllung (ergänzend: normal ca. 5–10 s bzw. ca. 15 s).
Nachröte :: Später **überschießende Rötung** bzw. Zyanose auf der betroffenen Seite.
:::

:::flow Allen-Test (Faustschlussprobe an der Hand)
Beide Handgelenksarterien komprimieren :: Untersucher drückt A. radialis und A. ulnaris ab, der Patient macht mehrfach eine Faust → Hand blasst ab.
Eine Arterie freigeben :: Z. B. A. ulnaris loslassen, A. radialis weiter komprimieren.
Normalbefund :: Die Hand färbt sich rasch wieder an – die A. ulnaris ist offen.
Pathologisch :: Bleibt die Hand blass, solange die A. radialis komprimiert ist, ist die **A. ulnaris verschlossen**.
:::

## Knöchel-Arm-Index (ABI)
Gemessen wird der systolische Knöchelarteriendruck (z. B. A. tibialis posterior, A. dorsalis pedis) mit Taschen-Doppler und Blutdruckmanschette; ABI = Knöcheldruck ÷ Armdruck.

| ABI-Wert | Bedeutung |
|---|---|
| > 1,4 | falsch hohe Werte – Verdacht auf (diabetische) **Mediasklerose** |
| > 0,9 | Normalbefund |
| 0,75–0,9 | leichte PAVK |
| 0,5–0,75 | mittelschwere PAVK |
| < 0,5 | schwere PAVK (kritische Ischämie) |

## Differenzialdiagnosen
- **Stadium II:** Anlaufschmerzen bei (Gon-)Arthrose, Lumboischialgie, **Venenleiden** (Hochlagern lindert!), andere Gangstörungen (Parkinson u. a.)
- **Stadium III:** periphere symmetrische sensible **Polyneuropathie** (z. B. Diabetes mellitus)
- **Stadium IV:** Ulzera anderer Ursache (z. B. chronische Venenleiden)

> **Merke:** Arterieller Schmerz wird beim **Hochlagern schlimmer** und beim Herabhängen besser – venöse Beschwerden umgekehrt.

## Therapie
- **Alle Stadien:** beeinflussbare Risikofaktoren behandeln – v. a. **Rauchverzicht**, gute Diabeteseinstellung, Podologe.
- **Statin** (LDL-Senkung, oft gleichzeitig KHK); **ab Stadium II ASS 100 mg oder Clopidogrel 75 mg**.
- **Stadium I:** allgemeine Bewegungstherapie.
- **Stadium II:** **Intervalltraining** – Übungswert = **⅔ des Testwerts** (Gehstrecke bis zum Schmerz), Pause, wiederholen. Gute Voraussetzungen (Conradi, Tab. 3.11): kurze Anamnese, einseitiger Verschluss, Femoralisverschluss (besonders bei freier A. profunda femoris), gute Hämodynamik (IIa), normaler Bewegungsapparat, normale Herz- und Lungenfunktion, hohe Motivation. Alternative: Handkurbelergometrie.
- **Stadium III/IV:** stationäre Behandlung zur Intervention, Gefäß-OP oder Amputation mit anschließender Reha.

:::flow Strukturiertes Gehtraining (SET, „supervised exercise training“)
Für wen? :: Allen PAVK-Patienten mit Claudicatio intermittens als Teil der Basisbehandlung anbieten (Leitlinie).
Wo und wie? :: Unter ärztlicher Aufsicht und Anleitung durch Physiotherapeuten, in PAVK-Sportgruppen.
Start :: Individuelle Belastbarkeit ermitteln (schmerzfreie Gehstrecke), dann Trainingsplan erstellen.
Dosierung :: Mindestens 3× pro Woche, 30–60 min pro Einheit, über mindestens 3–6 Monate.
Wirkung (ergänzend) :: Kollateralbildung, bessere Sauerstoffausschöpfung im Muskel, verlängerte Gehstrecke.
:::

## Stationäre Therapie ab Stadium IIb
- **Angiographie mit Intervention** (Ballondilatation, Stent)
- **Gefäßchirurgie** (Thrombektomie, Bypass u. a.)
- **Amputation** (Stadium IV, lebensbedrohliche Infektion) → Rehabilitation nach Majoramputation (AWMF): Prothesenversorgung, intensive Nachsorge, orthopädischer Schuh am erhaltenen Fuß, podologische Betreuung.

## Aortenbogensyndrom
Stenosierender oder verschließender Prozess an einer oder mehreren **vom Aortenbogen abgehenden Stammarterien**. Folge: **arterielle Hypotonie der oberen** und **Hypertonie der unteren Körperhälfte** („umgekehrtes Koarktationssyndrom“).

| Lokalisation supraaortaler Stenosen | Häufigkeit |
|---|---|
| Sinus caroticus / A. carotis interna | 56 % |
| A. subclavia | 16 % |
| A. vertebralis | 10 % |
| A. carotis communis | 9 % |
| Truncus brachiocephalicus | 9 % |

- **Subclavian-Steal-Syndrom** (Subclavia-Anzapfsyndrom), rechts : links = 1 : 3. Ergänzend: Bei einer Stenose der A. subclavia vor dem Abgang der A. vertebralis fließt bei Armarbeit Blut **rückwärts** aus der A. vertebralis in den Arm → Schwindel, Sehstörungen; am betroffenen Arm schwächerer Puls und niedrigerer Blutdruck (Seitendifferenz).
`,
  cards: [
    ['PAVK – häufigste Ursache und Risikofaktoren?', 'Meist Arteriosklerose; v. a. Rauchen („Raucherbein“) und Diabetes mellitus, außerdem Hypertonie, Fettstoffwechselstörung; selten (2 %) Thrombangiitis obliterans (M. Buerger)'],
    ['Fontaine-Stadien?', '- I: keine Beschwerden\n- IIa: Claudicatio > 200 m\n- IIb: Claudicatio < 200 m\n- III: (nächtliche) Ruheschmerzen\n- IV: Nekrose, Gangrän, Ulkus'],
    ['Was ist Claudicatio intermittens?', 'Belastungsabhängiger Muskelschmerz (meist Wade), der zum Stehenbleiben zwingt und in Ruhe rasch abklingt – „Schaufensterkrankheit“'],
    ['Diagnostik bei PAVK?', 'Anamnese (Fontaine), Pulstastung, Lagerungsprobe nach Ratschow, Faustschlussprobe/Allen-Test, Doppler mit ABI, Farbduplex, Angiographie ab IIb (bei geplanter Intervention)'],
    ['Lagerungsprobe nach Ratschow – Ablauf und pathologischer Befund?', 'Beine hoch + Fußbewegungen → seitendifferentes Abblassen der Fußsohle; dann Beine hängen → verzögerte Anfärbung und Venenfüllung, später überschießende Nachröte auf der kranken Seite'],
    ['Allen-Test – Ablauf und Aussage?', 'A. radialis und ulnaris komprimieren, Faustschluss → Hand blass; eine Arterie freigeben. Bleibt die Hand bei Kompression der A. radialis blass, ist die A. ulnaris verschlossen'],
    ['ABI – Normalwert und Bewertung?', '- > 1,4: falsch hoch (Mediasklerose)\n- > 0,9: normal\n- 0,75–0,9: leichte PAVK\n- 0,5–0,75: mittelschwer\n- < 0,5: schwer (kritische Ischämie)'],
    ['Warum kann der ABI bei Diabetikern falsch hoch sein?', 'Mediasklerose (Verkalkung der Gefäßwand) – die Arterie lässt sich durch die Manschette kaum komprimieren'],
    ['Differenzialdiagnosen der PAVK im Stadium II?', 'Anlaufschmerz bei (Gon-)Arthrose, Lumboischialgie, Venenleiden (Hochlagern lindert), andere Gangstörungen (Parkinson)'],
    ['Wie unterscheidet sich arterieller von venösem Beinschmerz bei Lagerung?', 'Arteriell: Hochlagern verschlechtert, Herabhängen bessert. Venös: Hochlagern bessert'],
    ['Medikamentöse Therapie der PAVK?', 'Statin (LDL-Senkung), ab Stadium II ASS 100 mg oder Clopidogrel 75 mg'],
    ['Intervalltraining bei PAVK – Übungswert?', '⅔ des Testwerts (schmerzfreie Gehstrecke), dann Pause, wiederholen'],
    ['Strukturiertes Gehtraining (SET) – Dosierung?', 'Mindestens 3× pro Woche, 30–60 min, über mindestens 3–6 Monate, unter ärztlicher Aufsicht und physiotherapeutischer Anleitung (PAVK-Sportgruppe)'],
    ['Gute Voraussetzungen für Gefäßtraining bei PAVK?', 'Kurze Anamnese, einseitiger Verschluss, Femoralisverschluss bei freier A. profunda femoris, Stadium IIa, normaler Bewegungsapparat, normale Herz-/Lungenfunktion, hohe Motivation'],
    ['Therapie im Stadium III/IV?', 'Stationär: Angiographie mit Intervention (Ballon, Stent), Gefäß-OP (Thrombektomie, Bypass), ggf. Amputation mit anschließender Reha'],
    ['Aortenbogensyndrom – Definition und Folge?', 'Stenose/Verschluss einer oder mehrerer Stammarterien des Aortenbogens → Hypotonie der oberen, Hypertonie der unteren Körperhälfte (umgekehrtes Koarktationssyndrom)'],
    ['Häufigste Lokalisation supraaortaler Stenosen?', 'Sinus caroticus / A. carotis interna (56 %), dann A. subclavia (16 %)'],
    ['Was ist das Subclavian-Steal-Syndrom?', 'Stenose der A. subclavia vor dem Vertebralisabgang: Bei Armarbeit wird Blut aus der A. vertebralis „angezapft“ (Strömungsumkehr) → Schwindel, Sehstörungen; links 3× häufiger als rechts']
  ],
  quiz: [
    { q: 'Welches Fontaine-Stadium beschreibt Claudicatio intermittens nach weniger als 200 m?', o: ['IIa', 'IIb', 'III', 'I'], a: 1 },
    { q: 'Welches Stadium nach Fontaine ist durch nächtliche Ruheschmerzen gekennzeichnet?', o: ['I', 'IIa', 'III', 'IV'], a: 2 },
    { q: 'Ein ABI von 0,6 bedeutet …', o: ['Normalbefund', 'leichte PAVK', 'Mediasklerose', 'mittelschwere PAVK'], a: 3 },
    { q: 'Ein ABI über 1,4 spricht für …', o: ['eine Mediasklerose (falsch hohe Werte)', 'einen Normalbefund', 'eine schwere PAVK', 'eine Venenthrombose'], a: 0 },
    { q: 'Was ist der Übungswert beim Intervalltraining bei PAVK?', o: ['die volle Gehstrecke bis zum Schmerz', '⅔ des Testwerts', '¼ des Testwerts', '200 m unabhängig vom Test'], a: 1 },
    { q: 'Wie oft soll strukturiertes Gehtraining laut Leitlinie mindestens stattfinden?', o: ['1× pro Monat', '1× pro Woche für 10 min', '3× pro Woche je 30–60 min über 3–6 Monate', 'täglich 3 Stunden für 2 Wochen'], a: 2 },
    { q: 'Was zeigt die Lagerungsprobe nach Ratschow bei einem Strombahnhindernis rechts?', o: ['Rötung der rechten Fußsohle beim Hochlagern', 'keine Seitendifferenz', 'beidseitige Zyanose im Liegen', 'Abblassen rechts beim Hochlagern, verzögerte Anfärbung beim Herabhängen'], a: 3 },
    { q: 'Beim Allen-Test bleibt die Hand blass, solange die A. radialis komprimiert ist. Was bedeutet das?', o: ['A. ulnaris verschlossen', 'A. radialis verschlossen', 'Normalbefund', 'Venenthrombose'], a: 0 },
    { q: 'Welche Differenzialdiagnose passt zu Beschwerden, die sich beim Hochlagern bessern?', o: ['PAVK', 'Venenleiden', 'Polyneuropathie', 'Aortenbogensyndrom'], a: 1 },
    { q: 'Welche Medikamente erhält ein PAVK-Patient ab Stadium II typischerweise?', o: ['Kortison', 'Antibiotika', 'ASS 100 mg oder Clopidogrel 75 mg plus Statin', 'nur Schmerzmittel'], a: 2 },
    { q: 'Ab welchem Stadium wird eine Angiographie bei geplanter Intervention durchgeführt?', o: ['I', 'IIa', 'nur IV', 'IIb'], a: 3 },
    { q: 'Was ist die wichtigste Maßnahme für alle PAVK-Stadien?', o: ['Rauchverzicht und Behandlung der Risikofaktoren', 'Bettruhe', 'Wärmeanwendungen am Bein', 'Kompressionsstrümpfe'], a: 0 },
    { q: 'Welche Gefäßregion ist beim Aortenbogensyndrom am häufigsten betroffen?', o: ['A. vertebralis', 'Sinus caroticus / A. carotis interna', 'Truncus brachiocephalicus', 'A. femoralis'], a: 1 },
    { q: 'Was passiert beim Subclavian-Steal-Syndrom bei Armarbeit?', o: ['der Arm wird überdurchblutet', 'die A. carotis verschließt sich', 'Blut fließt rückwärts aus der A. vertebralis in den Arm', 'der Blutdruck in den Beinen fällt'], a: 2 },
    { q: 'Welche Seite ist beim Subclavian-Steal-Syndrom häufiger betroffen?', o: ['rechts : links = 3 : 1', 'beide gleich', 'nur rechts', 'rechts : links = 1 : 3'], a: 3 }
  ],
  oral: [
    { q: 'Erklären Sie die PAVK: Ursachen, Stadien, Diagnostik und physiotherapeutische Behandlung.', a: 'Meist Arteriosklerose (Rauchen, Diabetes), selten M. Buerger. **Fontaine:** I beschwerdefrei, IIa Claudicatio > 200 m, IIb < 200 m, III Ruheschmerz, IV Nekrose/Gangrän. **Diagnostik:** Pulse, Ratschow-Lagerungsprobe, Faustschluss/Allen-Test, ABI per Doppler (normal > 0,9; > 1,4 Mediasklerose), Farbduplex, Angiographie ab IIb. **Therapie:** Risikofaktoren (Rauchstopp!), Statin, ab II ASS/Clopidogrel. Physiotherapie im Stadium I/II: strukturiertes Gehtraining (≥ 3×/Woche, 30–60 min, 3–6 Monate), Intervalltraining mit ⅔ des Testwerts, Alternativ Handkurbelergometrie. Stadium III/IV: keine Gehtrainings-Belastung, stationär Intervention/OP/Amputation, danach Reha mit Prothesenversorgung.' },
    { q: 'Wie grenzen Sie eine Claudicatio intermittens von einer spinalen Claudicatio bzw. einem Venenleiden ab?', a: 'PAVK: Schmerz nach definierter Gehstrecke, verschwindet nach Stehenbleiben, Pulse abgeschwächt, Ratschow/ABI pathologisch, Hochlagern verschlechtert. Spinale Claudicatio (Spinalkanalstenose): Besserung erst durch Hinsetzen/Vorbeugen, Pulse normal. Venenleiden: Schweregefühl, Ödem, Besserung beim Hochlagern.' }
  ],
  sources: 'Unterrichtsfolien Angiologie (SKL Innere Medizin); Conradi, Lehrbuch S. 80 ff. (Tab. 3.11); AWMF-S3-Leitlinie PAVK 2024; ESC-Guidelines 2024.'
});

PHYSIO.topic({
  id: 'skl-in-arteriell-akut',
  subject: 'spez-krankheitslehre', lpe: 1, section: 'Angiologie / Herz-Kreislauf',
  title: 'Arterielle Embolie und arterielle Aneurysmen',
  focus: 'Akuter Arterienverschluss mit den 6 P nach Pratt (Notfall!) sowie Aneurysmen mit Rupturgefahr.',
  body: `
## Arterielle Embolie (akuter Verschluss einer Arterie durch einen Embolus)
- Der Embolus stammt **meist aus dem linken Herzen** (z. B. bei Vorhofflimmern – ergänzend) oder **arterio-arteriell** (von arteriosklerotischen Plaques).
- Durch Antikoagulanzien ist die arterielle Embolie heute insgesamt **seltener** geworden.

### Die 6 P nach Pratt (komplette Ischämie)
| P | Bedeutung |
|---|---|
| **P**ain | Schmerz (plötzlich, „peitschenhiebartig“) |
| **P**aleness / Pallor | Hautblässe |
| **P**ulselessness | Pulsverlust distal des Verschlusses |
| **P**aresthesia | Sensibilitätsstörung |
| **P**aralysis | Bewegungsverlust |
| **P**rostration | Schock |

> **Notfall:** Sofort **„112“**. Die Behandlung muss stationär in einem **Gefäßzentrum innerhalb der 6-Stunden-Grenze** erfolgen – danach droht der Gewebeuntergang.

> **Abgrenzung zur PAVK:** Bei der Embolie setzen die Beschwerden **schlagartig** ein (keine Kollateralen), bei der PAVK entwickeln sie sich über Jahre.

## Arterielle Aneurysmen
- **Definition:** umschriebene Erweiterung eines Gefäßes um **mehr als 50 %** des altersentsprechenden Durchmessers.
- **Häufig an der Bauchaorta** – Risiko bei **Rauchern**, **Hypertonie** und **älteren Männern**.
- **Untersuchung mit Ultraschall** (Vorsorge-Screening bei Männern).
- **Rupturgefahr!**
- **Therapie:** möglichst **elektive OP** oder **interventionelle Versorgung** (Stentprothese), danach regelmäßige Nachkontrollen mit **CT oder Farbduplex**.

> **Für die Physiotherapie (ergänzend):** Bei bekanntem, unversorgtem Aneurysma Pressatmung und schwere Kraftbelastung meiden (Blutdruckspitzen). Plötzlicher heftiger Bauch-/Rückenschmerz mit Schock ist ein Notfall.
`,
  cards: [
    ['Arterielle Embolie – Definition und Herkunft des Embolus?', 'Akuter Verschluss einer Arterie durch einen Embolus, meist aus dem linken Herzen oder arterio-arteriell'],
    ['6 P nach Pratt?', '- Pain (Schmerz)\n- Paleness/Pallor (Blässe)\n- Pulselessness (Pulsverlust)\n- Paresthesia (Sensibilitätsstörung)\n- Paralysis (Bewegungsverlust)\n- Prostration (Schock)'],
    ['Vorgehen bei akutem arteriellem Verschluss?', 'Notruf 112, sofortige stationäre Therapie in einem Gefäßzentrum innerhalb der 6-Stunden-Grenze'],
    ['Warum ist die arterielle Embolie heute seltener?', 'Durch den Einsatz von Antikoagulanzien'],
    ['Arterielles Aneurysma – Definition?', 'Umschriebene Gefäßerweiterung um mehr als 50 % des altersentsprechenden Durchmessers'],
    ['Wo treten Aneurysmen häufig auf und wer ist gefährdet?', 'Bauchaorta; Raucher, Hypertoniker, ältere Männer'],
    ['Diagnostik und Therapie des Aneurysmas?', 'Ultraschall (Vorsorge bei Männern); möglichst elektive OP oder interventionelle Versorgung; Nachkontrollen mit CT oder Farbduplex'],
    ['Größte Gefahr des Aneurysmas?', 'Ruptur (lebensbedrohliche Blutung)']
  ],
  quiz: [
    { q: 'Was gehört NICHT zu den 6 P nach Pratt?', o: ['Pain', 'Pulselessness', 'Pruritus', 'Paralysis'], a: 2 },
    { q: 'Innerhalb welcher Zeit muss eine akute arterielle Embolie im Gefäßzentrum behandelt werden?', o: ['24 Stunden', '6 Stunden', '1 Woche', '72 Stunden'], a: 1 },
    { q: 'Woher stammt ein arterieller Embolus meistens?', o: ['aus dem linken Herzen oder arterio-arteriell', 'aus den tiefen Beinvenen', 'aus dem rechten Vorhof', 'aus der Lunge'], a: 0 },
    { q: 'Ab welcher Erweiterung spricht man von einem Aneurysma?', o: ['> 10 %', '> 25 %', '> 100 %', '> 50 % des altersentsprechenden Durchmessers'], a: 3 },
    { q: 'Wo treten arterielle Aneurysmen besonders häufig auf?', o: ['A. radialis', 'A. carotis externa', 'Bauchaorta', 'A. tibialis anterior'], a: 2 },
    { q: 'Mit welchem Verfahren erfolgt die Aneurysma-Vorsorge bei Männern?', o: ['Ultraschall', 'Röntgen', 'EKG', 'Lagerungsprobe'], a: 0 }
  ],
  oral: [
    { q: 'Ein Patient klagt während der Behandlung über plötzlichen starken Schmerz im Bein, das Bein ist blass und kalt. Was tun Sie?', a: 'Verdacht auf akuten arteriellen Verschluss (6 P: Pain, Pallor, Pulselessness, Paresthesia, Paralysis, Prostration). Behandlung sofort abbrechen, Notruf 112, Bein **tief lagern** und warm halten (ergänzend: nicht hochlagern, keine Wärmflasche, nicht massieren). Patienten beruhigen, Vitalzeichen überwachen. Die Therapie muss im Gefäßzentrum innerhalb von 6 Stunden erfolgen.' }
  ],
  sources: 'Unterrichtsfolien Angiologie (SKL Innere Medizin); Conradi, Lehrbuch.'
});

PHYSIO.topic({
  id: 'skl-in-funktionell',
  subject: 'spez-krankheitslehre', lpe: 1, section: 'Angiologie / Herz-Kreislauf',
  title: 'Funktionelle Durchblutungsstörungen: Raynaud, Akrozyanose, Erythromelalgie, Pernionen',
  focus: 'Raynaud-Syndrom (primär/sekundär, Diagnostik, Therapie) und die übrigen funktionellen Durchblutungsstörungen.',
  body: `
## Überblick
Funktionelle Durchblutungsstörungen beruhen auf einer **Fehlregulation der Gefäßweite** (meist Gefäßkrampf), nicht auf einem festen Verschluss.

- **Raynaud-Syndrom**
- **Akrozyanose:** meist junge Frauen betroffen, Kälte meiden; auch bei Herzinsuffizienz.
- **Erythermalgie = Erythromelalgie = Erythralgie** (sehr selten). Ergänzend: anfallsweise Rötung, Überwärmung und brennender Schmerz an Händen/Füßen bei Wärme – Kühlung lindert.
- **Pernionen** (Frostbeulen)

## Raynaud-Syndrom (Tricolore-Krankheit, Conradi S. 88 ff.)
Ergänzend: anfallsartige Gefäßkrämpfe der Finger bei Kälte oder Stress mit typischem Farbwechsel **weiß** (Ischämie) → **blau** (Zyanose) → **rot** (reaktive Hyperämie) – daher „Tricolore“.

| | Primäres Raynaud | Sekundäres Raynaud |
|---|---|---|
| Ursache | **Normvariante** der Durchblutung | Grunderkrankung: **Sklerodermie**, Blei- oder **Mutterkornalkaloid**-Vergiftung u. v. a. |
| Betroffene | schlanke junge Menschen, meist **Frauen**, oft mit **Hypotonie** | je nach Grundkrankheit |
| Befund | **keine trophischen Störungen**, keine Nagelwachstumsstörungen, **Daumen überwiegend nicht betroffen** („Gegenhand“) | trophische Störungen möglich, z. B. **„Rattenbissnekrosen“** an den Fingerkuppen |

- **Diagnostik:** Kapillarmikroskopie, Basislabor mit **ANA** (antinukleäre Antikörper), Blutbild, Entzündungsmarker (Blutsenkung, CRP).
- **Therapie:** Schutz vor **Nässe und Kälte**, **Kalziumantagonisten** (nicht bei Hypotonie), ggf. **diadynamischer Strom auf das Ganglion stellatum**; früher Sympathikusblockaden.
`,
  cards: [
    ['Funktionelle Durchblutungsstörungen – Beispiele?', 'Raynaud-Syndrom, Akrozyanose, Erythermalgie (Erythromelalgie), Pernionen (Frostbeulen)'],
    ['Akrozyanose – wer ist betroffen, was tun?', 'Meist junge Frauen; Kälte meiden; kommt auch bei Herzinsuffizienz vor'],
    ['Warum heißt das Raynaud-Syndrom „Tricolore-Krankheit“?', 'Farbwechsel der Finger im Anfall: weiß (Ischämie) → blau (Zyanose) → rot (reaktive Hyperämie)'],
    ['Primäres Raynaud – Merkmale?', 'Normvariante bei schlanken jungen Menschen (meist Frauen, oft Hypotonie); keine trophischen oder Nagelwachstumsstörungen; Daumen meist nicht betroffen'],
    ['Sekundäres Raynaud – Ursachen?', 'Sklerodermie, Blei- oder Mutterkornalkaloid-Vergiftung u. v. a.'],
    ['Was sind „Rattenbissnekrosen“?', 'Kleine Nekrosen an den Fingerkuppen beim sekundären Raynaud-Syndrom (z. B. Sklerodermie)'],
    ['Diagnostik beim Raynaud-Syndrom?', 'Kapillarmikroskopie, Basislabor mit ANA, Blutbild, Entzündungsmarker (BSG, CRP)'],
    ['Therapie beim Raynaud-Syndrom?', 'Schutz vor Nässe und Kälte, Kalziumantagonisten (nicht bei Hypotonie), ggf. diadynamischer Strom auf das Ganglion stellatum; früher Sympathikusblockaden']
  ],
  quiz: [
    { q: 'Welcher Farbwechsel ist typisch für einen Raynaud-Anfall?', o: ['rot – weiß – blau', 'weiß – blau – rot', 'blau – rot – weiß', 'gelb – weiß – rot'], a: 1 },
    { q: 'Welches Merkmal spricht für ein PRIMÄRES Raynaud-Syndrom?', o: ['Rattenbissnekrosen', 'Nagelwachstumsstörungen', 'Sklerodermie', 'Daumen nicht betroffen, keine trophischen Störungen'], a: 3 },
    { q: 'Welche Erkrankung verursacht häufig ein sekundäres Raynaud-Syndrom?', o: ['Sklerodermie', 'Asthma', 'Gonarthrose', 'Morbus Parkinson'], a: 0 },
    { q: 'Welcher Laborwert ist beim Raynaud-Syndrom besonders wichtig?', o: ['Kreatinin', 'TSH', 'ANA (antinukleäre Antikörper)', 'Laktat'], a: 2 },
    { q: 'Wann dürfen Kalziumantagonisten beim Raynaud-Syndrom NICHT gegeben werden?', o: ['bei Hypertonie', 'bei Hypotonie', 'bei Frauen', 'im Winter'], a: 1 },
    { q: 'Welche physikalische Therapie wird beim Raynaud-Syndrom genannt?', o: ['Eisbad der Hände', 'Ultraschall auf die Fingerkuppen', 'Fango auf den Bauch', 'diadynamischer Strom auf das Ganglion stellatum'], a: 3 },
    { q: 'Was sind Pernionen?', o: ['Frostbeulen', 'Krampfadern', 'Besenreiser', 'Lymphknoten'], a: 0 }
  ],
  oral: [],
  sources: 'Unterrichtsfolien Angiologie (SKL Innere Medizin); Conradi, Lehrbuch S. 88 ff.'
});

PHYSIO.topic({
  id: 'skl-in-venen',
  subject: 'spez-krankheitslehre', lpe: 1, section: 'Angiologie / Herz-Kreislauf',
  title: 'Venenleiden: Varikosis, chronische Veneninsuffizienz, tiefe Venenthrombose',
  focus: 'Venensystem der Beine, Varizenformen und Komplikationen, Widmer-Stadien, Virchow-Trias und Therapie der TVT.',
  body: `
## Venensystem der Beine
- Der venöse Rückstrom läuft zu **80–90 % über die tiefen Beinvenen**.
- **Oberflächliche Stammvenen:** **V. saphena magna** und **V. saphena parva**.
- **Verbindungsvenen** (Vv. perforantes, Vv. communicantes) leiten das Blut von den oberflächlichen zu den tiefen Venen.

## Varikosis (Krampfadern)
- **Stammvarikosis** meist der **V. saphena magna** (Stadien nach **Hach I–IV**), seltener der **V. saphena parva** (Hach I–III)
- **Seitenastvarikosis**
- **Retikuläre Varizen**
- **Besenreiser**

**Mögliche Komplikationen:** Varikophlebitis, Varizenblutung, **chronische Veneninsuffizienz**.

**Therapie:**
- Operativ: Entfernen der Stammvarikosis (Stripping, Radiofrequenz, Laser), Verödung kleinerer Varizen.
- Konservativ: **„Lieber liegen und laufen, schlecht sitzen und stehen“** (S-L-Regel), **Kompressionstherapie**, physikalische Therapie (**Kneipp**), Medikamente (freiverkäuflich).

## Chronische Veneninsuffizienz (CVI)
Ursache z. B. Varikosis oder **postthrombotisch**. Schweregrade nach **Widmer** (Conradi S. 96):

| Stadium | Befund |
|---|---|
| I | Überfüllung der Venen an Knöchelregion und Fußrändern (**Corona phlebectatica paraplantaris**), **Ödem** |
| II | **trophische Veränderungen**: Pigmenteinlagerungen, Verhärtung (Induration) der Haut, Depigmentierungen |
| III | **Ulcus cruris (venosum)** bzw. Ulkusnarbe |

## Tiefe Venenthrombose (TVT)
### Virchow-Trias – und was dagegen hilft
| Faktor | Beispiele | Gegenmaßnahme |
|---|---|---|
| **Strömungsverlangsamung** | Immobilisation, Bettruhe | **Frühmobilisation**, Kompression, Hochlagerung |
| **Gefäßwandschäden** | Varizen, postthrombotische Venenschäden, **May-Thurner-Syndrom** (Beckenvenensporn in der proximalen linken V. iliaca communis bzw. Kompression durch die überkreuzende Arterie) | – |
| **Gesteigerte Gerinnung** | Thrombophilie, z. B. **Faktor-V-Leiden-Mutation** | Gerinnungshemmer: Heparine s. c., direkte orale Antikoagulanzien, Vitamin-K-Antagonisten |

### Gefahren und Therapie
- **1. Gefahr:** **Lungenembolie** mit akutem Cor pulmonale.
- **2. Gefahr:** **postthrombotisches Syndrom** – CVI (Widmer I–III) durch Restthromben in den tiefen Venen und zerstörte Venenklappen.
- **Therapie:** gerinnungshemmende Behandlung (akut z. B. Heparine s. c., dann orale Antikoagulanzien), **Kompressionstherapie**, **Tumorsuche**; bei Kreislaufstabilität meist **ambulant**.

> **Für die Physiotherapie:** Thromboseprophylaxe ist Alltag: Fußpumpe, Atemübungen, Frühmobilisation, Hochlagern, Kompression. Bei Verdacht auf TVT (Schwellung, Schmerz, Überwärmung einer Wade) nicht weiter belasten und den Arzt informieren. Unter wirksamer Antikoagulation und mit Kompression ist Mobilisation laut Leitlinie erlaubt (ergänzend).
`,
  cards: [
    ['Über welche Venen läuft der Großteil des venösen Rückstroms im Bein?', 'Zu 80–90 % über die tiefen Beinvenen'],
    ['Oberflächliche Stammvenen des Beins?', 'V. saphena magna und V. saphena parva'],
    ['Aufgabe der Vv. perforantes/communicantes?', 'Sie leiten das Blut von den oberflächlichen zu den tiefen Beinvenen'],
    ['Formen der Varikosis?', 'Stammvarikosis (meist V. saphena magna, Hach I–IV; seltener parva, Hach I–III), Seitenastvarikosis, retikuläre Varizen, Besenreiser'],
    ['Komplikationen der Varikosis?', 'Varikophlebitis, Varizenblutung, chronische Veneninsuffizienz'],
    ['Therapie der Varikosis?', 'Operativ: Stripping, Radiofrequenz, Laser, Verödung. Konservativ: „lieber liegen und laufen, schlecht sitzen und stehen“, Kompression, Kneipp, freiverkäufliche Medikamente'],
    ['Widmer-Stadien der CVI?', '- I: Corona phlebectatica paraplantaris, Ödem\n- II: trophische Hautveränderungen (Pigment, Induration, Depigmentierung)\n- III: Ulcus cruris venosum bzw. Ulkusnarbe'],
    ['Was ist die Corona phlebectatica paraplantaris?', 'Überfüllte kleine Venen an Knöchelregion und Fußrändern – Zeichen der CVI im Stadium I nach Widmer'],
    ['Virchow-Trias?', 'Strömungsverlangsamung, Gefäßwandschäden, gesteigerte Blutgerinnung'],
    ['Maßnahmen gegen die Strömungsverlangsamung?', 'Frühmobilisation, Kompression, Hochlagerung'],
    ['Was ist das May-Thurner-Syndrom?', 'Beckenvenensporn in der proximalen linken V. iliaca communis bzw. deren Kompression durch die überkreuzende Arterie → Thromboserisiko links'],
    ['Beispiel für eine Thrombophilie?', 'Faktor-V-Leiden-Mutation'],
    ['Gerinnungshemmende Medikamente bei TVT?', 'Heparine subkutan, direkte orale Antikoagulanzien, Vitamin-K-Antagonisten'],
    ['Gefahren einer tiefen Venenthrombose?', '1. Lungenembolie mit akutem Cor pulmonale; 2. postthrombotisches Syndrom (CVI durch Restthromben und zerstörte Klappen)'],
    ['Therapie der TVT?', 'Antikoagulation (akut Heparin s. c., dann oral), Kompressionstherapie, Tumorsuche; meist ambulant bei Kreislaufstabilität']
  ],
  quiz: [
    { q: 'Wie viel Prozent des venösen Rückstroms laufen über die tiefen Beinvenen?', o: ['10–20 %', '40–50 %', '80–90 %', '100 %'], a: 2 },
    { q: 'Welche Vene ist am häufigsten von einer Stammvarikosis betroffen?', o: ['V. femoralis', 'V. saphena magna', 'V. poplitea', 'V. saphena parva'], a: 1 },
    { q: 'Welches Widmer-Stadium liegt bei einem Ulcus cruris venosum vor?', o: ['I', 'II', '0', 'III'], a: 3 },
    { q: 'Welcher Befund entspricht Widmer-Stadium I?', o: ['Corona phlebectatica paraplantaris und Ödem', 'Ulcus cruris', 'Induration der Haut', 'Gangrän'], a: 0 },
    { q: 'Was gehört NICHT zur Virchow-Trias?', o: ['Strömungsverlangsamung', 'Gefäßwandschaden', 'Hypotonie', 'gesteigerte Gerinnung'], a: 2 },
    { q: 'Was ist die gefährlichste Akutkomplikation der tiefen Venenthrombose?', o: ['Varizenblutung', 'Lungenembolie', 'Raynaud-Anfall', 'Aneurysma'], a: 1 },
    { q: 'Welche Regel gilt für Venenpatienten im Alltag?', o: ['viel sitzen und stehen', 'Beine tief lagern', 'warm baden', 'lieber liegen und laufen, schlecht sitzen und stehen'], a: 3 },
    { q: 'Was ist das postthrombotische Syndrom?', o: ['CVI durch Restthromben und zerstörte Venenklappen nach TVT', 'eine arterielle Embolie', 'ein Lymphödem', 'eine Form des Raynaud'], a: 0 },
    { q: 'Welche Vene ist beim May-Thurner-Syndrom betroffen?', o: ['rechte V. jugularis', 'V. saphena parva', 'linke V. iliaca communis', 'V. cava superior'], a: 2 },
    { q: 'Was gehört zur Therapie einer TVT?', o: ['Massage der Wade', 'Antikoagulation und Kompression', 'Wärme und Bettruhe ohne Kompression', 'Stripping der V. saphena magna'], a: 1 }
  ],
  oral: [
    { q: 'Erklären Sie die Virchow-Trias und leiten Sie daraus die physiotherapeutische Thromboseprophylaxe ab.', a: '**Strömungsverlangsamung** (Immobilisation) → Frühmobilisation, Fußpumpe/Muskelpumpe, Atemtherapie (thorakaler Sog), Hochlagern, Kompression. **Gefäßwandschaden** (Varizen, postthrombotisch, OP-Trauma, May-Thurner) → schonende Lagerung, keine Druckstellen. **Gesteigerte Gerinnung** (Thrombophilie, Faktor-V-Leiden, postoperativ) → medikamentös (Heparin s. c., DOAK, Vitamin-K-Antagonisten). Bei TVT-Verdacht nicht massieren, Arzt informieren; Gefahr Lungenembolie und postthrombotisches Syndrom.' },
    { q: 'Beschreiben Sie die Stadien der chronischen Veneninsuffizienz nach Widmer.', a: 'I: Corona phlebectatica paraplantaris und Ödem. II: trophische Veränderungen mit Pigmenteinlagerungen, Induration und Depigmentierung. III: Ulcus cruris venosum oder Ulkusnarbe. Ursache meist Varikosis oder postthrombotisches Syndrom; Therapie: Kompression, Bewegung (Muskelpumpe), Hochlagern, Kneipp, ggf. operative Varizensanierung.' }
  ],
  sources: 'Unterrichtsfolien Angiologie (SKL Innere Medizin); Conradi, Lehrbuch S. 91, 96; AWMF-Leitlinie Venenthrombose und Lungenembolie.'
});

PHYSIO.topic({
  id: 'skl-in-lymphoedem',
  subject: 'spez-krankheitslehre', lpe: 1, section: 'Angiologie / Herz-Kreislauf',
  title: 'Lymphödeme: Einteilung und Therapie',
  focus: 'Lymphangitis, Lymphoedema praecox und tardum, komplexe physikalische Entstauungstherapie.',
  body: `
## Lymphbahnen und Lymphangitis
Die wichtigen Lymphbahnen verlaufen **oberflächlich**. Bei Entzündung (**Lymphangitis**) sind sie als **„roter Strich“** sichtbar.

## Einteilung der Lymphödeme
| Form | Merkmale |
|---|---|
| **Lymphoedema praecox** | meist durch **Lymphgefäßdysplasie**, **aufsteigend**; Grenze: Beginn vor dem **30.–35. Lebensjahr** |
| **Lymphoedema tardum** | Beginn später, meist **absteigend** – **Tumorleiden ausschließen!** |

## Therapie: Komplexe physikalische Entstauungstherapie (KPE)
:::flow Bausteine der KPE
Manuelle Lymphdrainage :: Regt die Lymphangiomotorik an und verschiebt Flüssigkeit; immer zentral beginnen.
Kompressionstherapie :: Bandagierung in der Entstauungsphase, später Kompressionsstrumpf zum Erhalt.
Bewegungstherapie :: Muskel- und Gelenkpumpe unter Kompression verstärken den Abtransport.
Hautpflege :: Schutz vor Rissen und Infektionen (Erysipelgefahr).
:::
`,
  cards: [
    ['Was ist der „rote Strich“?', 'Sichtbar entzündete oberflächliche Lymphbahn bei Lymphangitis'],
    ['Lymphoedema praecox – Merkmale?', 'Meist durch Lymphgefäßdysplasie, aufsteigend, Beginn vor dem 30.–35. Lebensjahr'],
    ['Lymphoedema tardum – Merkmale und Wichtigstes?', 'Späterer Beginn, meist absteigend – Tumorleiden ausschließen!'],
    ['Bestandteile der KPE?', 'Manuelle Lymphdrainage, Kompressionstherapie, Bewegungstherapie, Hautpflege']
  ],
  quiz: [
    { q: 'Was muss beim Lymphoedema tardum unbedingt ausgeschlossen werden?', o: ['Raynaud-Syndrom', 'Tumorleiden', 'Varikosis', 'Hypotonie'], a: 1 },
    { q: 'Wie breitet sich ein Lymphoedema praecox meist aus?', o: ['absteigend', 'nur am Rumpf', 'aufsteigend', 'gar nicht'], a: 2 },
    { q: 'Was gehört NICHT zur komplexen physikalischen Entstauungstherapie?', o: ['manuelle Lymphdrainage', 'Kompression', 'Hautpflege', 'Wärmepackung'], a: 3 },
    { q: 'Woran erkennt man eine Lymphangitis?', o: ['roter Strich entlang der Lymphbahn', 'weiße Finger bei Kälte', 'Besenreiser', 'Corona phlebectatica'], a: 0 }
  ],
  oral: [],
  sources: 'Unterrichtsfolien Angiologie (SKL Innere Medizin).'
});
