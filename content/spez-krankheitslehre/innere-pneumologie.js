/* SKL Innere Medizin – Pneumologie (Unterrichtsfolien) */

PHYSIO.topic({
  id: 'skl-in-pneumo-grundlagen',
  subject: 'spez-krankheitslehre', lpe: 1, section: 'Pneumologie / Atemwege',
  title: 'Atemwege: Anatomie, Lungenfunktion, Blutgase, Röntgen-Thorax',
  focus: 'Obere/untere Atemwege, restriktive vs. obstruktive Ventilationsstörung, Blutgas-Konstellationen, Herzkontur im Röntgenbild.',
  body: `
## Bedeutung
Wichtige Atemwegserkrankungen: **Pneumonie**, **Bronchitis** (akut/chronisch), **Asthma bronchiale**.

Etwa **10 %** der Menschen in den Industrieländern sterben an einer Lungenkrankheit – davon ca. **40 % am Lungenkarzinom**, ca. **25 % an COPD** und ca. **20 % an Pneumonien**.

## Anatomie der Atemwege
| Abschnitt | Bestandteile |
|---|---|
| **Obere Atemwege** | Nase, Nasennebenhöhlen, Rachen |
| **Grenze: Larynx** (Kehlkopf) | kranialer Teil der Luftröhre; Doppelfunktion als **Pförtner der unteren Atemwege** und **Apparat der Stimmbildung** |
| **Untere Atemwege** | Trachea, beide Lungen (**rechts 3**, **links 2** Lungenlappen) |

## Lungenfunktion: Ventilation
Am besten beurteilbar durch die **Bodyplethysmographie**.

| Störung | Messgröße | Beispiele |
|---|---|---|
| **Restriktiv** | **Vitalkapazität** ↓ (einfach: Thoraxmaße in In- und Exspiration) | nach Lungenresektion, Pleuraschwarten, extreme Adipositas |
| **Obstruktiv** | **Einsekundenkapazität** ↓ (einfach: Ausblasen von Kerzen) | COPD, Asthma bronchiale, im Kindesalter Bronchiolitis obliterans |
| **Kombiniert** | beides | – |

## Lungenfunktion: Blutgase
| Konstellation | pO₂ | pCO₂ | Bemerkung |
|---|---|---|---|
| **Respiratorische Partialinsuffizienz** | ↓ | = | z. B. im Alter |
| **Respiratorische Globalinsuffizienz** | ↓ | ↑ | z. B. schwere COPD, Status asthmaticus; bei schwerer COPD wird der **Atemantrieb dann durch den Sauerstoffmangel** gesteuert |
| **Hyperventilation** | ↑ | ↓ | respiratorische **Alkalose** → ionisiertes Kalzium im Serum sinkt → Übererregbarkeit der Muskulatur mit **Muskelkrämpfen** und **Pfötchenstellung** der Hände |
| **Schwere Lungenembolie** | ↓ | ↓ | Diagnose besser mit CT, MRT, Lungenszintigraphie |

> **Merke für die Praxis (ergänzend):** Bei schwerer COPD mit Globalinsuffizienz Sauerstoff nur nach ärztlicher Verordnung dosieren – zu viel O₂ kann den Atemantrieb dämpfen.

## Röntgen-Thorax: Herzkontur (p.-a.)
:::flow Randbildende Strukturen
Rechter Herzrand oben :: V. cava superior
Rechter Herzrand unten :: Rechter Vorhof (Atrium)
Linker Rand 1. Bogen :: Aortenbogen (Aortenknopf)
Linker Rand 2. Bogen :: Pulmonalissegment
Linker Rand 3. Bogen :: Linker Vorhof (Herzohr)
Linker Rand 4. Bogen :: Linker Ventrikel
:::

Auf dem Röntgenbild sind auch implantierte **Herzschrittmacher** (Aggregat unter dem Schlüsselbein, Sonden bis ins Herz) sichtbar.
`,
  cards: [
    ['Todesursachen bei Lungenkrankheiten (Industrieländer)?', 'Ca. 10 % aller Todesfälle: davon ca. 40 % Lungenkarzinom, 25 % COPD, 20 % Pneumonien'],
    ['Obere und untere Atemwege – Bestandteile und Grenze?', 'Obere: Nase, Nasennebenhöhlen, Rachen. Grenze: Larynx. Untere: Trachea, beide Lungen (rechts 3, links 2 Lappen)'],
    ['Doppelfunktion des Larynx?', 'Pförtner der unteren Atemwege und Apparat der Stimmbildung'],
    ['Restriktive Ventilationsstörung – Messgröße und Beispiele?', 'Vitalkapazität vermindert; z. B. nach Lungenresektion, Pleuraschwarten, extreme Adipositas'],
    ['Obstruktive Ventilationsstörung – Messgröße und Beispiele?', 'Einsekundenkapazität vermindert; z. B. COPD, Asthma bronchiale, Bronchiolitis obliterans im Kindesalter'],
    ['Womit lässt sich die Ventilation optimal beurteilen?', 'Bodyplethysmographie'],
    ['Respiratorische Partial- vs. Globalinsuffizienz?', 'Partial: pO₂ ↓, pCO₂ normal (z. B. im Alter). Global: pO₂ ↓, pCO₂ ↑ (z. B. schwere COPD, Status asthmaticus)'],
    ['Was passiert bei Hyperventilation?', 'pO₂ ↑, pCO₂ ↓ → respiratorische Alkalose → ionisiertes Kalzium sinkt → Muskelkrämpfe, Pfötchenstellung'],
    ['Blutgase bei schwerer Lungenembolie?', 'pO₂ ↓ und pCO₂ ↓; Diagnose besser mit CT, MRT, Lungenszintigraphie'],
    ['Randbildende Herzstrukturen im Röntgen-Thorax?', 'Rechts: V. cava superior, rechter Vorhof. Links: Aortenbogen, Pulmonalissegment, linker Vorhof, linker Ventrikel']
  ],
  quiz: [
    { q: 'Wie viele Lungenlappen hat die linke Lunge?', o: ['1', '2', '3', '4'], a: 1 },
    { q: 'Welche Struktur bildet die Grenze zwischen oberen und unteren Atemwegen?', o: ['Larynx', 'Trachea', 'Pharynx', 'Hauptbronchus'], a: 0 },
    { q: 'Welcher Wert ist bei einer obstruktiven Ventilationsstörung typischerweise vermindert?', o: ['Vitalkapazität allein', 'Thoraxumfang', 'Einsekundenkapazität', 'Hämoglobin'], a: 2 },
    { q: 'Welche Ursache passt zu einer restriktiven Ventilationsstörung?', o: ['Asthma bronchiale', 'COPD', 'Bronchiolitis obliterans', 'Pleuraschwarte'], a: 3 },
    { q: 'pO₂ ↓ und pCO₂ ↑ – wie heißt diese Konstellation?', o: ['Partialinsuffizienz', 'Globalinsuffizienz', 'Hyperventilation', 'Normalbefund'], a: 1 },
    { q: 'Warum kommt es bei Hyperventilation zur Pfötchenstellung?', o: ['Hyperkaliämie', 'Hypoglykämie', 'Hypoxie im Gehirn', 'Alkalose senkt das ionisierte Kalzium'], a: 3 },
    { q: 'Welche Struktur bildet den unteren rechten Herzrand im Röntgen-Thorax?', o: ['rechter Vorhof', 'linker Ventrikel', 'Aortenbogen', 'Pulmonalissegment'], a: 0 },
    { q: 'Wodurch wird der Atemantrieb bei schwerer COPD mit Globalinsuffizienz gesteuert?', o: ['durch hohen CO₂-Wert', 'durch den pH-Wert allein', 'durch den Sauerstoffmangel', 'durch die Herzfrequenz'], a: 2 }
  ],
  oral: [
    { q: 'Ein Patient atmet während der Therapie sehr schnell, klagt über Kribbeln und zeigt eine Pfötchenstellung der Hände. Was liegt vor und was tun Sie?', a: '**Hyperventilation**: pCO₂ sinkt → respiratorische Alkalose → ionisiertes Kalzium im Serum sinkt → neuromuskuläre Übererregbarkeit (Krämpfe, Pfötchenstellung, Kribbeln). Maßnahmen (ergänzend): beruhigen, langsam und bewusst ausatmen lassen (Lippenbremse, verlängerte Exspiration), Atemrhythmus vorgeben; organische Ursachen (z. B. Lungenembolie: pO₂ und pCO₂ ↓) bedenken und bei Zweifel Arzt rufen.' }
  ],
  sources: 'Unterrichtsfolien Pneumologie (SKL Innere Medizin).'
});

PHYSIO.topic({
  id: 'skl-in-atemwegsinfekte',
  subject: 'spez-krankheitslehre', lpe: 1, section: 'Pneumologie / Atemwege',
  title: 'Atemwegsinfektionen und Pneumonie',
  focus: 'Erreger, Epidemiologie, Klinik und Diagnostik akuter Atemwegsinfekte; Abgrenzung Erkältung, COVID-19, Influenza, Allergie; Einteilung der Pneumonie.',
  body: `
## Atemwegsinfektionen
„Erkältungsschnupfen“, grippaler Infekt (gesamte obere Atemwege), Influenza, COVID-19, RSV, Tracheobronchitis, Bronchitis, Bronchiolitis, Pneumonie.

**Ursache:** überwiegend **viral** (in **50 % Rhinoviren**), selten **bakteriell** (Superinfektion) oder Pilzinfektion.

## Epidemiologie
- Machen die **Mehrzahl aller Infektionen im Kindesalter** aus: Kleinkinder **6–8** Atemwegsinfekte/Jahr, Kinder 3–4, Jugendliche 1–2/Jahr.
- Häufung im **Herbst und Winter**, Spielen in Gruppen (Kindergarten).
- **Inkubationszeit kurz:** bei den meisten Virusinfekten **2–7 (–14) Tage**.
- **Hohe Infektiosität:** Tröpfcheninfektion (Aerosol) oder kontaminierte Hände.

## Wichtige virale Erreger
| Virus | Symptome der Atemwege | Komplikationen |
|---|---|---|
| **Rhinoviren** | **Schnupfen**, Rhinopharyngitis, Tracheobronchitis, Pneumonie | Konjunktivitis |
| **Influenzavirus A, B (C)** | **Grippe**, Pneumonie, bakterielle Superinfektion | Otitis media, Meningoenzephalitis, Karditis |
| **Parainfluenzavirus 1–4** | **Pseudokrupp**, siehe Influenza | Enzephalitis |
| **RSV** (Respiratory Syncytial Virus) A, B | **Bronchiolitis**, Pseudokrupp | **gefährdet Frühgeborene** |
| Humanes Metapneumovirus, Adeno-, Reoviren | siehe RSV | – |
| **Bocavirus** (Parvoviren) | Schnupfen | Enzephalitis |
| **Coronaviren** (HCoV, SARS-CoV-2) | Schnupfen, Pneumonie, Husten, **Geruchsverlust**, atypische Pneumonie | Gastroenteritis, SARS (severe acute respiratory syndrome) |
| **Enteroviren:** ECHO-Viren, **Coxsackie-A** | Rhinopharyngitis, **Herpangina** | Meningitis, Exantheme, **Hand-Fuß-Mund-Krankheit** (A16) |

### Erläuterungen
- **Pseudokrupp** (= viraler Krupp): entzündliche **subglottische Stenose** mit **bellendem Husten** und **inspiratorischem Stridor**. (Echter Krupp bei Diphtherie.)
- **Herpangina:** bei Kleinkindern im **Sommer** durch Coxsackie-A-Viren; rasch ansteigendes Fieber, samtartig aufgelockerte Rachenschleimhaut, kleine Bläschen und Ulzerationen am weichen Gaumen, Schluckbeschwerden.
- **Hand-Fuß-Mund-Krankheit (HFMD):** epidemische Erkrankung mit Bläschen und Ulzerationen, v. a. bei **Kindern < 10 Jahren**; heilt nach etwa **1 Woche** ab.

## Abgrenzung akuter respiratorischer Erkrankungen
| Symptom | Erkältung | COVID-19 | Influenza | Allergie/Asthma |
|---|---|---|---|---|
| Fieber | selten | fast immer | häufig | nein |
| Husten, produktiv | häufig | selten | häufig | selten |
| Husten, trocken | selten | fast immer | fast immer | häufig |
| Atemnot | selten | häufig | möglich | häufig |
| Schnupfen | fast immer | selten | selten | fast immer |
| Niesreiz | fast immer | nein | selten | fast immer |
| Gliederschmerzen | häufig | selten | **fast immer** | nein |
| Abgeschlagenheit | möglich | möglich | **fast immer** | möglich |
| Halsschmerz | **fast immer** | möglich | möglich | selten |
| Kopfschmerz | häufig | möglich | möglich | selten |
| Augenjucken | möglich | nein | nein | **fast immer** |

## Klinik des akuten Atemwegsinfekts
- Schnupfen, Halsschmerzen, Schluckbeschwerden, Husten (meist trocken)
- Schleimsekretion (klares, wässriges Sekret)
- subfebrile Temperaturen bis hohes Fieber möglich, Schüttelfrost
- Kopf- und Gliederschmerzen, Abgeschlagenheit

## Diagnostik
- Anamnese und klinische Untersuchung: **Racheninspektion**, Lymphknoten an Hals/Nacken, **Auskultation** der Lunge, **Atemfrequenz**, **Körpertemperatur**.
- Bei banalen Infekten **keine weitere Diagnostik**; bei Verschlechterung **Rachenabstrich** zur Erregerdiagnostik.
- **Röntgen-Thorax in 2 Ebenen** bei Verdacht auf Pneumonie.

## Pneumonie (Lungenentzündung) – Einteilung
Abhängig von:
- den **Krankheitserregern** (Bakterien, Viren, Pilze u. a.)
- der **Ausdehnung** (lappenfüllend, herdförmig, Pleurabeteiligung u. a.)
- bestehenden **Vorschädigungen** der Lunge (COPD u. a.)
- der **Abwehrlage** (z. B. Immunsuppression nach Transplantation, AIDS)
- dem **Ort der Ansteckung** (ambulant erworben, **nosokomial** u. a.)

> **Für die Physiotherapie (ergänzend):** Bei Fieber keine belastende Therapie; Pneumonieprophylaxe bei Bettlägerigen durch Atemtherapie, Lagerungswechsel und Frühmobilisation. Hygiene (Händedesinfektion) schützt Patienten und Therapeuten.
`,
  cards: [
    ['Häufigste Ursache von Atemwegsinfektionen?', 'Überwiegend viral (50 % Rhinoviren); selten bakteriell (Superinfektion) oder Pilze'],
    ['Wie viele Atemwegsinfekte pro Jahr sind normal?', 'Kleinkinder 6–8, Kinder 3–4, Jugendliche 1–2'],
    ['Inkubationszeit und Übertragung viraler Atemwegsinfekte?', '2–7 (–14) Tage; Tröpfcheninfektion (Aerosol) oder kontaminierte Hände'],
    ['Welche Erreger verursachen Pseudokrupp?', 'Parainfluenzaviren (auch RSV)'],
    ['Pseudokrupp – Definition und Symptome?', 'Viraler Krupp: entzündliche subglottische Stenose mit bellendem Husten und inspiratorischem Stridor (echter Krupp: Diphtherie)'],
    ['Wen gefährdet RSV besonders und was verursacht es?', 'Frühgeborene; Bronchiolitis, Pseudokrupp'],
    ['Herpangina?', 'Kleinkinder im Sommer, Coxsackie-A-Viren: hohes Fieber, Bläschen und Ulzerationen am weichen Gaumen, Schluckbeschwerden'],
    ['Hand-Fuß-Mund-Krankheit?', 'Epidemisch, Coxsackie A16, Bläschen und Ulzerationen v. a. bei Kindern < 10 Jahren, heilt nach ca. 1 Woche'],
    ['Typisches Symptom von Influenza im Vergleich zur Erkältung?', 'Gliederschmerzen und Abgeschlagenheit fast immer, trockener Husten, häufig Fieber'],
    ['Typische Symptome einer Allergie im Vergleich zum Infekt?', 'Kein Fieber, keine Gliederschmerzen; Schnupfen, Niesreiz und Augenjucken fast immer'],
    ['Klinik des akuten Atemwegsinfekts?', 'Schnupfen, Hals-/Schluckbeschwerden, meist trockener Husten, klares Sekret, Temperatur bis hohes Fieber, Kopf-/Gliederschmerzen, Abgeschlagenheit'],
    ['Diagnostik bei Atemwegsinfekt?', 'Racheninspektion, Lymphknoten, Auskultation, Atemfrequenz, Temperatur; bei Verschlechterung Rachenabstrich; Röntgen-Thorax in 2 Ebenen bei Pneumonieverdacht'],
    ['Wonach wird die Pneumonie eingeteilt?', 'Erreger, Ausdehnung, Vorschädigung der Lunge, Abwehrlage, Ort der Ansteckung (ambulant/nosokomial)']
  ],
  quiz: [
    { q: 'Welche Viren verursachen etwa 50 % der Atemwegsinfekte?', o: ['Influenzaviren', 'Rhinoviren', 'Coronaviren', 'Adenoviren'], a: 1 },
    { q: 'Wie viele Atemwegsinfekte pro Jahr sind bei Kleinkindern normal?', o: ['1–2', '3–4', '6–8', '12–15'], a: 2 },
    { q: 'Was ist typisch für Pseudokrupp?', o: ['bellender Husten und inspiratorischer Stridor', 'exspiratorisches Giemen', 'Augenjucken', 'Bläschen an Händen und Füßen'], a: 0 },
    { q: 'Welche Patientengruppe ist durch RSV besonders gefährdet?', o: ['Jugendliche', 'Sportler', 'Schwangere', 'Frühgeborene'], a: 3 },
    { q: 'Bei welcher Erkrankung tritt Augenjucken fast immer auf?', o: ['Allergie/Asthma', 'COVID-19', 'Influenza', 'Pneumonie'], a: 0 },
    { q: 'Welche Viren verursachen die Herpangina?', o: ['Rhinoviren', 'RSV', 'Coxsackie-A-Viren', 'Bocaviren'], a: 2 },
    { q: 'Wann wird bei einem Atemwegsinfekt ein Röntgen-Thorax angefertigt?', o: ['immer', 'bei Verdacht auf Pneumonie', 'nie', 'nur bei Kindern'], a: 1 },
    { q: 'Was bedeutet „nosokomial erworbene Pneumonie“?', o: ['im Krankenhaus erworben', 'zu Hause erworben', 'durch Pilze verursacht', 'beidseitig'], a: 0 },
    { q: 'Welches Symptom ist bei Influenza „fast immer“ vorhanden?', o: ['Niesreiz', 'Augenjucken', 'produktiver Husten', 'Gliederschmerzen'], a: 3 }
  ],
  oral: [
    { q: 'Wie grenzen Sie eine Erkältung von einer Influenza und einer Allergie ab?', a: '**Erkältung:** Schnupfen, Niesreiz und Halsschmerz fast immer, selten Fieber. **Influenza:** plötzlicher Beginn, Gliederschmerzen und Abgeschlagenheit fast immer, trockener Husten, häufig Fieber; Komplikationen Pneumonie, bakterielle Superinfektion, Otitis, Karditis. **Allergie/Asthma:** kein Fieber, keine Gliederschmerzen, aber Schnupfen, Niesreiz und Augenjucken fast immer, häufig Atemnot.' }
  ],
  sources: 'Unterrichtsfolien Pneumologie (SKL Innere Medizin).'
});

PHYSIO.topic({
  id: 'skl-in-asthma-copd-cf',
  subject: 'spez-krankheitslehre', lpe: 1, section: 'Pneumologie / Atemwege',
  title: 'Asthma bronchiale, COPD-Therapie, Mukoviszidose, Schlafapnoe',
  focus: 'Asthmaformen und Klinik, Therapiesäulen der COPD nach NVL, Genetik und betroffene Organe bei Mukoviszidose.',
  body: `
## Asthma bronchiale
Neben den akuten Infekten die **häufigste Atemwegserkrankung in der Hausarztpraxis**.

### Einteilung
1. **Allergisches (extrinsisches) Asthma:** **häufigste Form**, z. B. auf Pollen, Hausstaubmilben, Tierhaare, Schimmelpilze, Mehlstaub (**Bäckerasthma**), Konservierungsstoffe.
2. **Nichtallergisches Asthma:** oft getriggert durch **rezidivierende respiratorische Infekte**, ferner **Analgetika (ASS u. a.)**, irritative Noxen: physikalisch (Hitze, Kälte, Nebel, Staub), chemisch (inhalativ, z. B. Schwefeldioxid, Ozon).
3. **Körperliche Anstrengung** (Anstrengungsasthma)
4. **Pseudoallergisch** (keine Antigen-Antikörper-Reaktion): durch bestimmte Medikamente, Konservierungs- und Farbstoffe, Nahrungsmittel.
5. **Gastroösophageale Refluxkrankheit:** Asthmabeschwerden (Husten) **besonders nachts**.
6. **Intrinsisches Asthma:** meist **erwachsene Frauen**, Beginn **> 40 Jahre**, oft im Rahmen eines Infekts, meist nicht allergisch. **Achtung: bei gleichzeitigem Rauchen leicht mit COPD zu verwechseln!**

### Klinik
- **Anfallsweise Husten**, meist trocken, **verlängertes Exspirium**, **Giemen**.
- Im **anfallsfreien Intervall** können **alle klinischen Hinweise fehlen!**
- **Notfall:** **Status asthmaticus**.

Literatur: Nationale VersorgungsLeitlinie (NVL) Asthma 2024.

## COPD: Therapie (NVL COPD)
| Prävention | Medikamentös | Nichtmedikamentös | Apparativ / operativ / interventionell |
|---|---|---|---|
| **Raucherentwöhnung** | Anticholinergika | **Körperliches Training** | Langzeitsauerstofftherapie |
| Schutzimpfungen | β₂-Sympathomimetika | **Patientenschulung** | nichtinvasive Beatmung |
| Arbeitsplatzhygiene | Theophyllin | **Physiotherapie** | Volumenreduktion bei Emphysem (interventionell/chirurgisch) |
| | Roflumilast | Ernährungstherapie | Lungentransplantation |
| | Glukokortikoide | | |
| | Mukopharmaka, Antibiotika | | |

## Mukoviszidose (zystische Fibrose)
:::flow Pathomechanismus
Gendefekt :: Autosomal-rezessiv vererbte Mutation des CFTR-Gens (cystic fibrosis transmembrane regulator) auf Chromosom 7.
Chloridkanal gestört :: Fehlfunktion der Chloridkanäle exokriner Drüsen.
Sekret verändert :: Pathologische Zusammensetzung von Wasser und Elektrolyten – das Sekret dickt ein.
Obstruktion :: Die Ausführungsgänge verstopfen.
Betroffene Organe :: Pankreas, Bronchien, Leber, Drüsen des Verdauungstrakts, Hoden, Schweißdrüsen.
:::

- Eine der **häufigsten angeborenen Stoffwechselstörungen**: ca. **200 Neugeborene/Jahr** in Deutschland.
- Ca. **4 %** der Bevölkerung sind (heterozygote) **Träger** des Gendefekts, selbst aber nicht erkrankt.

> **Für die Physiotherapie (ergänzend):** Tägliche Sekretmobilisation (autogene Drainage, PEP-Geräte, Inhalation vor der Atemtherapie) und Ausdauertraining sind Grundpfeiler der CF-Therapie; strenge Hygiene wegen Keimübertragung zwischen CF-Patienten.
`,
  cards: [
    ['Häufigste Asthmaform und typische Auslöser?', 'Allergisches (extrinsisches) Asthma: Pollen, Hausstaubmilben, Tierhaare, Schimmelpilze, Mehlstaub (Bäckerasthma), Konservierungsstoffe'],
    ['Auslöser des nichtallergischen Asthmas?', 'Rezidivierende Atemwegsinfekte, Analgetika (ASS), physikalische (Hitze, Kälte, Nebel, Staub) und chemische Noxen (SO₂, Ozon)'],
    ['Pseudoallergisches Asthma?', 'Keine Antigen-Antikörper-Reaktion; ausgelöst durch Medikamente, Konservierungs-/Farbstoffe, Nahrungsmittel'],
    ['Asthma bei Refluxkrankheit – Besonderheit?', 'Beschwerden (Husten) besonders nachts'],
    ['Intrinsisches Asthma – Merkmale und Gefahr?', 'Meist erwachsene Frauen, Beginn > 40 Jahre, oft infektgetriggert, nicht allergisch; bei Rauchern leicht mit COPD zu verwechseln'],
    ['Klinik des Asthma bronchiale?', 'Anfallsweise meist trockener Husten, verlängertes Exspirium, Giemen; im Intervall evtl. symptomfrei. Notfall: Status asthmaticus'],
    ['Säulen der COPD-Therapie?', 'Prävention (Rauchstopp, Impfungen, Arbeitsplatzhygiene), medikamentös, nichtmedikamentös (Training, Schulung, Physiotherapie, Ernährung), apparativ/operativ (LTOT, NIV, Volumenreduktion, Transplantation)'],
    ['Medikamente bei COPD?', 'Anticholinergika, β₂-Sympathomimetika, Theophyllin, Roflumilast, Glukokortikoide, Mukopharmaka, Antibiotika'],
    ['Mukoviszidose – Ursache?', 'Autosomal-rezessive Mutation des CFTR-Gens auf Chromosom 7 → gestörte Chloridkanäle exokriner Drüsen → zähes Sekret → Obstruktion der Gänge'],
    ['Betroffene Organe bei Mukoviszidose?', 'Pankreas, Bronchien, Leber, Drüsen des Verdauungstrakts, Hoden, Schweißdrüsen'],
    ['Häufigkeit der Mukoviszidose?', 'Ca. 200 Neugeborene/Jahr in Deutschland; ca. 4 % sind gesunde heterozygote Träger']
  ],
  quiz: [
    { q: 'Welches ist die häufigste Asthmaform?', o: ['intrinsisches Asthma', 'allergisches (extrinsisches) Asthma', 'Refluxasthma', 'Anstrengungsasthma'], a: 1 },
    { q: 'Welches Medikament kann ein nichtallergisches Asthma auslösen?', o: ['ASS', 'Heparin', 'Insulin', 'Vitamin D'], a: 0 },
    { q: 'Was ist typisch für das intrinsische Asthma?', o: ['Kinder unter 5 Jahren', 'immer allergisch', 'Beginn > 40 Jahre, meist Frauen', 'nur im Sommer'], a: 2 },
    { q: 'Welcher Auskultationsbefund ist typisch für Asthma?', o: ['inspiratorischer Stridor', 'Pleurareiben', 'feuchte Rasselgeräusche', 'Giemen bei verlängertem Exspirium'], a: 3 },
    { q: 'Was gehört zur nichtmedikamentösen COPD-Therapie?', o: ['Roflumilast', 'Physiotherapie und körperliches Training', 'Lungentransplantation', 'Theophyllin'], a: 1 },
    { q: 'Wie wird die Mukoviszidose vererbt?', o: ['autosomal-dominant', 'X-chromosomal', 'gar nicht', 'autosomal-rezessiv'], a: 3 },
    { q: 'Auf welchem Chromosom liegt das CFTR-Gen?', o: ['Chromosom 7', 'Chromosom 21', 'X-Chromosom', 'Chromosom 1'], a: 0 },
    { q: 'Wie viel Prozent der Bevölkerung sind Träger des Mukoviszidose-Gendefekts?', o: ['0,1 %', '1 %', 'ca. 4 %', '25 %'], a: 2 }
  ],
  oral: [
    { q: 'Nennen Sie die Formen des Asthma bronchiale und die Klinik.', a: 'Allergisch/extrinsisch (häufigste Form; Pollen, Milben, Tierhaare, Schimmel, Mehlstaub), nichtallergisch (Infekte, ASS, physikalische/chemische Reize), Anstrengungsasthma, pseudoallergisch (ohne Antigen-Antikörper-Reaktion), refluxbedingt (nachts), intrinsisch (Frauen > 40, infektgetriggert, Verwechslung mit COPD bei Rauchern). Klinik: anfallsweise trockener Husten, verlängertes Exspirium, Giemen; im Intervall evtl. unauffällig; Notfall Status asthmaticus.' },
    { q: 'Welche Rolle spielt die Physiotherapie in der COPD-Therapie?', a: 'Sie gehört zur nichtmedikamentösen Säule neben körperlichem Training, Patientenschulung und Ernährungstherapie. Inhalte (ergänzend): atemerleichternde Stellungen, Lippenbremse, Sekretmobilisation, Ausdauer- und Krafttraining, Atemmuskeltraining. Ergänzt Prävention (Rauchstopp, Impfungen), Medikamente und apparative Maßnahmen (LTOT, NIV).' }
  ],
  sources: 'Unterrichtsfolien Pneumologie (SKL Innere Medizin); NVL Asthma 2024; NVL COPD.'
});

PHYSIO.extend('skl-in-asthma-copd-cf', {
  body: `
## Mukoviszidose: Verlaufsformen, Diagnostik, Prognose
| Verlaufsform | Merkmale |
|---|---|
| **Intestinal** | **Mekoniumileus** (oft Erstsymptom), exokrine **Pankreasinsuffizienz**, verminderte Verdauungsenzyme → chronische Verdauungs- und **Gedeihstörung** |
| **Pulmonal** | Bronchialobstruktion mit **chronisch-produktivem Husten** → Atelektasen, Emphysem, **Bronchiektasen**, rezidivierende Bronchopneumonien (Keime: **Pseudomonas**, Haemophilus, Staphylokokken) |

Meist sind **beide Verlaufsformen kombiniert** und unterschiedlich stark ausgeprägt.

**Diagnostik:**
:::flow Diagnoseweg
Neugeborenen-Screening :: Bei der U2 IRT-Test (immunreaktives Trypsin) im Blut.
Schweißtest :: Falls IRT erhöht: Natrium- und Chloridgehalt im Schweiß erhöht (> 60 mval/l).
Molekulargenetik :: Nachweis der häufigsten 8 (von > 2000) Mutationen möglich – falsch negative Befunde möglich, die Klinik ist entscheidend.
:::

**Prognose:**
- Die Lebenserwartung wird vor allem durch die **fortschreitende respiratorische Insuffizienz** begrenzt → ggf. **Lungentransplantation**.
- Neue Therapiekonzepte: **CFTR-Modulatoren** (z. B. Kaftrio® bei bestimmten Genmutationen); Impfung gegen *Pseudomonas aeruginosa* in Erprobung.
- Mit der Dreifachkombination **Kaftrio®** (Ivacaftor, Tezacaftor, Elexacaftor) können erstmals Patienten mit einer **F508del-Mutation** und einer Minimalfunktions-Mutation behandelt werden (in Europa ca. 10.000 Patienten). Mit **Kalydeco®** (Ivacaftor) sind Patienten mit **G551D-Mutation** behandelbar.

## Schlafapnoe: Therapie
- Beseitigung von **Obstruktionen der oberen Atemwege** (HNO-Arzt)
- bei Adipositas **Gewichtsreduktion**
- **Alkoholverbot**
- **nichtinvasive Beatmung** (Diagnostik und Behandlungsstart im **Schlaflabor**)
- bei Erfolglosigkeit **„Zungenschrittmacher“** (Inspire-System)
`,
  cards: [
    ['Intestinale Verlaufsform der Mukoviszidose?', 'Mekoniumileus (oft Erstsymptom), exokrine Pankreasinsuffizienz, verminderte Verdauungsenzyme → Verdauungs- und Gedeihstörung'],
    ['Pulmonale Verlaufsform der Mukoviszidose?', 'Bronchialobstruktion mit chronisch-produktivem Husten → Atelektasen, Emphysem, Bronchiektasen, rezidivierende Bronchopneumonien (Pseudomonas, Haemophilus, Staphylokokken)'],
    ['Diagnostik der Mukoviszidose?', 'U2: IRT-Test im Blut; falls erhöht Schweißtest (Na/Cl > 60 mval/l); Molekulargenetik der 8 häufigsten Mutationen (falsch negativ möglich – Klinik entscheidet)'],
    ['Was begrenzt die Lebenserwartung bei Mukoviszidose und welche neuen Therapien gibt es?', 'Fortschreitende respiratorische Insuffizienz (ggf. Lungentransplantation); CFTR-Modulatoren wie Kaftrio® (F508del) und Kalydeco® (G551D)'],
    ['Therapie der Schlafapnoe?', 'Obstruktionen der oberen Atemwege beseitigen (HNO), Gewichtsreduktion, Alkoholverbot, nichtinvasive Beatmung (Schlaflabor), bei Erfolglosigkeit Zungenschrittmacher (Inspire)']
  ],
  quiz: [
    { q: 'Was ist häufig das Erstsymptom der Mukoviszidose beim Neugeborenen?', o: ['Asthmaanfall', 'Fieber', 'Mekoniumileus', 'Hautausschlag'], a: 2 },
    { q: 'Welcher Test folgt bei erhöhtem IRT-Wert im Neugeborenen-Screening?', o: ['Schweißtest', 'Prick-Test', 'Spirometrie', 'Röntgen-Thorax'], a: 0 },
    { q: 'Ab welchem Chloridgehalt im Schweiß gilt der Schweißtest als auffällig?', o: ['> 10 mval/l', '> 30 mval/l', '> 120 mval/l', '> 60 mval/l'], a: 3 },
    { q: 'Welcher Keim ist bei Mukoviszidose besonders gefürchtet?', o: ['Pseudomonas aeruginosa', 'Borrelien', 'Hepatitis-B-Virus', 'Candida auf der Haut'], a: 0 },
    { q: 'Was gehört NICHT zur Therapie der Schlafapnoe?', o: ['Gewichtsreduktion', 'Alkoholverbot', 'Schlafmittel am Abend', 'nichtinvasive Beatmung'], a: 2 }
  ]
});
