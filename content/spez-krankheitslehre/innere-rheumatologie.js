/* SKL Innere Medizin – Rheumatologie und Rückenschmerz (Unterrichtsfolien) */

PHYSIO.topic({
  id: 'skl-in-rheuma-entzuendlich',
  subject: 'spez-krankheitslehre', lpe: 1, section: 'Rheumatologie',
  title: 'Entzündlicher Rheumatismus: RA, Morbus Bechterew, Arteriitis temporalis, Polymyalgia rheumatica',
  focus: 'Formen, Entzündungszeichen und Laborbefunde; Leitbefunde der einzelnen Erkrankungen.',
  body: `
## 1. Entzündlicher Rheumatismus – Formen
- **Rheumatoide Arthritis** (RA, früher: primär chronische Polyarthritis)
- **Morbus Bechterew**
- **Kollagenosen** wie Sklerodermie
- **Arteriitis temporalis**
- **Polymyalgia rheumatica**

### Entzündungszeichen
- **Systemisch:** erhöhte Körpertemperatur (rektal normalerweise **0,5 °C höher** als axillär)
- **Lokal:** **Dolor, Calor, Rubor, Tumor, Functio laesa**
- **Labor:** **CRP**, Blutsenkung (**BSR – hinkt nach**), Leukozyten erhöht u. a.

## Rheumatoide Arthritis
> **„Die Hand ist die Visitenkarte des Rheumatikers.“**

- **Labor:** Rheumafaktor (**nicht immer nachweisbar**), **Antikörper gegen CCP**, CRP und BSR pathologisch.
- **Ziel:** durch **Frühbehandlung Spätschäden vermeiden** (Krankheit ausheilen?), ferner **Arteriosklerose vermeiden**, u. a. **Rauchverzicht!**
- Ergänzend typisch: symmetrischer Befall der Fingergrund- und -mittelgelenke, Morgensteifigkeit, später Ulnardeviation und Gelenkdeformitäten.

## Morbus Bechterew (Spondylitis ankylosans)
- **Labor:** **kein Rheumafaktor**, **HLA-B27** nachweisbar.
- **Klinik:** **tiefsitzende nächtliche Rückenschmerzen** durch Entzündung der **Iliosakralgelenke** (Nachweis im MRT).
- Im Verlauf zunehmende Kyphosierung und Versteifung der Wirbelsäule (Bambusstab – ergänzend).

## Arteriitis temporalis (Riesenzellarteriitis)
- **Labor:** **CRP und BSR sehr stark erhöht**.
- **Klinik:** **Gefahr der Erblindung!** Druckschmerzhafte, strangförmig gerötete Schläfenarterie; kommt auch **zusammen mit Polymyalgia rheumatica** vor.

## Polymyalgia rheumatica
- Schmerzen und Steifigkeit im **Schulter- und Beckengürtel** (Nacken, Oberarme, Hüften/Oberschenkel).
- **Therapie:** **prompte Beschwerdebesserung nach Prednisolon** (Kortison).
`,
  cards: [
    ['Formen des entzündlichen Rheumatismus?', 'Rheumatoide Arthritis, Morbus Bechterew, Kollagenosen (z. B. Sklerodermie), Arteriitis temporalis, Polymyalgia rheumatica'],
    ['Lokale Entzündungszeichen?', 'Dolor, Calor, Rubor, Tumor, Functio laesa'],
    ['Entzündungsparameter im Labor?', 'CRP, Blutsenkung (hinkt nach), Leukozyten erhöht'],
    ['Unterschied rektale und axilläre Temperatur?', 'Rektal normalerweise 0,5 °C höher als axillär'],
    ['Laborbefunde bei rheumatoider Arthritis?', 'Rheumafaktor (nicht immer nachweisbar), Anti-CCP-Antikörper, CRP und BSR pathologisch'],
    ['Therapieziele bei rheumatoider Arthritis?', 'Frühbehandlung zur Vermeidung von Spätschäden; Arteriosklerose vermeiden, u. a. Rauchverzicht'],
    ['Morbus Bechterew – Labor und Leitsymptom?', 'Kein Rheumafaktor, HLA-B27 positiv; tiefsitzende nächtliche Rückenschmerzen durch ISG-Entzündung (MRT)'],
    ['Arteriitis temporalis – Labor und Gefahr?', 'CRP und BSR sehr stark erhöht; Gefahr der Erblindung; oft zusammen mit Polymyalgia rheumatica'],
    ['Polymyalgia rheumatica – Lokalisation und Therapie?', 'Schulter- und Beckengürtel; prompte Besserung nach Prednisolon']
  ],
  quiz: [
    { q: 'Welcher Laborbefund passt zum Morbus Bechterew?', o: ['Rheumafaktor positiv', 'HLA-B27 nachweisbar', 'ANA stark erhöht', 'IRT erhöht'], a: 1 },
    { q: 'Welche Komplikation droht bei der Arteriitis temporalis?', o: ['Erblindung', 'Taubheit', 'Lungenembolie', 'Mekoniumileus'], a: 0 },
    { q: 'Welcher Antikörper ist typisch für die rheumatoide Arthritis?', o: ['Anti-HLA-B27', 'Anti-TSH', 'Anti-CCP', 'Anti-Pseudomonas'], a: 2 },
    { q: 'Was bewirkt Prednisolon bei Polymyalgia rheumatica?', o: ['keine Wirkung', 'Verschlechterung', 'nur Fiebersenkung', 'prompte Beschwerdebesserung'], a: 3 },
    { q: 'Welcher Entzündungswert „hinkt nach“?', o: ['CRP', 'Blutsenkung (BSR)', 'Leukozyten', 'Temperatur'], a: 1 },
    { q: 'Wo hat der Morbus Bechterew seinen typischen Entzündungsschwerpunkt zu Beginn?', o: ['Iliosakralgelenke', 'Fingergrundgelenke', 'Kiefergelenk', 'Sprunggelenke'], a: 0 },
    { q: 'Welche Regionen sind bei der Polymyalgia rheumatica betroffen?', o: ['Hände und Füße', 'nur die LWS', 'Schulter- und Beckengürtel', 'Knie'], a: 2 }
  ],
  oral: [
    { q: 'Grenzen Sie rheumatoide Arthritis, Morbus Bechterew und Polymyalgia rheumatica voneinander ab.', a: '**RA:** v. a. Hände („Visitenkarte des Rheumatikers“), Rheumafaktor (nicht immer), Anti-CCP, CRP/BSR erhöht; Ziel Frühbehandlung, Rauchverzicht. **Bechterew:** kein Rheumafaktor, HLA-B27, tiefsitzender nächtlicher Rückenschmerz durch ISG-Entzündung (MRT), Kyphosierung im Verlauf. **Polymyalgia rheumatica:** Schmerzen im Schulter- und Beckengürtel, ältere Patienten, prompte Besserung auf Prednisolon; Verbindung zur Arteriitis temporalis mit sehr hohen Entzündungswerten und Erblindungsgefahr.' }
  ],
  sources: 'Unterrichtsfolien Rheumatologie (SKL Innere Medizin).'
});

PHYSIO.topic({
  id: 'skl-in-arthrose',
  subject: 'spez-krankheitslehre', lpe: 1, section: 'Rheumatologie',
  title: 'Degenerativer Rheumatismus: Arthrose und Arthrosetherapie',
  focus: 'Epidemiologie, primär/sekundär, Früh- und Spättrias, Röntgenzeichen; konservative, medikamentöse und operative Therapie.',
  body: `
## 2. Degenerativer Rheumatismus (Arthrosen)
- **Häufigste Gelenkerkrankung**, zunehmend im höheren Lebensalter: ca. **20 %** der Bevölkerung haben im **6. Lebensjahrzehnt** röntgenologische Zeichen einer **Hüft- oder Kniegelenksarthrose**, die **Hälfte** davon hat Beschwerden (anfangs Anlaufschmerzen, Behinderung beim Laufen).
- Entzündliche Episoden heißen **aktivierte Arthrose**.
- **Primäre (idiopathische) Arthrose:** keine erkennbare Ursache, genetische Faktoren, ältere Patienten.
- **Sekundäre Arthrose:** Folge von Unfällen, Fehlstellungen, Adipositas, zu starker/einseitiger Belastung, rheumatischen Gelenkerkrankungen, Einblutungen (Hämophilie) u. a.
- Bei entsprechender beruflicher Belastung: **BK-Meldung** (Berufskrankheit).

## Klinik
Leit- und Frühsymptom sind **Schmerzen**.

| | Symptome |
|---|---|
| **Frühtrias** | **Anlauf-, Ermüdungs-, Belastungsschmerz**; ausstrahlende Schmerzen (z. B. Knieschmerz bei Coxarthrose) |
| **Spättrias** | **Dauer-, Nacht-, Muskelschmerz**; außerdem Bewegungseinschränkung, Wetterfühligkeit, Krepitation |
| **Fortgeschritten** | Verdickung der Gelenkkonturen, Deformierung, Instabilität, Muskelatrophie, Fehlstellungen, Kontrakturen |

**Bildgebung** (Röntgen, MRT, Sonographie): **Gelenkspaltverschmälerung**, **subchondrale Sklerosierung**, **Geröllzysten**, **Osteophyten**, Deformierung.

> **Merke:** Der Röntgenbefund **korreliert nicht** mit der Klinik.

## Arthrosetherapie
**Therapieziele:** Stopp bzw. Verzögerung der Progression, Reduktion von Schmerz und sekundärer Entzündung, Funktionsverbesserung/-erhaltung.
> Drei Expertenempfehlungen: **Bewegen, bewegen, bewegen!**

**Kausale Therapie,** z. B. (minimal-)invasive Therapie von Unfall(folge)schäden, frühzeitige optimale Therapie einer rheumatischen Gelenkerkrankung.

**Symptomatische Therapie:**
- **Allgemein:** Gewichtsabnahme, vernünftiger Wechsel von Be- und Entlastung, Gelenke warm halten, Schwimmen in warmem Wasser (Thermalbäder), (Aqua-)Gymnastik.
- **Physikalisch:** Krankengymnastik, Wassergymnastik, Patientenschulung, **Wärme** (Salben, Pflaster, Rotlicht, Fango); bei **aktivierter Arthrose Kälte**, Elektrotherapie; Muskelaufbau und -kräftigung, Gehschule.
- **Medikamentös** (Indikation: aktivierte Arthrose): **Paracetamol** (nur analgetisch und fiebersenkend), **NSAR** (Ibuprofen, Diclofenac, Naproxen – möglichst kurz und niedrig dosiert, viele Nebenwirkungen), intraartikuläre Injektionen.
- **Orthopädietechnik:** festes Schuhwerk mit **Pufferabsätzen**, Fußbettung, Einlagen, Abrollhilfen, **Pronationskeil bei Varus-Gonarthrose** (ergänzend: Außenranderhöhung), gelenkstabilisierende Orthesen, Gehhilfen.
- **Funktionelle Strahlentherapie.**

**Operativ:** minimal-invasive (endoskopische) und offene Eingriffe (z. B. **Umstellungsosteotomie**), **künstlicher Gelenkersatz (TEP)**, **Arthrodese** (Gelenkversteifung).

Literatur: AWMF-Leitlinie Gonarthrose (2024), Koxarthrose (in Überarbeitung).
`,
  cards: [
    ['Wie häufig ist die Arthrose?', 'Häufigste Gelenkerkrankung; ca. 20 % haben im 6. Lebensjahrzehnt Röntgenzeichen einer Hüft-/Kniearthrose, die Hälfte davon mit Beschwerden'],
    ['Was ist eine aktivierte Arthrose?', 'Eine entzündliche Episode der Arthrose'],
    ['Primäre vs. sekundäre Arthrose?', 'Primär: keine erkennbare Ursache, genetisch, ältere Patienten. Sekundär: nach Unfällen, Fehlstellungen, Adipositas, Überlastung, Rheuma, Einblutungen (Hämophilie)'],
    ['Frühtrias der Arthrose?', 'Anlauf-, Ermüdungs-, Belastungsschmerz'],
    ['Spättrias der Arthrose?', 'Dauer-, Nacht-, Muskelschmerz'],
    ['Röntgenzeichen der Arthrose?', 'Gelenkspaltverschmälerung, subchondrale Sklerosierung, Geröllzysten, Osteophyten, Deformierung'],
    ['Wie verhalten sich Röntgenbefund und Klinik bei Arthrose?', 'Sie korrelieren nicht miteinander'],
    ['Therapieziele bei Arthrose?', 'Progression stoppen/verzögern, Schmerz und Entzündung reduzieren, Funktion verbessern/erhalten – „bewegen, bewegen, bewegen“'],
    ['Wärme oder Kälte bei Arthrose?', 'Grundsätzlich Wärme; bei aktivierter Arthrose Kälte'],
    ['Medikamente bei aktivierter Arthrose?', 'Paracetamol (nur analgetisch/antipyretisch), NSAR (kurz, niedrig dosiert), intraartikuläre Injektionen'],
    ['Orthopädietechnik bei Arthrose?', 'Festes Schuhwerk mit Pufferabsätzen, Fußbettung, Einlagen, Abrollhilfen, Pronationskeil bei Varus-Gonarthrose, Orthesen, Gehhilfen'],
    ['Operative Arthrosetherapie?', 'Arthroskopie, Umstellungsosteotomie, Gelenkersatz (TEP), Arthrodese']
  ],
  quiz: [
    { q: 'Was gehört zur Frühtrias der Arthrose?', o: ['Nachtschmerz', 'Anlaufschmerz', 'Dauerschmerz', 'Muskelschmerz'], a: 1 },
    { q: 'Was gehört zur Spättrias der Arthrose?', o: ['Ermüdungsschmerz', 'Anlaufschmerz', 'Belastungsschmerz', 'Nachtschmerz'], a: 3 },
    { q: 'Welches ist KEIN Röntgenzeichen der Arthrose?', o: ['Gelenkspaltverschmälerung', 'Osteophyten', 'Gelenkspalterweiterung mit Osteoporose', 'Geröllzysten'], a: 2 },
    { q: 'Welche Anwendung ist bei aktivierter Arthrose angezeigt?', o: ['Kälte', 'Fango', 'Rotlicht', 'heißes Bad'], a: 0 },
    { q: 'Welche orthopädische Hilfe wird bei Varus-Gonarthrose genannt?', o: ['Fersenkeil innen', 'Pronationskeil', 'Supinationskeil', 'Halskrause'], a: 1 },
    { q: 'Was ist eine Arthrodese?', o: ['Gelenkspiegelung', 'Gelenkersatz', 'Gelenkpunktion', 'Gelenkversteifung'], a: 3 },
    { q: 'Was ist eine Ursache für eine sekundäre Arthrose?', o: ['Hämophilie mit Gelenkeinblutungen', 'hohes Alter ohne Ursache', 'genetische Faktoren allein', 'Asthma'], a: 0 }
  ],
  oral: [
    { q: 'Beschreiben Sie die konservative Therapie der Gonarthrose.', a: 'Ziele: Progression verzögern, Schmerz/Entzündung senken, Funktion erhalten („bewegen, bewegen, bewegen“). Allgemein: Gewichtsabnahme, Wechsel von Be- und Entlastung, Wärme, Aquagymnastik. Physiotherapie: KG, Muskelaufbau, Gehschule, Patientenschulung, Wärme (bei aktivierter Arthrose Kälte), Elektrotherapie. Medikamente bei aktivierter Arthrose: Paracetamol, NSAR kurz/niedrig, intraartikuläre Injektionen. Orthopädietechnik: Pufferabsätze, Einlagen, Pronationskeil bei Varus, Orthesen, Gehhilfen. Operativ bei Versagen: Umstellungsosteotomie, TEP, Arthrodese.' }
  ],
  sources: 'Unterrichtsfolien Rheumatologie (SKL Innere Medizin); AWMF-Leitlinien Gonarthrose/Koxarthrose.'
});

PHYSIO.topic({
  id: 'skl-in-kreuzschmerz',
  subject: 'spez-krankheitslehre', lpe: 1, section: 'Rheumatologie',
  title: 'Unspezifischer Kreuzschmerz: Red Flags und Therapie',
  focus: 'Häufigkeit, Verlauf, Warnhinweise auf gefährliche Verläufe, Therapie bei akutem und chronischem Kreuzschmerz nach NVL.',
  body: `
## Unspezifische Kreuzschmerzen
- Rückenschmerzen (Lumbago, Hexenschuss) sind in der **Hausarztpraxis der dritthäufigste**, in der **orthopädischen Praxis der häufigste** Konsultationsgrund.
- Akute unspezifische Kreuzschmerzen sind **meist selbstbegrenzend**, neigen aber zu **Rezidiven**; bei wiederholten Rezidiven kann eine **chronische Schmerzkrankheit** entstehen.
- **Anamnese und klinische Untersuchung** stehen im Vordergrund. Bei akutem Kreuzschmerz **ohne Warnhinweise**: **keine Bildgebung**, kein Labor, keine Facharzt-Überweisung.

## Hinweise auf gefährliche Verläufe („Red Flags“)
- Alter **< 20** und **> 50** Jahre
- **Trauma** in jüngster Vergangenheit
- **Thoraxschmerz**
- **Tumorleiden** in der Anamnese
- **Osteoporose**, auch bei langfristiger Prednisolon-Einnahme
- Drogenmissbrauch, **Immunsuppression**, HIV
- schlechter Allgemeinzustand
- **ungeklärte Gewichtsabnahme**
- **neurologische Ausfälle** von Blase und Mastdarm, **Lähmung in den Beinen**
- strukturelle Deformitäten
- **Fieber**
- pathologisches Labor

## Therapie
| | Maßnahmen |
|---|---|
| **Akuter Kreuzschmerz** | Patientengespräch (Beruhigung), **keine Bettruhe**, **körperliche Aktivität beibehalten**, Wärme; Schmerzmittel wie Paracetamol oder NSAR (Ibuprofen, Diclofenac, Naproxen), Wirkungsverstärkung durch Koffein |
| **Chronischer Kreuzschmerz** | **Bewegungstherapie**, ggf. zusätzlich Manipulation/Mobilisation oder Massage, **keine Bettruhe**, progressive Muskelrelaxation, Ergotherapie |

> **Weder** bei akutem **noch** bei chronischem unspezifischem Kreuzschmerz **invasive Therapie**. Bei Chronifizierung: **multimodale, multi- und interdisziplinäre Behandlung/Rehabilitation**.

Literatur: Nationale VersorgungsLeitlinie Kreuzschmerz (auch Patientenratgeber).
`,
  cards: [
    ['Wie häufig sind Rückenschmerzen als Konsultationsgrund?', 'Hausarztpraxis: dritthäufigster, orthopädische Praxis: häufigster Grund'],
    ['Verlauf akuter unspezifischer Kreuzschmerzen?', 'Meist selbstbegrenzend, aber Rezidivneigung; bei wiederholten Rezidiven Chronifizierung möglich'],
    ['Diagnostik bei akutem Kreuzschmerz ohne Warnhinweise?', 'Anamnese und klinische Untersuchung; keine Bildgebung, kein Labor, keine Überweisung'],
    ['Red Flags beim Kreuzschmerz?', 'Alter < 20 / > 50, Trauma, Thoraxschmerz, Tumoranamnese, Osteoporose/Kortison, Drogen/Immunsuppression/HIV, schlechter AZ, Gewichtsverlust, Blasen-/Mastdarmstörung, Beinlähmung, Deformitäten, Fieber, pathologisches Labor'],
    ['Therapie des akuten unspezifischen Kreuzschmerzes?', 'Beruhigen, keine Bettruhe, aktiv bleiben, Wärme, Paracetamol oder NSAR (ggf. mit Koffein)'],
    ['Therapie des chronischen unspezifischen Kreuzschmerzes?', 'Bewegungstherapie, ggf. Manipulation/Mobilisation oder Massage, keine Bettruhe, progressive Muskelrelaxation, Ergotherapie; multimodal, keine invasive Therapie']
  ],
  quiz: [
    { q: 'Was wird bei akutem unspezifischem Kreuzschmerz empfohlen?', o: ['strenge Bettruhe', 'sofortiges MRT', 'körperliche Aktivität beibehalten', 'Operation'], a: 2 },
    { q: 'Welches ist eine Red Flag beim Kreuzschmerz?', o: ['Alter 35 Jahre', 'Schmerz nach Gartenarbeit', 'Besserung bei Bewegung', 'Blasen- und Mastdarmstörung'], a: 3 },
    { q: 'Welche Maßnahme ist bei chronischem unspezifischem Kreuzschmerz NICHT empfohlen?', o: ['invasive Therapie', 'Bewegungstherapie', 'progressive Muskelrelaxation', 'Ergotherapie'], a: 0 },
    { q: 'Wann wird bei akutem Kreuzschmerz eine Bildgebung durchgeführt?', o: ['immer', 'bei Hinweisen auf gefährliche Verläufe', 'nach einem Tag', 'nie, auch nicht bei Lähmung'], a: 1 },
    { q: 'Wodurch lässt sich die Wirkung von Schmerzmitteln beim Kreuzschmerz verstärken?', o: ['Alkohol', 'Koffein', 'Kortison', 'Antibiotika'], a: 1 }
  ],
  oral: [
    { q: 'Ein 62-jähriger Patient mit bekanntem Prostatakarzinom kommt mit neu aufgetretenen Rückenschmerzen und Gewichtsverlust zur Physiotherapie. Wie gehen Sie vor?', a: 'Mehrere **Red Flags**: Alter > 50, Tumoranamnese, ungeklärte Gewichtsabnahme → Verdacht auf spezifische Ursache (z. B. Wirbelkörpermetastase). Keine Behandlung, insbesondere keine Manipulation; neurologische Zeichen (Blase/Mastdarm, Beinlähmung) erfragen und Patienten an den Arzt verweisen. Erst nach ärztlicher Abklärung Therapie.' }
  ],
  sources: 'Unterrichtsfolien Rheumatologie (SKL Innere Medizin); NVL Kreuzschmerz.'
});
