/* FG 2 – Bewegungslehre
 * Quellen: Einführung BL T24, Motorisches Lernen 2024 (J. Lühmann), Aufgaben motorisches Lernen I–III,
 * Wulf 2018 (OPTIMAL, pt 4/2018), Huber et al. physiopraxis 3/20 „Eine runde Sache“ (Lernrad), Huber & Janssen 2022 Kap. 2.8,
 * eigener BL-Hefter inkl. Mitschrift und Steckbrief Hauptbeanspruchungsformen */

(PHYSIO.subjects.find(s => s.id === 'bewegungslehre') || {}).lpe = [
  { nr: 1, title: 'Bewegungshandlung und motorische Hauptbeanspruchungsformen' },
  { nr: 2, title: 'Motorisches Lernen' }
];

PHYSIO.topic({
  id: 'bl-bewegungshandlung',
  subject: 'bewegungslehre', lpe: 1, section: 'Einführung',
  title: 'Bewegungshandlung, Motorik und Regulationsebenen',
  focus: 'Anforderungsprofil des Faches (Soll-Ist), Bewegungshandlung und ihre vier Bedingungen, vier Komponenten der Motorik, Antizipation, drei Regulationsebenen.',
  body: `
## Wozu Bewegungslehre?
- **Systematisches Beobachten** von Haltung und Bewegung
- Maßstab ist die **hypothetische Norm / das Leitbild** → **IST-SOLL-Diskrepanz**
- **gestörtes von gesundem Bewegungsverhalten unterscheiden** – Voraussetzung für jedes Behandlungskonzept
- Theorie mit beobachteten Bewegungen abgleichen und Maßnahmen ausprobieren
- Einflussfaktoren erkennen: **biomechanisch, neurophysiologisch, sensomotorisch, psychosomatisch**
- Handlungsfelder: Prävention (primär/sekundär/tertiär), kurative Versorgung, Rehabilitation, Palliativversorgung

**Körperliche Aktivität (WHO):** jede durch Skelettmuskulatur erzeugte Bewegung, die Energie verbraucht – in Freizeit, Sport, Arbeit und Haushalt.

## Bewegungshandlung
Die **kleinste, relativ selbstständige, einem bewussten Ziel untergeordnete Einheit** (Baustein) der motorischen Tätigkeit. Sie entsteht in einer **Handlungssituation** aus **Person** (physiologischer Zustand, Absicht, Motivation), **Aufgabe/Ziel** und **Umwelt** (mechanische, thermodynamische, psychologische Bedingungen).

**Bewegungskompetenz hängt ab von:**
| Bedingung | Inhalt |
|---|---|
| 1 **kognitive Funktionen** (Wissensbasis) | Wahrnehmung, Identifikation und Interpretation von Umwelt, Situation, Objekt |
| 2 **Sensomotorik** | Lage der Körperteile zueinander, Position im Raum und zum Zielobjekt; zielgerichtete motorische Strategie |
| 3 **Emotionen und Motivation** | Gefühle, Interesse, Erfolg → **Goal Setting** |
| 4 **Nutzung exekutiver Funktionen** | Vorbereitung, Planung und Kontrolle → **motorische Hauptbeanspruchungsformen** (Kraft, Ausdauer, Schnelligkeit, Beweglichkeit, Koordination) |

## Motorik
Gesamtheit aller **sensomotorischen Steuerungs- und Regelungsprozesse** sowie biochemischen und biomechanischen Funktionsprozesse, deren sichtbares Ergebnis die zielgerichtete Bewegung ist.

**Die vier Komponenten der Motorik:**
1. **Antizipation** – gedankliche Vorwegnahme von Ergebnis und Verlauf einer Handlung (Eigen-, Fremd-, Objektantizipation); Teil der Koordination
2. **Sensomotorische Systeme** – Informationen aus innerer und äußerer Umwelt aufnehmen, verarbeiten und zweckgerichtet handeln
3. **Biochemische Prozesse** – Energiespeicherung, -gewinnung und -bereitstellung für die Muskelkontraktion
4. **Bewegung** – Ortsveränderung des Körpers und seiner Teile im Raum

## Regulationsebenen der Handlung
| Ebene | Merkmale | Praxis |
|---|---|---|
| **sensomotorisch** | weitgehend **unbewusst/automatisiert**; Zusammenspiel sensorischer und motorischer Anteile; Erfahrene korrigieren über Feedback | automatisiertes Gehen |
| **perzeptiv-begrifflich** | v. a. taktile und kinästhetische Wahrnehmung; **bewusstseinsfähig, aber nicht bewusstseinspflichtig**; bewusste Regulation nur bei groben Abweichungen; **Schaltstelle** zwischen bewusst und unbewusst → bedeutend für das motorische Lernen | Instruktion mit Demo, Bildern, Metaphern, externem Fokus |
| **kognitiv-intellektuell** | Bewegungsplanung, Handlungsbegleitung, Auswertung; bewusst abrufbare Erfahrungen, Wissen und Strategien | Mentaltraining, Taktik |
`,
  cards: [
    ['Zentrale Aufgabe des Faches Bewegungslehre?', 'Systematisches Beobachten und Soll-Ist-Vergleich – gestörtes von gesundem Bewegungsverhalten unterscheiden'],
    ['Definition Bewegungshandlung?', 'Kleinste, relativ selbstständige, einem bewussten Ziel untergeordnete Einheit der motorischen Tätigkeit'],
    ['Drei Elemente einer Handlungssituation?', 'Person (Individuum), Aufgabe/Ziel, Umwelt'],
    ['Vier Bedingungen der Bewegungskompetenz?', 'Kognitive Funktionen, Sensomotorik, Emotionen/Motivation, Nutzung exekutiver Funktionen (Hauptbeanspruchungsformen)'],
    ['Definition Motorik?', 'Gesamtheit sensomotorischer Steuerungs-/Regelungs- sowie biochemischer und biomechanischer Prozesse, deren sichtbares Ergebnis die Bewegung ist'],
    ['Vier Komponenten der Motorik?', 'Antizipation, sensomotorische Systeme, biochemische Prozesse, Bewegung (Ortsveränderung)'],
    ['Was ist Antizipation?', 'Gedankliche Vorwegnahme von Ergebnis und Verlauf einer Handlung; Eigen-, Fremd-, Objektantizipation'],
    ['Drei Regulationsebenen?', 'Sensomotorisch, perzeptiv-begrifflich, kognitiv-intellektuell'],
    ['Merkmal der perzeptiv-begrifflichen Ebene?', 'Bewusstseinsfähig, aber nicht -pflichtig; Schaltstelle zwischen bewusst und unbewusst – wichtig fürs motorische Lernen'],
    ['Sensomotorische Regulationsebene?', 'Weitgehend unbewusste, automatisierte Regulation durch Zusammenspiel sensorischer und motorischer Anteile']
  ],
  quiz: [
    { q: 'Welche Regulationsebene gilt als Schaltstelle zwischen bewussten und unbewussten Prozessen?', o: ['sensomotorisch', 'kognitiv-intellektuell', 'perzeptiv-begrifflich', 'vegetativ'], a: 2 },
    { q: 'Welche ist KEINE der vier Komponenten der Motorik?', o: ['Antizipation', 'Sozialisation', 'biochemische Prozesse', 'Ortsveränderung'], a: 1 },
    { q: 'Die gedankliche Vorwegnahme des Handlungsergebnisses heißt …', o: ['Antizipation', 'Irradiation', 'Retention', 'Ekphorie'], a: 0 },
    { q: 'Worauf zielt die Bedingung „Emotionen und Motivation“?', o: ['Energiebereitstellung', 'Gelenkmechanik', 'Reflexbahnen', 'Goal Setting, Interesse, Erfolg'], a: 3 }
  ],
  oral: [
    { q: 'Eine Patientin übt den Vierfüßlerstand mit diagonal abgehobenem Arm und Bein (asymmetrisches Stützmuster, WS neutral). Welche Voraussetzungen braucht sie nach den vier Bedingungen der Bewegungshandlung?', a: '**Kognitiv:** sie versteht Ziel und Ablauf (WS bleibt neutral, nicht ins Hohlkreuz). **Sensomotorisch:** sie nimmt Lage von Becken und WS wahr und kann Gewicht auf die Stützpunkte verlagern. **Emotional/motivational:** sie sieht den Nutzen (z. B. Rückenstabilität im Alltag), hat Erfolgserlebnisse. **Exekutive Funktionen/Hauptbeanspruchungsformen:** genug Rumpfkraft und Koordination (Gleichgewicht, Kopplung), Beweglichkeit in Schulter und Hüfte. Der PT schafft dafür ruhige Bedingungen, gute Instruktion (externer Fokus, z. B. „Becken bleibt wie ein Tablett waagerecht“) und Feedback.' }
  ],
  sources: 'Einführung BL T24 (Lühmann); Strietzel, Lühmann, Güttig (2022) Der gesunde Athlet; WHO Global Action Plan 2018–2030.'
});

PHYSIO.topic({
  id: 'bl-hauptbeanspruchungsformen',
  subject: 'bewegungslehre', lpe: 1, section: 'Hauptbeanspruchungsformen',
  title: 'Motorische Hauptbeanspruchungsformen, koordinative Fähigkeiten, Tests',
  focus: 'Fünf Hauptbeanspruchungsformen, Ausdauerformen, Mobilität vs. Flexibilität, sieben koordinative Fähigkeiten, Analyse quantitativ/qualitativ, Y-Balance-Test, Wall-Hop-Test, Sensomotorik, Fußgewölbe, Gruppenstunde.',
  body: `
## Fünf motorische Hauptbeanspruchungsformen (mHBF)
**Kraft · Ausdauer · Schnelligkeit · Beweglichkeit · Koordination**
- **Konditionelle** Fähigkeiten (energetisch): Kraft, Ausdauer, (Schnelligkeit)
- **Koordinative** Fähigkeiten (informationell): Koordination, (Schnelligkeit)
- **Beweglichkeit:** **Mobilität** = aktive Bewegungskontrolle eines Bewegungsausmaßes; **Flexibilität** = passive Dehnfähigkeit von Muskeln und Sehnen

**Anforderungsprofil (Beispiel Fußball aus dem Unterricht):** Kraft 20 %, Ausdauer 25 %, Schnelligkeit 15 %, Koordination 25 %, Beweglichkeit 15 %.

## Ausdauer (Steckbrief)
Fähigkeit, eine Belastung möglichst **ohne Ermüdung** durchzuführen und einem ermüdungsbedingten Abbruch **möglichst lange zu widerstehen**.
- **aerob** (lange, moderat – Langstrecke) / **anaerob** (kurz, hoch – Sprint, Intervalle)
- **Muskelausdauer** (lokal), **koordinative** Ausdauer, **allgemeine** vs. **spezifische** Ausdauer
- **Bedeutung in der PT:** Funktionswiederherstellung, Schmerzlinderung (Endorphine), Lebensqualität, Prävention (HKE, Diabetes, Adipositas), psychische Gesundheit
- **Analyse quantitativ:** **6-Minuten-Gehtest** (Strecke), Wiederholungstest (z. B. Kniebeugen bis Ermüdung), **Step-Test** (HF, Erholung). **Qualitativ:** Bewegungsqualität und Haltung bei Ermüdung, **Borg-Skala**, Atmung, Koordination
- **Beeinflussung:** kardiovaskuläres Training (Gehen, Rad, Schwimmen), Muskelausdauertraining (geringe Intensität, viele Wdh), Intervalltraining, Atemtraining, progressive Belastungssteigerung

## Kraft – Mitschrift
**Rekrutierung:** nie werden alle motorischen Einheiten angesteuert (Schutz/„Sparmodus“); die Rekrutierungsrate ist **trainierbar**. Exzentrisches Training ist besonders kraftwirksam (Dehnungsreflex).

## Sieben koordinative Fähigkeiten (nach Hirtz/Meinel-Schnabel)
| Fähigkeit | Inhalt |
|---|---|
| **Differenzierungsfähigkeit** | Bewegungen fein dosieren (Kraft, Zeit, Raum) |
| **Orientierungsfähigkeit** | Lage des Körpers im Raum bestimmen und verändern |
| **Reaktionsfähigkeit** | schnell und zweckmäßig auf Signale reagieren |
| **Kopplungsfähigkeit** | Teilbewegungen zu einer Gesamtbewegung verbinden |
| **Rhythmisierungsfähigkeit** | Rhythmus erfassen und umsetzen |
| **Umstellungsfähigkeit** | Handlung an veränderte Situationen anpassen |
| **Gleichgewichtsfähigkeit** | Gleichgewicht halten oder wiederherstellen (statisch, dynamisch, reaktiv) |
> Merkhilfe aus dem Unterricht: **„DORFKRUG“** (Differenzierung, Orientierung, Reaktion, Kopplung, Rhythmisierung, Umstellung, Gleichgewicht).

## Sensomotorik und Gleichgewicht
Gleichgewicht braucht mehrere „Analysatoren“: **vestibulär, visuell, akustisch, taktil** und **propriozeptiv** (Gelenkstellung, Muskellänge, Muskelspannung, Kraft).

## Tests
- **Y-Balance-Test:** Einbeinstand, Reichweite des freien Beins in drei Richtungen – **anterior (A), posteromedial (PM), posterolateral (PL)**. **Composite Score = (A + PM + PL) : (3 · Beinlänge) · 100**; Seitenvergleich
- **Wall-Hop-Test:** Return-to-Activity-Test; Seitenunterschiede sollen möglichst gering sein
- **Five-Times-Sit-to-Stand**, **Timed-up-and-go**, **6-Minuten-Gehtest**

## Fußgewölbe
Bogenförmige, **elastische Konstruktion aus Knochen, Bändern und Muskeln**. **Funktion:** Gewichtsverteilung auf Groß-/Kleinzehenballen und Ferse, **Stoßdämpfung** (Feder schützt die Gelenke darüber), **Energiespeicherung** (Rebound-Effekt – Sehnen spannen sich beim Auftreten). **Training:** Aktivierung und Stabilisierung durch Kräftigungs- und Wahrnehmungsübungen.

## Gruppenstunde planen (Bewegungserziehung)
| Teil | Inhalt |
|---|---|
| **Einleitung** | Begrüßung, Stundenziel, kurze Erwärmung passend zum Hauptteil |
| **Hauptteil** | 5–6 sinnvoll verbundene Übungen (z. B. Beinkraft: Kniebeuge, Wadenheben, Nordic Hamstrings), Regression/Progression, Belastungsparameter |
| **Schluss** | Entspannung oder freudebetonter Abschluss, Ausblick, Verabschiedung |
Geräte so wählen, dass die Teilnehmenden sie zu Hause haben (Theraband, Powerloop, Stab). Belastung über die **Beanspruchung** kontrollieren (HF, Keuchen, Schwitzen, Muskelzittern). **Mit etwas Gelungenem enden.**
`,
  cards: [
    ['Die fünf motorischen Hauptbeanspruchungsformen?', 'Kraft, Ausdauer, Schnelligkeit, Beweglichkeit, Koordination'],
    ['Mobilität vs. Flexibilität?', 'Mobilität: aktive Kontrolle eines Bewegungsausmaßes. Flexibilität: passive Dehnfähigkeit von Muskeln und Sehnen'],
    ['Definition Ausdauer (Steckbrief)?', 'Belastung möglichst ohne Ermüdung durchführen und dem ermüdungsbedingten Abbruch möglichst lange widerstehen'],
    ['Quantitative Ausdauertests?', '6-Minuten-Gehtest, Wiederholungstest bis Ermüdung, Step-Test'],
    ['Qualitative Ausdaueranalyse?', 'Bewegungsqualität/Haltung bei Ermüdung, Borg-Skala, Atmung und Koordination'],
    ['Die sieben koordinativen Fähigkeiten?', 'Differenzierungs-, Orientierungs-, Reaktions-, Kopplungs-, Rhythmisierungs-, Umstellungs-, Gleichgewichtsfähigkeit'],
    ['Was ist Kopplungsfähigkeit?', 'Teilbewegungen zu einer zielgerichteten Gesamtbewegung verbinden'],
    ['Was ist Umstellungsfähigkeit?', 'Handlungsprogramm an veränderte Situationen anpassen oder umstellen'],
    ['Richtungen beim Y-Balance-Test?', 'Anterior, posteromedial, posterolateral'],
    ['Composite Score des Y-Balance-Tests?', '(A + PM + PL) : (3 · Beinlänge) · 100'],
    ['Funktionen des Fußgewölbes?', 'Gewichtsverteilung, Stoßdämpfung, Energiespeicherung (Rebound)'],
    ['Gliederung einer Gruppenstunde?', 'Einleitung (Ziel, Erwärmung), Hauptteil (5–6 verbundene Übungen), Schluss (Entspannung/Spiel, Ausblick)'],
    ['Welche Analysatoren braucht das Gleichgewicht?', 'Vestibulär, visuell, akustisch, taktil, propriozeptiv']
  ],
  quiz: [
    { q: 'Welche Fähigkeit verbindet Teilbewegungen zur Gesamtbewegung?', o: ['Differenzierung', 'Rhythmisierung', 'Orientierung', 'Kopplung'], a: 3 },
    { q: 'Welche Richtung gehört NICHT zum Y-Balance-Test?', o: ['anterior', 'lateral-kranial', 'posteromedial', 'posterolateral'], a: 1 },
    { q: 'Flexibilität beschreibt …', o: ['die passive Dehnfähigkeit von Muskeln und Sehnen', 'aktive Bewegungskontrolle', 'die Reaktionszeit', 'die Kraftausdauer'], a: 0 },
    { q: 'Welcher Test misst die Ausdauer quantitativ?', o: ['Borg-Skala', 'Beobachtung der Haltung', '6-Minuten-Gehtest', 'Fragebogen zur Motivation'], a: 2 },
    { q: 'Woran erkennt man die Beanspruchung in einer Gruppenstunde?', o: ['am Stundenplan', 'an HF, Keuchen, Schwitzen, Muskelzittern', 'an der Gerätezahl', 'gar nicht'], a: 1 }
  ],
  oral: [
    { q: 'Wie analysieren Sie die Ausdauer eines Patienten in der Untersuchung?', a: '**Quantitativ** mit messbaren Werten: 6-Minuten-Gehtest (Strecke), Step-Test (HF-Verhalten und Erholung), Wiederholungstest bis zur Ermüdung. **Qualitativ** über Beobachtung: Veränderung von Haltung und Bewegungsqualität bei Ermüdung, Atmung, Koordination, subjektive Anstrengung nach Borg. Beides kombiniert ergibt das Bild; Verlaufskontrolle mit denselben Tests.' }
  ],
  sources: 'BL-Hefter: Steckbrief Hauptbeanspruchungsformen, Mitschrift; Bewegungserziehung T24 (Lühmann); Handout Fußgewölbe.'
});

PHYSIO.topic({
  id: 'bl-motorisches-lernen',
  subject: 'bewegungslehre', lpe: 2, section: 'Motorisches Lernen',
  title: 'Motorisches Lernen: Begriffe, Voraussetzungen, Gedächtnis',
  focus: 'Definition, Abgrenzung motorisches Lernen/Kontrolle/Leistung, Zweck, Motivation (intrinsisch/extrinsisch, Selbstwirksamkeit), Gedächtnissysteme, Teilabläufe des Lernens.',
  body: `
## Definition
Motorisches Lernen ist der **zielgerichtete Übungsprozess** des **Vorbereitens, Erlernens, Festigens und Anwendens** von Bewegungshandlungen bzw. motorischen Fertigkeiten sowie des Aneignens der komplexen motorischen Handlungsfähigkeit.
> In der Physiotherapie entsteht Lernerfolg nicht durch bloßes Wiederholen, sondern durch **wiederholte positive Erfahrungen mit Lösungsstrategien**.

| Motorisches Lernen | Motorische Kontrolle | Motorische Leistung |
|---|---|---|
| innere Prozesse, die durch Übung und Erfahrung zu **relativ stabilen neuronalen Veränderungen** (**Neuroplastizität**) führen | Fähigkeit, Bewegungsmechanismen zu **regulieren** (Aktivieren/Entspannen von Muskelgruppen, um Gelenke zu bewegen oder zu stabilisieren) | **vorübergehende** Leistungsveränderung, während der Übungseinheit beobachtbar – Hinweis auf, aber kein Beweis für Lernen |

**Zweck:** Pyramide **motorische Grundeigenschaften** (Kraft, Ausdauer, Schnelligkeit, Koordination, Beweglichkeit) → **motorische Fertigkeiten** → **motorische Handlungsfähigkeit**. Kognitive, soziale und emotionale Lernfortschritte sind **Mittel zum Zweck**, nicht Ziel.

## Voraussetzungen
- **Zielformulierung:** gemeinsam (Shared Decision Making), **SMART**
- **Motivation** – Prozess der Initiierung, Steuerung und Aufrechterhaltung von Aktivität; **intrinsisch** (aus der Sache) vs. **extrinsisch** (Belohnung, Druck)
- **Selbstwirksamkeit:** Überzeugung, sich in einer Situation angemessen verhalten und Leistung bringen zu können
- **Variable Motivationsfaktoren:** persönlich (Zielorientierung, Selbstwahrnehmung, affektive Erfahrungen), sozial/umweltbezogen (Personal-Patienten-Interaktion, Gruppendynamik, Familie, soziokulturelle Einflüsse)

## Gedächtnis
| implizit (prozedural, unbewusst) | explizit (deklarativ, bewusst) |
|---|---|
| **prozedurales Gedächtnis** (motorische Fertigkeiten, z. B. Autofahren), **Priming** | **episodisch** (Ereignisse, Autobiografie), **semantisch** (Fakten, Wortbedeutungen) |
| Basalganglien, **Kleinhirn**, supplementär-motorisches Areal, sensomotorischer Kortex | **Hippocampus**, limbisches System, Kortexregionen |

| Speicher | Kapazität | Dauer |
|---|---|---|
| sensorisches (Ultrakurzzeit-)Gedächtnis | groß | < 1 s |
| primäres (Kurzzeit-)Gedächtnis | **ca. 7 Chunks** | Sekunden bis Minuten |
| sekundäres Gedächtnis | groß | Minuten bis Jahre (Vergessen durch Interferenz) |
| tertiäres Gedächtnis | groß | kein Vergessen |

**Teilabläufe des Lernens:** 1 Informationsaufnahme über die Sinnesorgane → 2 Auswahl (Filterung) → 3 Speicherung (**Engramm**) → 4 Verknüpfung mit Bekanntem → 5 Reaktivierung (**Ekphorie**).
**Speicherung fördern:** Elaboration (Vernetzung), Rehearsal (Üben/Anwenden), Bedeutsamkeit, positiver emotionaler Zustand, Interesse.
`,
  cards: [
    ['Definition motorisches Lernen?', 'Zielgerichteter Übungsprozess des Vorbereitens, Erlernens, Festigens und Anwendens von Bewegungshandlungen und Aneignens motorischer Handlungsfähigkeit'],
    ['Motorisches Lernen vs. motorische Leistung?', 'Lernen: relativ stabile neuronale Veränderung (Neuroplastizität). Leistung: vorübergehend, in der Übungseinheit beobachtbar'],
    ['Was ist motorische Kontrolle?', 'Fähigkeit, Bewegungsmechanismen durch Aktivieren/Entspannen von Muskelgruppen zu regulieren, um Gelenke zu bewegen oder zu stabilisieren'],
    ['Wodurch entsteht Lernerfolg in der PT?', 'Durch wiederholte positive Erfahrungen mit Lösungsstrategien – nicht durch bloßes Wiederholen'],
    ['Was ist Selbstwirksamkeit?', 'Überzeugung, sich in einer Situation angemessen verhalten und die nötige Leistung erbringen zu können'],
    ['Implizites Gedächtnis – Formen und Strukturen?', 'Prozedurales Gedächtnis und Priming; Basalganglien, Kleinhirn, SMA, sensomotorischer Kortex'],
    ['Explizites Gedächtnis – Formen?', 'Episodisch (Ereignisse) und semantisch (Fakten); Hippocampus, limbisches System'],
    ['Kapazität des Kurzzeitgedächtnisses?', 'Ca. 7 Chunks'],
    ['Teilabläufe des Lernens?', 'Aufnahme → Filterung → Speicherung (Engramm) → Verknüpfung → Reaktivierung (Ekphorie)']
  ],
  quiz: [
    { q: 'Welche Gedächtnisform speichert das Fahrradfahren?', o: ['semantisch', 'episodisch', 'prozedural', 'sensorisch'], a: 2 },
    { q: 'Was beschreibt die motorische Leistung?', o: ['vorübergehende, beobachtbare Leistungsveränderung', 'dauerhafte neuronale Veränderung', 'Gedächtnisabruf', 'Reflexbogen'], a: 0 },
    { q: 'Wie heißt das Abrufen einer gespeicherten Information?', o: ['Engramm', 'Irradiation', 'Priming', 'Ekphorie'], a: 3 },
    { q: 'Welche Struktur ist v. a. für das explizite Gedächtnis wichtig?', o: ['Kleinhirn', 'Hippocampus', 'Rückenmark', 'Basalganglien'], a: 1 }
  ],
  oral: [],
  sources: 'Motorisches Lernen 2024 (Lühmann); Andres et al. 2012; Olivier et al. 2013; Gruber 2011.'
});

PHYSIO.topic({
  id: 'bl-lernphasen',
  subject: 'bewegungslehre', lpe: 2, section: 'Motorisches Lernen',
  title: 'Phasen des motorischen Lernens (Meinel/Schnabel, Fitts & Posner, Bernstein)',
  focus: 'Vier Lernphasen mit Erscheinungsbild, Methodik und Neurophysiologie; kognitiv-assoziativ-autonom; Freiheitsgrade nach Bernstein.',
  body: `
## Lernphasen nach Meinel/Schnabel (Weineck)
| Phase | Erscheinungsbild | Methodik | Neurophysiologie |
|---|---|---|---|
| **1 Vermittlung und Erfassung** | Bekanntmachen der Bewegung, Handlungsplan entsteht | Vorstellung vom Gesamtablauf vermitteln (verbal, optisch, kinästhetisch); Vorübungen | erste Erregungsfelder |
| **2 Grobkoordination** | **übermäßiger/falscher Krafteinsatz**, stockend, eckig, zu kleiner Umfang, falsches Tempo, wenig Präzision | ganzheitliches Grundmuster, **einfache, akzentuierte Anweisungen**, reduzierte Bedingungen; Fehler dürfen auftreten; nur so viel Hilfe wie nötig | **Irradiation:** Erregung breitet sich aus, überwiegt die Hemmung → unökonomische Mitinnervation |
| **3 Feinkoordination** | angemessener Krafteinsatz, zweckmäßiger Rhythmus, **Bewegungsfluss**, zunehmende Präzision | Einzelphasen herauslösen und bewusst üben, standardisierte Bedingungen, Idealbild als Vorbild | **Konzentration** der Erregung auf nötige Zentren; Balance noch labil, braucht optische/sensorische Kontrolle |
| **4 Festigung, Vervollkommnung, variable Verfügbarkeit** | **Präzision, Konstanz, Harmonie**, auch unter schwierigen/ungewohnten Bedingungen (Perturbationen) | **variables Üben** unter wechselnden Bedingungen | **Automatisierung**; Aufmerksamkeit frei für Umwelt und kritische Punkte |

## Fitts & Posner
| Phase | Aufmerksamkeit | Automatismus |
|---|---|---|
| **kognitiv** („Was muss ich tun?“) | hoch | gering |
| **assoziativ** („Wie mache ich es?“) | weniger | mehr |
| **autonom** | gering | hoch |

## Bernstein – Freiheitsgrade
1. Zahl der zu kontrollierenden **Freiheitsgrade wird reduziert** („Einfrieren“, steife Bewegung)
2. Freiheitsgrade werden schrittweise **freigegeben** und kontrolliert
3. **sämtliche Freiheitsgrade** werden genutzt, auch reaktive Kräfte → ökonomische Bewegung

> **Fallbeispiel Herr W.** (73 J., pertrochantäre Femurfraktur mit Gammanagel): „versteift“ beim Gehen das Knie → reduzierte Schwungbeinphase – typisch für die frühe Phase (Freiheitsgrade eingefroren, Grobkoordination).
`,
  cards: [
    ['Vier Lernphasen nach Meinel/Schnabel?', 'Vermittlung/Erfassung, Grobkoordination, Feinkoordination, Festigung/variable Verfügbarkeit'],
    ['Erscheinungsbild der Grobkoordination?', 'Übermäßiger Krafteinsatz, stockend, eckig, zu kleiner Umfang, falsches Tempo, wenig Präzision'],
    ['Neurophysiologie der Grobkoordination?', 'Irradiation – Erregung breitet sich aus und überwiegt die Hemmung, unökonomische Mitinnervation'],
    ['Erscheinungsbild der Feinkoordination?', 'Angemessener Krafteinsatz, Rhythmus, Bewegungsfluss, zunehmende Präzision'],
    ['Neurophysiologie der Feinkoordination?', 'Konzentration der Erregung auf notwendige Zentren; noch labil, braucht sensorische/optische Kontrolle'],
    ['Merkmale der Festigungsphase?', 'Präzision, Konstanz, Harmonie auch unter wechselnden Bedingungen; Automatisierung; variables Üben'],
    ['Phasen nach Fitts & Posner?', 'Kognitiv (hohe Aufmerksamkeit), assoziativ, autonom (hoher Automatismus)'],
    ['Phasen nach Bernstein?', '1 Freiheitsgrade reduziert, 2 schrittweise freigegeben, 3 alle Freiheitsgrade genutzt']
  ],
  quiz: [
    { q: 'In welcher Phase findet Irradiation statt?', o: ['Feinkoordination', 'Grobkoordination', 'Festigung', 'autonome Phase'], a: 1 },
    { q: 'Welche Phase bei Fitts & Posner hat den höchsten Automatisierungsgrad?', o: ['kognitiv', 'assoziativ', 'autonom', 'Erfassung'], a: 2 },
    { q: 'Was kennzeichnet die erste Phase nach Bernstein?', o: ['Freiheitsgrade werden eingefroren/reduziert', 'alle Freiheitsgrade frei', 'reaktive Kräfte genutzt', 'Automatisierung'], a: 0 },
    { q: 'Welche Übungsform passt zur Festigungsphase?', o: ['nur Demonstration', 'manuelle Führung', 'Teilübungen unter Idealbedingungen', 'variables Üben unter wechselnden Bedingungen'], a: 3 }
  ],
  oral: [
    { q: 'Ihr Patient lernt nach Knie-TEP wieder Treppensteigen. Beschreiben Sie Ihr Vorgehen entlang der Lernphasen.', a: '**Erfassung:** Ablauf erklären und zeigen (Bild/Demo), Vorübungen (Gewichtsübernahme, Stufe hoch). **Grobkoordination:** einfache, akzentuierte Anweisungen, externer Fokus („Fuß ganz auf die Stufe stellen“), Geländer als Sicherheit, Fehler zulassen, nicht überinformieren. **Feinkoordination:** Teilphasen gezielt üben (z. B. exzentrisches Abwärts), Rhythmus und Achsen korrigieren, Feedback zunehmend sparsamer. **Festigung:** variabel üben – andere Stufenhöhen, mit Tasche, ohne Geländer, Doppelaufgabe – bis der Ablauf automatisiert ist.' }
  ],
  sources: 'Motorisches Lernen 2024 (Lühmann) nach Weineck 2004; Mitschrift BL; Fallbeispiel Herr Wolteritz.'
});

PHYSIO.topic({
  id: 'bl-optimal-lernstrategien',
  subject: 'bewegungslehre', lpe: 2, section: 'Motorisches Lernen',
  title: 'OPTIMAL-Theorie, Instruktion, Feedback und Lernstrategien (Lernrad)',
  focus: 'Erhöhte Erwartungen, Autonomie, externer Fokus, Goal-Action Coupling; Vermittlungsregeln; Instruktionsarten; Feedbackarten und -zeitpunkt; Lernrad und Lernstrategien mit Fallbeispiel.',
  body: `
## OPTIMAL-Theorie (Wulf & Lewthwaite 2016)
**O**ptimizing **P**erformance **T**hrough **I**ntrinsic **M**otivation and **A**ttention for **L**earning – drei Faktoren wirken über **Goal-Action Coupling** (bessere Vernetzung aufgabenrelevanter Hirnareale → ökonomischere Bewegung):
| Faktor | Inhalt | Praxis – so besser | so besser nicht |
|---|---|---|---|
| **Erhöhte Erwartungen** (motivational) | positive Rückmeldung, **großzügige Erfolgsdefinition**, Lernbarkeit betonen → **Dopamin** fördert Leistung und **Konsolidierung**; Herausforderung + Erfolg ist am wirksamsten | „Die meisten Patienten Ihrer Altersgruppe profitieren davon.“ / „Der letzte Sprung war sehr gut. Noch einmal!“ | „Ob das in Ihrem Fall hilft, werden wir sehen.“ |
| **Autonomie** (motivational) | Grundbedürfnis; Wahlmöglichkeiten (Reihenfolge, Gerät, wann Feedback/Demo, Übungsumfang) – sogar kleine, aufgabenfremde Wahl hilft; reduziert Stress | „Mit welcher der beiden Übungen möchtest du beginnen?“ | „Wir fangen mit der Übung ohne Gerät an.“ |
| **Externer Aufmerksamkeitsfokus** | Fokus auf den **Effekt** der Bewegung statt auf Körperteile → höhere Automatisierung, Effektivität und Effizienz; gilt für alle Alters- und Leistungsgruppen, auch Parkinson und Schlaganfall | „Halten Sie das Kippbrett so ruhig wie möglich.“ | „Bewegen Sie Ihre Füße so wenig wie möglich.“ |

**Interner Fokus** (auf Gelenke, Muskeln) stört die Automatismen; sinnvoll eher später zur Selbstanalyse – Ziel ist, dass der Patient **ohne PT** korrekt üben kann.

## Neue Inhalte vermitteln – 7 Regeln
1. **überflüssige Reize ausschalten** (Unruhe, Publikumsverkehr, Zeitdruck)
2. **Aufmerksamkeit lenken** (externer Fokus, Aufgabenspezifik, wesentliche Anteile)
3. **Informationsmenge reduzieren** (Zielbewegung in Teilbewegungen zerlegen)
4. **bewusster Umgang mit Zusatzinformationen** – sparsam korrigieren, **Schlüsselwörter, Bilder, Metaphern**, Hilfsmittel (Sitzkeil); „Frage viel und urteile wenig!“
5. **Zeitspanne zwischen den Versuchen** beachten
6. **Verknüpfung mit Bekanntem** – Transfer passiert nicht automatisch (Leg Extension ≠ besseres Treppensteigen)
7. **mit erfolgreicher (Teil-)Zielbewegung enden**

## Instruktion
| Art | Fokus | Beispiel |
|---|---|---|
| **verbal** | – | kurz, genau, präzise |
| **visuell** | extern | Demonstration, akzentuierte Gestik, Video |
| **taktil** | extern | Ball mit der Stirn berühren, Stufenhöhe, Untergrund, manuelle Führung |
| **propriozeptiv** | intern | Gelenkstellungen spüren |

## Feedback
- **Selbstfeedback** (Eigeninformation) zuerst erfragen: „Wie fanden Sie die Bewegung?“ – Ziel ist **Unabhängigkeit** von äußerer Information
- **Fremdfeedback** (erweitertes Feedback): **Knowledge of Result** (Ergebnis) bzw. Knowledge of Performance (Ausführung); zu viel Fremdfeedback macht abhängig (**Guidance-Hypothese**)
- **Zeitpunkt:** **Prä-Fremdinformations-Intervall** 5–30 s (Bewegungsende → Feedback), **Post-Fremdinformations-Intervall** 5–120 s (Feedback → neuer Versuch)

## Lernrad (Huber, Cox Steck, Erzer Lüscher)
„Farbpalette“ zur individuellen Gestaltung: **Verhaltensziel · Lernphasen · Lernformen** (implizit/explizit) · **Motivation** (Selbstwirksamkeit, Erwartung, Autonomie) · **Transfer** (Aufgaben-/Umweltspezifität) · **Instruktion** (externer/interner Fokus) · **Feedback** · **Intensität** (Challenge Point, Pausen, Schlaf, Eigentraining) · **Lernstrategien**.

**Lernstrategien:**
| Strategie | Kern |
|---|---|
| **Trial and Error** | ausprobieren, Fehler selbst erkennen und korrigieren; Variabilität nötig; PT greift nur bei Gefahr ein |
| **Teil- vs. Gesamtaufgabe** | serielle Aufgaben (Rollstuhltransfer, Jacke anziehen) zerlegbar; **hoch organisierte** Aufgaben (Gehen) als Ganzes üben |
| **manuelle Führung** | in frühen Stadien hilfreich, aber **so kurz wie möglich** – sonst Abhängigkeit |
| **fehlerfreies Lernen** | v. a. bei kognitiven Einschränkungen, implizit |
| **Analogielernen**, **beobachtendes Lernen**, **mentales Training** | Bilder/Metaphern, Modell beobachten, Bewegungsvorstellung |
| **Repetition without Repetition** | Wiederholung mit Variation (verschiedene Sitzhöhen, verschiedene Gegenstände greifen) |
| **Kraft-Kontroll- vs. Momentum-Strategie** | langsam/sicher vs. schwungvoll/effizient beim Aufstehen |

> **Fallbeispiel Herr Fischer** (Hemiparese links, Transfer Rollstuhl → Bett): **implizites** Lernen wegen reduzierter Konzentration; **externer Fokus** („Berühren Sie den Stuhl, er soll ruhig stehen bleiben“); **Part Practice** des Aufstehens; Trial and Error; erst **Selbst-**, dann **Fremdfeedback** über den Effekt; **Erwartung** durch Erfolgsbeispiel; Intensität bis zum **Challenge Point** (ca. 15 Wdh), danach ≥ 30 min Pause; Eigentraining 2 × 15 Wdh täglich.
`,
  cards: [
    ['Wofür steht OPTIMAL?', 'Optimizing Performance Through Intrinsic Motivation and Attention for Learning (Wulf & Lewthwaite)'],
    ['Die drei Faktoren der OPTIMAL-Theorie?', 'Erhöhte Erwartungen, Autonomie, externer Aufmerksamkeitsfokus'],
    ['Was ist Goal-Action Coupling?', 'Mechanismus der OPTIMAL-Theorie: bessere Verbindung von Ziel und Handlung durch Vernetzung aufgabenrelevanter Hirnareale → ökonomischere Bewegung'],
    ['Warum wirken erhöhte Erwartungen?', 'Dopaminfreisetzung verbessert die aktuelle Leistung und die Konsolidierung des Gelernten'],
    ['Wie fördert man Autonomie?', 'Wahlmöglichkeiten: Reihenfolge, Gerät, wann Feedback/Demonstration, Übungsumfang'],
    ['Externer vs. interner Fokus?', 'Extern: Effekt der Bewegung (Kippbrett ruhig halten). Intern: Körperteile/Gelenke (Füße ruhig halten) – extern lernt besser und automatischer'],
    ['Sieben Regeln zur Vermittlung neuer Inhalte?', 'Störreize ausschalten, Aufmerksamkeit lenken, Informationsmenge reduzieren, Zusatzinfos sparsam, Zeitspanne beachten, mit Bekanntem verknüpfen, mit Erfolg enden'],
    ['Instruktionsarten?', 'Verbal, visuell, taktil (extern), propriozeptiv (intern)'],
    ['Prä- und Post-Fremdinformations-Intervall?', 'Prä-FI 5–30 s (Bewegung → Feedback); Post-FI 5–120 s (Feedback → neue Bewegung)'],
    ['Was besagt die Guidance-Hypothese?', 'Zu viel Fremdfeedback führt zur Abhängigkeit und schwächt das Lernen'],
    ['Wann übt man eine Teilaufgabe, wann die Gesamtaufgabe?', 'Serielle, zerlegbare Aufgaben (Transfer) in Teilen; hoch organisierte, fortlaufende Aufgaben (Gehen) als Ganzes'],
    ['Was ist Repetition without Repetition?', 'Wiederholung einer Aufgabe mit Variationen (z. B. Aufstehen von verschiedenen Sitzhöhen)'],
    ['Was ist der Challenge Point?', 'Punkt, an dem Ermüdung die Bewegung deutlich schwerer bzw. unkoordinierter macht – optimale Übungsintensität'],
    ['Risiko der manuellen Führung?', 'Abhängigkeit – nur so kurz wie möglich einsetzen und abbauen']
  ],
  quiz: [
    { q: 'Welche Anweisung erzeugt einen externen Fokus?', o: ['„Spannen Sie den Quadrizeps an.“', '„Halten Sie das Kippbrett ruhig.“', '„Strecken Sie den Ellenbogen.“', '„Bewegen Sie die Füße nicht.“'], a: 1 },
    { q: 'Welcher Faktor gehört NICHT zur OPTIMAL-Theorie?', o: ['Autonomie', 'externer Fokus', 'manuelle Führung', 'erhöhte Erwartungen'], a: 2 },
    { q: 'Welche Formulierung fördert Autonomie?', o: ['„Mit welcher Übung möchten Sie beginnen?“', '„Ich habe Ihren Plan erstellt.“', '„Wir machen zuerst Übung A.“', '„Machen Sie es wie ich.“'], a: 0 },
    { q: 'Welche Aufgabe sollte eher als Gesamtaufgabe geübt werden?', o: ['Jacke anziehen', 'Rollstuhltransfer', 'Bremsen feststellen', 'Gehen auf unebenem Boden'], a: 3 },
    { q: 'Was sollte nach einer Bewegung zuerst kommen?', o: ['ausführliche Korrektur', 'Selbstfeedback des Patienten', 'neue Übung', 'Pause von 10 min'], a: 1 }
  ],
  oral: [
    { q: 'Gestalten Sie für Herrn W. (73 J., pertrochantäre Femurfraktur, versteift das Knie beim Gehen, möchte wieder selbstständig auf seinem Grundstück unterwegs sein) einen motorischen Lernprozess nach OPTIMAL.', a: '**Ziel** gemeinsam und SMART festlegen (z. B. ohne Rollator sicher zum Hühnerstall gehen). **Erhöhte Erwartungen:** Lernbarkeit betonen („Patienten nach so einer OP lernen das meist schnell wieder“), Erfolg großzügig definieren, Gelungenes loben. **Autonomie:** Wahl der Übungsreihenfolge, wann Feedback kommt, Übungsort (Garten/Flur). **Externer Fokus:** „Schieben Sie das Knie Richtung Markierung“ oder über ein kleines Hindernis steigen statt „Knie beugen“. **Strategien:** variabel üben (Repetition without Repetition – Untergrund, Tempo, Aufstehen aus verschiedenen Höhen), Gehen als Gesamtaufgabe, einzelne Defizite (Hüftextension/-abduktion) gezielt kräftigen. **Feedback:** erst Selbstfeedback, dann sparsames Fremdfeedback über den Effekt. **Intensität:** bis zum Challenge Point, Eigentraining vereinbaren, mit Erfolg enden. Verlauf mit TUG, 5×Sit-to-Stand, 6-Minuten-Gehtest.' }
  ],
  sources: 'Wulf G. (2018) Die OPTIMAL-Theorie motorischen Lernens, pt 4/2018; Huber, Cox Steck, Erzer Lüscher, physiopraxis 3/20; Huber & Janssen (2022) Kap. 2.8; Motorisches Lernen 2024 (Lühmann); Aufgaben motorisches Lernen I–III.'
});
