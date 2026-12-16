/* FG 2 – Trainingslehre
 * Quellen: Skript Trainingslehre (Intensitätssteuerung, Teil 2), Löllgen et al. 2018 Leitlinie Ergometrie */

(PHYSIO.subjects.find(s => s.id === 'trainingslehre') || {}).lpe = [
  { nr: 1, title: 'Grundlagen und Trainingsprinzipien' },
  { nr: 2, title: 'Belastungssteuerung und Kraft' },
  { nr: 3, title: 'Ausdauer und Ergometrie' }
];

PHYSIO.topic({
  id: 'tl-grundlagen',
  subject: 'trainingslehre', lpe: 1, section: 'Grundlagen',
  title: 'Training, Trainierbarkeit, Belastung und Beanspruchung, Trainingsziele',
  focus: 'Begriffe Trainingswissenschaft/-lehre/Training, endogene und exogene Faktoren, Belastung vs. Beanspruchung, Zeichen und Abbruchkriterien, Ressourcen, Zielsetzung.',
  body: `
## Begriffe
- **Trainingswissenschaft:** wissenschaftliche Disziplin, die Training in allen Anwendungsfeldern untersucht
- **Trainingslehre:** Handlungsanweisungen für die **Praxis** (Planung, Durchführung, Kontrolle)
- **Training:** **planmäßiger, systematischer** Prozess zur Veränderung (Verbesserung, Erhalt, Wiederherstellung) der Leistungsfähigkeit durch **wiederholte überschwellige Reize** – zielorientiert (nach Weineck/Hottenrott, sinngemäß)

## Trainierbarkeit
| endogen (innen) | exogen (außen) |
|---|---|
| Alter, Geschlecht, Genetik, Konstitution, Muskelfaserverteilung, Gesundheitszustand, Motivation | Ernährung, Schlaf, Umfeld, Klima, Beruf, soziale Unterstützung, Trainingsbedingungen |

## Belastung vs. Beanspruchung
- **Belastung:** die **von außen** gesetzten Anforderungen (objektiv: Gewicht, Wiederholungen, Tempo)
- **Beanspruchung:** die **individuelle Reaktion** des Organismus darauf (subjektiv/physiologisch) – gleiche Belastung → unterschiedliche Beanspruchung
- **Zeichen der Beanspruchung:** HF ↑, Atemfrequenz ↑, Schwitzen, Hautrötung, Mimik, Ausweichbewegungen, Zittern, Borg-Wert, Konzentrationsabfall
- **Abbruchkriterien:** Schmerz (neu/zunehmend), Schwindel, Übelkeit, Blässe/Zyanose, Atemnot, Brustschmerz, Rhythmusstörungen, Koordinationsverlust, Wunsch des Patienten

## Ressourcen
**innere** (Kraft, Ausdauer, Motivation, Wissen) und **äußere** (Familie, Geräte, Geld, Zeit) – jeweils **strukturell** (bleibend) oder **konsumtiv** (verbrauchend).

## Trainingsziele und Mehrdimensionalität
Ziele **SMART** formulieren. Training ist mehrdimensional: **Ziele → Inhalte → Methoden → Mittel**.
`,
  cards: [
    ['Definition Training?', 'Planmäßiger, systematischer Prozess zur Veränderung der Leistungsfähigkeit durch wiederholte überschwellige Reize'],
    ['Trainingswissenschaft vs. Trainingslehre?', 'Wissenschaft: Erforschung des Trainings. Lehre: Handlungsanweisungen für die Praxis'],
    ['Endogene Faktoren der Trainierbarkeit?', 'Alter, Geschlecht, Genetik, Konstitution, Fasertyp, Gesundheit, Motivation'],
    ['Exogene Faktoren der Trainierbarkeit?', 'Ernährung, Schlaf, Umfeld, Klima, Beruf, soziale Unterstützung, Trainingsbedingungen'],
    ['Belastung vs. Beanspruchung?', 'Belastung: von außen gesetzte Anforderung. Beanspruchung: individuelle Reaktion des Organismus'],
    ['Sichtbare Zeichen der Beanspruchung?', 'HF und AF ↑, Schwitzen, Rötung, Mimik, Ausweichbewegungen, Zittern'],
    ['Abbruchkriterien im Training?', 'Neuer/zunehmender Schmerz, Schwindel, Übelkeit, Blässe, Atemnot, Brustschmerz, Rhythmusstörung, Koordinationsverlust'],
    ['Strukturelle vs. konsumtive Ressourcen?', 'Strukturell: bleiben bestehen (z. B. Geräte, Wissen). Konsumtiv: werden verbraucht (z. B. Zeit, Energie)']
  ],
  quiz: [
    { q: 'Was beschreibt die Beanspruchung?', o: ['das aufgelegte Gewicht', 'die Wiederholungszahl', 'die individuelle Reaktion des Körpers', 'den Trainingsplan'], a: 2 },
    { q: 'Welcher Faktor ist endogen?', o: ['Muskelfaserverteilung', 'Klima', 'Ernährung', 'Trainingsgeräte'], a: 0 },
    { q: 'Was ist ein Abbruchkriterium?', o: ['leichtes Schwitzen', 'Borg 11', 'HF-Anstieg um 10/min', 'neu auftretender Brustschmerz'], a: 3 }
  ],
  oral: [],
  sources: 'Skript Trainingslehre; Weineck, Optimales Training; Hottenrott/Neumann.'
});

PHYSIO.topic({
  id: 'tl-prinzipien',
  subject: 'trainingslehre', lpe: 1, section: 'Trainingsprinzipien',
  title: 'Trainingsprinzipien',
  focus: 'Primäre und sekundäre Prinzipien, Reizstufenregel, Superkompensation, Belastungsfolge, Periodisierung.',
  body: `
## Primäre Prinzipien
| Prinzip | Inhalt |
|---|---|
| **Individualisierung** | Belastung an Alter, Leistungsstand, Diagnose, Ziel anpassen |
| **Spezifität** | Anpassung erfolgt spezifisch an den gesetzten Reiz (Muskel, Bewegung, Energiesystem) |
| **Overload / progressive Belastung** | Reize müssen über dem Gewohnten liegen und mit der Leistung steigen |

## Sekundäre Prinzipien
- **Trainingswirksamer Reiz (Reizstufenregel):**
| Intensität | Wirkung |
|---|---|
| < 30 % | **unterschwellig** – keine Wirkung |
| 30–50 % | schwach überschwellig – erhält das Niveau |
| 50–80 % | stark überschwellig – **optimal**, Anpassung |
| > 80 % | zu stark – Gefahr der Schädigung (ohne Vorbereitung) |
- **Reversibilität:** ohne Training baut sich die Anpassung wieder ab („use it or lose it“)
- **optimale Relation von Belastung und Erholung:** **Superkompensation** – nach Belastung → Ermüdung → Erholung über das Ausgangsniveau; neuer Reiz in dieser Phase
- **Belastungsfolge innerhalb einer Einheit:** **Koordination/Schnelligkeit → Kraft/Schnellkraft → Kraftausdauer → Ausdauer** (ermüdungsempfindliche Inhalte zuerst)
- **Periodisierung und Zyklisierung**, **Variation** und **Progression** (Umfang vor Intensität steigern)
- **HUDI** (ergänzend als Merkhilfe der Belastungssteigerung): **H**äufigkeit → **U**mfang → **D**ichte → **I**ntensität
`,
  cards: [
    ['Primäre Trainingsprinzipien?', 'Individualisierung, Spezifität, Overload (progressive Belastung)'],
    ['Reizstufenregel?', '< 30 % unterschwellig, 30–50 % erhaltend, 50–80 % optimal, > 80 % zu stark'],
    ['Was ist Superkompensation?', 'Nach Belastung und Erholung steigt die Leistungsfähigkeit über das Ausgangsniveau; der nächste Reiz soll in diese Phase fallen'],
    ['Prinzip der Reversibilität?', 'Ohne Trainingsreize geht die Anpassung wieder verloren'],
    ['Belastungsfolge innerhalb einer Einheit?', 'Koordination/Schnelligkeit → Kraft/Schnellkraft → Kraftausdauer → Ausdauer'],
    ['Reihenfolge der Belastungssteigerung (HUDI)?', 'Häufigkeit → Umfang → Dichte → Intensität']
  ],
  quiz: [
    { q: 'Was sollte innerhalb einer Einheit zuerst trainiert werden?', o: ['Ausdauer', 'Kraftausdauer', 'Koordination/Schnelligkeit', 'Dehnung bis zur Erschöpfung'], a: 2 },
    { q: 'Eine Intensität unter 30 % ist …', o: ['unterschwellig', 'optimal', 'zu stark', 'erhaltend'], a: 0 },
    { q: 'Welche Größe wird nach HUDI zuletzt gesteigert?', o: ['Häufigkeit', 'Umfang', 'Dichte', 'Intensität'], a: 3 }
  ],
  oral: [],
  sources: 'Skript Trainingslehre (Trainingsprinzipien).'
});

PHYSIO.topic({
  id: 'tl-belastungsnormative',
  subject: 'trainingslehre', lpe: 2, section: 'Belastungssteuerung',
  title: 'Belastungsnormative und Intensitätssteuerung',
  focus: 'Reizintensität, -dauer, -umfang, -dichte, Häufigkeit, Qualität, Komplexität; FITT; Kraftbereiche in % 1RM; Herzfrequenzzonen.',
  body: `
## Belastungsnormative
| Normativ | Bedeutung | Beispiel |
|---|---|---|
| **Reizintensität** | Stärke des einzelnen Reizes | % 1RM, % HFmax, Watt, Borg |
| **Reizdauer** | Dauer eines Reizes/einer Serie | 30 s, 12 Wdh |
| **Reizumfang** | Gesamtmenge pro Einheit | 3 × 12 Wdh, 5 km |
| **Reizdichte** | Verhältnis Belastung : Pause | 90 s Pause |
| **Trainingshäufigkeit** | Einheiten pro Woche | 3×/Woche |
| **Bewegungsqualität / Komplexität** | Ausführungsgüte, koordinative Anforderung | – |
**FITT:** **F**requency, **I**ntensity, **T**ime, **T**ype.

## Kraft – Intensitätsbereiche
| Ziel | % 1RM | Wiederholungen |
|---|---|---|
| **intramuskuläre Koordination / Maximalkraft** | 90–100 % | 1–5 |
| **Hypertrophie** | 70–85 % | 8–12 |
| **Schnellkraft** | 30–60 % | explosiv, wenige |
| **Reaktivkraft** | Körpergewicht | 10–12 Sprünge |
| **Kraftausdauer** | 50–65 % | 15–20 (bis 40) |

## Ausdauer – Herzfrequenzzonen
| Zone | % HFmax |
|---|---|
| **Rekom** (regenerativ) | 60–65 % |
| **GA1** (Grundlagenausdauer 1) | 65–80 % |
| **GA2** | 80–95 % |
| **WSA** (wettkampfspezifisch) | 95–100 % |
`,
  cards: [
    ['Die Belastungsnormative?', 'Reizintensität, -dauer, -umfang, -dichte, Trainingshäufigkeit, Bewegungsqualität/Komplexität'],
    ['Was ist Reizdichte?', 'Zeitliches Verhältnis von Belastung und Pause'],
    ['FITT?', 'Frequency, Intensity, Time, Type'],
    ['Intensität und Wdh für Hypertrophie?', '70–85 % 1RM, 8–12 Wiederholungen'],
    ['Intensität und Wdh für intramuskuläre Koordination?', '90–100 % 1RM, 1–5 Wiederholungen'],
    ['Intensität und Wdh für Kraftausdauer?', '50–65 % 1RM, 15–20 (bis 40) Wiederholungen'],
    ['HF-Bereich GA1?', '65–80 % HFmax'],
    ['HF-Bereich regeneratives Training?', '60–65 % HFmax']
  ],
  quiz: [
    { q: 'Mit welcher Intensität trainiert man Hypertrophie?', o: ['30–50 % 1RM', '70–85 % 1RM', '90–100 % 1RM', '10 % 1RM'], a: 1 },
    { q: 'Was beschreibt der Reizumfang?', o: ['Stärke eines Reizes', 'Pausenlänge', 'Gesamtmenge pro Einheit', 'Einheiten pro Woche'], a: 2 },
    { q: 'In welchem HF-Bereich liegt GA2?', o: ['80–95 % HFmax', '60–65 %', '65–80 %', '95–100 %'], a: 0 }
  ],
  oral: [],
  sources: 'Skript Trainingslehre: Intensitätssteuerung.'
});

PHYSIO.topic({
  id: 'tl-kraft',
  subject: 'trainingslehre', lpe: 2, section: 'Kraft',
  title: 'Kraft: Erscheinungsformen, Einflussfaktoren, Energiebereitstellung, Methoden',
  focus: 'Kraftformen, Kraft-Geschwindigkeits-Relation, Fasertypen, Koordination, DVZ, Energiebereitstellung, 1RM und Epley, Rehamodell, Zyklisierung.',
  body: `
## Erscheinungsformen
- **Maximalkraft:** höchstmögliche Kraft willkürlich gegen Widerstand (statisch/dynamisch); Basis der anderen Formen
- **Schnellkraft:** möglichst großer Impuls in kurzer Zeit (**Startkraft** = Kraftanstieg zu Beginn, **Explosivkraft** = maximaler Kraftanstieg)
- **Reaktivkraft:** Leistung im **Dehnungs-Verkürzungs-Zyklus (DVZ)** < 200 ms (Sprünge)
- **Kraftausdauer:** Ermüdungswiderstand bei langer Kraftleistung
- **Absolutkraft:** Maximalkraft + autonom geschützte Reserve (nur unter Elektrostimulation/Notfall)

## Kraft-Geschwindigkeits-Relation (Hill)
Je schneller die konzentrische Kontraktion, desto geringer die Kraft. Konzentrische Maximalkraft liegt **5–20 % unter** der isometrischen, die **exzentrische ca. 40–45 % darüber**.

## Einflussfaktoren
Muskelquerschnitt, **Fasertyp** (**Typ I/ST** langsam, oxidativ, ermüdungsresistent; **Typ II/FT** schnell, glykolytisch, kräftig), **intramuskuläre Koordination** (Rekrutierung, Frequenzierung, Synchronisation), **intermuskuläre Koordination** (Zusammenspiel Agonist/Antagonist/Synergisten), Hebelverhältnisse, Vordehnung, Motivation, Alter, Geschlecht, Ermüdung.

## Energiebereitstellung
| System | Dauer |
|---|---|
| ATP-Speicher | 1–2 s |
| **Kreatinphosphat** (anaerob-alaktazid) | bis ~10 s |
| **anaerobe Glykolyse** (laktazid) | ~15 s – 2 min |
| **aerobe Glykolyse** | ~2,5 – 120 min |
| **Fettoxidation** | > 120 min dominant |

## Maximalkraft bestimmen
**1RM-Test** oder indirekt nach **Epley: 1RM = Gewicht · (1 + Wdh/30)**. Beispiel: 50 kg × 10 Wdh → 1RM ≈ 66,7 kg.

## Krafttraining in der Rehabilitation (Stufenmodell)
| Stufe | Ziel | Intensität | Wdh |
|---|---|---|---|
| 1 | Stabilisation / Koordination | 30–40 % | 20–40 |
| 2 | Kraftausdauer | 40–60 % | 15–30 |
| 3 | Hypertrophie | 60–80 % | 8–15 |
| 4 | intramuskuläre Koordination | 75–100 % | 1–5 |
| 5 | Schnell-/Reaktivkraft | variabel | explosiv |
(Stufenwerte angelehnt an das Skript – Feinwerte je nach Quelle verschieden.)

## Zyklisierung
**Trainingseinheit → Mikrozyklus** (ca. 1 Woche) **→ Mesozyklus** (ca. 4–12 Wochen) **→ Makrozyklus** (Monate bis 1 Jahr). Varianten: lineare, wellenförmige oder **Blockperiodisierung**.
`,
  cards: [
    ['Erscheinungsformen der Kraft?', 'Maximalkraft, Schnellkraft (Start-, Explosivkraft), Reaktivkraft, Kraftausdauer'],
    ['Was ist Absolutkraft?', 'Maximalkraft plus autonom geschützte Reserve – willkürlich nicht abrufbar'],
    ['Was ist der DVZ?', 'Dehnungs-Verkürzungs-Zyklus: exzentrische Vordehnung unmittelbar vor konzentrischer Kontraktion (< 200 ms) – Reaktivkraft'],
    ['Hill-Kurve – exzentrisch vs. isometrisch vs. konzentrisch?', 'Exzentrisch ca. 40–45 % über isometrisch; konzentrisch 5–20 % darunter, sinkt mit der Geschwindigkeit'],
    ['Typ-I- vs. Typ-II-Fasern?', 'Typ I (ST): langsam, oxidativ, ausdauernd. Typ II (FT): schnell, glykolytisch, kräftig, ermüdbar'],
    ['Intramuskuläre Koordination?', 'Rekrutierung, Frequenzierung und Synchronisation der motorischen Einheiten innerhalb eines Muskels'],
    ['Intermuskuläre Koordination?', 'Zusammenspiel von Agonisten, Antagonisten und Synergisten'],
    ['Dauer der anaeroben Glykolyse?', 'Ca. 15 s bis 2 min'],
    ['Epley-Formel?', '1RM = Gewicht · (1 + Wiederholungen/30)'],
    ['Zyklen der Periodisierung?', 'Trainingseinheit → Mikrozyklus (~1 Wo.) → Mesozyklus (~4–12 Wo.) → Makrozyklus']
  ],
  quiz: [
    { q: 'Welche Kontraktionsform erzeugt die höchste Kraft?', o: ['konzentrisch schnell', 'konzentrisch langsam', 'isometrisch', 'exzentrisch'], a: 3 },
    { q: '60 kg schafft ein Patient 15-mal. Geschätzte 1RM nach Epley?', o: ['90 kg', '75 kg', '60 kg', '120 kg'], a: 0 },
    { q: 'Wie lange reichen die Kreatinphosphatspeicher etwa?', o: ['1 min', '30 min', 'bis ca. 10 s', '2 h'], a: 2 },
    { q: 'Welche Fasern sind ermüdungsresistent?', o: ['Typ IIx', 'Typ I', 'Typ IIa', 'keine'], a: 1 }
  ],
  oral: [
    { q: 'Wie bauen Sie Krafttraining nach einer Knieoperation auf?', a: 'Stufenweise: zuerst **Stabilisation/Koordination** mit geringer Last (30–40 %, viele Wdh), dann **Kraftausdauer**, danach **Hypertrophie** (60–80 %, 8–15 Wdh), später **intramuskuläre Koordination** und zuletzt **Schnell-/Reaktivkraft** für Alltag/Sport. Steigerung nach Belastbarkeit des Gewebes (Wundheilung), Prinzip Häufigkeit → Umfang → Dichte → Intensität, Kontrolle über Schmerz, Schwellung und Bewegungsqualität.' }
  ],
  sources: 'Skript Trainingslehre Teil 2 (Kraft); Weineck.'
});

PHYSIO.topic({
  id: 'tl-ausdauer',
  subject: 'trainingslehre', lpe: 3, section: 'Ausdauer',
  title: 'Ausdauer: Definition, Laktat und Schwellen, Steuerung, Methoden',
  focus: 'Ausdauerbegriff, VO2max, Laktat, aerobe/anaerobe Schwelle, Borg, Sprechtest, HFmax-Formeln, Polarisierung 80/20, Dauer- und Intervallmethode.',
  body: `
## Definition
Ausdauer ist die **psychophysische Ermüdungswiderstandsfähigkeit** bei lang andauernden Belastungen und die Fähigkeit zur **raschen Regeneration**.
**Gesundheitliche Indikationen:** Herz-Kreislauf-Erkrankungen, Diabetes Typ 2, Adipositas, Hypertonie, Depression, Krebsnachsorge, Osteoporose.

## Leistungsgrenzen
**VO2max** (maximale Sauerstoffaufnahme) – begrenzt v. a. durch **Herzzeitvolumen** (zentral), daneben Kapillarisierung, Mitochondrien, Hb (peripher).

## Laktat und Schwellen
| Schwelle | Laktat | Bedeutung |
|---|---|---|
| **aerobe Schwelle** (LT1/VT1) | ~ **2 mmol/l** | erster Anstieg über Ruhe – obere Grenze GA1 |
| **anaerobe Schwelle** (LT2/VT2) | ~ **4 mmol/l** | **maximales Laktat-steady-state (MLSS)** – Bildung = Abbau |

## Steuerung
- **Spiroergometrie**, **Laktatstufentest**, **Conconi-Test** (HF-Knick)
- **Sprechtest:** in GA1 kann man noch in ganzen Sätzen sprechen
- **Borg-Skala** 6–20 (RPE) bzw. CR10
- **HFmax-Schätzung:** 220 − Alter bzw. genauer **208 − 0,7 · Alter** (Tanaka)
- **HF-Drift:** bei gleicher Belastung steigt die HF über die Zeit (Dehydratation, Wärme)
- **Polarisiertes Training nach Seiler:** ca. **80 % niedrig**, 20 % hoch intensiv

## Methoden
| Methode | Kennzeichen |
|---|---|
| **Dauermethode** (kontinuierlich/variabel) | ohne Pause, niedrige–mittlere Intensität → GA1, Fettstoffwechsel |
| **extensive Intervallmethode** | mittlere Intensität, **lohnende Pause** (HF sinkt auf ca. 120–130/min, nach etwa **⅔** der Erholung) |
| **intensive Intervallmethode** | hohe Intensität, kurze Belastung, lohnende Pause |
| **Wiederholungsmethode** | sehr hoch, vollständige Pause |
| **Wettkampfmethode** | Wettkampfbedingungen |
`,
  cards: [
    ['Definition Ausdauer?', 'Psychophysische Ermüdungswiderstandsfähigkeit bei langen Belastungen und schnelle Regeneration'],
    ['Was begrenzt die VO2max hauptsächlich?', 'Das Herzzeitvolumen (zentraler Faktor)'],
    ['Laktatwert der aeroben bzw. anaeroben Schwelle?', 'Ca. 2 mmol/l bzw. ca. 4 mmol/l'],
    ['Was ist das MLSS?', 'Maximales Laktat-steady-state: höchste Belastung, bei der Laktatbildung und -abbau im Gleichgewicht sind'],
    ['HFmax-Formel nach Tanaka?', '208 − 0,7 · Alter'],
    ['Was ist der Sprechtest?', 'Im Grundlagenausdauerbereich kann man noch in ganzen Sätzen sprechen'],
    ['Polarisiertes Training nach Seiler?', 'Ca. 80 % niedrig, 20 % hoch intensiv'],
    ['Was ist eine lohnende Pause?', 'Unvollständige Erholung, nach etwa ⅔ der Erholungszeit (HF ca. 120–130/min) beginnt die nächste Belastung'],
    ['Was ist HF-Drift?', 'Anstieg der HF bei gleichbleibender Belastung über die Zeit']
  ],
  quiz: [
    { q: 'Welcher Laktatwert kennzeichnet die anaerobe Schwelle klassisch?', o: ['1 mmol/l', '2 mmol/l', '4 mmol/l', '12 mmol/l'], a: 2 },
    { q: 'HFmax eines 50-Jährigen nach Tanaka?', o: ['173/min', '170/min', '158/min', '190/min'], a: 0 },
    { q: 'Welche Methode arbeitet mit lohnender Pause?', o: ['Dauermethode', 'Wettkampfmethode', 'Wiederholungsmethode', 'Intervallmethode'], a: 3 }
  ],
  oral: [],
  sources: 'Skript Trainingslehre Teil 2 (Ausdauer); Seiler 2010; Tanaka 2001.'
});

PHYSIO.topic({
  id: 'tl-ergometrie',
  subject: 'trainingslehre', lpe: 3, section: 'Ergometrie',
  title: 'Ergometrie nach der Leitlinie (Löllgen et al. 2018)',
  focus: 'Indikationen, Kontraindikationen, Abbruch- und Ausbelastungskriterien, Protokolle, Nachbeobachtung.',
  body: `
## Indikationen
Diagnostik der **KHK** (Belastungs-EKG), Beurteilung von **Leistungsfähigkeit**, Blutdruck- und HF-Verhalten unter Belastung, Rhythmusstörungen, Therapie- und Verlaufskontrolle, **Trainingssteuerung** in Reha und Sport.

## Kontraindikationen (absolut, Auswahl)
akuter Myokardinfarkt, **instabile Angina pectoris**, symptomatische Rhythmusstörungen, **schwere Aortenstenose**, dekompensierte Herzinsuffizienz, akute Lungenembolie, akute Myo-/Perikarditis, Aortendissektion, akute fieberhafte Infekte.

## Abbruchkriterien
- **Symptome:** zunehmende Angina pectoris, Dyspnoe, Schwindel, Erschöpfung, Zyanose/Blässe
- **EKG:** ST-Senkung ≥ 0,2 mV (horizontal/deszendierend), ST-Hebung, bedeutsame Rhythmusstörungen (z. B. VT), neu auftretender Schenkelblock
- **Blutdruck:** **Abfall** unter Belastung, **systolisch > 250 mmHg** bzw. diastolisch > 115–120 mmHg

## Ausbelastungskriterien (Auswahl)
Erreichen der (alters)vorhergesagten **HFmax**, **Borg ≥ 17–18**, **RER ≥ 1,1** (Spiroergometrie), **Laktat ≥ 8 mmol/l**, Plateau der VO2.

## Durchführung
- **Fahrrad-** oder Laufbandergometer; WHO-Schema z. B. **Start 25–50 W, Steigerung 25 W alle 2 min** (bzw. Rampenprotokoll), Ziel Belastungsdauer ca. 8–12 min
- Messung von HF, RR und EKG in jeder Stufe, Borg abfragen
- **Nachbeobachtung mindestens 6 min**; ein **HF-Abfall ≥ 12/min in der 1. Erholungsminute** ist prognostisch günstig
- **Medikamente** (z. B. **Betablocker**) senken HF und beeinflussen die Beurteilung – Einnahme dokumentieren
`,
  cards: [
    ['Indikationen der Ergometrie?', 'KHK-Diagnostik, Leistungsfähigkeit, RR-/HF-Verhalten, Rhythmusstörungen, Verlaufskontrolle, Trainingssteuerung'],
    ['Absolute Kontraindikationen (Auswahl)?', 'Akuter Infarkt, instabile AP, schwere Aortenstenose, dekompensierte Herzinsuffizienz, akute Lungenembolie, Myo-/Perikarditis'],
    ['Blutdruck-Abbruchkriterien?', 'RR-Abfall unter Belastung, systolisch > 250 mmHg, diastolisch > 115–120 mmHg'],
    ['Ausbelastungskriterien?', 'HFmax erreicht, Borg ≥ 17–18, RER ≥ 1,1, Laktat ≥ 8 mmol/l, VO2-Plateau'],
    ['Wie lange wird nach der Ergometrie nachbeobachtet?', 'Mindestens 6 Minuten'],
    ['Prognostisch günstiger HF-Abfall?', '≥ 12/min in der ersten Erholungsminute'],
    ['Welches Medikament beeinflusst die HF bei der Ergometrie besonders?', 'Betablocker']
  ],
  quiz: [
    { q: 'Welcher Befund ist ein Abbruchkriterium?', o: ['RR-Anstieg auf 170 mmHg', 'Blutdruckabfall unter Belastung', 'HF 140/min', 'Borg 13'], a: 1 },
    { q: 'Wie lange soll mindestens nachbeobachtet werden?', o: ['1 min', '30 s', '6 min', '30 min'], a: 2 },
    { q: 'Was ist eine absolute Kontraindikation?', o: ['instabile Angina pectoris', 'gut eingestellte Hypertonie', 'Kniearthrose', 'Übergewicht'], a: 0 }
  ],
  oral: [],
  sources: 'Löllgen H. et al. (2018): Leitlinie Ergometrie, DGK/DGSP; Skript Trainingslehre.'
});
