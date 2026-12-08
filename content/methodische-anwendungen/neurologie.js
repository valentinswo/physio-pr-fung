/* Methodische Anwendung – Neurologie
   Grundlage: Unterricht PT-Neurologie (MBFS): neurologische Syndrome, Schlaganfall, Befund und Assessments (u. a. Thomas et al., neuroreha 2016),
   Lagerung und Behandlung bei Hemiparese, Orientierungsfragen Hemiparese-Testat (E. Mutke). Inhalte paraphrasiert. */

PHYSIO.topic({
  id: 'ma-neuro-syndrome',
  subject: 'methodische-anwendungen', lpe: 4, section: 'Grundlagen',
  title: 'Neurologische Syndrome: zentrale, periphere, myogene und myasthene Lähmung, Basalganglien, Ataxie, Sensibilität',
  focus: 'Schädigungsort und Symptome der zentralen vs. peripheren Lähmung, Kennzeichen der Spastik, myogene (Muskeldystrophie) und myasthene Lähmung, hypokinetisch-hypertones (Parkinson) und hyperkinetisch-hypotones Syndrom, zerebelläre Ataxie, Sensibilitätsstörungen.',
  body: `
## Zentrale vs. periphere Lähmung
| | **zentrale Lähmung** (1. motorisches Neuron) | **periphere Lähmung** (2. motorisches Neuron) |
|---|---|---|
| Ort | Kortex, Pyramidenbahn (Tractus corticospinalis, corticonuclearis), extrapyramidale Bahnen, Rückenmark | Vorderhornzelle, vordere Wurzel, Plexus, peripherer Nerv, motorischer Hirnnerv |
| Tonus | akut **schlaff**, später **spastisch** (dissoziiert) | **schlaff (hypoton)** |
| Reflexe | Muskeldehnungsreflexe **gesteigert**, **Klonus**, **pathologische Reflexe (Babinski)** | **abgeschwächt bis erloschen** |
| Atrophie | gering (Inaktivität) | **neurogene Atrophie**, Faszikulationen |
| Motorik | Störung v. a. der **Willkür- und Feinmotorik**, Bewegungen in **Synergien/Massenmustern**, assoziierte Reaktionen | Ausfall einzelner Muskeln im Versorgungsgebiet |
| Sensibilität | je nach Ort | oft mitbetroffen (Dermatom/Nervengebiet), evtl. vegetative Störungen |
| Ursachen | **Schlaganfall**, SHT, MS, Tumor, Entzündung, frühkindliche Hirnschäden, RM-Verletzung | Druckschäden/Engpass (Karpaltunnel), Bandscheibenvorfall, Polyneuropathie, Plexusparese, Polio, ALS (beides), Fazialisparese |

- **Plegie** = komplette Lähmung (Kraftgrad 0) · **Parese** = inkomplette Lähmung (KG 1–4) · Mono-, Para-, **Hemi-**, Tetraparese
- **Spastik**: geschwindigkeitsabhängiger, **federnder Widerstand** gegen passive Dehnung, **Taschenmesserphänomen**, betrifft Agonisten und Antagonisten unterschiedlich (v. a. Antischwerkraftmuskeln: Arm-Flexoren, Bein-Extensoren → **Wernicke-Mann-Haltung**), gesteigerte Reflexe, Klonus
- **Rigor** (Parkinson) dagegen: geschwindigkeitsunabhängiger, **wächserner** Widerstand, **Zahnradphänomen**

## Myogene und myasthene Lähmung
- **Muskeldystrophie** (Dystrophin defekt, X-chromosomal-rezessiv): **Duchenne** (maligne, Lebenserwartung ca. 40 J.) und **Becker-Kiener** (benigne, Gehfähigkeit oft bis 40–60 J.); symmetrische Schwäche, Sensibilität nie betroffen
- **Myasthenia gravis**: Autoimmunerkrankung, Antikörper gegen ACh-Rezeptoren der motorischen Endplatte → **belastungsabhängige Ermüdung**: Ptosis, Doppelbilder, verwaschene Sprache, Schluck- und Atemschwäche

## Basalganglien-Syndrome
- **hypokinetisch-hypertones Syndrom (Parkinson)**: Untergang dopaminerger Zellen der **Substantia nigra** → Trias **Akinese/Bradykinese, Rigor, Ruhetremor** + **posturale Instabilität**, Bradyphrenie, vegetative Störungen; kleinschrittiger Gang, Freezing, Mikrographie, Hypomimie
- **hyperkinetisch-hypotones Syndrom**: **Chorea Huntington**, **Ballismus** (Schleuderbewegungen von proximal), **Athetose** (langsam, wurmartig, distal), **Dystonie** (anhaltende Fehlhaltung, z. B. Schiefhals)

## Koordinationsstörungen (Kleinhirn, Hinterstrang)
- **zerebelläre Ataxie**: Fehler in Kraft, Richtung, Beschleunigung, Amplitude → Gang-, Rumpf-, Gliedmaßenataxie, **Intentionstremor**, **Dysmetrie** (Hypermetrie), **Dysdiadochokinese**, fehlender Rebound, **skandierende Sprache**, Nystagmus, Hypotonie
- **sensible (spinale) Ataxie**: durch gestörte Tiefensensibilität (Hinterstrang, Polyneuropathie) – verstärkt bei **Augenschluss** (Romberg positiv)

## Sensibilitätsstörungen
- **Oberflächensensibilität**: Hypo-/Hyper-/Anästhesie, Thermhypästhesie, Hypo-/Hyperalgesie, Parästhesien
- **Tiefensensibilität**: Lage-, Bewegungs-, Kraftsinn → Ataxie
- Ursachen: Polyneuropathie (Diabetes, Alkohol), MS, Engpasssyndrome, Rückenmarkschäden, Schlaganfall (Thalamus, Gyrus postcentralis)
`,
  cards: [
    ['Wo liegt die Schädigung bei einer zentralen Lähmung?', 'Im 1. motorischen Neuron: Kortex, Pyramidenbahn/extrapyramidale Bahnen bis zum Rückenmark.'],
    ['Wo liegt die Schädigung bei einer peripheren Lähmung?', 'Im 2. motorischen Neuron: Vorderhornzelle, vordere Wurzel, Plexus, peripherer Nerv, motorischer Hirnnerv.'],
    ['Nenne Symptome einer zentralen Lähmung.', 'Kraft-, ROM- und Geschwindigkeitsminderung, gestörte Willkür-/Feinmotorik, Synergien, akut schlaff später spastisch, gesteigerte Reflexe, Klonus, Babinski, assoziierte Reaktionen.'],
    ['Nenne Symptome einer peripheren Lähmung.', 'Schlaffe Parese, Hypo-/Areflexie, neurogene Atrophie, Faszikulationen, oft Sensibilitäts- und vegetative Störungen im Versorgungsgebiet.'],
    ['Unterschied Plegie und Parese?', 'Plegie = komplette Lähmung (Kraftgrad 0), Parese = inkomplette Lähmung (Kraftgrad 1–4).'],
    ['Kennzeichen der Spastik?', 'Geschwindigkeitsabhängiger federnder Widerstand gegen passive Dehnung, Taschenmesserphänomen, gesteigerte Reflexe, Klonus, ungleiche Verteilung (Antischwerkraftmuskeln).'],
    ['Unterschied Spastik und Rigor?', 'Spastik: geschwindigkeitsabhängig, federnd, Taschenmesser. Rigor: geschwindigkeitsunabhängig, wächsern, Zahnradphänomen.'],
    ['Was ist die Wernicke-Mann-Haltung?', 'Typisches spastisches Muster nach Schlaganfall: Arm in Flexion/Innenrotation/Pronation, Bein in Extension mit Spitzfuß (Zirkumduktion beim Gehen).'],
    ['Was ist die Ursache der Muskeldystrophie Duchenne?', 'Fehlendes/defektes Dystrophin, X-chromosomal-rezessiv vererbt.'],
    ['Was passiert bei Myasthenia gravis?', 'Antikörper blockieren/zerstören ACh-Rezeptoren an der motorischen Endplatte – belastungsabhängige Muskelschwäche (Ptosis, Doppelbilder, Schluck-/Atemschwäche).'],
    ['Symptom-Trias des Parkinson-Syndroms?', 'Akinese/Bradykinese, Rigor, Ruhetremor (dazu posturale Instabilität).'],
    ['Ursache des idiopathischen Parkinson-Syndroms?', 'Untergang dopaminerger Neurone der Substantia nigra.'],
    ['Nenne hyperkinetische Syndrome.', 'Chorea Huntington, Ballismus, Athetose, Dystonie.'],
    ['Symptome der zerebellären Ataxie?', 'Gang-/Rumpf-/Gliedmaßenataxie, Intentionstremor, Dysmetrie, Dysdiadochokinese, fehlender Rebound, skandierende Sprache, Nystagmus, Hypotonie.'],
    ['Wie unterscheidet man sensible und zerebelläre Ataxie?', 'Die sensible Ataxie verschlechtert sich deutlich bei Augenschluss (Romberg positiv), die zerebelläre kaum.'],
    ['Welche Qualitäten gehören zur Tiefensensibilität?', 'Lage-/Stellungssinn, Bewegungssinn, Kraftsinn.']
  ],
  quiz: [
    { q: 'Welches Zeichen spricht für eine zentrale Lähmung?', o: ['positiver Babinski', 'Faszikulationen', 'Areflexie', 'neurogene Atrophie'], a: 0 },
    { q: 'Was ist typisch für eine periphere Lähmung?', o: ['Klonus', 'schlaffer Tonus mit Areflexie', 'Spastik', 'assoziierte Reaktionen'], a: 1 },
    { q: 'Das Zahnradphänomen ist typisch für …', o: ['Spastik', 'Rigor', 'Ataxie', 'Myasthenie'], a: 1 },
    { q: 'Welches Symptom gehört zur zerebellären Ataxie?', o: ['Ruhetremor', 'Rigor', 'Intentionstremor', 'Ptosis'], a: 2 },
    { q: 'Wo liegt die Störung bei Myasthenia gravis?', o: ['Vorderhornzelle', 'Kleinhirn', 'Substantia nigra', 'motorische Endplatte'], a: 3 },
    { q: 'Was verschlechtert eine sensible Ataxie deutlich?', o: ['Augenschluss', 'Wärme', 'Sprechen', 'Sitzen'], a: 0 }
  ],
  oral: [
    { q: 'Nennen Sie Symptome, die eine zentrale Lähmung charakterisieren! (Testat 1)', a: `- Kraft-, Bewegungsausmaß- und Geschwindigkeitsminderung, v. a. Willkür- und Feinmotorik
- Bewegungen in Synergien/Massenmustern, assoziierte Reaktionen
- Tonus akut schlaff, später spastisch (federnd, Taschenmesser)
- gesteigerte Muskeldehnungsreflexe, Klonus, Babinski
- evtl. Sensibilitäts-, Wahrnehmungs-, Sprachstörungen` },
    { q: 'Welche Strukturen können bei Hemiparese geschädigt sein? Nennen Sie Ursachen! (Testat 2/3)', a: `- motorischer Kortex (Gyrus praecentralis), Capsula interna, Hirnstamm, Pyramidenbahn (kontralateral bis zur Kreuzung), Basalganglien, Thalamus
- Ursachen: Schlaganfall (Ischämie, Blutung), SHT, Tumor, MS, Entzündung (Enzephalitis), Hypoxie` }
  ],
  sources: 'Unterricht PT-Neurologie „Neurologische Syndrome“ (MBFS); Lehrbuch Physiotherapie in der Neurologie (Thieme).'
});

PHYSIO.topic({
  id: 'ma-neuro-schlaganfall',
  subject: 'methodische-anwendungen', lpe: 4, section: 'Schlaganfall',
  title: 'Schlaganfall: Formen, Akutversorgung, neuropsychologische Störungen, Plastizität',
  focus: 'Testat-Fragen 3–8, 11, 14–17: Ischämie vs. Blutung, TIA, Erste Hilfe (FAST), Zeitfenster und Penumbra, Ziele der Behandlung, Neglect, Pusher-Syndrom, Aphasie (Broca/Wernicke/global), Apraxie, Plastizität, Repetition, forced use, CIMT, schmerzhafte Schulter.',
  body: `
## Formen
- **ischämischer Insult (Hirninfarkt)** ca. **80 %**: Thrombose/Embolie (z. B. aus dem Herzen bei **Vorhofflimmern**) verschließt eine Hirnarterie
- **intrazerebrale Blutung** ca. **15 %** (Hypertonie, Gefäßfehlbildung)
- **Subarachnoidalblutung** ca. **5 %** (Aneurysma; Vernichtungskopfschmerz) – Therapie Clipping oder Coiling
- **TIA** (transitorische ischämische Attacke): Symptome bilden sich **vollständig (meist < 1 h, per Definition < 24 h)** zurück – **Warnsignal** für einen Schlaganfall, sofort abklären
- Risikofaktoren: **Hypertonie**, Vorhofflimmern, Diabetes, Rauchen, Fettstoffwechselstörung, Alkohol, Bewegungsmangel, Alter

## Symptome und Erste Hilfe
- plötzlich: **Halbseitenlähmung**, hängender Mundwinkel, Sprach-/Sprechstörung, Sehstörung (Gesichtsfeldausfall, Doppelbilder), Schwindel mit Gangunsicherheit, Taubheitsgefühl, starker Kopfschmerz, Bewusstseinsstörung
- **FAST-Test**: **F**ace (Lächeln – hängt ein Mundwinkel?), **A**rms (beide Arme vorhalten – sinkt einer ab?), **S**peech (Satz nachsprechen), **T**ime (sofort **112**, Zeitpunkt merken)
- Erste Hilfe: Notruf, Oberkörper leicht erhöht (30°) bzw. stabile Seitenlage bei Bewusstlosigkeit, **nichts essen/trinken** (Schluckstörung), beruhigen, Vitalfunktionen überwachen
- **„Time is brain“**: In der **Penumbra** (minderdurchblutete Randzone) ist Gewebe noch zu retten → **Lyse** (i. v., Zeitfenster ca. **4,5 h**) oder **mechanische Thrombektomie** (Katheter, bis ca. 6 h, ggf. länger); vorher **CT** zum Ausschluss einer Blutung; **Stroke Unit**. Bei Hirndruck Hemikraniektomie

## Ziele der Behandlung
größtmögliche **Selbstständigkeit im Alltag** und Teilhabe; Sekundärkomplikationen verhindern (Pneumonie, Thrombose, Dekubitus, Kontraktur, **schmerzhafte Schulter**, Stürze); Tonusregulation; Rumpfkontrolle, Gleichgewicht, Transfers, Gehen, Armfunktion; Wahrnehmung (Neglect, Pusher) verbessern; Angehörige anleiten

## Neuropsychologische Störungen
- **Neglect**: Aufmerksamkeitsstörung – eine Körper- und/oder Raumhälfte (meist **links**, bei rechtshirniger Läsion) wird nicht beachtet, **obwohl Sehen und Hören intakt** sind (isst nur die rechte Tellerhälfte, reagiert nicht auf Ansprache von links)
  - Therapie: Ansprache, Reize und Gegenstände **von der betroffenen Seite**, Nachttisch/Zimmer so einrichten, dass der Patient sich zur betroffenen Seite wenden muss, Rumpfrotation zur Seite, visuelles Explorationstraining („Leuchtturm“), taktile Reize auf der betroffenen Seite, Spiegeltherapie, Nackenmuskelvibration
- **Extinktionsphänomen**: Einzelreize werden auf beiden Seiten erkannt, bei **gleichzeitiger** beidseitiger Reizung wird der Reiz auf der betroffenen Seite nicht wahrgenommen
- **Pusher-Syndrom**: gestörte Wahrnehmung der Körperlängsachse (subjektive Vertikale ca. **18° zur nicht betroffenen Seite** verschoben) → Patient **drückt sich aktiv mit dem gesunden Arm/Bein zur gelähmten Seite** und widersetzt sich der Korrektur → starke Instabilität, Sturzgefahr
  - Ziele: Wahrnehmung der Mitte, aktive Verlagerung zur nicht betroffenen Seite, Gewicht auf beiden Gesäßhälften, Sicherheit beim Transfer
  - Therapie: **visuelle Orientierung** an senkrechten Strukturen (Türrahmen, Therapeut), Arbeit **zur gesunden Seite hin** (Gegenstände dort holen, Sitz mit Tisch/Bank auf der gesunden Seite, Seitlage auf der gesunden Seite hochkommen), Druck nicht mit Gegendruck beantworten, im Stand an der Wand/Spiegel
- **Aphasie** (Sprachstörung, meist linke Hemisphäre): **Broca** (motorisch: mühsame, stockende Sprache im Telegrammstil, Verständnis gut) · **Wernicke** (sensorisch: flüssige, aber inhaltsleere Sprache mit Wortverwechslungen, Verständnis gestört) · **global** (Produktion und Verständnis gestört)
  - Umgang: kurze Sätze, langsam sprechen, **geschlossene Ja/Nein-Fragen**, Gestik/Bilder, Zeit lassen, nicht für den Patienten sprechen, nicht wie ein Kind behandeln
- **Dysarthrie**: Sprechstörung (Artikulation), Sprache an sich intakt
- **Apraxie**: Störung der Planung zielgerichteter Handlungen trotz erhaltener Motorik und Verständnis (z. B. Zahnbürste nicht sinnvoll benutzen) – ideomotorisch/ideatorisch

## Plastizität und motorisches Lernen
- **neuronale Plastizität**: Das Gehirn kann Synapsen verstärken, neu bilden und abbauen („use it or lose it“), benachbarte Areale übernehmen Funktionen → Grundlage der Rehabilitation
- Nutzung: **viel aufgabenspezifisches Üben** (hohe Wiederholungszahl), alltagsrelevante Aufgaben, aktive Teilnahme, Feedback, früher Beginn, Motivation
- **Repetition**: hohe Wiederholungszahl einer zielgerichteten Bewegung (z. B. 300–400 Wiederholungen) festigt neue Verbindungen
- **forced use**: Nutzung des betroffenen Arms wird „erzwungen“, indem der gesunde Arm eingeschränkt wird
- **CIMT (Constraint-Induced Movement Therapy)**: gesunder Arm wird für ca. **90 % der Wachzeit** (Handschuh/Schlinge) immobilisiert, dazu intensives **Shaping**-Training des betroffenen Arms (mehrere Stunden täglich über ca. 2 Wochen) → wirkt dem **erlernten Nichtgebrauch** entgegen; Voraussetzung: etwas aktive Hand-/Fingerextension

## Schmerzhafte Schulter / Schulter-Hand-Syndrom
- Ursachen: **Subluxation** des Humeruskopfes (fehlende muskuläre Führung, Schwerkraft – bis 2 Querfinger unter dem Akromion), Skapula nach kaudal rotiert (Pfanne zeigt nach kaudal), falsches Handling (Ziehen am Arm), Lagerung auf dem Humeruskopf, Spastik, Impingement, Verklebung des Recessus axillaris, Sensibilitäts-/Wahrnehmungsstörung
- **Schulter-Hand-Syndrom** (CRPS): Schmerz, Schwellung, Überwärmung von Hand/Handgelenk, Bewegungseinschränkung
- Prophylaxe: korrektes **Handling** (nie am Arm ziehen), Lagerung mit unterlagertem Schultergelenk, Arm im Sitz auf dem Tisch, Skapula-Setting, keine forcierten Bewegungen, schmerzfreies Bewegen mit Skapula-Begleitung, Ödemprophylaxe
`,
  cards: [
    ['Häufigkeit der Schlaganfallformen?', 'Ischämischer Infarkt ca. 80 %, intrazerebrale Blutung ca. 15 %, Subarachnoidalblutung ca. 5 %.'],
    ['Was ist eine TIA?', 'Transitorische ischämische Attacke: Schlaganfallsymptome, die sich vollständig (meist < 1 h, per Definition < 24 h) zurückbilden – Warnsignal für einen Schlaganfall.'],
    ['Wofür steht FAST?', 'Face (Lächeln), Arms (Arme vorhalten), Speech (Sprache), Time (sofort 112).'],
    ['Erste Hilfe bei Verdacht auf Schlaganfall?', 'Notruf 112, Zeitpunkt merken, Oberkörper leicht erhöht bzw. stabile Seitenlage, nichts essen/trinken, beruhigen, Vitalfunktionen überwachen.'],
    ['Warum muss ein Schlaganfallpatient so schnell wie möglich ins Krankenhaus?', 'Das Gewebe der Penumbra ist nur wenige Stunden zu retten (Lyse ca. 4,5 h, Thrombektomie) – „Time is brain“; vorher muss per CT eine Blutung ausgeschlossen werden.'],
    ['Was ist die Penumbra?', 'Die minderdurchblutete Randzone um den Infarktkern, deren Nervenzellen noch gerettet werden können.'],
    ['Was ist ein Neglect?', 'Eine Aufmerksamkeitsstörung, bei der eine Körper- und/oder Raumhälfte nicht beachtet wird, obwohl Sehen und Hören intakt sind.'],
    ['Wie behandelt man einen Neglect?', 'Reize, Ansprache und Gegenstände von der betroffenen Seite, Raum entsprechend einrichten, visuelles Explorationstraining, taktile Reize, Rumpfrotation zur Seite, Spiegeltherapie.'],
    ['Was ist das Extinktionsphänomen?', 'Einzelreize werden beidseits erkannt, bei gleichzeitiger beidseitiger Reizung wird der Reiz auf der betroffenen Seite nicht wahrgenommen.'],
    ['Was ist das Pusher-Syndrom?', 'Gestörte Wahrnehmung der Körperlängsachse (ca. 18° zur gesunden Seite verschoben) – der Patient drückt sich mit der gesunden Seite zur gelähmten Seite und widersetzt sich der Korrektur.'],
    ['Ziele bei Pusher-Syndrom?', 'Wahrnehmung der Körpermitte, aktive Gewichtsverlagerung zur nicht betroffenen Seite, gleichmäßige Belastung beider Gesäßhälften, sichere Transfers.'],
    ['Wie behandelt man einen Pusher?', 'Visuelle Orientierung an Senkrechten, Aktivitäten zur gesunden Seite hin (dort Gegenstände holen, Bank/Tisch auf der gesunden Seite), nicht mit Gegendruck reagieren.'],
    ['Merkmale der Broca-Aphasie?', 'Motorisch: mühsame, stockende Sprache im Telegrammstil, Sprachverständnis weitgehend erhalten.'],
    ['Merkmale der Wernicke-Aphasie?', 'Sensorisch: flüssige, aber inhaltsleere Sprache mit Wortverwechslungen, Sprachverständnis gestört.'],
    ['Wie stellt man einem Aphasiker Fragen?', 'Kurz, langsam, geschlossene Ja/Nein-Fragen, Gestik/Bilder nutzen, Zeit lassen, nicht für ihn sprechen.'],
    ['Was ist eine Apraxie?', 'Störung der Planung zielgerichteter Handlungen trotz erhaltener Motorik und Verständnis (z. B. Zahnbürste nicht sinnvoll benutzen).'],
    ['Unterschied Aphasie und Dysarthrie?', 'Aphasie: Störung der Sprache (Sprachzentrum). Dysarthrie: Störung des Sprechens (Artikulation), Sprache intakt.'],
    ['Was ist neuronale Plastizität?', 'Die Fähigkeit des Gehirns, Synapsen zu verstärken, neu zu bilden und abzubauen – Grundlage für Lernen und Rehabilitation.'],
    ['Wie nutzt man Plastizität in der Therapie?', 'Viel aufgabenspezifisches, alltagsrelevantes Üben mit hoher Wiederholungszahl, aktive Teilnahme, Feedback, früher Beginn, Motivation.'],
    ['Was ist Repetition im motorischen Lernen?', 'Hohe Wiederholungszahl einer zielgerichteten Bewegung, die neue neuronale Verbindungen festigt.'],
    ['Was ist forced use?', 'Der Gebrauch des betroffenen Arms wird erzwungen, indem der gesunde Arm eingeschränkt wird.'],
    ['Was ist CIMT?', 'Constraint-Induced Movement Therapy: gesunder Arm ca. 90 % der Wachzeit immobilisiert plus intensives Shaping-Training des betroffenen Arms über ca. 2 Wochen gegen erlernten Nichtgebrauch.'],
    ['Ursachen der schmerzhaften Schulter bei Hemiparese?', 'Subluxation durch fehlende muskuläre Führung, kaudal rotierte Skapula, falsches Handling (Ziehen am Arm), Lagerung auf dem Humeruskopf, Spastik, Impingement, Kapselverklebung.'],
    ['Wie beugt man der schmerzhaften Schulter vor?', 'Nie am Arm ziehen, Schultergelenk unterlagern, Arm im Sitz auf dem Tisch ablegen, Skapula-Setting, keine forcierten Bewegungen, Ödemprophylaxe.']
  ],
  quiz: [
    { q: 'Wie häufig ist der ischämische Schlaganfall?', o: ['ca. 20 %', 'ca. 80 %', 'ca. 50 %', 'ca. 95 %'], a: 1 },
    { q: 'Wofür steht das „T“ in FAST?', o: ['Tremor', 'Temperatur', 'Time – sofort 112', 'Test'], a: 2 },
    { q: 'Welche Aphasie hat flüssige, aber inhaltsleere Sprache?', o: ['Broca', 'global', 'Dysarthrie', 'Wernicke'], a: 3 },
    { q: 'Ein Patient drückt sich im Sitz mit dem gesunden Arm zur gelähmten Seite. Das ist …', o: ['Pusher-Syndrom', 'Neglect', 'Apraxie', 'Ataxie'], a: 0 },
    { q: 'Was wird bei CIMT eingeschränkt?', o: ['der betroffene Arm', 'der gesunde Arm', 'beide Beine', 'das Sprechen'], a: 1 },
    { q: 'Von welcher Seite spricht man einen Neglect-Patienten therapeutisch bevorzugt an?', o: ['von der gesunden Seite', 'von der betroffenen Seite', 'nur von vorn', 'egal'], a: 1 },
    { q: 'Was ist bei der Lyse vorab zwingend nötig?', o: ['EEG', 'CT zum Ausschluss einer Blutung', 'MRT der Wirbelsäule', 'Lumbalpunktion'], a: 1 }
  ],
  oral: [
    { q: 'Definieren Sie TIA! Welche Erste Hilfe leisten Sie bei Verdacht auf Schlaganfall? (Testat 4)', a: `- TIA: vorübergehende Durchblutungsstörung, Symptome bilden sich vollständig zurück (meist < 1 h) – Warnsignal
- FAST-Test: Gesicht, Arme, Sprache, Time
- Notruf 112, Zeitpunkt merken, OK 30° bzw. stabile Seitenlage, nüchtern lassen, beruhigen, Vitalfunktionen` },
    { q: 'Erläutern Sie, warum ein Schlaganfallpatient so schnell wie möglich ins Krankenhaus muss! (Testat 5)', a: `- Penumbra noch zu retten – „Time is brain“ (pro Minute sterben Millionen Neurone)
- CT: Blutung vs. Ischämie unterscheiden
- Lyse (ca. 4,5 h) bzw. Thrombektomie nur im Zeitfenster
- Stroke Unit: Überwachung, Komplikationen (Hirndruck, Schluckstörung, Pneumonie) verhindern` },
    { q: 'Nennen Sie Ziele bei der Behandlung von Schlaganfallpatienten! (Testat 6)', a: `- Selbstständigkeit in ADL und Teilhabe
- Prophylaxen (Pneumonie, Thrombose, Dekubitus, Kontraktur, Schulter)
- Tonusregulation, Rumpfkontrolle, Gleichgewicht, Transfer, Gang, Armfunktion
- Wahrnehmung der betroffenen Seite, Neglect/Pusher angehen
- Angehörige anleiten, Hilfsmittel` },
    { q: 'Erklären Sie Entstehung/Ursachen einer schmerzhaften Schulter bzw. eines Schulter-Hand-Syndroms bei Hemiparese! (Testat 8)', a: `- Subluxation (fehlende muskuläre Führung, Schwerkraft), kaudal rotierte Skapula
- falsches Handling (Zug am Arm), Lagerung auf dem Humeruskopf
- Spastik, Impingement, Kapselverklebung, Sensibilitätsstörung/Neglect
- SHS: Schmerz, Schwellung, Überwärmung der Hand → Prophylaxe durch Handling, Lagerung, Ödemprophylaxe` },
    { q: 'Definieren Sie Neglect und erläutern Sie Behandlungsmöglichkeiten! (Testat 11/33)', a: `- Nichtbeachtung einer Körper-/Raumhälfte trotz intakter Sinne (meist links)
- Raumgestaltung, Ansprache/Reize von betroffener Seite, visuelles Scanning, taktile/propriozeptive Reize, Rumpfrotation, Spiegeltherapie, Nackenvibration
- praktisch z. B.: Gegenstände links greifen lassen, Arm in Blickfeld bringen` },
    { q: 'Definieren Sie Apraxie und Aphasie! Welche Fragen stellen Sie einem Aphasiker? (Testat 14)', a: `- Apraxie: Handlungsplanung gestört trotz Motorik/Verständnis
- Aphasie: Sprachstörung – Broca (motorisch), Wernicke (sensorisch), global
- Fragen: kurz, langsam, Ja/Nein („Haben Sie Schmerzen?“), Zeigen/Gesten, Zeit geben` },
    { q: 'Erklären Sie Repetition, forced use und CIMT und deren Bedeutung für das motorische Lernen! (Testat 15/17)', a: `- Repetition: viele Wiederholungen aufgabenspezifisch → Synapsen festigen
- forced use: Einschränkung des gesunden Arms erzwingt Gebrauch
- CIMT: gesunder Arm 90 % der Wachzeit fixiert + Shaping mehrere h/Tag, 2 Wochen; gegen erlernten Nichtgebrauch
- Grundlage: Plastizität („use it or lose it“)` },
    { q: 'Erklären Sie Ihrem Patienten die Plastizität des Gehirns und Möglichkeiten, dieses Wissen zu nutzen! (Testat 16)', a: `- Gehirn baut Verbindungen um: was geübt wird, wird stärker; gesunde Areale übernehmen Aufgaben
- deshalb: täglich viel und alltagsnah üben, betroffene Seite einsetzen, aktiv mitmachen, Erfolge sichtbar machen` },
    { q: 'Demonstrieren Sie die Haltung eines Pusherpatienten im Sitz und nennen Sie Ziele der Behandlung! (Testat 45/46)', a: `- Haltung: Rumpf zur betroffenen Seite geneigt, gesunder Arm stützt/drückt seitlich, gesundes Bein abduziert drückt, Widerstand gegen Korrektur
- Ziele: Wahrnehmung der Vertikalen, Gewicht auf beide Gesäßhälften, aktive Verlagerung zur gesunden Seite, sicherer Transfer, Sturzprophylaxe` },
    { q: 'Demonstrieren Sie Übungen zur Aktivierung der plegischen Seite und gleichmäßigen Beckenbelastung bei einem Pusher! (Testat 47)', a: `- Sitz mit Bank/Tisch auf der gesunden Seite: Gegenstände dort holen → aktive Verlagerung zur gesunden Seite
- visuelle Senkrechte (Türrahmen, Therapeut) als Referenz
- Seitlage auf der gesunden Seite: aus SL über den gesunden Ellenbogen hochkommen
- Stand an der Wand/Bank mit Belastung des betroffenen Beins, Rumpf aufrichten
- nicht gegen den Druck schieben` }
  ],
  sources: 'Unterricht PT-Neurologie „Schlaganfall, Befund, neuropsychologische Störungen“ (MBFS); Orientierungsfragen Hemiparese-Testat (E. Mutke).'
});

PHYSIO.topic({
  id: 'ma-neuro-befund',
  subject: 'methodische-anwendungen', lpe: 4, section: 'Befund',
  title: 'Neurologischer Befund und Assessments: Anamnese, Unterstützungsniveaus, Spastik, Sensibilität, Gleichgewicht, Gang',
  focus: 'Befundablauf vom Wartebereich bis zur Liege, Unterstützungsniveaus 1–7, Assessments nach ICF (MRC, Motricity Index, GCS, Ashworth/Tardieu, FAC, DGI, Berg, TUG, Functional Reach, 10-m-/6-min-Gehtest, Nine-Hole-Peg, Box-and-Block), Sensibilitäts-, Koordinations- und Gleichgewichtstests, Neurodynamik.',
  body: `
## Befundablauf
1. **Akte**: Diagnose, Datum, Bildgebung, Vorerkrankungen, Medikamente
2. **Beobachtung im Wartebereich**: Sitz (frei/angelehnt, Seitneigung – **Pusher?**), Reaktion auf Ansprache, Mimik/Gestik, Spontanmotorik, Seitenvernachlässigung (**Neglect?**), Sprache (**Aphasie, Dysarthrie**), Antrieb, Hilfsmittel (Orthese, Rollstuhl, Stock), Transfer Sitz–Stand (Anläufe, Schwung, Abstützen), Stand, **Gang** zum Therapieraum
3. **Anamnese**: jetzige Beschwerden (Schmerz: was, wann, wie, wodurch, womit?), Parästhesien, Verlauf (akut, schubförmig, chronisch-progredient), Funktionsniveau vorher, soziale Situation (Wohnung, Treppen, Angehörige, Beruf), Hobbys, **Hauptproblem**, **Ziel des Patienten**
4. **Inspektion**: Gesicht (hängender Mundwinkel, Lidschluss – Fazialisparese), Haltung/**Alignment** in verschiedenen Ausgangsstellungen (Bobath), Atrophien, Ödeme, Hautfarbe
5. **Beweglichkeit** aktiv/passiv, **Tonus** (Spastik, Rigor), **Kraft** (MRC), Reflexe
6. **Sensibilität**: Oberfläche (Berührung, spitz/stumpf, warm/kalt), Tiefe (Lagesinn: „Mirroring“ – Gegenseite nachstellen; Bewegungssinn: Richtung erkennen), **Stereognosie** (Gegenstand ertasten), Extinktion
7. **Koordination**: Finger-Nase-, Finger-Finger-, **Knie-Hacken-Versuch**, Dysdiadochokinese, Rebound, Arm-/Beinhalteversuch
8. **Gleichgewicht**: Sitz/Stand, **Romberg**, **Unterberger-Tretversuch**, Schutzreaktionen und **Schutzschritte**, Gangvariationen
9. **Neurodynamik**: SLR/Slump (N. ischiadicus), PKB (N. femoralis), ULNT
10. **Hirnnerven** (v. a. motorische: Fazialis, Bulbärsymptome)
11. **Synopsis** nach ICF → Hauptproblem → Ziele → Maßnahmen

**Unterstützungsniveaus** (Eigenleistung des Patienten): 1 komplett (< 25 %) · 2 maximal (25–50 %) · 3 mittel (50–74 %) · 4 minimal (75–89 %) · 5 Kontakt (90–100 %) · 6 Aufsicht · 7 unabhängig

## Assessments nach ICF
| Bereich | Assessment |
|---|---|
| Bewegungsausmaß | Goniometer (kleine/mittlere Gelenke zuverlässig), Inklinometer (Schulter/Hüfte, bei wechselnden Testern) |
| Kraft | **MRC** 0–5 (Stufe 4: Hand zwei Querfinger unter dem Gelenk, Stufe 5: über dem distalen Gelenk), **Motricity Index** (inkl. Pinzettengriff mit 2,5-cm-Würfel), Dynamometer |
| Bewusstsein | **Glasgow Coma Scale** (Augen, Motorik, Sprache; ≤ 8 = schweres SHT) |
| Spastik | **Modified Ashworth Scale**, **Modified Tardieu Scale** (unterscheidet Spastik von Kontraktur: Winkel bei langsamer V1 vs. sehr schneller V3 Bewegung) |
| Neglect | Bells-/Star-Cancellation-Test |
| Ataxie | SARA |
| Gehfähigkeit | **Functional Ambulation Categories (FAC 0–5)** |
| Gangsicherheit | **Dynamic Gait Index** (6 m, 8 bzw. 4 Aufgaben, je 0–3 Punkte) |
| Balance | **Berg Balance Scale**, **Functional-Reach-Test** |
| Transfer/Gehen | **Timed Up and Go**, 5× Sit-to-Stand |
| Rumpf | **Trunk-Control-Test** |
| Gehgeschwindigkeit | **10-m-Gehtest** (Norm Ältere ca. 0,9 m/s) |
| Ausdauer | **6-Minuten-Gehtest** |
| Arm/Hand | **Box-and-Block** (grob), **Nine-Hole-Peg** (fein), Wolf Motor Function Test, Motor Activity Log |
| Alltag/Teilhabe | FIM, Barthel-Index, Rivermead Mobility Index, Stroke Impact Scale |
`,
  cards: [
    ['Was beobachtet man bereits im Wartebereich?', 'Sitz (Seitneigung/Pusher), Reaktion auf Ansprache, Neglect, Sprache, Mimik, Hilfsmittel, Transfer Sitz–Stand, Stand und Gang.'],
    ['Welche Fragen gehören zur Anamnese neurologischer Patienten?', 'Beschwerden/Schmerz, Verlauf (akut, schubförmig, progredient), Funktionsniveau vorher, Wohnung/Treppen, Angehörige, Beruf, Hobbys, Hauptproblem, eigenes Ziel.'],
    ['Was entnimmt man der Inspektion des Gesichts?', 'Hängenden Mundwinkel/Lidschluss (Fazialisparese), Mimik, Blickwendung (Neglect), Aufmerksamkeit.'],
    ['Nenne die Unterstützungsniveaus 1–7.', '1 komplett (< 25 %), 2 maximal (25–50 %), 3 mittel (50–74 %), 4 minimal (75–89 %), 5 Kontakt, 6 Aufsicht, 7 unabhängig.'],
    ['Wie prüft man den Lagesinn?', 'Mit geschlossenen Augen eine Gelenkstellung passiv einstellen und den Patienten mit der Gegenseite nachstellen lassen (Mirroring) bzw. benennen lassen.'],
    ['Was ist Stereognosie?', 'Das Erkennen von Gegenständen durch Ertasten ohne Hinsehen.'],
    ['Welche Koordinationstests gibt es?', 'Finger-Nase-, Finger-Finger-, Knie-Hacken-Versuch, Dysdiadochokinese, Rebound, Arm-/Beinhalteversuch.'],
    ['Was prüft der Romberg-Test?', 'Standgleichgewicht mit geschlossenen Füßen, erst mit offenen, dann geschlossenen Augen – Verschlechterung bei Augenschluss spricht für sensible Ataxie.'],
    ['Was prüft der Unterberger-Tretversuch?', 'Vestibuläre Funktion: Treten auf der Stelle mit geschlossenen Augen – Drehung > 45° spricht für einseitige Störung.'],
    ['Wie testet man die Kraft bei Schlaganfallpatienten?', 'MRC 0–5 oder Motricity Index (inkl. Pinzettengriff mit 2,5-cm-Würfel), ggf. Dynamometer.'],
    ['Was misst die Glasgow Coma Scale?', 'Das Bewusstsein über Augenöffnen, motorische und verbale Reaktion; ≤ 8 Punkte = schweres SHT.'],
    ['Vorteil der Tardieu- gegenüber der Ashworth-Skala?', 'Sie unterscheidet Spastik von Kontraktur, indem der Winkel bei langsamer (V1) und sehr schneller (V3) Bewegung verglichen wird.'],
    ['Was misst die FAC?', 'Die Gehfähigkeit (Functional Ambulation Categories 0–5) von nicht gehfähig bis selbstständig.'],
    ['Wozu dient der Dynamic Gait Index?', 'Zur Beurteilung des Gleichgewichts beim Gehen (Tempowechsel, Kopfdrehungen, Hindernisse) auf 6 m.'],
    ['Welche Tests prüfen das Standgleichgewicht?', 'Berg Balance Scale, Functional-Reach-Test, Romberg.'],
    ['Welche Tests prüfen die Armfunktion?', 'Box-and-Block-Test (grob), Nine-Hole-Peg-Test (fein), Wolf Motor Function Test, Motor Activity Log.'],
    ['Normale Gehgeschwindigkeit älterer Gesunder?', 'Ca. 0,9 m/s (6 m in ca. 7 s).']
  ],
  quiz: [
    { q: 'Welche Skala unterscheidet Spastik von Kontraktur?', o: ['Ashworth', 'GCS', 'Tardieu', 'Barthel'], a: 2 },
    { q: 'Was bedeutet Unterstützungsniveau 6?', o: ['komplette Hilfe', 'Kontakt', 'unabhängig', 'Aufsicht'], a: 3 },
    { q: 'Welcher Test misst die Gehfähigkeit?', o: ['FAC', 'Nine-Hole-Peg', 'GCS', 'Motricity Index'], a: 0 },
    { q: 'Ab welcher GCS liegt ein schweres SHT vor?', o: ['≤ 12', '≤ 8', '≤ 14', '15'], a: 1 },
    { q: 'Welcher Test prüft die Feinmotorik der Hand?', o: ['Box-and-Block', 'Berg Balance', 'Nine-Hole-Peg', 'TUG'], a: 2 },
    { q: 'Was prüft der Knie-Hacken-Versuch?', o: ['Sensibilität', 'Kraft', 'Spastik', 'Koordination der unteren Extremität'], a: 3 }
  ],
  oral: [
    { q: 'Welche Fragen stellen Sie einem Patienten mit Hemiparese beim Anamnesegespräch, und welche Informationen entnehmen Sie der Inspektion des Gesichtes? (Testat 7)', a: `- Beginn/Verlauf, Beschwerden, Schmerz (was, wann, wie, wodurch, womit), Funktionsniveau vorher, Wohnung/Treppen, Angehörige, Beruf, Hobbys, Hauptproblem, Ziel, Medikamente
- Gesicht: Mundwinkel/Lidschluss (Fazialisparese), Mimik, Blickwendung (Neglect), Aufmerksamkeit, Schlucken/Speichel, Sprache` },
    { q: 'Prüfen Sie die Spastik am Arm Ihres Patienten! Nennen Sie die Kennzeichen der Spastik! (Testat 9)', a: `- RL, entspannt; passive Bewegung langsam und schnell (Ellenbogen-Ext, Supination, Handgelenk-Ext)
- Bewertung Modified Ashworth bzw. Tardieu (V1/V3)
- Kennzeichen: geschwindigkeitsabhängig, federnd, Taschenmesser, Klonus, gesteigerte Reflexe, Muster (Arm Flexion/IR/Pronation)` },
    { q: 'Überprüfen Sie die Sensibilität und gehen Sie auf ein Extinktionsphänomen ein! (Testat 10)', a: `- Oberfläche: Berührung, spitz/stumpf, warm/kalt im Seitenvergleich mit geschlossenen Augen
- Tiefe: Lagesinn (Mirroring), Bewegungsrichtung, Stereognosie
- Extinktion: erst einzeln, dann gleichzeitig beidseits berühren – betroffene Seite wird bei Doppelreiz nicht gespürt` },
    { q: 'Überprüfen Sie Gleichgewicht, Koordination und Schutzreaktionen! (Testat 12/13)', a: `- Sitz/Stand frei, Romberg, Einbeinstand, Unterberger, Functional Reach, Berg
- Koordination: FNV, FFV, KHV, Diadochokinese, Rebound
- Schutzreaktionen: Gleichgewichtsreaktionen bei Verlagerung (Rumpf), Stützreaktionen der Arme seitlich/vorn/hinten im Sitz, Schutzschritte im Stand bei Anstoß` }
  ],
  sources: 'Unterricht PT-Neurologie „Befund“ (MBFS); Thomas, Scheffler, Elsner, Mehrholz: Testverfahren in der neurologischen Physio- und Ergotherapie, neuroreha 2016.'
});

PHYSIO.topic({
  id: 'ma-neuro-hemiparese-behandlung',
  subject: 'methodische-anwendungen', lpe: 4, section: 'Behandlung',
  title: 'Behandlung bei Hemiparese: Lagerung, Bettmobilität, Transfer, Rumpfkontrolle, Standbein, Gang, Treppe, Arm',
  focus: 'Praktische Testat-Aufgaben 18–44: Lagerungen und Begründungen, Rollen, Aufsetzen, Transfer in den Rollstuhl, Rumpfkontrolle im Sitz, Aufstehen, Standbeinanbahnung, Bridging, Gangphasen und typische Gangstörungen, Treppe, einhändiges Anziehen, Arm- und Beinaktivierung, Fuß wickeln.',
  body: `
## Lagerung – Warum?
Pneumonie-, Dekubitus-, Kontrakturprophylaxe, **Tonusregulation** (gegen die Spastikmuster), Wahrnehmung (visueller/auditiver Input, Neglect), Schmerzvermeidung (Schulter). **Keine forcierten Bewegungen oder Lagerungen.**

| Lagerung | Vorteile/Begründung | Beachte |
|---|---|---|
| **Rückenlage** | einfach | **reflexaktivste** ASTE (Extensionsmuster) → möglichst kurz; besser **Pilotsitz** (aufrecht, Weckreiz, Belüftung, Nahrungsaufnahme) |
| **Seitlage auf der betroffenen Seite** | viel **Input/Druck** auf die betroffene Seite, gute Belüftung, Rumpfrotation normalisiert Tonus, gesunde Hand frei | Patient liegt auf der **Skapula, nicht auf dem Humeruskopf** (Schulter vorziehen), Arm in Außenrotation/Flexion ca. 90°, Bein leicht gebeugt; Kissen im Rücken |
| **Seitlage auf der nicht betroffenen Seite** | betroffener Arm vor dem Körper auf Kissen (**Schulter unterlagert**, Protraktion), Bein auf Kissen, Aktivität in den paretischen Extremitäten | Blick zur betroffenen Seite einrichten (Neglect), sonst wenig visueller Raum |
| **Bauchlage** | **reflexärmste** ASTE, Belüftung dorsal, Druckentlastung, Extensionsaktivität (Hüftextension!) | nur wenn Atmung/Kreislauf es erlauben |
| **Arm im Sitz/Rollstuhl** | Arm auf dem **Tisch/Rollstuhltisch** vor dem Körper, Ellenbogen gestützt, Schulter in leichter Protraktion, Hand im Blickfeld | **nicht** herunterhängen lassen (Subluxation) |

## Bettmobilität und Transfer
- **Rollen** zur betroffenen Seite (leichter, Patient zieht mit der gesunden Seite) und zur gesunden Seite (betroffenen Arm vorher auf den Bauch, Bein aufstellen; Fazilitation an Becken/Schulterblatt); Ziele: Selbstständigkeit, Rumpfrotation, Tonusregulation, Wahrnehmung
- **Aufsetzen an den Bettrand** über die Seite: Beine aus dem Bett, Stütz über den Ellenbogen; beim passiven Patienten: Therapeut fasst Becken und Schulterblatt, **nie am Arm ziehen**
- **Aufstehen vom Bettrand**: Füße unter die Knie (betroffener Fuß etwas zurück), Rumpfvorlage („Nase über die Zehen“), Gewicht auf beide Beine, Knie des Patienten mit dem eigenen Knie sichern, Fazilitation an Skapula/Becken; Steigerung: Sitzhöhe verringern, ohne Hände
- **Transfer Bett → Rollstuhl**: Rollstuhl im ca. 45°-Winkel, **Bremsen fest**, Fußstützen weg, Armlehne auf der Bettseite entfernen; **Drehtransfer** über die Beine (tiefer Transfer, Gesäß dreht) – meist zur gesunden Seite (sicherer), therapeutisch auch zur betroffenen; Schulter schützen, Knie sichern

## Rumpfkontrolle im Sitz (Beispiele)
Gewichtsverlagerung seitlich mit Verlängerung der belasteten Rumpfseite · Vor- und Zurückneigen mit aufgerichteter WS (Becken kippen/aufrichten) · Greifen nach vorn/seitlich über die Mittellinie · Rumpfrotation (Arme verschränkt, Gegenstände übergeben) · Sitz auf instabiler Unterlage (Ball/Kissen) · ein Bein anheben (Gewicht auf die andere Gesäßhälfte)

## Standbeinanbahnung
- **im Sitz auf dem Hocker**: betroffenes Bein belasten und das gesunde Bein anheben (über ein Hindernis setzen), Gewichtsverlagerung nach vorn-seitlich über den betroffenen Fuß, Druck der Ferse in den Boden, Aufstehen über das betroffene Bein (gesundes Bein vor)
- **Bridging**: aktiviert die Streckerkette (Glutaeen, Ischiokrurale) gegen das Beugemuster, schult Rumpf-/Hüftstabilität und Co-Kontraktion; Steigerung: einbeinig auf dem betroffenen Bein (gesundes Bein über das Knie legen oder abheben), Becken seitlich verschieben, Stabilisationshilfe am Knie
- **im Stand**: Gewichtsübernahme auf das betroffene Bein, gesundes Bein auf eine Stufe stellen, Schritt vor/zurück mit dem gesunden Bein, Stand am Tisch/Bank, „manueller Stand“ (Therapeut sichert Knie und Becken)
- **Unterarmstütz in Bauchlage** mit Schulterblattsetting (Skapula an den Thorax, Stützaktivität des betroffenen Arms)

## Gang bei Hemiparese
| Gangphase | typische Abweichung | Übung |
|---|---|---|
| **Initial contact / Loading response** | Aufsetzen mit dem **Vorfuß/ganzer Sohle** (Spitzfuß, Fußheber schwach), kein Fersenkontakt | Fersenaufsatz üben (Schritt nach vorn mit Fersenkontakt, Gewicht übernehmen), exzentrische Quadricepsarbeit, Fußheber aktivieren |
| **Mid stance** | **Knie-Hyperextension** (Genu recurvatum), Becken weicht seitlich aus (**Trendelenburg**), Rumpf neigt sich | Standbeintraining mit leichter Knieflexion (Co-Kontraktion), Gewichtsverlagerung, Step-up, Hüftabduktoren |
| **Terminal stance / Pre swing** | fehlende **Hüftextension** und fehlender Abdruck, kurzer Schritt des gesunden Beins | Ausfallschritt mit Hüftextension, Fersenhub, Gewichtsverlagerung nach vorn |
| **Mid swing** | Bein wird nicht ausreichend gebeugt → **Zirkumduktion**, Hüfte hochgezogen (Hip hiking), Fuß schleift (Spitzfuß) | selektive Knieflexion bei extendierter Hüfte (BL/Stand), Fußheberaktivierung, ggf. **Orthese/Wickeln** |

- **hemiplegischen Fuß wickeln** (Achterverband) bzw. Orthese: Fuß in Dorsalextension und Eversion halten (gegen Spitzfuß/Supination)
- **Treppe**: **hinauf mit dem gesunden Bein zuerst**, **hinunter mit dem betroffenen Bein zuerst**; Therapeut sichert unterhalb bzw. auf der betroffenen Seite, Geländer auf der gesunden Seite; Steigerung: Nachstellschritt → Handlauf → wechselfüßig, ohne Geländer, höhere Stufen

## Arm und ADL
- **Aktivitätsanbahnung Arm**: Schulterblattmobilisation, Stütz (Sitz seitlich, Unterarm/Hand auf dem Tisch), Führen von Bewegungen (Hand zum Mund), Greifen und Loslassen, bilaterale Aufgaben, Spiegeltherapie, CIMT bei Restfunktion
- **hypomobilen Arm in ABD/FLEX widerlagernd mobilisieren**: Arm in Außenrotation unterstützt anheben, gleichzeitig Skapula nach lateral/kranial führen bzw. Rumpf gegen den Arm bewegen (Drehpunkt verlagert sich) – nie über Schmerz, Humeruskopf zentrieren
- **Bein**: selektive Bewegungen (Knie beugen bei gestreckter Hüfte), Fußheber/-senker, geschlossene Kette
- **einhändiges Anziehen**: Oberteil zuerst über den **betroffenen Arm**, dann Kopf, dann gesunder Arm; ausziehen umgekehrt (gesunde Seite zuerst aus); Hose im Sitz zuerst über das betroffene Bein (Bein übergeschlagen), Hilfsmittel (Knopfhilfe, Schuhe mit Klett)
`,
  cards: [
    ['Warum lagert man Patienten mit Hemiparese?', 'Pneumonie-, Dekubitus-, Kontrakturprophylaxe, Tonusregulation gegen das Spastikmuster, Wahrnehmungsförderung, Schutz der Schulter.'],
    ['Welche Ausgangsstellung ist die reflexaktivste?', 'Die Rückenlage – deshalb möglichst kurz bzw. Pilotsitz bevorzugen.'],
    ['Welche Ausgangsstellung ist die reflexärmste?', 'Die Bauchlage.'],
    ['Vorteile der Seitlage auf der betroffenen Seite?', 'Viel Druck/Input auf die betroffene Seite, gute Belüftung, Rumpfrotation reguliert den Tonus, gesunde Hand frei.'],
    ['Worauf achtet man bei der Seitlage auf der betroffenen Seite?', 'Der Patient liegt auf der Skapula, nicht auf dem Humeruskopf – Schulter vorziehen, Arm in Außenrotation/Flexion.'],
    ['Wie wird der hemiplegische Arm im Rollstuhl gelagert?', 'Auf einem Tisch vor dem Körper, Ellenbogen gestützt, Schulter leicht protrahiert, Hand im Blickfeld – nicht herunterhängen lassen.'],
    ['Was ist beim passiven Patienten beim Aufsetzen verboten?', 'Am betroffenen Arm zu ziehen – stattdessen an Becken und Schulterblatt fassen.'],
    ['Wie bereitet man den Transfer Bett–Rollstuhl vor?', 'Rollstuhl ca. 45° zum Bett, Bremsen fest, Fußstützen weg, Armlehne auf der Bettseite entfernen.'],
    ['Wie fazilitiert man das Aufstehen vom Bettrand?', 'Füße unter die Knie, Rumpfvorlage („Nase über die Zehen“), Gewicht auf beide Beine, betroffenes Knie sichern, Fazilitation an Skapula/Becken.'],
    ['Nenne Übungen zur Rumpfkontrolle im Sitz.', 'Gewichtsverlagerung seitlich mit Rumpfverlängerung, Becken kippen/aufrichten, Greifen über die Mittellinie, Rumpfrotation, instabile Unterlage, ein Bein anheben.'],
    ['Wie bahnt man das Standbein im Sitz an?', 'Betroffenes Bein belasten und das gesunde anheben, Gewicht nach vorn-seitlich über den betroffenen Fuß, Ferse in den Boden drücken, Aufstehen über das betroffene Bein.'],
    ['Warum ist Bridging bei Hemiparese wichtig?', 'Es aktiviert die Streckerkette gegen das Beugemuster, schult Rumpf-/Hüftstabilität und Co-Kontraktion – Basis für Stand und Gang.'],
    ['Wie steigert man das Bridging zur Standbeinanbahnung?', 'Einbeinig auf dem betroffenen Bein, gesundes Bein abheben/überschlagen, Becken seitlich verschieben, Stabilisationshilfe am Knie.'],
    ['Typische Abweichung bei Initial contact?', 'Aufsetzen mit Vorfuß/ganzer Sohle statt Ferse (Spitzfuß, schwache Fußheber).'],
    ['Typische Abweichung im Mid stance?', 'Knie-Hyperextension (Genu recurvatum), Trendelenburg-Zeichen, Rumpfneigung.'],
    ['Typische Abweichung im Terminal stance/Pre swing?', 'Fehlende Hüftextension und fehlender Abdruck.'],
    ['Typische Abweichung im Mid swing?', 'Ungenügende Knie-/Hüftflexion → Zirkumduktion, Hip hiking, schleifender Fuß.'],
    ['Wie geht ein Hemiparesepatient die Treppe hinauf und hinunter?', 'Hinauf mit dem gesunden Bein zuerst, hinunter mit dem betroffenen Bein zuerst; Geländer auf der gesunden Seite.'],
    ['Wo steht der Therapeut beim Treppensteigen?', 'Unterhalb des Patienten auf der betroffenen Seite (aufwärts hinter/neben, abwärts vor dem Patienten).'],
    ['Wie zieht sich ein Hemiparesepatient ein Oberteil einhändig an?', 'Zuerst den betroffenen Arm einfädeln, dann Kopf, dann gesunder Arm; ausziehen umgekehrt.'],
    ['Warum wickelt man den hemiplegischen Fuß?', 'Um ihn in Dorsalextension und Eversion zu halten – gegen Spitzfuß und Supination, für sicheren Fersenaufsatz.'],
    ['Was bedeutet widerlagernde Mobilisation des Arms?', 'Arm und Rumpf/Skapula bewegen sich gegeneinander, der Drehpunkt verlagert sich – schonende Mobilisation in ABD/FLEX.']
  ],
  quiz: [
    { q: 'Wie wird der Patient in Seitlage auf der betroffenen Seite gelagert?', o: ['auf der Skapula, Schulter vorgezogen', 'auf dem Humeruskopf', 'Arm unter dem Körper', 'Bein gestreckt ohne Kissen'], a: 0 },
    { q: 'Welches Bein geht beim Treppe-Hinaufgehen zuerst?', o: ['das betroffene', 'das gesunde', 'beide gleichzeitig', 'egal'], a: 1 },
    { q: 'Welche Gangabweichung ist im Mid stance typisch?', o: ['Zirkumduktion', 'Knie-Hyperextension', 'Fersenaufsatz', 'zu starke Hüftextension'], a: 1 },
    { q: 'Warum ist Bridging sinnvoll?', o: ['es fördert das Beugemuster', 'es aktiviert die Streckerkette und Co-Kontraktion', 'es dehnt die Wade', 'es trainiert die Feinmotorik'], a: 1 },
    { q: 'Was ist beim Aufsetzen eines passiven Patienten zu vermeiden?', o: ['Fassen am Becken', 'Zug am betroffenen Arm', 'Seitlage als Zwischenstation', 'Bettkopfteil hochstellen'], a: 1 },
    { q: 'Wie wird ein Oberteil einhändig angezogen?', o: ['gesunder Arm zuerst', 'betroffener Arm zuerst', 'Kopf zuerst', 'egal'], a: 1 },
    { q: 'Welche ASTE ist reflexärmer als die Rückenlage?', o: ['Rückenlage mit Kissen', 'Langsitz', 'Bauchlage', 'Stand'], a: 2 }
  ],
  oral: [
    { q: 'Demonstrieren Sie zwei Lagerungen auf der betroffenen Seite bzw. die Lagerung auf der nicht betroffenen Seite und begründen Sie! (Testat 18/19)', a: `- SL betroffen (Variante 1 mit Rotation, Variante 2 mehr Rückenlage mit Kissen): auf Skapula, Schulter vorgezogen, Arm AR/Flex, Bein leicht gebeugt; Input, Belüftung, Tonusregulation
- SL nicht betroffen: Arm vor dem Körper auf Kissen (Schulter unterlagert, Protraktion), Bein auf Kissen in Hüft-/Knieflexion; Blick zur betroffenen Seite einrichten
- immer: keine forcierten Stellungen, Wahrnehmung, Prophylaxen` },
    { q: 'Demonstrieren Sie vier Übungen zur Rumpfkontrolle im Sitz! (Testat 21)', a: `- Gewichtsverlagerung seitlich mit Verlängerung der Belastungsseite
- Becken kippen/aufrichten mit aufgerichteter WS
- Greifen über die Mittellinie/Rumpfrotation
- ein Bein abheben bzw. Sitz auf Kissen/Ball` },
    { q: 'Demonstrieren Sie Möglichkeiten der Standbeinanbahnung (auch im Sitz auf dem Hocker)! (Testat 23/24)', a: `- Sitz: Gewicht auf betroffenes Bein, gesundes Bein anheben; Ferse in den Boden; Aufstehen über das betroffene Bein
- Bridging einbeinig auf dem betroffenen Bein
- Stand: gesundes Bein auf Stufe, Schritte vor/zurück mit dem gesunden Bein
- manueller Stand mit Knie-/Beckensicherung` },
    { q: 'Demonstrieren Sie typische Gangstörungen bei Hemiparese mit Gangphasen und Übungen! (Testat 25–29)', a: `- IC/LR: Vorfuß-/Sohlenaufsatz → Fersenaufsatz üben, exzentrisch Quadriceps
- Mid stance: Hyperextension Knie, Trendelenburg → Co-Kontraktion, Step-up, Abduktoren
- TSt/PSw: fehlende Hüftextension/Abdruck → Ausfallschritt, Fersenhub
- Mid swing: Zirkumduktion, Hip hiking, Spitzfuß → selektive Knieflexion, Fußheber, Orthese` },
    { q: 'Demonstrieren Sie das Treppauf- und Treppabgehen mit einem Hemiparesepatienten mit Steigerung! (Testat 30/31)', a: `- hinauf: gesundes Bein zuerst, Geländer gesunde Seite, Therapeut hinter/neben auf der betroffenen Seite
- hinunter: betroffenes Bein zuerst, Therapeut vor dem Patienten
- Steigerung: Nachstellschritt → wechselfüßig, mit → ohne Geländer, Stufenhöhe, Tempo` },
    { q: 'Demonstrieren Sie verschiedene Möglichkeiten des Transfers vom Bettrand in den Rollstuhl! Was ist zu beachten? (Testat 37)', a: `- Rollstuhl 45°, Bremsen, Fußstützen weg, Armlehne ab
- Drehtransfer über die gesunde Seite (sicher) bzw. über die betroffene (therapeutisch); tiefer Transfer mit Rumpfvorlage
- Knie sichern, nie am Arm ziehen, Schulter schützen, Patient aktiv beteiligen` },
    { q: 'Demonstrieren Sie, wie Sie einen relativ passiven Patienten im Bett handhaben und in den Sitz an den Bettrand mobilisieren! (Testat 42)', a: `- Kopfteil hoch, Beine aufstellen, Rollen zur Seite über Becken/Schulterblatt
- Beine aus dem Bett, Aufrichten über die Seite mit Unterstützung an Schulterblatt/Becken
- nie am Arm ziehen, betroffenen Arm sichern, Sitz mit Füßen am Boden stabilisieren, Kreislauf beobachten` },
    { q: 'Wie zieht sich ein Patient mit Hemiparese einhändig an? (Testat 32)', a: `- im Sitz mit Füßen am Boden
- Oberteil: betroffener Arm zuerst, dann Kopf, dann gesunder Arm; aus: gesunder Arm zuerst
- Hose: betroffenes Bein überschlagen und zuerst einfädeln, dann gesundes, im Stand hochziehen
- Hilfsmittel: Klettschuhe, Knopfhilfe` }
  ],
  sources: 'Unterricht PT-Neurologie „Lagerung und Behandlung bei Hemiparese“ (MBFS); Orientierungsfragen Hemiparese-Testat (E. Mutke); Friedhoff & Schieberle, Praxis des Bobath-Konzepts 2014.'
});
