/* Anatomie LPE 1 - Ergaenzungen aus dem Heft "Allgemeine Anatomie" (handschriftliche Notizen, PDF-Export)
 * inkl. Test Ana 2 (Zellschema) und Komplexe Leistungskontrolle Allg. Anatomie/Histologie (MBFS/T21, 10.02.2022).
 */

PHYSIO.extend('ana-orientierung', {
  body: `
## Aus deinem Unterricht: Organisationsebenen
**Atom** (C, H, N) → **Molekül** (CO₂) → **Zellorganell** (Nucleolus, Mitochondrium) → **Zelle** (Nervenzelle) → **Gewebe** (Epithel-, Muskelgewebe) → **Organ** (Herz, Gehirn) → **Organsystem** (Herz-Kreislauf-System, ZNS) → **Organismus** (Mensch)

*Anatomie* (griech. anatémnein = zerschneiden, zergliedern) ist eine **morphologische Wissenschaft** = Lehre von Form und Struktur der Organismen.
`,
  cards: [
    ['Organisationsebenen des Körpers (aufsteigend)?', 'Atom → Molekül → Zellorganell → Zelle → Gewebe → Organ → Organsystem → Organismus'],
    ['Herkunft und Definition „Anatomie“?', 'griech. anatémnein = zerschneiden; morphologische Wissenschaft = Lehre von Form und Struktur der Organismen']
  ],
  sources: 'Heft Allgemeine Anatomie (Einführung), Heft Innere Organe (Einführung).'
});

PHYSIO.extend('ana-zytologie', {
  focus: 'Zellschema beschriften und jedem Bestandteil seine Funktion zuordnen (**Test Ana 2**: a–v), Zellkontakte, Mitose/Meiose mit Phasen.',
  body: `
## Aus deinem Unterricht: Zelle – Grundbegriffe
- **Zytologie** = Lehre vom Aufbau und der Funktion der Zelle; **Zelle** = kleinstes, isoliert noch lebensfähiges Bauelement eines Organismus
- Mensch: ca. **30 Billionen Zellen** (3 · 10¹³); Größe von **Thrombozyt Ø 3 µm** bis **Eizelle Ø 130 µm** → **Struktur ⇄ Funktion**
- Lebensdauer: Darmzelle wenige Tage · Erythrozyt 120 Tage · Neuron lebenslang
- **Intrazellulärraum (IZR)** = Raum innerhalb der Zelle · **Extrazellulärraum (EZR)** = außerhalb (Gewebsflüssigkeit, transzelluläre Räume/Körperhöhlen); unterteilt in **Intravasalraum** (Herz, Blut-, Lymphgefäße) und **Extravasalraum** (Interstitium)
- **Zytosol**: H₂O 75–85 %, Proteine 10–25 %, Lipide 2–4 %, Kohlenhydrate ca. 1 %
- **Merkmale des Lebens**: Fortpflanzung, Reizbarkeit, Fortbewegung, Entwicklung/Wachstum, Stoffwechsel, Evolution/Anpassung

## Zellmembran: Proteine und Oberflächendifferenzierungen
- **integrale** Membranproteine: Stabilisation der Membran · **periphere**: Verbindung zu anderen Zellen, Signalübertragung · **transmembrane**: regulierter Stoffaustausch IZR ↔ EZR
- außen **Glykolipide/Glykoproteine** = Anheftungsstellen/Rezeptoren
- **Mikrovilli**: Ausstülpungen zur Oberflächenvergrößerung (Darm, Niere)
- **Stereozilien**: unbeweglich, Mechanorezeptoren (Gleichgewicht, Innenohr)
- **Kinozilien**: aktiv beweglich, einheitlicher Schlag (Flimmerepithel der Atemwege)

## Zellkontakte
| Kontakt | Bau | Funktion |
|---|---|---|
| **Gap junction (Nexus)** | offene Kanalproteine zwischen Nachbarzellen | schneller Austausch von Ionen/Molekülen, **elektrische Erregungsweiterleitung** (Herzmuskel, glatte Muskulatur) |
| **Tight junction (Zonula occludens)** | dichte „Schlussleiste“ | **Barriere**: verhindert unkontrollierten Transport durch den Zellzwischenraum |
| **Desmosomen** (Macula/Zonula/Punctum adhaerens), Hemidesmosomen | Haftplatten mit Filamenten | **mechanische Verankerung** der Zellen (Hemidesmosom: Zelle ↔ Basalmembran) |

## Zellkern
- **Euchromatin**: aufgelockerte DNA → **Ablesen möglich** · **Heterochromatin**: stark spiralisiert um Histone → **Ablesen nicht möglich**
- **3 Funktionen**: fehlerfreie **Replikation** des Genoms (Zellteilung), **Genexpression** (Steuerung der Zellfunktionen), **Bildung von Ribosomen** (Nucleolus)
- **Genetischer Code**: universell, Triplettcode, eindeutig, degeneriert (mehrere Tripletts für eine Aminosäure), komma- und überlappungsfrei
- 46 Chromosomen = 22 Autosomenpaare + 1 Gonosomenpaar

## Organellen in deinem Unterricht
- **raues ER**: Gangsystem durch die ganze Zelle, Ort der Proteinbiosynthese, posttranslationale Modifikation, Vesikeltransport zum Golgi („Transportstraßensystem“)
- **glattes ER**: keine Ribosomen, Lipide/Steroide, **Calciumspeicher**
- **Golgi-Apparat** (Zisternen/Diktyosomen): abschließende Modifikation der Proteine, **Bildung von Lysosomen**, Sekretion
- **Lysosomen**: intrazelluläres „Verdauungssystem“, saures Milieu (pH ≈ 5) mit hydrolytischen Enzymen; Abbau endogener Restprodukte und exogenen Materials; **Apoptose**
- **Mitochondrien**: „bohnenförmig“, Atmungskette → ATP; eigene **mtDNA** und Ribosomen → **maternal vererbt**
- **Zytoskelett**: Stabilität, Beweglichkeit; Transport über Vesikel und Mikrotubuli (Motorproteine)
- Abschluss des Lebenszyklus: Zellteilung, **Nekrose** (pathologischer Zelltod), **Apoptose** (programmierter, natürlicher Zelltod)

## Exo- und Endozytose
- **Exozytose**: Protein am rauen ER → Transportvesikel → Golgi (Empfangs- → Versandseite) → Golgi-Vesikel → verschmilzt mit der Zellmembran → Abgabe nach außen
- **Endozytose**: Stoff wird eingeschnürt → Vesikel (**Phagosom**) → Lysosomen-Enzyme → **Phagolysosom** → Abbau → evtl. Exozytose der Reste

## Mitose im Detail (Unterricht)
- **Interphase** (bis zu 90 % des Zyklus): **G1** (Gap) – Ein-Chromatid-Chromosomen, Zellplasma/Organellen vermehren sich · **G0** = Ruhephase · **S** – identische Replikation → Zwei-Chromatid-Chromosomen, Histonsynthese · **G2** – Zellwachstum, teilungsspezifische Proteine
- **Prophase**: Chromatin kondensiert, Kernkörperchen und Kernhülle lösen sich auf, Spindelapparat entsteht
- **Metaphase**: Spindelfasern (= Mikrotubuli) setzen an den **Centromeren** an, Chromosomen in der Äquatorialebene
- **Anaphase**: Spindelfasern verkürzen sich, Chromatiden werden am Centromer getrennt → zu den Polen
- **Telophase**: Spindel löst sich auf, Dekondensation, neue Kernhülle · **Zytokinese**: Teilungsfurche
- Ergebnis: 2 Körperzellen, **diploid 46 → 46**; Bedeutung: Wachstum, Regeneration

## Meiose im Detail (Unterricht)
- **Meiose 1** (Reduktionsteilung): Prophase 1 – homologe Chromosomen lagern sich zusammen, **Crossing-over** (Austausch von DNA-Abschnitten → genetische Vielfalt) · Metaphase 1 – Chromosomen**paare** in der Äquatorialebene · Anaphase 1 – **Paare** werden getrennt, Schwesterchromatiden bleiben verbunden, zufällige Verteilung · Telophase 1 – 2 haploide Zellen (23 Chromosomen mit je 2 Chromatiden)
- **Meiose 2** (wie Mitose): Schwesterchromatiden werden getrennt → **4 haploide Keimzellen (Gameten)** mit Ein-Chromatid-Chromosomen
- Bedeutung: **Rekombination** und **Reduktion** des Chromosomensatzes
`,
  cards: [
    ['Wie viele Zellen hat der Mensch ungefähr?', 'ca. 30 Billionen (3 · 10¹³)'],
    ['Kleinste und größte menschliche Zelle (Beispiel aus dem Unterricht)?', 'Thrombozyt Ø 3 µm – Eizelle Ø 130 µm'],
    ['Intravasal- vs. Extravasalraum?', 'intravasal: in Herz, Blut- und Lymphgefäßen · extravasal: außerhalb der Gefäße (Interstitium)'],
    ['Die Merkmale des Lebens?', 'Fortpflanzung, Reizbarkeit, Fortbewegung, Entwicklung/Wachstum, Stoffwechsel, Evolution/Anpassung'],
    ['Mikrovilli, Stereozilien, Kinozilien – Funktion?', 'Mikrovilli: Oberflächenvergrößerung · Stereozilien: unbeweglich, Mechanorezeptoren (Innenohr) · Kinozilien: beweglich (Flimmerepithel Atemwege)'],
    ['Gap junction – Funktion?', 'Kanalverbindung: schneller Ionenaustausch, elektrische Erregungsweiterleitung (Herzmuskel)'],
    ['Tight junction – Funktion?', 'dichte Schlussleiste (Zonula occludens) → Barriere im Zellzwischenraum'],
    ['Desmosomen – Funktion?', 'mechanische Verankerung benachbarter Zellen (Haftkontakte)'],
    ['Eu- vs. Heterochromatin?', 'Euchromatin aufgelockert → ablesbar · Heterochromatin spiralisiert um Histone → nicht ablesbar'],
    ['Drei Funktionen des Zellkerns?', 'Replikation des Genoms, Genexpression (Steuerung), Ribosomenbildung (Nucleolus)'],
    ['Eigenschaften des genetischen Codes?', 'universell, Triplettcode, eindeutig, degeneriert, komma- und überlappungsfrei'],
    ['Warum werden Mitochondrien maternal vererbt?', 'Sie besitzen eigene mtDNA und stammen aus der Eizelle der Mutter'],
    ['Nekrose vs. Apoptose?', 'Nekrose: pathologischer Zelltod · Apoptose: programmierter Zelltod (Lysosomen setzen Enzyme frei)'],
    ['Ablauf der Exozytose?', 'rER → Transportvesikel → Golgi (Modifikation) → Golgi-Vesikel → Verschmelzung mit Zellmembran → Abgabe'],
    ['Was ist ein Phagolysosom?', 'Verschmelzung von Phagosom (aufgenommener Stoff) und Lysosom → enzymatischer Abbau'],
    ['Was passiert in der G1-, S- und G2-Phase?', 'G1: Wachstum, Organellen · S: DNA-Replikation (Zwei-Chromatid-Chromosomen), Histone · G2: Vorbereitung, teilungsspezifische Proteine'],
    ['Woran setzen die Spindelfasern an?', 'an den Centromeren der Chromosomen (Spindelfasern = Mikrotubuli)'],
    ['Was wird in Anaphase 1 vs. Anaphase 2 der Meiose getrennt?', 'Anaphase 1: homologe Chromosomenpaare · Anaphase 2: Schwesterchromatiden'],
    ['Was ist Crossing-over und wann findet es statt?', 'Austausch von DNA-Abschnitten zwischen homologen Chromosomen in Prophase 1 → genetische Vielfalt'],
    ['Test Ana 2: Funktion der Laminschicht und Kernpore?', 'Laminschicht stabilisiert die Kernhülle · Kernpore: Export von RNA/Ribosomen'],
    ['Test Ana 2: Funktion freier Ribosomen vs. raues ER?', 'freie Ribosomen: Translation (Proteine fürs Zytosol) · rER: Proteinbiosynthese für Export/Membran'],
    ['Test Ana 2: Phagosom vs. sekretorisches Vesikel?', 'Phagosom: aufgenommene Fremdpartikel · sekretorisches Vesikel: Transport körpereigener Stoffe nach außen'],
    ['Test Ana 2: Funktion der Zentriolen?', 'Bildung des Spindelapparats bei der Zellteilung']
  ],
  quiz: [
    { q: 'Welcher Zellkontakt ermöglicht die elektrische Erregungsweiterleitung zwischen Herzmuskelzellen?', o: ['Gap junction', 'Tight junction', 'Desmosom', 'Hemidesmosom'], a: 0 },
    { q: 'Welche Struktur ist unbeweglich und dient als Mechanorezeptor?', o: ['Kinozilien', 'Stereozilien', 'Mikrovilli', 'Geißeln'], a: 1 },
    { q: 'Was bedeutet „degenerierter“ genetischer Code?', o: ['Er ist fehlerhaft', 'Er gilt nur beim Menschen', 'Mehrere Tripletts codieren dieselbe Aminosäure', 'Er überlappt'], a: 2 },
    { q: 'Wo werden Lysosomen gebildet?', o: ['raues ER', 'Nucleolus', 'Mitochondrium', 'Golgi-Apparat'], a: 3 },
    { q: 'Welche Phase nimmt den größten Teil des Zellzyklus ein?', o: ['Interphase', 'Prophase', 'Metaphase', 'Telophase'], a: 0 },
    { q: 'Was entsteht am Ende der Meiose?', o: ['2 diploide Zellen', '4 haploide Keimzellen', '2 haploide Körperzellen', '4 diploide Zellen'], a: 1 }
  ],
  oral: [
    { q: 'Test Ana 2: Beschriften Sie das Zellschema und nennen Sie zu jedem Bestandteil die Funktion!', a: `a Laminschicht (Stabilisation Kernhülle) · b Kernhülle · c Kernpore (Export RNA/Ribosomen) · d Heterochromatin · e Euchromatin · f Nucleolus (Ribosomen) · g Mitochondrium (ATP) · h glattes ER (Lipide, Ca²⁺-Speicher) · i raues ER (Proteinbiosynthese) · j freie Ribosomen (Translation) · k Golgi (Modifikation, Vesikel, Lysosomen) · l Lysosom (Verdauung) · m sekretorische Vesikel · n Phagosom · o Phagolysosom · p tight junction · q gap junction · r Adhäsionskontakte · s Basalmembran · t Desmosomen/Hemidesmosomen · u Zytoskelett · v Zentriolen (Zellteilung)` },
    { q: 'Vergleichen Sie Mitose und Meiose!', a: 'Mitose: Körperzellen, 1 Teilung, 2 identische diploide Zellen (46→46), Wachstum/Regeneration · Meiose: Keimzellen, 2 Teilungen, Paarung homologer Chromosomen + Crossing-over in Prophase 1, Trennung der Paare (Anaphase 1) dann der Chromatiden (Anaphase 2) → 4 verschiedene haploide Gameten; Rekombination + Reduktion · Phasen jeweils mit Kennzeichen.' }
  ],
  sources: 'Heft Allgemeine Anatomie: Zytologie, Test Ana 2, Mitose/Meiose-Blätter.'
});

PHYSIO.topic({
  id: 'ana-zellstoffwechsel',
  subject: 'ana-allgemein', lpe: 1, section: 'Zytologie & Histologie',
  title: 'Zellstoffwechsel: Proteinbiosynthese und Zellatmung',
  focus: 'Transkription (Initiation, Elongation, Termination, Spleißen) und Translation; Zellatmung mit Glykolyse, oxidativer Decarboxylierung, Citratzyklus, Atmungskette und ATP-Bilanz – so ausführlich wie in deinem Heft.',
  body: `
## Proteinbiosynthese – Überblick
**Gen** →(Transkription, Zellkern) **prä-mRNA** →(Spleißen) **reife mRNA** → **Ribosom** (+ tRNA mit Aminosäure) →(Translation) **Aminosäurekette** →(Faltung) **Protein**

## Transkription (im Zellkern)
= Umschreiben der DNA-Information in eine transportfähige RNA
1. **Initiation**: RNA-Polymerase bindet an den **Promotor** (TATA-Box); Doppelhelix wird entwunden, H-Brücken getrennt
2. **Elongation**: Ablesen nur am **codogenen Strang** (Polymerase wandert 3′ → 5′); komplementäre RNA-Nukleotide werden zur prä-mRNA verknüpft (Synthese 5′ → 3′); in der RNA paart **A mit U** (statt T)
3. **Termination**: Erreichen der Terminator-Sequenz, Polymerase löst sich, prä-mRNA wird frei, DNA windet sich wieder auf
4. **Spleißen/Processing**: Herausschneiden der **Introns** (nicht codierend); **Capping** (Kappe am 5′-Ende: Bindung ans Ribosom, Schutz vor Abbau durch Ribonukleasen); **Polyadenylierung** (Poly-A-Schwanz am 3′-Ende) → **reife mRNA**

## Translation (am Ribosom)
= Übersetzung der Basenfolge der mRNA in eine Aminosäuresequenz
1. **Initiation**: kleine ribosomale Untereinheit bindet an die 5′-Kappe, Start-tRNA mit **Methionin** (Anticodon UAC) erkennt das **Startcodon AUG**; große Untereinheit kommt hinzu → Ribosom mit **E-, P- und A-Stelle**
2. **Elongation**: passende tRNA bindet an der **A-Stelle**; Aminosäure der P-Stelle wird per **Peptidbindung** an die der A-Stelle geknüpft; Ribosom rückt um ein Codon (Triplett) weiter, leere tRNA verlässt die **E-Stelle**
3. **Termination**: **Stoppcodon** (UAG, UAA, UGA) → Ribosom zerfällt, Aminosäurekette wird frei und zum Protein gefaltet

## Zellatmung (aerobe Dissimilation)
- **Dissimilation** = Stoffabbau zur Energiegewinnung: aerob = **Zellatmung**, anaerob = **Gärung** (Milchsäuregärung → Laktat)
- Summenformel: **C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O** (Redoxreaktion, ΔH ≈ −2808 kJ/mol)
- **Überträgerstoffe**: NAD⁺/NADH und FAD/FADH₂ nehmen H⁺/Elektronen auf und bringen sie zur Atmungskette

| Schritt | Ort | Ergebnis (pro Glukose) |
|---|---|---|
| **I Glykolyse** | Zytoplasma | Glukose (C6) → **2 Pyruvat** (C3); **2 ATP**, 2 NADH |
| **II oxidative Decarboxylierung** | Mitochondrienmatrix | 2 Pyruvat → **2 Acetyl-CoA** (C2) + 2 CO₂; 2 NADH (Enzym: Pyruvatdehydrogenase) |
| **III Citratzyklus** (Krebs-Zyklus, 2 Durchläufe) | Matrix | Acetyl-CoA + Oxalacetat (C4) → Citrat (C6) → Isocitrat → α-Ketoglutarat (C5) → Succinyl-CoA (C4) → Succinat → Fumarat → Malat → Oxalacetat; **6 NADH, 2 FADH₂, 2 GTP (≙ ATP), 4 CO₂** |
| **IV Atmungskette / oxidative Phosphorylierung** | innere Mitochondrienmembran | Elektronen aus 10 NADH + 2 FADH₂ werden über Proteinkomplexe I–IV auf O₂ übertragen (→ H₂O); dabei werden H⁺ in den Intermembranraum gepumpt; **ATP-Synthase** (Komplex V) nutzt den Protonengradienten (**Chemiosmose**) → **34 ATP** |

**Atmungskette im Detail**: Komplex I (NADH-Dehydrogenase, pumpt 4 H⁺) – Komplex II (Succinatdehydrogenase, nimmt FADH₂ auf, pumpt keine H⁺) – Ubichinon – Komplex III (Cytochromkomplex, 4 H⁺) – Cytochrom c – Komplex IV (Cytochrom-c-Oxidase, 2 H⁺; ½ O₂ + 2 H⁺ + 2 e⁻ → H₂O) – Komplex V ATP-Synthase.

> **Bilanz im Unterricht:** 2 (Glykolyse) + 2 (Citratzyklus) + 34 (Atmungskette) = **38 ATP** pro Glukose (theoretischer Wert). Neuere Lehrbücher geben wegen Transportverlusten **ca. 30–32 ATP** an – in der Prüfung den Unterrichtswert nennen und ggf. auf die Spanne hinweisen.

> **Physio-Bezug:** Ohne Sauerstoff (intensive Belastung) bleibt nur die Glykolyse → nur 2 ATP und **Laktat** → schnelle Ermüdung; Ausdauertraining vermehrt Mitochondrien (Typ-I-Fasern).
`,
  cards: [
    ['Schritte der Proteinbiosynthese?', 'Transkription (Kern) → Spleißen → Translation (Ribosom) → Faltung zum Protein'],
    ['Wo bindet die RNA-Polymerase bei der Initiation?', 'am Promotor (TATA-Box)'],
    ['Welcher DNA-Strang wird abgelesen?', 'der codogene Strang'],
    ['Was passiert beim Spleißen/Processing?', 'Introns werden entfernt, 5′-Capping, Poly-A-Schwanz am 3′-Ende → reife mRNA'],
    ['Funktion der 5′-Kappe?', 'Bindung an das Ribosom, Schutz vor Abbau durch Ribonukleasen'],
    ['Startcodon und erste Aminosäure?', 'AUG – Methionin'],
    ['Stoppcodons?', 'UAG, UAA, UGA'],
    ['Die drei Stellen des Ribosoms?', 'E (Exit), P (Peptidyl), A (Aminoacyl)'],
    ['Summenformel der Zellatmung?', 'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O'],
    ['Aerobe vs. anaerobe Dissimilation?', 'aerob: Zellatmung · anaerob: Gärung (Milchsäure/Laktat)'],
    ['Wo laufen Glykolyse, Citratzyklus und Atmungskette ab?', 'Glykolyse: Zytoplasma · Citratzyklus: Mitochondrienmatrix · Atmungskette: innere Mitochondrienmembran'],
    ['Ergebnis der Glykolyse?', '2 Pyruvat, 2 ATP, 2 NADH pro Glukose'],
    ['Was geschieht bei der oxidativen Decarboxylierung?', 'Pyruvat → Acetyl-CoA + CO₂ + NADH (Pyruvatdehydrogenase)'],
    ['Bilanz des Citratzyklus pro Glukose?', '6 NADH, 2 FADH₂, 2 GTP, 4 CO₂ (2 Durchläufe)'],
    ['Was ist Chemiosmose?', 'H⁺-Ionen strömen entlang des Protonengradienten durch die ATP-Synthase zurück → ATP-Bildung'],
    ['ATP-Bilanz pro Glukose (Unterricht)?', '38 ATP: 2 Glykolyse + 2 Citratzyklus + 34 Atmungskette (Lehrbuch heute ca. 30–32)'],
    ['Wo entsteht in der Atmungskette Wasser?', 'an Komplex IV (Cytochrom-c-Oxidase): ½ O₂ + 2 H⁺ + 2 e⁻ → H₂O']
  ],
  quiz: [
    { q: 'Wo findet die Transkription statt?', o: ['Ribosom', 'Golgi-Apparat', 'Zellkern', 'Mitochondrium'], a: 2 },
    { q: 'Welche Base ersetzt in der RNA das Thymin?', o: ['Adenin', 'Cytosin', 'Guanin', 'Uracil'], a: 3 },
    { q: 'Was wird beim Spleißen entfernt?', o: ['Introns', 'Exons', 'Codons', 'Anticodons'], a: 0 },
    { q: 'Wie viel ATP liefert die Atmungskette laut Unterricht pro Glukose?', o: ['2', '34', '4', '38'], a: 1 },
    { q: 'Welcher Schritt läuft im Zytoplasma ab?', o: ['Citratzyklus', 'Atmungskette', 'Glykolyse', 'oxidative Decarboxylierung'], a: 2 },
    { q: 'Welches Molekül tritt in den Citratzyklus ein?', o: ['Glukose', 'Pyruvat', 'Laktat', 'Acetyl-CoA'], a: 3 },
    { q: 'Was treibt die ATP-Synthase an?', o: ['Protonengradient', 'Glukosegradient', 'Natriumgradient', 'Calcium'], a: 0 }
  ],
  oral: [
    { q: 'Erläutern Sie den Ablauf der Proteinbiosynthese!', a: 'Transkription im Kern (Initiation Promotor/TATA-Box, Elongation am codogenen Strang, Termination) → Processing (Introns raus, Capping, Poly-A) → Translation am Ribosom (Initiation AUG/Methionin, Elongation A-/P-/E-Stelle, Peptidbindung, Termination Stoppcodon) → Faltung · Bezug: raues ER, Golgi, Exozytose.' },
    { q: 'Beschreiben Sie die Zellatmung und ihre Energiebilanz!', a: 'Summenformel · Glykolyse (Zytoplasma, 2 ATP) → oxidative Decarboxylierung → Citratzyklus (Matrix, NADH/FADH₂, GTP) → Atmungskette (Komplexe I–IV, Protonengradient, ATP-Synthase/Chemiosmose, H₂O) · Bilanz 38 ATP (Unterricht) · anaerob: Laktat, nur 2 ATP · Bedeutung für Muskelarbeit.' }
  ],
  sources: 'Heft Allgemeine Anatomie: Proteinbiosynthese, Dissimilation/Zellatmung, Arbeitsblätter Glykolyse und Citratzyklus, Atmungskette.'
});

PHYSIO.extend('ana-histo-epithel-binde', {
  body: `
## Aus deinem Unterricht: Histologie-Grundbegriffe
- **Histologie** = Wissenschaft von den Geweben (mikroskopische Anatomie)
- Unterricht-Definition: **Gewebe sind Verbände von Zellen mit annähernd gleichem Bau und gleicher Funktion**
- Organe bestehen aus mehreren Geweben: **Parenchym** = differenzierte Zellen, die für die **spezifische Organleistung** verantwortlich sind (z. B. **Leber-, Nieren-, Lungenparenchym**) · **Interstitium (Stroma)** = stützendes Zwischengewebe (meist faserreiches Bindegewebe)
- Untergliederung: **Epithel** (Oberflächen-, Drüsen-, Sinnesepithel) · **Binde-/Stützgewebe** (BG i. e. S. inkl. Fettgewebe, Knorpel, Knochen, Zahnbein) · **Muskel** (glatt, Skelett, Herz) · **Nerven** (Neurone, Neuroglia)

## Epithel – Unterrichtsgliederung
- bildet immer **Grenzflächen** (Körperoberfläche, Innenseite von Hohlorganen); kaum Interzellularsubstanz
- **apikal/luminal** (zum Lumen) vs. **basal/basolateral** (abluminal, zur Basalmembran)
- **Funktionen (3)**: **mechanischer Schutz · Abgabe und Aufnahme von Stoffen · Reizaufnahme**
- **Einteilung des Oberflächenepithels** nach
  1. **Anzahl der Zellschichten**: einschichtig + mehrreihig (alle Zellen berühren die Basalmembran) / mehrschichtig + Übergangsepithel (Regeneration aus basalen Schichten)
  2. **Form der Deckzellen**: platt – isoprismatisch (kubisch) – hochprismatisch (zylindrisch)

### Drüsenepithel
- Zellverbände, die **Sekrete oder Inkrete** bilden und abgeben; einzelne Drüsenzellen im Epithel = **Becherzellen**
- **exokrin**: mit **Ausführungsgang** auf innere/äußere Oberfläche; Drüsenendstücke **tubulös, azinös, alveolär** (verzweigt/unverzweigt); Sekret serös/mukös/gemischt; Abgabe **ekkrin** (Exozytose), **apokrin**, **holokrin** (ganze Zelle, Talgdrüse) – Beispiele: **Schweiß-, Duft-, Talg-, Milchdrüsen, Speicheldrüsen**, Drüsen des Magen-Darm-Trakts, Tränendrüsen, Drüsen des Atem- und Genitaltrakts
- **endokrin**: **kein Ausführungsgang**, Abgabe **direkt ins Blut**, gut kapillarisiert, Produkt = **Inkret = Hormon** – Beispiele: **Schilddrüse**, **Hypophyse**, **Nebennieren**, Langerhans-Inseln des Pankreas

### Sinnesepithel (Stratum neuroepitheliale)
- aus **ektodermalen Sinnes- und Stützzellen**, durch **spezifische Reize erregbar**
- **visuell**: Retina mit Stäbchen und Zapfen · **auditiv**: Sinneszellen der Cochlea · **taktil/kinästhetisch**: Mechano-, Thermo-, Nozisensoren, Propriozeptoren, Vestibularorgan · **olfaktorisch**: Riechschleimhaut · **gustatorisch**: Geschmacksknospen

## Binde- und Stützgewebe – Unterrichtsinhalte
- entsteht aus dem **Mesoderm** (Mesenchym); **Funktionen**: Stütz-, Abwehr-, Ernährungsfunktion
- **fixe Zellen** (ortsständig, differenzierte Funktion, z. B. Proteinsynthese): Fibrozyten, Adipozyten, Chondrozyten, Osteozyten/-blasten · **mobile Zellen** (Abwehr): Makrophagen, Mastzellen, Leukozyten
- fixe Zellen liegen **weit auseinander** → viel Raum für **Interzellularsubstanz** = **Grundsubstanz (Matrix)** (Glykosaminoglykane wie Hyaluronsäure/Chondroitinsulfat, Proteoglykane, Glykoproteine, interstitielle Flüssigkeit; von den fixen Zellen gebildet) + **Fasern**; die Zusammensetzung bestimmt die Mechanik (Kalksalze → Knochenhärte)

| | Kollagen Typ I | Typ II | Typ III (retikulär) | Typ IV | Elastin |
|---|---|---|---|---|---|
| Merkmale | fast undehnbar, starke Fibrillen, linear | dünne Fibrillen, linear | dünne Fibrillen, 3D-Netze | flächig vernetzt | stark dehnbar, 3D-Netze |
| Vorkommen | **Sehnen, Knochenmatrix, Lederhaut** | **hyaliner + elastischer Knorpel** | Lymphorgane, Nierentubuli, Leber | **Basalmembran** | Lunge, Bänder, elastischer Knorpel |

### Arten des Bindegewebes (Unterricht)
- **embryonales BG (Mesenchym)**: undifferenziert, **pluripotente Stammzellen**, Ausgangspunkt aller Binde-/Stützgewebe
- **Fettgewebe** (Sonderform des retikulären BG): Energiespeicher, Thermoregulation, mechanisches Polster · **braun** (plurivakuolär, Wärmeproduktion, v. a. beim Neugeborenen) · **weiß** (univakuolär, **Bau- und Speicherfett**) · **Leptin**: Hormon der Fettzellen, hemmt das Hungerzentrum im Hypothalamus
- **interstitielles = lockeres, ungeformtes BG**: füllt Lücken zwischen Organen, subkutan, zwischen Muskeln, in Drüsen
- **straffes BG** (viel **Kollagen Typ I**, sehr **zugfest**): **geflechtartig** (Organkapseln, **Sklera, Dura mater**) und **parallelfaserig** (**Sehnen**, **Aponeurosen** = flächige Sehnen)

### Aufbau einer Sehne
- parallele, miteinander „verkittete“ Kollagenfasern in Bündeln, umhüllt vom **Peritendineum**
- **kaum Blutgefäße und Nerven → geringe Regenerationsfähigkeit**
- bindegewebiger Teil des Skelettmuskels, Befestigung über das **Periost** am Knochen bzw. an einer Faszie (Ursprungs-/Ansatzsehne); kann Muskeln in Bäuche unterteilen
- **Sehnenscheide** (Schutz, Reibungsminderung): **Stratum fibrosum** (außen) – **Stratum synoviale** (äußeres + inneres Blatt, dazwischen Gleitraum mit **Synovia**) – **Mesotendineum** (führt Gefäße zur Sehne)

## Knorpel – Unterrichtsinhalte
- **Chondrozyten** in Knorpelhöhlen (Lakunen); Chondrozyt + umgebende territoriale Matrix = **Chondron** (Funktionseinheit)
- Chondrozyten synthetisieren **GAGs** (Chondroitinsulfat) → **Wassereinlagerung** → Druckelastizität
- Wachstum hormonell gesteuert: Thyroxin, Testosteron, Östradiol, STH fördernd – **Cortisol hemmend**
- **Perichondrium**: straffe Hülle aller Knorpel **außer dem Gelenkknorpel**; versorgt den Knorpel vom Rand per Diffusion (**bradytrophe Versorgung**), **appositionelles Wachstum**; bei Zerstörung entsteht Narbengewebe
- **hyalin** (griech. hyalos = Glas): druckbelastbar (ca. 1,5 kg/mm²), **geringe Zugfestigkeit**, im Alter GAG-/Wasserverlust – Gelenk-, Rippen-, Nasenknorpel, Kehlkopf, Trachea, Bronchien, Epiphysenfugen
- **elastisch**: Ohrmuschel, Epiglottis · **Faserknorpel**: wenige Zellen, viele Kollagenbündel – Bandscheiben, Symphyse, Menisken

## Knochengewebe – Unterrichtsinhalte
- nach dem Zahnschmelz die **härteste Substanz** des Körpers (Druck ca. 15 kg/mm², Zug ca. 10 kg/mm²)
- **physikalische Härte** durch Mineralisierung der Matrix, **biologische Plastizität** durch organische Anteile (Kollagen) und starke Vaskularisierung → Anpassung
- **Stoffwechseldepot**: speichert **99 % des Calciums** und **75 % des Phosphats** (hormonell reguliert)
- **Medulla ossium rubra** (rotes, blutbildendes Mark mit Stammzellen, Hämatopoese) / **flava** (gelbes Fettmark der Diaphysen)
- **Remodellierung**: Monozyten aus dem Blut werden zu **Osteoklasten** und bauen Knochen ab, Osteoblasten bauen auf → lebenslange Anpassung an Wachstum, mechanische Beanspruchung und Reparatur
`,
  cards: [
    ['Was ist Parenchym? Zwei Beispiele.', 'differenzierte Zellen, die für die spezifische Organleistung verantwortlich sind – Leber-, Nierenparenchym'],
    ['Was ist das Interstitium (Stroma)?', 'stützendes Zwischengewebe, das parenchymatöse Organe durchzieht (meist faserreiches BG)'],
    ['Die drei Funktionen des Epithelgewebes?', 'mechanischer Schutz, Abgabe und Aufnahme von Stoffen, Reizaufnahme'],
    ['Nach welchen Kriterien wird Oberflächenepithel eingeteilt?', 'nach Anzahl der Zellschichten (ein-/mehrschichtig, mehrreihig, Übergangsepithel) und Form der Deckzellen (platt, kubisch, zylindrisch)'],
    ['Exokrine vs. endokrine Drüse – mit Beispiel?', 'exokrin: Ausführungsgang (Schweiß-, Speicheldrüse) · endokrin: kein Gang, Hormon direkt ins Blut (Schilddrüse, Hypophyse)'],
    ['Formen der Drüsenendstücke?', 'tubulös, azinös, alveolär (verzweigt oder unverzweigt)'],
    ['Definition Sinnesepithel?', 'aus ektodermalen Sinnes- und Stützzellen aufgebautes, durch spezifische Reize erregbares Epithel der Sinnesorgane'],
    ['Zwei Beispiele für Sinnesepithel?', 'Retina mit Stäbchen/Zapfen (Sehen), Sinneszellen der Cochlea (Hören)'],
    ['Fixe vs. mobile Bindegewebszellen?', 'fix: ortsständig, differenziert (Fibrozyten, Chondrozyten) · mobil: Abwehr (Makrophagen, Mastzellen, Leukozyten)'],
    ['Woraus besteht die Interzellularsubstanz des BG?', 'Grundsubstanz/Matrix (GAGs, Proteoglykane, Glykoproteine, Flüssigkeit) + Fasern (kollagen, elastisch, retikulär)'],
    ['Strukturmerkmal und Eigenschaft des straffen BG + 2 Beispiele?', 'hoher Anteil Kollagen Typ I → sehr zugfest · Sehnen (parallelfaserig), Organkapseln/Sklera/Dura (geflechtartig)'],
    ['Vorkommen Kollagen Typ I, II, III, IV?', 'I Sehnen/Knochen/Lederhaut · II Knorpel · III retikulär (Lymphorgane, Leber) · IV Basalmembran'],
    ['Braunes vs. weißes Fettgewebe?', 'braun: plurivakuolär, Wärmeproduktion (Neugeborene) · weiß: univakuolär, Bau- und Speicherfett'],
    ['Was bewirkt Leptin?', 'Hormon der Fettzellen, hemmt das Hungerzentrum im Hypothalamus'],
    ['Warum regenerieren Sehnen schlecht?', 'kaum Blutgefäße und Nerven'],
    ['Aufbau einer Sehnenscheide?', 'Stratum fibrosum, Stratum synoviale (äußeres + inneres Blatt, Gleitraum mit Synovia), Mesotendineum (Gefäße)'],
    ['Was ist ein Chondron?', 'Chondrozyt(en) mit umgebender territorialer Matrix = Funktionseinheit des Knorpels'],
    ['Was ist das Perichondrium und wo fehlt es?', 'straffe Knorpelhaut für Ernährung (bradytroph) und appositionelles Wachstum – fehlt am Gelenkknorpel'],
    ['Welches Hormon hemmt das Knorpelwachstum?', 'Cortisol'],
    ['Wie viel Calcium und Phosphat speichert der Knochen?', '99 % des Calciums, 75 % des Phosphats'],
    ['Remodellierung – Definition und Aufgabe?', 'lebenslanger Knochenumbau durch Osteoklasten (aus Monozyten) und Osteoblasten → Anpassung an Wachstum, Belastung, Reparatur']
  ],
  quiz: [
    { q: 'Welches Kollagen findet man in der Basalmembran?', o: ['Typ I', 'Typ IV', 'Typ II', 'Typ III'], a: 1 },
    { q: 'Welche Aussage zum Perichondrium stimmt?', o: ['Es überzieht den Gelenkknorpel', 'Es ist ein Teil des Periosts', 'Es fehlt am Gelenkknorpel', 'Es kommt nur im Faserknorpel vor'], a: 2 },
    { q: 'Was ist ein Beispiel für eine endokrine Drüse?', o: ['Talgdrüse', 'Schweißdrüse', 'Speicheldrüse', 'Schilddrüse'], a: 3 },
    { q: 'Was gehört NICHT zu den Funktionen des Epithels laut Unterricht?', o: ['Kontraktion', 'mechanischer Schutz', 'Stoffaufnahme/-abgabe', 'Reizaufnahme'], a: 0 },
    { q: 'Wo kommt straffes geflechtartiges Bindegewebe vor?', o: ['Sehne', 'Sklera', 'Unterhaut', 'Lymphknoten'], a: 1 },
    { q: 'Welches Fettgewebe dient vor allem der Wärmeproduktion?', o: ['weißes', 'Baufett', 'braunes', 'Speicherfett'], a: 2 }
  ],
  oral: [
    { q: 'Leistungskontrolle: Beschreiben Sie den allgemeinen Aufbau der Binde- und Stützgewebe!', a: 'Herkunft Mesoderm/Mesenchym · Zellen: fixe (ortsständig, große Abstände, bilden die Matrix: Fibrozyten, Chondrozyten, Osteozyten, Adipozyten) und mobile (Abwehr: Makrophagen, Mastzellen, Leukozyten) · Interzellularsubstanz: Grundsubstanz (GAGs für Wasserbindung/Fluidität, Glykoproteine) + Fasern (kollagen: zugfest; elastisch: dehnbar; retikulär: Gerüst) · Funktionen: Stütze, Abwehr, Ernährung.' },
    { q: 'Leistungskontrolle: Erläutern Sie an zwei konkreten Beispielen den Unterschied zwischen exokrinen und endokrinen Drüsen!', a: 'exokrin: Ausführungsgang, Sekret auf innere/äußere Oberfläche, Endstücke tubulös/azinös/alveolär – z. B. Schweißdrüse, Speicheldrüse · endokrin: kein Gang, Inkret (Hormon) direkt ins Blut, stark kapillarisiert – z. B. Schilddrüse, Nebenniere.' }
  ],
  sources: 'Heft Allgemeine Anatomie: Histologie, Epithel-, Binde- und Stützgewebe, Knorpel, Knochen.'
});

PHYSIO.extend('ana-histo-muskel-nerv', {
  body: `
## Aus deinem Unterricht: glatte Muskulatur – zwei Typen
- Zellen 20 µm (Arterienwand) bis 800 µm (Uterus) lang, unregelmäßiges Aktin-Myosin-Netz; Kontraktion durch **Dehnung, Hormone oder vegetative Transmitter** (unwillkürlich)

| | **Multi-Unit-Typ** | **Single-Unit-Typ** |
|---|---|---|
| Kopplung | Einheiten kontrahieren **unabhängig** voneinander | **elektrisch über gap junctions** gekoppelt |
| Steuerung | lokale vegetative Erregung, **fein abgestuft** | synchrone Kontraktion großer Einheiten, vom VNS moduliert |
| Kontraktion | langsamer neurogener Tonus | langsam, rhythmisch, **wenig ermüdbar** (Dauertonus) |
| Vorkommen | **M. ciliaris**, **M. arrector pili**, Ductus deferens, Wand der tiefen Atemwege, Blutgefäße | Wand der **Hohlorgane**: Magen-Darm-Trakt, Urogenitaltrakt, Uterus („Eingeweidemuskulatur“) |

## Skelettmuskel – Unterrichtsinhalte
- lange, unverzweigte, **postmitotische** Zellen; verschmelzen zum **Synzytium** = Skelettmuskelfaser (Ø 10–100 µm, bis ca. **15 cm** lang) mit vielen Kernen
- über **650 Skelettmuskeln**, ca. **40 % des Körpergewichts**
- **Satellitenzellen** (embryonale Myoblasten zwischen Sarkolemm und Basallamina) → begrenzte Regeneration
- Fachbegriffe: **Sarkolemm** (Zellmembran), **Sarkoplasma** (Zytoplasma), **Sarkosomen** (Mitochondrien), **sarkoplasmatisches Retikulum** (L-Tubuli) + **T-Tubuli**
- **Sarkomer**: ca. **2 µm**, zwischen zwei Z-Scheiben; ca. 2000 dünne **Aktinfilamente**, um die sich **Tropomyosin** und **Troponin** winden; dicke **Myosin-II-Filamente**; I-Bande (**isotrop**), A-Bande (**anisotrop**), H-Zone, M-Scheibe
- **Titin**: größtes Protein des Körpers, entscheidend für die **Muskelelastizität**

## Muskeltabelle der Leistungskontrolle
| | glatt | Skelett (quergestreift) | Herz (quergestreift) |
|---|---|---|---|
| Aufbau | zentrale Kerne, spindelförmig, unverzweigt, gute Regeneration, gap junctions (funktionelles Synzytium) | lange, riesige, vielkernige, unverzweigte Fasern, parallele Filamentanordnung, **morphologisches Synzytium** | **Kardiomyozyten**, geringgradig (gabelartig) verzweigt, gap junctions, Einzelzellen mit zentralem Kern, schlechte Regeneration |
| Innervation | unwillkürlich, VNS | willkürlich, somatisch (ZNS) | unwillkürlich/autonom (Schrittmacher), VNS moduliert |
| Kontraktion | langsam, wenig kraftvoll, ausdauernd | schnell, kraftvoll | rhythmisch, kraftvoll, ausdauernd |
| Vorkommen | Organe, Darmmuskulatur, Uterus | Bewegungsapparat, z. B. M. biceps femoris | Myokard |

## Fasertypen – Unterrichtsformulierung
- **Slow-twitch** (Typ I): **rot**, viel **Myoglobin**, viele Mitochondrien, gut kapillarisiert, aerob, ausdauernd → **„tonische Muskulatur“**
- **Fast-twitch** (Typ II): **weiß**, Energie aus **Glukose** (anaerob), schnell und kraftvoll, nicht ausdauernd → **„phasische Muskulatur“**

## Nervengewebe – Unterrichtsinhalte
- **multipolare Nervenzelle** beschriften: Dendrit, Soma/Perikaryon, Zellkern, Mitochondrium, **Nissl-Schollen (= raues ER)**, Axonhügel, Axon, **Myelinscheide/Schwann-Zelle**, **Ranvier-Schnürring**, Axonterminale, präsynaptisches Endknöpfchen
- **Funktionen der Neuroglia**: **Umhüllung/Isolierung** der Nervenfasern (→ saltatorische Erregungsleitung), **Stoffaustausch und Ernährung** (Blut-Hirn-Schranke), **Liquorbildung** (Ependym), **Immunabwehr** im Gehirn (Mikroglia)
`,
  cards: [
    ['Multi-Unit- vs. Single-Unit-Typ der glatten Muskulatur?', 'Multi-Unit: unabhängige, fein abgestufte Einheiten (M. ciliaris, M. arrector pili, Gefäße) · Single-Unit: über gap junctions gekoppelt, synchron, rhythmisch (Magen-Darm, Uterus)'],
    ['Wie viele Skelettmuskeln hat der Mensch und welcher Anteil am Körpergewicht?', 'über 650, ca. 40 %'],
    ['Was sind Satellitenzellen?', 'embryonale Myoblasten zwischen Sarkolemm und Basallamina → begrenzte Regeneration des Skelettmuskels'],
    ['Sarkolemm, Sarkoplasma, Sarkosomen?', 'Zellmembran, Zytoplasma, Mitochondrien der Muskelfaser'],
    ['Länge eines Sarkomers?', 'ca. 2 µm'],
    ['Welche Proteine winden sich um das Aktin?', 'Tropomyosin und Troponin'],
    ['Funktion von Titin?', 'größtes Protein des Körpers, verantwortlich für die Muskelelastizität'],
    ['Slow-twitch-Fasern – Merkmale und Konsequenz?', 'rot, Typ I, viel Myoglobin, viele Mitochondrien, gut kapillarisiert, aerob → ausdauernd, tonische Muskulatur'],
    ['Fast-twitch-Fasern – Merkmale und Konsequenz?', 'weiß, Typ II, Energie aus Glukose → schnell, kraftvoll, ermüdbar, phasische Muskulatur'],
    ['Was sind Nissl-Schollen?', 'raues ER im Perikaryon der Nervenzelle'],
    ['Drei Funktionen der Neuroglia?', 'Isolierung der Axone (saltatorische Leitung), Ernährung/Stoffaustausch (Blut-Hirn-Schranke), Liquorbildung, Immunabwehr']
  ],
  quiz: [
    { q: 'Zu welchem Typ glatter Muskulatur gehört der M. ciliaris?', o: ['Single-Unit', 'quergestreift', 'Herzmuskel', 'Multi-Unit'], a: 3 },
    { q: 'Welche Zellen ermöglichen die Regeneration des Skelettmuskels?', o: ['Satellitenzellen', 'Fibrozyten', 'Schwann-Zellen', 'Kardiomyozyten'], a: 0 },
    { q: 'Welches Protein ist für die Muskelelastizität entscheidend?', o: ['Aktin', 'Titin', 'Myosin', 'Troponin'], a: 1 },
    { q: 'Welche Fasern bilden laut Unterricht die „tonische Muskulatur“?', o: ['fast-twitch', 'Herzmuskelfasern', 'slow-twitch', 'glatte Muskelfasern'], a: 2 }
  ],
  oral: [
    { q: 'Leistungskontrolle: Nennen und charakterisieren Sie die drei Formen von Muskelgewebe (Aufbau, Innervation, Kontraktion, Vorkommen)!', a: 'siehe Tabelle: glatt (zentrale Kerne, spindelförmig, VNS, langsam/ausdauernd, Hohlorgane) · Skelett (vielkernige Synzytien, somatisch willkürlich, schnell/kraftvoll, Bewegungsapparat) · Herz (Kardiomyozyten, verzweigt, gap junctions/Glanzstreifen, autonom, rhythmisch, Myokard).' },
    { q: 'Leistungskontrolle: Beschriften Sie eine multipolare Nervenzelle und nennen Sie drei Funktionen der Neuroglia!', a: 'A Dendrit · B Perikaryon · C Nucleus · D Axonhügel · E Axon · F Myelinscheide/Schwann-Zelle · G Ranvier-Schnürring · H synaptisches Endknöpfchen · Neuroglia: Isolierung (saltatorische Leitung), Ernährung/Blut-Hirn-Schranke, Liquorsynthese, Immunabwehr.' }
  ],
  sources: 'Heft Allgemeine Anatomie: Muskelgewebe, Sarkomer, Tabelle „Muskelgewebe Überblick“, Nervengewebe.'
});

PHYSIO.extend('ana-knochenlehre', {
  body: `
## Aus deinem Unterricht: Osteogenese und Aufbau
- **Mesenchymzellen** (embryonales BG) sind pluripotent und können sich ausdifferenzieren
- Knochen entsteht zuerst als **Geflechtknochen** (primäre Ossifikation; embryonal und am Anfang der Frakturheilung) und wird unter funktioneller Beanspruchung zum **Lamellenknochen** (sekundäre Ossifikation)
- **desmal** („das Bindegewebe betreffend“): Mesenchymzellen → **Osteoblasten** (sternförmig, über gap junctions verbunden) scheiden **Osteoid** und **Kollagen Typ I** aus → **Mineralisierung** (Ca²⁺, Hydroxylapatit) → Osteoblasten mauern sich ein → **Osteozyten**; Knochenbälkchen verschmelzen – Beispiele **Clavicula**, **Schädelknochen**
- **chondral** („knorpelig“): hyalinknorpelige Vorstufe → Geflechtknochen → Lamellenknochen; **perichondral** (Knochenmanschette der Diaphyse, Dickenwachstum, appositionell) und **enchondral** (Epiphysen, Längenwachstum)
- Arbeitsblatt chondrale Ossifikation: Perichondrium der Diaphyse ossifiziert desmal zur geflechtknöchernen Manschette → **Chondroklasten** und Blutgefäße dringen in den Knorpel → Ossifikationskerne in den Epiphysen → nur **Gelenkknorpel** und **Epiphysenfuge** bleiben (bis zur Geschlechtsreife) → Fuge verknöchert = Ende des Längenwachstums
- **Trajektorien**: Kraft-/Spannungslinien, nach denen sich die Trabekel der Spongiosa ausrichten → Stabilität gegen Druck, Zug (und Torsion) bei **minimalem Materialaufwand** („Leichtbauweise“)
- **Röhrenknochen**: **Periost** (gefäß- und nervenreich; Stratum fibrosum mit **Nozizeptoren**, Stratum osteogenicum mit Osteoblasten → Dickenwachstum) – **Substantia corticalis/compacta** mit **Havers-Kanälen** (längs) und **Volkmann-Kanälen** (quer) – **Substantia spongiosa** (Trabekel, Markhöhle) – A./V. nutricia durch das Foramen nutricium
- Osteon-Beschriftung (AB Knochengewebe): Osteon, Schaltlamelle, Kittlinie, äußere/innere Generallamelle, Havers-Gefäß im Havers-Kanal, schraubenförmige Kollagenfasern, Foramen nutricium, Volkmann-Kanal
`,
  cards: [
    ['Geflechtknochen vs. Lamellenknochen?', 'Geflechtknochen: primär, ungeordnet (Embryo, Frakturheilung) · Lamellenknochen: sekundär, geordnet, entsteht unter Belastung'],
    ['Ablauf der desmalen Ossifikation?', 'Mesenchym → Osteoblasten → Osteoid + Kollagen I → Mineralisierung (Hydroxylapatit) → Osteozyten; Bsp. Clavicula, Schädel'],
    ['Peri- vs. enchondrale Ossifikation?', 'perichondral: Knochenmanschette der Diaphyse (Dickenwachstum) · enchondral: von innen in den Epiphysen (Längenwachstum)'],
    ['Welche Knorpelanteile bleiben nach der chondralen Ossifikation?', 'Gelenkknorpel und (bis zur Geschlechtsreife) die Epiphysenfuge'],
    ['Havers- vs. Volkmann-Kanal?', 'Havers-Kanal: längs im Osteon mit Gefäß · Volkmann-Kanal: quer, verbindet Havers-Kanäle'],
    ['Leistungskontrolle: Beschriften Sie den lamellären Röhrenknochen A–F.', 'A Periost · B Substantia compacta · C Substantia spongiosa · D Osteon · E Havers-Kanal · F Volkmann-Kanal']
  ],
  oral: [
    { q: 'Leistungskontrolle: Erläutern Sie die Bedeutung der Trajektorien und der Remodellierung!', a: 'Trajektorien = Kraft-/Spannungslinien, an denen sich die Spongiosabälkchen ausrichten → Stabilität gegen Druck/Zug/Torsion bei minimalem Material · Remodellierung = lebenslanger Ab- und Aufbau (Monozyten → Osteoklasten bauen ab, Osteoblasten bauen auf) → Anpassung an Wachstum und Belastung, Reparatur.' }
  ],
  sources: 'Heft Allgemeine Anatomie: Osteogenese, AB Chondrale Ossifikation, AB Knochengewebe.'
});

PHYSIO.extend('ana-gelenklehre', {
  body: `
## Aus deinem Unterricht
- **Syndesmose = Junctura fibrosa** (bandhafte Verbindung, sehr geringe Beweglichkeit): Syndesmosis tibiofibularis, juvenile Schädelnähte (Fonticuli/Suturae cranii), Gomphosis (Einzapfung der Zahnwurzel)
- **Synchondrose = Junctura cartilaginea** (Knorpelgewebe eingebaut, begrenzte Beweglichkeit)
- **Hilfseinrichtungen der Junctura synovialis** (Leistungskontrolle): **Bänder** verstärken die Gelenkkapsel und stabilisieren · **Bursen** = Verschiebeschicht zur Minimierung von Reibung (z. B. zwischen Muskel und Knochen) · **Menisci** = Druckpolster, sichern den Gelenkschluss und gleichen Inkongruenzen aus
`,
  oral: [
    { q: 'Leistungskontrolle: Hilfseinrichtungen können die Funktion der Junctura synovialis ergänzen. Nennen Sie drei Strukturen und erläutern Sie kurz ihre Funktion!', a: 'Bänder (Verstärkung der Kapsel, Führung/Hemmung, Stabilisation) · Bursen (Verschiebeschicht, Reibungsminderung) · Menisci/Disci (Druckverteilung, Gelenkschluss, Ausgleich von Inkongruenzen) · ggf. Labrum (Pfannenvergrößerung), Fettkörper (Polster).' }
  ],
  sources: 'Heft Allgemeine Anatomie: Knochenverbindungen; Leistungskontrolle Frage 12.'
});

PHYSIO.topic({
  id: 'ana-allg-leistungskontrolle',
  subject: 'ana-allgemein', lpe: 1, section: 'Zytologie & Histologie',
  title: 'Komplexe Leistungskontrolle Allgemeine Anatomie/Histologie (Originalfragen)',
  focus: 'Die 16 Aufgaben der Leistungskontrolle MBFS/T21 vom 10.02.2022 (80 Punkte) – Notenschlüssel: 80–75 = 1 · 74–66 = 2 · 65–56 = 3 · 55–41 = 4 · 40–25 = 5 · ≤ 24 = 6.',
  body: `
## So nutzt du dieses Thema
Unter **Mündlich** findest du alle Aufgaben der Leistungskontrolle mit Musterlösung (Punktzahl in Klammern). Beantworte sie erst selbst – schriftlich oder laut – und vergleiche dann. Die Lerninhalte stehen in den Themen *Gewebe I/II*, *Knochenlehre*, *Gelenklehre* und *Zelle*.

## Aufgabenübersicht
| Nr. | Aufgabe | Punkte |
|---|---|---|
| 1 | Begriff „Gewebe“ definieren + 4 Hauptarten | 5 |
| 2 | „Parenchym“ erklären + 2 Beispiele | 3 |
| 3 | 3 Funktionen des Epithelgewebes | 3 |
| 4 | Einteilungskriterien des Oberflächenepithels + Beispiel | 4 |
| 5 | Unterschied exokrin/endokrin an 2 Beispielen | 4 |
| 6 | „Sinnesepithel“ definieren + 2 Beispiele | 4 |
| 7 | allgemeiner Aufbau der Binde- und Stützgewebe | 5 |
| 8 | Strukturmerkmal und Eigenschaft des straffen BG + 2 Vorkommen | 4 |
| 9 | 3 Knorpelformen + Vorkommen | 6 |
| 10 | lamellären Röhrenknochen beschriften (A–F) | 6 |
| 11 | Remodellierung + Aufgabe | 2 |
| 12 | Trajektorien | 2 |
| 12b | 3 Hilfseinrichtungen der Junctura synovialis + Funktion | 6 |
| 13 | Tabelle: 3 Muskelgewebe (Aufbau, Innervation, Kontraktion, Vorkommen) | 12 |
| 14 | Typ-I- vs. Typ-II-Fasern + funktionelle Konsequenz | 3 |
| 15 | multipolare Nervenzelle beschriften (A–H) | 8 |
| 16 | 3 Funktionen der Neuroglia | 3 |
`,
  cards: [],
  quiz: [],
  oral: [
    { q: '1. Definieren Sie den Begriff „Gewebe“ und nennen Sie die vier Hauptarten von Geweben. (5)', a: 'Verband von Zellen mit annähernd gleichem Bau und gleicher Funktion · Epithel-, Binde- und Stütz-, Muskel-, Nervengewebe.' },
    { q: '2. Erläutern Sie kurz die Bedeutung des Begriffs „Parenchym“ und geben Sie zwei Beispiele an. (3)', a: 'differenzierte Zellen, die für eine bestimmte Organleistung verantwortlich sind · Leberparenchym, Nierenparenchym (Lungenparenchym).' },
    { q: '3. Nennen Sie die drei grundlegenden Funktionen des Epithelgewebes. (3)', a: 'mechanischer Schutz · Stoffaufnahme und -abgabe · Reizaufnahme.' },
    { q: '4. Nach welchen Kriterien werden Oberflächenepithelien eingeteilt? Je ein Beispiel. (4)', a: 'Zahl der Zellschichten: einschichtig (Alveolen), mehrreihig (Trachea), mehrschichtig (Epidermis) · Form der Deckzellen: platt (Endothel), kubisch (Nierentubuli), zylindrisch (Dünndarm).' },
    { q: '5. Erläutern Sie an zwei konkreten Beispielen den Unterschied der zwei Arten von Drüsenepithelien. (4)', a: 'endokrin: kein Ausführungsgang, Abgabe direkt ins Blut – Schilddrüse (Hormone) · exokrin: Drüsenendstücke (tubulös, alveolär, azinös) mit Ausführungsgang, Abgabe nach außen/innen – Schweiß-, Speicheldrüse.' },
    { q: '6. Definieren Sie „Sinnesepithel“ und nennen Sie zwei Beispiele. (4)', a: 'aus ektodermalen Sinnes- und Stützzellen, durch spezifische Reize erregbar · Sehen: Retina mit Zapfen/Stäbchen · Hören: Sinneszellen der Cochlea.' },
    { q: '7. Beschreiben Sie den allgemeinen Aufbau der Binde- und Stützgewebe. (5)', a: 'Bindegewebszellen + Interzellularsubstanz, im ganzen Körper · Zellen fix (große Zwischenräume, ortsständig, differenzierte Funktion wie Proteinsynthese) und mobil (beweglich, Abwehr) · Interzellularsubstanz von fixen Zellen gebildet: Fasern (kollagen, elastisch, retikulär) + Grundsubstanz/Matrix (GAGs für Fluidität, Glykoproteine).' },
    { q: '8. Welches Strukturmerkmal besitzt das straffe Bindegewebe, welche Eigenschaft ergibt sich daraus? Zwei Vorkommen. (4)', a: 'hoher Anteil kollagener Typ-I-Fasern → mechanisch stark belastbar, sehr zugfest · Sehnen (parallelfaserig), Organkapseln (geflechtartig).' },
    { q: '9. Nennen Sie die drei Formen des Knorpelgewebes mit je einem Vorkommen. (6)', a: 'hyalin: Gelenkflächen · elastisch: Ohrmuschel, Epiglottis · Faserknorpel: Bandscheiben, Menisken.' },
    { q: '10. Beschriften Sie die Abbildung eines lamellären Röhrenknochens (A–F). (6)', a: 'A Periost · B Substantia compacta · C Substantia spongiosa · D Osteon · E Havers-Kanal · F Volkmann-Kanal.' },
    { q: '11. Was beschreibt der Begriff „Remodellierung“ und welche Aufgabe hat dieser Vorgang? (2)', a: 'ständiger Knochenab- und -aufbau: Monozyten werden zu Osteoklasten (Abbau), Osteoblasten bauen auf · Anpassung an veränderte Belastung, Wachstum, Reparatur.' },
    { q: '12. Erläutern Sie die Bedeutung der „Trajektorien“ beim Aufbau eines Röhrenknochens. (2)', a: 'Kraft-/Spannungslinien in der Spongiosa, an denen sich die Knochenbälkchen ausrichten → gute Anpassung an Torsions-, Zug- und Druckkräfte bei minimalem Materialaufwand.' },
    { q: '12b. Nennen Sie drei Hilfseinrichtungen der Junctura synovialis und ihre Funktion. (6)', a: 'Bursen: Verschiebeschicht zur Reibungsminimierung · Bänder: Verstärkung der Kapsel, Stabilisation · Menisci: Druckpolster, Gelenkschluss, Ausgleich von Inkongruenzen.' },
    { q: '13. Charakterisieren Sie die drei Formen von Muskelgewebe in einer Tabelle. (12)', a: 'glatt: zentrale Kerne, spindelförmig, unverzweigt, gute Regeneration, gap junctions · unwillkürlich/VNS · langsam, wenig kraftvoll, ausdauernd · Organe, Darm, Uterus — Skelett: lange vielkernige unverzweigte Fasern, parallele Anordnung, morphologisches Synzytium · willkürlich/somatisch · schnell, kraftvoll · Bewegungsapparat, M. biceps femoris — Herz: Kardiomyozyten, geringgradig verzweigt, gap junctions, Einzelzellen mit zentralem Kern · unwillkürlich/autonom/VNS · rhythmisch, kraftvoll, ausdauernd · Myokard.' },
    { q: '14. Worin unterscheiden sich Typ-I- und Typ-II-Fasern und welche funktionelle Konsequenz folgt daraus? (3)', a: 'Typ I (slow twitch): rot, viel Myoglobin, viele Mitochondrien, gut kapillarisiert, aerob → ausdauernd, tonische Muskulatur · Typ II (fast twitch): weiß, Energie aus Glukose → schnelle, starke Kontraktion, phasische Muskulatur. (Achtung: Mitochondrien – nicht „Chloroplasten“!)' },
    { q: '15. Beschriften Sie eine multipolare Nervenzelle (A–H). (8)', a: 'A Dendrit · B Perikaryon · C Nucleus/Zellkern · D Axonhügel · E Axon · F Myelinscheide/Schwann-Zelle · G Ranvier-Schnürring · H synaptisches Endknöpfchen (Präsynapse).' },
    { q: '16. Beschreiben Sie drei mögliche Funktionen der Neuroglia. (3)', a: 'Immunabwehr im Gehirn (Mikroglia) · Umhüllung der Nervenfasern → saltatorische Erregungsleitung · Blut-Hirn-Schranke → Ernährung/Stoffaustausch · Liquorsynthese (Ependym).' }
  ],
  sources: 'Komplexe Leistungskontrolle Allg. Anatomie/Histologie, MBFS/T21, 10.02.2022 (im Heft Allgemeine Anatomie).'
});
