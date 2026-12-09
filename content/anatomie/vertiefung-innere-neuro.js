/* Vertiefung Innere Organe, Neuroanatomie und Sinnesorgane.
 * Quellen: deine Hefter (Innere Organe, Neuroanatomie inkl. Selbststudium Rückenmark/Bahnen), Schünke (Prometheus Innere Organe / Kopf, Hals, Neuroanatomie), Trepel (Neuroanatomie), Faller (Der Körper des Menschen). */

PHYSIO.extend('ana-io-herz', {
  body: `
## Vertiefung: Herz im Zusammenhang
- **Lage:** im Mediastinum (mittleres Mediastinum) im Herzbeutel, ⅔ links der Medianlinie; Herzspitze im 5. ICR medioklavikulär links; Herzachse von rechts-hinten-oben nach links-vorne-unten.
- **Herzbeutel (Perikard):** Pericardium fibrosum (außen, mit dem Zwerchfell verwachsen) und Pericardium serosum (Lamina parietalis + visceralis = Epikard); dazwischen die Perikardhöhle mit wenig Flüssigkeit → reibungsarme Bewegung.
- **Herzskelett:** Bindegewebsplatte in der Ventilebene, an der alle vier Klappen befestigt sind; trennt Vorhof- und Kammermuskulatur elektrisch (einzige Verbindung: His-Bündel).
- **Ventilebenenmechanismus:** In der Systole wird die Ventilebene Richtung Herzspitze gezogen → die Vorhöfe werden gedehnt und saugen Blut aus den Venen an.
- **Koronararterien:** A. coronaria dextra (versorgt rechtes Herz, meist Sinus- und AV-Knoten, Hinterwand) und A. coronaria sinistra mit R. interventricularis anterior (Vorderwand, Septum) und R. circumflexus (Seitenwand). Venöses Blut → Sinus coronarius → rechter Vorhof.
- **Physiotherapie-Bezug:** Belastungsdosierung nach Herzinfarkt (Herzgruppe), Puls/Blutdruck/Borg-Skala, Warnzeichen (Angina pectoris, Dyspnoe, Rhythmusstörungen).

| Klappe | Lage | Typ |
|---|---|---|
| Trikuspidalklappe | rechter Vorhof → rechte Kammer | Segelklappe (3 Segel) |
| Pulmonalklappe | rechte Kammer → Truncus pulmonalis | Taschenklappe |
| Mitralklappe (Bikuspidalklappe) | linker Vorhof → linke Kammer | Segelklappe (2 Segel) |
| Aortenklappe | linke Kammer → Aorta | Taschenklappe |
`,
  cards: [
    ['Wo liegt die Herzspitze?', 'Im 5. Interkostalraum links in der Medioklavikularlinie'],
    ['Schichten des Perikards?', 'Pericardium fibrosum (außen) und Pericardium serosum mit Lamina parietalis und Lamina visceralis (= Epikard)'],
    ['Was ist das Herzskelett?', 'Bindegewebsplatte in der Ventilebene: Befestigung der Klappen, elektrische Isolation zwischen Vorhöfen und Kammern'],
    ['Was ist der Ventilebenenmechanismus?', 'In der Systole wird die Ventilebene zur Herzspitze gezogen, die Vorhöfe werden gedehnt und saugen venöses Blut an'],
    ['Versorgungsgebiet des R. interventricularis anterior?', 'Vorderwand der linken Kammer und vordere zwei Drittel des Kammerseptums'],
    ['Welche Koronararterie versorgt meist den Sinusknoten?', 'A. coronaria dextra'],
    ['Wie viele Segel hat die Mitralklappe?', 'Zwei (Bikuspidalklappe)'],
    ['Wodurch werden die Segelklappen geschlossen gehalten?', 'Sehnenfäden (Chordae tendineae) und Papillarmuskeln verhindern das Durchschlagen in den Vorhof']
  ],
  quiz: [
    { q: 'Wo liegt die Herzspitze?', o: ['5. ICR links medioklavikulär', '2. ICR rechts parasternal', '7. ICR links in der Axillarlinie', 'hinter dem Sternum in Höhe der 3. Rippe'], a: 0 },
    { q: 'Welche Klappe liegt zwischen rechter Kammer und Lungenarterie?', o: ['Trikuspidalklappe', 'Pulmonalklappe', 'Mitralklappe', 'Aortenklappe'], a: 1 },
    { q: 'Was ist die einzige elektrische Verbindung zwischen Vorhöfen und Kammern?', o: ['Sinusknoten', 'Purkinje-Fasern', 'His-Bündel', 'Koronarsinus'], a: 2 },
    { q: 'Wohin mündet der Sinus coronarius?', o: ['in den linken Vorhof', 'in die Aorta', 'in die V. cava superior', 'in den rechten Vorhof'], a: 3 },
    { q: 'Welcher Ast versorgt die Vorderwand der linken Kammer?', o: ['R. interventricularis anterior', 'A. coronaria dextra', 'R. circumflexus', 'A. thoracica interna'], a: 0 },
    { q: 'Wo liegt das Herz?', o: ['im hinteren Mediastinum', 'im mittleren Mediastinum im Herzbeutel', 'im oberen Mediastinum', 'in der rechten Pleurahöhle'], a: 1 },
    { q: 'Welche Klappe hat drei Segel?', o: ['Mitralklappe', 'Aortenklappe', 'Trikuspidalklappe', 'Pulmonalklappe'], a: 2 }
  ]
});

PHYSIO.extend('ana-io-kreislauf', {
  body: `
## Vertiefung: Gefäße im Zusammenhang
- **Wandbau:** Tunica intima (Endothel), Tunica media (glatte Muskulatur, elastische Fasern), Tunica externa/adventitia (Bindegewebe). Arterien haben eine dicke Media, Venen eine dünne Wand und **Venenklappen** (v. a. an den Beinen).
- **Arterien vom elastischen Typ** (herznah, z. B. Aorta) → **Windkesselfunktion**: Sie speichern in der Systole Blut und geben es in der Diastole ab → kontinuierlicher Fluss. **Muskulärer Typ** (peripher) → Regulation der Durchblutung.
- **Venöser Rückstrom:** Muskelpumpe (Wadenmuskulatur!), Venenklappen, Sogwirkung des Herzens (Ventilebene), Atmung (Unterdruck im Thorax beim Einatmen), arteriovenöse Kopplung. → Grund für Thromboseprophylaxe durch Fußpumpe, Kompression, Mobilisation.
- **Wichtige Pulse:** A. radialis, A. carotis, A. brachialis (Blutdruckmessung), A. femoralis (Leiste), A. poplitea (Kniekehle), A. dorsalis pedis (Fußrücken), A. tibialis posterior (hinter dem Innenknöchel).
- **Aortenäste:** Aortenbogen → Truncus brachiocephalicus (→ A. subclavia dextra + A. carotis communis dextra), A. carotis communis sinistra, A. subclavia sinistra. Bauchaorta → Truncus coeliacus, A. mesenterica superior/inferior, Aa. renales; Aufteilung in Höhe L4 in die Aa. iliacae communes.
`,
  cards: [
    ['Drei Wandschichten der Gefäße?', 'Tunica intima, Tunica media, Tunica externa (adventitia)'],
    ['Was ist die Windkesselfunktion?', 'Elastische herznahe Arterien speichern in der Systole Blut und geben es in der Diastole ab → gleichmäßiger Blutfluss'],
    ['Wo tastet man die A. dorsalis pedis?', 'Am Fußrücken lateral der Sehne des M. extensor hallucis longus'],
    ['Wo tastet man die A. tibialis posterior?', 'Hinter dem Malleolus medialis'],
    ['Wo teilt sich die Bauchaorta?', 'In Höhe L4 in die Aa. iliacae communes'],
    ['Warum sind Fußpumpe und Mobilisation Thromboseprophylaxe?', 'Die Wadenmuskelpumpe presst das Blut durch die tiefen Venen herzwärts, die Venenklappen verhindern den Rückfluss → kein Blutstau']
  ],
  quiz: [
    { q: 'Welche Schicht ist bei Arterien besonders dick?', o: ['Tunica intima', 'Tunica externa', 'Endothel', 'Tunica media'], a: 3 },
    { q: 'Welcher Gefäßast entspringt NICHT direkt dem Aortenbogen?', o: ['A. subclavia dextra', 'Truncus brachiocephalicus', 'A. carotis communis sinistra', 'A. subclavia sinistra'], a: 0 },
    { q: 'Welcher Mechanismus ist für den venösen Rückstrom aus den Beinen am wichtigsten?', o: ['Schwerkraft', 'Wadenmuskelpumpe mit Venenklappen', 'Windkessel', 'Arterienpuls allein'], a: 1 },
    { q: 'Wo wird der Blutdruck nach Riva-Rocci üblicherweise gemessen?', o: ['A. radialis', 'A. carotis', 'A. brachialis', 'A. femoralis'], a: 2 },
    { q: 'Was beschreibt die Windkesselfunktion?', o: ['Klappenschluss der Venen', 'Druckausgleich in den Kapillaren', 'Regulation durch Arteriolen', 'Speicherung von Blut in elastischen Arterien während der Systole'], a: 3 },
    { q: 'In welcher Höhe teilt sich die Aorta abdominalis?', o: ['L4', 'Th12', 'L1', 'S2'], a: 0 },
    { q: 'Wo tastet man die A. tibialis posterior?', o: ['Kniekehle', 'hinter dem Innenknöchel', 'Leiste', 'Fußrücken'], a: 1 }
  ]
});

PHYSIO.extend('ana-io-lymphsystem', {
  body: `
## Vertiefung: Lymphabfluss und Ödem
- Täglich werden ca. 20 l Flüssigkeit in den Kapillaren abfiltriert, ca. 18 l rückresorbiert; die restlichen ca. **2 l** fließen als Lymphe über das Lymphsystem ab.
- Weg: Lymphkapillaren → Präkollektoren → Kollektoren (mit Klappen und glatter Muskulatur, „Lymphangion“) → Lymphknoten → Lymphstämme → **Ductus thoracicus** (Lymphe der unteren Körperhälfte und linken oberen Hälfte) bzw. **Ductus lymphaticus dexter** (rechter Arm, rechte Kopf-/Halsseite) → **Venenwinkel** (Zusammenfluss V. jugularis interna und V. subclavia).
- **Cisterna chyli:** Erweiterung am Beginn des Ductus thoracicus in Höhe L1/L2.
- **Lymphknotenstationen:** Hals, Achsel (Axilla), Leiste (Inguinalknoten), Kniekehle.
- **Lymphödem:** Lymphpflichtige Last > Transportkapazität (z. B. nach Lymphknotenentfernung bei Brustkrebs) → Therapie: **komplexe physikalische Entstauungstherapie** (manuelle Lymphdrainage, Kompression, Bewegungstherapie, Hautpflege). Manuelle Lymphdrainage beginnt immer **zentral** (Venenwinkel), damit die Lymphe abfließen kann.
`,
  cards: [
    ['Wie viel Lymphe entsteht etwa täglich?', 'ca. 2 Liter'],
    ['Warum beginnt die manuelle Lymphdrainage zentral?', 'Die zentralen Abflusswege müssen zuerst entleert werden, damit die Lymphe aus der Peripherie nachfließen kann'],
    ['Bestandteile der komplexen physikalischen Entstauungstherapie?', 'Manuelle Lymphdrainage, Kompression (Bandage/Strumpf), entstauende Bewegungstherapie, Hautpflege']
  ],
  quiz: [
    { q: 'Wohin mündet der Ductus thoracicus?', o: ['rechter Venenwinkel', 'V. cava inferior', 'linker Venenwinkel', 'rechter Vorhof'], a: 2 },
    { q: 'Wie viel Lymphe fließt pro Tag ungefähr ab?', o: ['0,2 l', '20 l', '200 ml pro Stunde', '2 l'], a: 3 },
    { q: 'Wo liegt die Cisterna chyli?', o: ['in Höhe L1/L2', 'am Venenwinkel', 'in der Achsel', 'im Mediastinum auf Höhe Th4'], a: 0 },
    { q: 'Wo beginnt man bei der manuellen Lymphdrainage?', o: ['an den Fingern bzw. Zehen', 'zentral am Venenwinkel/Hals', 'direkt am Ödem', 'an der Narbe'], a: 1 },
    { q: 'Welches Gebiet drainiert der Ductus lymphaticus dexter?', o: ['beide Beine', 'rechter Arm und rechte Kopf-/Halsseite', 'den gesamten Darm', 'die linke Körperhälfte'], a: 1 },
    { q: 'Was ist KEIN Teil der komplexen physikalischen Entstauungstherapie?', o: ['manuelle Lymphdrainage', 'Kompression', 'Wärmeanwendung (Fango)', 'Bewegungstherapie'], a: 2 }
  ]
});

PHYSIO.extend('ana-io-blut-abwehr', {
  body: `
## Vertiefung: Blut und Abwehr
| Bestandteil | Normwert (Erwachsene) | Aufgabe |
|---|---|---|
| Erythrozyten | ca. 4,5–5,5 Mio./µl (Frauen etwas weniger) | O₂- und CO₂-Transport mit Hämoglobin, Lebensdauer ca. 120 Tage, Abbau in Milz/Leber |
| Leukozyten | ca. 4 000–10 000/µl | Abwehr (Granulozyten, Lymphozyten, Monozyten) |
| Thrombozyten | ca. 150 000–400 000/µl | Blutstillung (Thrombozytenpfropf), Lebensdauer ca. 10 Tage |
| Hämatokrit | Männer ca. 45 %, Frauen ca. 40 % | Anteil der Zellen am Blutvolumen |

- **Blutvolumen:** ca. 7–8 % des Körpergewichts (ca. 5–6 l).
- **Blutbildung** (Hämatopoese): im roten Knochenmark (beim Erwachsenen v. a. in platten und kurzen Knochen, Wirbelkörpern, Becken, Sternum).
- **Unspezifische Abwehr** (angeboren): Haut/Schleimhaut, Granulozyten, Makrophagen, Komplementsystem, Fieber, Entzündung. **Spezifische Abwehr** (erworben): **B-Lymphozyten** (Antikörper, humoral, reifen im Knochenmark) und **T-Lymphozyten** (zellulär, reifen im **Thymus**).
- **Lymphatische Organe:** primär: Knochenmark, Thymus; sekundär: Lymphknoten, Milz, Tonsillen (lymphatischer Rachenring), Peyer-Plaques des Dünndarms, Appendix.
`,
  cards: [
    ['Normwert Erythrozyten?', 'ca. 4,5–5,5 Mio./µl (Frauen etwas weniger)'],
    ['Normwert Leukozyten?', 'ca. 4 000–10 000/µl'],
    ['Normwert Thrombozyten?', 'ca. 150 000–400 000/µl'],
    ['Lebensdauer eines Erythrozyten?', 'ca. 120 Tage'],
    ['Wo reifen T-Lymphozyten, wo B-Lymphozyten?', 'T-Lymphozyten im Thymus, B-Lymphozyten im Knochenmark'],
    ['Primäre lymphatische Organe?', 'Knochenmark und Thymus'],
    ['Sekundäre lymphatische Organe?', 'Lymphknoten, Milz, Tonsillen, Peyer-Plaques, Appendix vermiformis'],
    ['Blutvolumen eines Erwachsenen?', 'ca. 7–8 % des Körpergewichts, etwa 5–6 Liter'],
    ['Wo findet beim Erwachsenen die Blutbildung statt?', 'Im roten Knochenmark platter und kurzer Knochen (Becken, Sternum, Wirbelkörper, Rippen) und in den proximalen Epiphysen von Femur und Humerus']
  ],
  quiz: [
    { q: 'Wie lange lebt ein Erythrozyt ungefähr?', o: ['10 Tage', '1 Jahr', '30 Tage', '120 Tage'], a: 3 },
    { q: 'Wo reifen die T-Lymphozyten?', o: ['Thymus', 'Milz', 'Lymphknoten', 'Leber'], a: 0 },
    { q: 'Was ist ein primäres lymphatisches Organ?', o: ['Milz', 'Knochenmark', 'Tonsille', 'Lymphknoten'], a: 1 },
    { q: 'Welche Zellen bilden Antikörper?', o: ['T-Helferzellen', 'Erythrozyten', 'B-Lymphozyten (Plasmazellen)', 'Thrombozyten'], a: 2 },
    { q: 'Normwert der Thrombozyten?', o: ['4 000–10 000/µl', '4,5–5,5 Mio./µl', '1 000–2 000/µl', '150 000–400 000/µl'], a: 3 },
    { q: 'Wie hoch ist das Blutvolumen eines Erwachsenen etwa?', o: ['5–6 l', '1–2 l', '10–12 l', '3 % des Körpergewichts'], a: 0 },
    { q: 'Was gehört zur unspezifischen Abwehr?', o: ['Antikörper', 'Makrophagen und Granulozyten', 'T-Gedächtniszellen', 'B-Lymphozyten'], a: 1 }
  ]
});

PHYSIO.extend('ana-io-verdauung', {
  body: `
## Vertiefung: Verdauungsweg und Bauchraum
- **Weg:** Mundhöhle → Pharynx → Ösophagus (ca. 25 cm, 3 Engen: Ringknorpel, Aortenbogen, Zwerchfelldurchtritt/Hiatus oesophageus) → Magen (Cardia, Fundus, Corpus, Antrum, Pylorus) → Duodenum → Jejunum → Ileum → Caecum mit Appendix → Colon ascendens, transversum, descendens, sigmoideum → Rectum → Anus.
- **Wandbau:** Mukosa, Submukosa (Plexus submucosus/Meissner), Muskularis (Ring- und Längsmuskulatur, Plexus myentericus/Auerbach – Peristaltik), Serosa bzw. Adventitia.
- **Leber:** rechter Oberbauch unter dem Zwerchfell, atemverschieblich; Pfortader (V. portae) bringt nährstoffreiches Blut aus Darm, Milz und Magen. Galle wird in der Leber gebildet, in der Gallenblase gespeichert, über den Ductus choledochus an der Papilla duodeni major (mit dem Pankreasgang) ins Duodenum abgegeben.
- **Peritoneum:** Parietales und viszerales Blatt; intraperitoneal = mit Mesenterium beweglich (Magen, Jejunum, Ileum, Colon transversum und sigmoideum, Leber, Milz); sekundär retroperitoneal = ursprünglich intra, dann an die Hinterwand verlagert (Duodenum größtenteils, Pankreas, Colon ascendens und descendens); primär retroperitoneal = Nieren, Nebennieren, Harnleiter.
- **Bezug Physiotherapie:** Atemtherapie nach Bauch-OP (Schonatmung → Pneumoniegefahr), Bauchpresse und Beckenboden bei Obstipation, Kolonmassage, Rückenschmerz bei Organerkrankungen (Head-Zonen).
`,
  cards: [
    ['Drei Engen des Ösophagus?', 'Ringknorpelenge (oben), Aortenenge (Aortenbogen), Zwerchfellenge (Hiatus oesophageus)'],
    ['Abschnitte des Magens?', 'Cardia, Fundus, Corpus, Antrum (Pars pylorica), Pylorus'],
    ['Wo liegt der Plexus myentericus (Auerbach) und was macht er?', 'Zwischen Ring- und Längsmuskulatur der Muskularis – steuert die Peristaltik'],
    ['Wo liegt der Plexus submucosus (Meissner)?', 'In der Submukosa – steuert Sekretion und Durchblutung der Schleimhaut'],
    ['Was bringt die Pfortader zur Leber?', 'Nährstoffreiches venöses Blut aus Magen, Darm, Pankreas und Milz'],
    ['Wo wird Galle gebildet, wo gespeichert?', 'Gebildet in der Leber, gespeichert und eingedickt in der Gallenblase'],
    ['Wo münden Gallengang und Pankreasgang?', 'Gemeinsam an der Papilla duodeni major (Vater) im absteigenden Duodenum'],
    ['Was sind Head-Zonen?', 'Hautareale, in die Schmerzen innerer Organe projiziert werden (gleiches Rückenmarkssegment), z. B. Herz → linker Arm/Schulter, Gallenblase → rechte Schulter']
  ],
  quiz: [
    { q: 'Welche Enge gehört NICHT zum Ösophagus?', o: ['Ringknorpelenge', 'Aortenenge', 'Pylorusenge', 'Zwerchfellenge'], a: 2 },
    { q: 'Welcher Nervenplexus steuert die Peristaltik?', o: ['Plexus submucosus', 'Plexus coeliacus', 'Plexus brachialis', 'Plexus myentericus'], a: 3 },
    { q: 'Wohin projizieren Schmerzen der Gallenblase häufig?', o: ['rechte Schulter', 'linker Arm', 'Leiste links', 'Kniekehle'], a: 0 },
    { q: 'Welcher Darmabschnitt liegt intraperitoneal?', o: ['Colon ascendens', 'Colon transversum', 'Colon descendens', 'Rectum (unterer Teil)'], a: 1 },
    { q: 'Was gelangt über die Pfortader in die Leber?', o: ['sauerstoffreiches Blut aus der Aorta', 'Galle', 'nährstoffreiches Blut aus Magen und Darm', 'Lymphe'], a: 2 },
    { q: 'Warum ist Atemtherapie nach Bauch-OP wichtig?', o: ['wegen Durchfallgefahr', 'zur Verdauungsförderung allein', 'um die Narbe zu dehnen', 'Schonatmung erhöht das Pneumonierisiko'], a: 3 },
    { q: 'Welcher Teil gehört NICHT zum Dickdarm?', o: ['Ileum', 'Caecum', 'Colon sigmoideum', 'Rectum'], a: 0 }
  ]
});

PHYSIO.extend('ana-io-urogenital', {
  body: `
## Vertiefung: Niere, Harnwege, Beckenboden
- **Niere:** primär retroperitoneal in Höhe Th12–L3, rechte Niere etwas tiefer (Leber); atemverschieblich. Aufbau: Rinde (Nierenkörperchen) und Mark (Pyramiden), Nierenbecken → Harnleiter. Funktionelle Einheit: **Nephron** (Glomerulus + Tubulus), ca. 1 Mio. pro Niere. Täglich ca. 180 l Primärharn → ca. 1,5 l Endharn.
- **Hormonelle Aufgaben:** Renin (Blutdruck), Erythropoetin (Blutbildung), Aktivierung von Vitamin D (Calcitriol → Knochen).
- **Harnleiter** (ca. 25–30 cm) mit drei Engen (Abgang aus dem Nierenbecken, Kreuzung der Iliakalgefäße, Eintritt in die Harnblase) – typische Orte für Nierensteine.
- **Harnröhre:** Frau ca. 3–5 cm (→ häufiger Harnwegsinfekte), Mann ca. 20 cm.
- **Kontinenz:** M. sphincter urethrae internus (glatt, unwillkürlich, Sympathikus) und externus (quergestreift, willkürlich, N. pudendus) + Beckenboden (M. levator ani). Miktion: Parasympathikus (S2–S4) kontrahiert den M. detrusor vesicae.
- **Beckenboden – drei Schichten:** Diaphragma pelvis (M. levator ani, M. coccygeus), Diaphragma urogenitale (M. transversus perinei profundus), Schließmuskelschicht (M. sphincter ani externus, M. bulbospongiosus, M. ischiocavernosus).
`,
  cards: [
    ['Was ist ein Nephron?', 'Funktionelle Einheit der Niere aus Nierenkörperchen (Glomerulus + Bowman-Kapsel) und Tubulussystem'],
    ['Primärharn vs. Endharn pro Tag?', 'ca. 180 l Primärharn → ca. 1,5 l Endharn'],
    ['Hormonelle Aufgaben der Niere?', 'Renin (Blutdruck), Erythropoetin (Blutbildung), Calcitriol/aktives Vitamin D (Kalziumhaushalt)'],
    ['Drei Engen des Harnleiters?', 'Abgang aus dem Nierenbecken, Kreuzung der Iliakalgefäße, Durchtritt durch die Blasenwand'],
    ['Welcher Teil des vegetativen Nervensystems löst die Miktion aus?', 'Parasympathikus (S2–S4) → Kontraktion des M. detrusor vesicae'],
    ['Drei Schichten des Beckenbodens?', 'Diaphragma pelvis (M. levator ani, M. coccygeus), Diaphragma urogenitale (M. transversus perinei profundus), Schließmuskelschicht']
  ],
  quiz: [
    { q: 'In welcher Höhe liegen die Nieren?', o: ['Th6–Th10', 'Th12–L3', 'L4–S1', 'C7–Th2'], a: 1 },
    { q: 'Wie viel Primärharn entsteht pro Tag?', o: ['1,5 l', '18 l', 'ca. 180 l', '1 800 l'], a: 2 },
    { q: 'Welches Hormon bildet die Niere?', o: ['Insulin', 'Kortisol', 'Thyroxin', 'Erythropoetin'], a: 3 },
    { q: 'Welcher Nerv innerviert den M. sphincter urethrae externus?', o: ['N. pudendus', 'N. obturatorius', 'N. femoralis', 'N. vagus'], a: 0 },
    { q: 'Welcher Muskel gehört zum Diaphragma pelvis?', o: ['M. transversus perinei profundus', 'M. levator ani', 'M. bulbospongiosus', 'M. ischiocavernosus'], a: 1 },
    { q: 'Was bewirkt der Parasympathikus an der Harnblase?', o: ['Schließt den inneren Sphinkter', 'hemmt die Miktion', 'kontrahiert den M. detrusor (Miktion)', 'keine Wirkung'], a: 2 }
  ]
});

PHYSIO.extend('ana-io-endokrin', {
  body: `
## Vertiefung: Hormondrüsen und ihre Hormone
| Drüse | Hormon(e) | Wirkung |
|---|---|---|
| Hypothalamus | Releasing-/Inhibiting-Hormone, ADH, Oxytocin | steuert die Hypophyse; ADH: Wasserrückresorption; Oxytocin: Wehen, Milchejektion |
| Hypophysenvorderlappen | STH (Wachstum), TSH, ACTH, FSH, LH, Prolaktin | Wachstum, steuert Schilddrüse, Nebennierenrinde, Keimdrüsen, Milchbildung |
| Schilddrüse | T3/T4 (Thyroxin), Calcitonin | Grundumsatz ↑; Calcitonin senkt Blutkalzium |
| Nebenschilddrüsen | Parathormon | hebt Blutkalzium (Knochenabbau, Nierenrückresorption) |
| Nebennierenrinde | Kortisol, Aldosteron, Androgene | Stress, Blutzucker ↑, Entzündung ↓; Natrium-/Wasserretention |
| Nebennierenmark | Adrenalin, Noradrenalin | Sympathikus-Wirkung (Fight or Flight) |
| Pankreas (Langerhans-Inseln) | Insulin (B-Zellen), Glukagon (A-Zellen) | Blutzucker ↓ / ↑ |
| Keimdrüsen | Östrogen, Progesteron, Testosteron | Geschlechtsmerkmale, Zyklus, Muskel- und Knochenaufbau |

- **Regelkreis:** Hypothalamus → Hypophyse → periphere Drüse → Hormon hemmt rückwirkend Hypothalamus und Hypophyse (**negative Rückkopplung**).
- **Physiotherapie-Bezug:** Kortison-Langzeittherapie → Osteoporose, Muskelschwäche, Hautatrophie; Diabetes mellitus → Hypoglykämie-Gefahr bei Belastung (Traubenzucker bereithalten), Polyneuropathie, Wundheilungsstörung.
`,
  cards: [
    ['Welche Hormone bildet der Hypophysenvorderlappen?', 'STH, TSH, ACTH, FSH, LH, Prolaktin'],
    ['Welche Hormone gibt der Hypophysenhinterlappen ab?', 'ADH und Oxytocin (gebildet im Hypothalamus)'],
    ['Gegenspieler beim Blutkalzium?', 'Parathormon (hebt) und Calcitonin (senkt), außerdem Calcitriol (hebt)'],
    ['Was bilden die A- und B-Zellen des Pankreas?', 'A-Zellen: Glukagon (Blutzucker ↑), B-Zellen: Insulin (Blutzucker ↓)'],
    ['Was ist negative Rückkopplung?', 'Ein Hormon hemmt seine eigene übergeordnete Steuerung (Hypothalamus/Hypophyse) → Konstanthaltung'],
    ['Nebenwirkungen langfristiger Kortisontherapie (für die Physiotherapie)?', 'Osteoporose, Muskelschwäche/-atrophie, dünne Haut, Wundheilungsstörung, Gewichtszunahme'],
    ['Worauf achtest du bei Diabetikern in der Therapie?', 'Hypoglykämiezeichen (Schwitzen, Zittern, Verwirrtheit), Traubenzucker bereithalten, Füße kontrollieren (Polyneuropathie)']
  ],
  quiz: [
    { q: 'Welches Hormon senkt den Blutzucker?', o: ['Glukagon', 'Kortisol', 'Adrenalin', 'Insulin'], a: 3 },
    { q: 'Welches Hormon hebt den Blutkalziumspiegel?', o: ['Parathormon', 'Calcitonin', 'Insulin', 'Thyroxin'], a: 0 },
    { q: 'Wo wird Adrenalin gebildet?', o: ['Nebennierenrinde', 'Nebennierenmark', 'Hypophyse', 'Schilddrüse'], a: 1 },
    { q: 'Welches Hormon fördert die Wasserrückresorption in der Niere?', o: ['TSH', 'Oxytocin', 'ADH', 'Glukagon'], a: 2 },
    { q: 'Welche Nebenwirkung einer Kortison-Langzeittherapie ist für die Physiotherapie besonders relevant?', o: ['Hypoglykämie', 'Hörverlust', 'Bradykardie', 'Osteoporose'], a: 3 },
    { q: 'Welches Hormon steuert die Schilddrüse?', o: ['TSH', 'ACTH', 'FSH', 'STH'], a: 0 }
  ]
});

PHYSIO.extend('ana-ns-gliederung', {
  body: `
## Vertiefung: Bausteine des Nervensystems
- **Neuron:** Soma (Zellkörper), Dendriten (Eingang), Axon mit Axonhügel (Ausgang), Synapsen. Nach Fortsätzen: multipolar (Motoneuron), bipolar (Retina, Riechschleimhaut), pseudounipolar (Spinalganglion – erstes sensibles Neuron).
- **Gliazellen:** ZNS: Astrozyten (Blut-Hirn-Schranke, Stütze), Oligodendrozyten (Myelin im ZNS), Mikroglia (Abwehr), Ependym (kleidet Ventrikel aus). PNS: **Schwann-Zellen** (Myelin) und Mantelzellen. → Periphere Nerven können regenerieren (Schwann-Zellen bilden Leitschienen), zentrale kaum.
- **Myelinscheide und Ranvier-Schnürringe** ermöglichen saltatorische Erregungsleitung (bis ca. 120 m/s).
- **Graue Substanz** = Nervenzellkörper (Rinde, Kerne, Rückenmarks-Schmetterling), **weiße Substanz** = Bahnen (myelinisierte Axone).
- **Peripherer Nerv:** Epineurium (um den ganzen Nerv), Perineurium (um Faszikel), Endoneurium (um jede Faser).
- **Nervenregeneration:** ca. 1 mm/Tag (ca. 3 cm/Monat) – daraus lässt sich abschätzen, wann ein Muskel nach Nervenverletzung wieder reinnerviert wird.
`,
  cards: [
    ['Welche Zellen bilden das Myelin im ZNS bzw. PNS?', 'ZNS: Oligodendrozyten; PNS: Schwann-Zellen'],
    ['Wo findet man pseudounipolare Neurone?', 'Im Spinalganglion (erstes sensibles Neuron)'],
    ['Aufgabe der Astrozyten?', 'Stütze, Stoffaustausch, Beteiligung an der Blut-Hirn-Schranke, Narbenbildung'],
    ['Was ist die saltatorische Erregungsleitung?', 'Sprunghafte Erregungsleitung von Schnürring zu Schnürring an myelinisierten Fasern – schnell und energiesparend'],
    ['Hüllen eines peripheren Nervs von außen nach innen?', 'Epineurium, Perineurium, Endoneurium'],
    ['Wie schnell regeneriert ein peripherer Nerv?', 'ca. 1 mm pro Tag (ca. 3 cm pro Monat)'],
    ['Warum regenerieren periphere Nerven besser als zentrale?', 'Schwann-Zellen bilden Leitschienen und fördern das Aussprossen; im ZNS hemmen Gliazellen/Narben das Wachstum']
  ],
  quiz: [
    { q: 'Welche Zellen bilden das Myelin im peripheren Nervensystem?', o: ['Oligodendrozyten', 'Schwann-Zellen', 'Astrozyten', 'Mikroglia'], a: 1 },
    { q: 'Wie schnell wächst ein peripherer Nerv nach Verletzung etwa?', o: ['1 cm pro Tag', '1 mm pro Woche', '1 mm pro Tag', '10 cm pro Monat'], a: 2 },
    { q: 'Wo liegt der Zellkörper des ersten sensiblen Neurons?', o: ['im Vorderhorn', 'im Thalamus', 'im Seitenhorn', 'im Spinalganglion'], a: 3 },
    { q: 'Welche Hülle umgibt die einzelne Nervenfaser?', o: ['Endoneurium', 'Perineurium', 'Epineurium', 'Dura mater'], a: 0 },
    { q: 'Welche Gliazellen sind die Abwehrzellen des ZNS?', o: ['Astrozyten', 'Mikroglia', 'Ependymzellen', 'Oligodendrozyten'], a: 1 },
    { q: 'Was besteht überwiegend aus Nervenzellkörpern?', o: ['weiße Substanz', 'Hinterstrang', 'graue Substanz', 'Capsula interna'], a: 2 }
  ]
});

PHYSIO.extend('ana-ns-rueckenmark', {
  body: `
## Vertiefung: Prüfungsfrage „Erläutern Sie den Aufbau des Rückenmarks“ (7–10 min)
1. **Lage:** im Wirbelkanal, umhüllt von Rückenmarkshäuten (Dura, Arachnoidea, Pia) und Liquor; beginnt am Foramen magnum (Übergang aus der Medulla oblongata), endet beim Erwachsenen in Höhe **L1/L2** mit dem **Conus medullaris**; darunter **Cauda equina** und **Filum terminale** (Befestigung am Steißbein). → Lumbalpunktion daher unterhalb L3 sicher.
2. **Gliederung:** 31 Segmente (8 zervikal, 12 thorakal, 5 lumbal, 5 sakral, 1 kokzygeal). Verdickungen: **Intumescentia cervicalis** (C4–Th1) und **lumbosacralis** (L1–S2) – hier entspringen die Nerven für die Extremitäten.
3. **Außenansicht:** ventral Fissura mediana anterior und Sulcus anterolateralis (Austritt der Vorderwurzel), dorsal Sulcus medianus posterior und Sulcus posterolateralis (Eintritt der Hinterwurzel).
4. **Querschnitt:** innen **graue Substanz** (Schmetterling): **Vorderhorn** (motorisch, α- und γ-Motoneurone), **Hinterhorn** (sensibel), **Seitenhorn** (Th1–L2 sympathisch, S2–S4 parasympathisch); außen **weiße Substanz**: Vorder-, Seiten- und Hinterstrang mit auf- und absteigenden Bahnen.
5. **Spinalnerv:** Vorderwurzel (efferent) + Hinterwurzel (afferent, mit Spinalganglion) vereinigen sich im Foramen intervertebrale → teilt sich in **R. dorsalis** (Rückenmuskeln, Rückenhaut), **R. ventralis** (Plexus bzw. Interkostalnerven), R. meningeus und Rr. communicantes (Sympathikus).
6. **Funktion:** Leitung (weiße Substanz) und Verarbeitung/Reflexe (graue Substanz).
7. **Klinik:** Querschnittlähmung (Höhe bestimmt Ausfälle), Bandscheibenvorfall (Wurzelkompression), Kaudasyndrom.
`,
  cards: [
    ['Wo endet das Rückenmark beim Erwachsenen?', 'In Höhe L1/L2 (Conus medullaris)'],
    ['Wie viele Rückenmarkssegmente gibt es?', '31: 8 zervikal, 12 thorakal, 5 lumbal, 5 sakral, 1 kokzygeal'],
    ['Wo liegen die Intumescentiae und warum?', 'Cervicalis (C4–Th1) und lumbosacralis (L1–S2) – viele Neurone für die Versorgung der Extremitäten'],
    ['Was liegt im Seitenhorn?', 'Vegetative Neurone: Th1–L2 sympathisch, S2–S4 parasympathisch'],
    ['Was liegt im Vorderhorn?', 'α- und γ-Motoneurone (motorisch)'],
    ['Wo tritt die Hinterwurzel ein?', 'Im Sulcus posterolateralis'],
    ['Äste des Spinalnervs nach dem Foramen intervertebrale?', 'R. dorsalis, R. ventralis, R. meningeus, Rr. communicantes'],
    ['Warum punktiert man unterhalb L3?', 'Das Rückenmark endet bei L1/L2 – darunter weichen die Wurzeln der Cauda equina der Nadel aus']
  ],
  quiz: [
    { q: 'In welcher Höhe endet das Rückenmark beim Erwachsenen?', o: ['Th10', 'L4/L5', 'S2', 'L1/L2'], a: 3 },
    { q: 'Wie viele zervikale Rückenmarkssegmente gibt es?', o: ['8', '7', '12', '5'], a: 0 },
    { q: 'Was liegt im Seitenhorn des Brustmarks?', o: ['α-Motoneurone', 'sympathische Neurone', 'Hinterstrangkerne', 'sensible Neurone der Haut'], a: 1 },
    { q: 'Der R. dorsalis eines Spinalnervs versorgt …', o: ['die Bauchmuskeln', 'die Extremitäten', 'autochthone Rückenmuskeln und Rückenhaut', 'das Zwerchfell'], a: 2 },
    { q: 'Wo liegt die Intumescentia lumbosacralis?', o: ['C4–Th1', 'Th6–Th10', 'S3–Co', 'L1–S2'], a: 3 },
    { q: 'Was ist das Filum terminale?', o: ['Fortsatz der Pia mater zur Befestigung am Steißbein', 'die unterste Nervenwurzel', 'ein Teil der Dura', 'der Conus medullaris'], a: 0 }
  ]
});

PHYSIO.extend('ana-ns-gehirn', {
  body: `
## Vertiefung: Gehirnabschnitte und ihre Aufgaben
| Abschnitt | Teile | Aufgaben |
|---|---|---|
| **Großhirn (Telencephalon)** | Frontal-, Parietal-, Temporal-, Okzipitallappen, Insel, Basalganglien, limbisches System | Motorik (Gyrus praecentralis), Sensibilität (Gyrus postcentralis), Sehen (okzipital), Hören (temporal), Sprache (Broca frontal = motorisch, Wernicke temporal = sensorisch), Planung, Gedächtnis (Hippocampus) |
| **Zwischenhirn (Diencephalon)** | Thalamus, Hypothalamus, Epithalamus (Zirbeldrüse) | Thalamus = „Tor zum Bewusstsein“ (Umschaltstation aller sensiblen Bahnen außer Riechbahn), Hypothalamus = vegetative und hormonelle Steuerung |
| **Hirnstamm** | Mittelhirn, Brücke (Pons), verlängertes Mark (Medulla oblongata) | Hirnnervenkerne III–XII, Atem- und Kreislaufzentrum (Medulla), Formatio reticularis (Wachheit) |
| **Kleinhirn (Cerebellum)** | Kleinhirnhemisphären, Wurm (Vermis) | Koordination, Gleichgewicht, Feinabstimmung der Motorik – arbeitet für die **gleiche** Körperseite |

- **Homunculus:** Hand, Gesicht und Mund sind auf Gyrus prae- und postcentralis überproportional groß vertreten.
- **Seitenkreuzung:** Die rechte Großhirnhälfte steuert die linke Körperhälfte (Pyramidenbahnkreuzung). Ein Schlaganfall links → Hemiparese rechts, bei Rechtshändern oft Aphasie.
- **Basalganglien** (Nucleus caudatus, Putamen, Globus pallidus, Substantia nigra): Bewegungsstart und -umfang; Morbus Parkinson = Dopaminmangel der Substantia nigra (Rigor, Tremor, Akinese).
- **Kleinhirnschaden:** Ataxie, Intentionstremor, Dysdiadochokinese, Gangunsicherheit – auf der **gleichen** Seite wie die Läsion.
`,
  cards: [
    ['Wo liegt der primäre motorische Kortex?', 'Gyrus praecentralis (Frontallappen)'],
    ['Wo liegt der primäre somatosensible Kortex?', 'Gyrus postcentralis (Parietallappen)'],
    ['Aufgabe des Thalamus?', 'Umschaltstation für alle sensiblen Bahnen (außer Riechbahn) zur Großhirnrinde – „Tor zum Bewusstsein“'],
    ['Aufgaben des Hypothalamus?', 'Steuerung von vegetativem Nervensystem und Hormonsystem (Temperatur, Hunger, Durst, Schlaf, Hypophyse)'],
    ['Teile des Hirnstamms?', 'Mittelhirn (Mesencephalon), Brücke (Pons), verlängertes Mark (Medulla oblongata)'],
    ['Welche Körperseite steuert das Kleinhirn?', 'Die gleiche (ipsilaterale) Körperseite'],
    ['Symptome einer Kleinhirnschädigung?', 'Ataxie, Intentionstremor, Dysdiadochokinese, Dysmetrie, Gang- und Standunsicherheit, Nystagmus'],
    ['Welche Struktur ist bei Morbus Parkinson betroffen?', 'Substantia nigra (Dopaminmangel) → Basalganglienschleife gestört'],
    ['Kardinalsymptome des Morbus Parkinson?', 'Rigor, Tremor (Ruhetremor), Akinese/Bradykinese, posturale Instabilität']
  ],
  quiz: [
    { q: 'Wo liegt der primäre motorische Kortex?', o: ['Gyrus postcentralis', 'Gyrus praecentralis', 'Okzipitallappen', 'Temporallappen'], a: 1 },
    { q: 'Welche Struktur ist die Umschaltstation fast aller sensiblen Bahnen?', o: ['Hypothalamus', 'Kleinhirn', 'Thalamus', 'Pons'], a: 2 },
    { q: 'Wo liegt das Atemzentrum?', o: ['Kleinhirn', 'Thalamus', 'Großhirnrinde', 'Medulla oblongata'], a: 3 },
    { q: 'Eine Kleinhirnläsion rechts führt zu Ataxie …', o: ['rechts', 'links', 'beidseits gleich', 'nur in den Augen'], a: 0 },
    { q: 'Welches Areal ist für das Sprachverständnis zuständig?', o: ['Broca-Areal', 'Wernicke-Areal', 'Gyrus praecentralis', 'Okzipitallappen'], a: 1 },
    { q: 'Was ist KEIN typisches Symptom des Morbus Parkinson?', o: ['Rigor', 'Ruhetremor', 'Intentionstremor', 'Akinese'], a: 2, e: 'Der Intentionstremor ist typisch für Kleinhirnschäden.' },
    { q: 'Ein linksseitiger Schlaganfall im Gyrus praecentralis führt zu …', o: ['Hemiparese links', 'Ataxie links', 'Sehstörung beidseits', 'Hemiparese rechts'], a: 3 }
  ]
});

PHYSIO.extend('ana-ns-haeute-liquor-gefaesse', {
  body: `
## Vertiefung: Hirnhäute, Liquor, Blutversorgung
- **Hirnhäute von außen nach innen:** Dura mater (harte Hirnhaut), Arachnoidea (Spinnengewebshaut), Pia mater (liegt dem Gehirn direkt auf). Zwischen Arachnoidea und Pia: **Subarachnoidalraum** mit Liquor.
- **Blutungen:** **epidural** (zwischen Schädel und Dura, meist arteriell A. meningea media, nach Schläfentrauma, freies Intervall), **subdural** (zwischen Dura und Arachnoidea, venös, Brückenvenen, oft ältere Menschen), **subarachnoidal** (Aneurysmaruptur, „Vernichtungskopfschmerz“).
- **Liquor:** ca. 150 ml, täglich ca. 500 ml neu gebildet im **Plexus choroideus** der Ventrikel; Abfluss über Seitenventrikel → III. Ventrikel → Aquädukt → IV. Ventrikel → Subarachnoidalraum → Resorption über die Arachnoidalzotten in die venösen Sinus. Aufgaben: Schutz (Wasserkissen), Auftrieb, Stoffaustausch.
- **Blutversorgung:** A. carotis interna (vorderer Kreislauf: A. cerebri anterior und media) und Aa. vertebrales → A. basilaris (hinterer Kreislauf: A. cerebri posterior, Kleinhirn, Hirnstamm). Verbunden im **Circulus arteriosus Willisii**.
- **A. cerebri media:** häufigster Schlaganfall – kontralaterale Hemiparese, armbetont, mit Gesichtsbeteiligung (Homunculus!), bei Läsion der dominanten Hemisphäre Aphasie. **A. cerebri anterior:** beinbetonte Parese.
`,
  cards: [
    ['Hirnhäute von außen nach innen?', 'Dura mater, Arachnoidea mater, Pia mater'],
    ['Wo fließt der Liquor zwischen den Hirnhäuten?', 'Im Subarachnoidalraum (zwischen Arachnoidea und Pia mater)'],
    ['Wo wird der Liquor gebildet?', 'Im Plexus choroideus der Hirnventrikel'],
    ['Liquormenge gesamt und Bildung pro Tag?', 'ca. 150 ml gesamt, ca. 500 ml pro Tag neu gebildet'],
    ['Epiduralblutung: Gefäß und Verlauf?', 'Meist A. meningea media nach Schläfenbeinfraktur; typisch freies (symptomarmes) Intervall, dann rasche Bewusstseinsstörung'],
    ['Subduralblutung: Ursache?', 'Riss von Brückenvenen (venös), oft bei älteren Menschen und unter Blutverdünnung, auch nach leichtem Trauma'],
    ['Was ist der Circulus arteriosus Willisii?', 'Arterienring an der Hirnbasis, der vorderen (A. carotis interna) und hinteren Kreislauf (A. basilaris) verbindet'],
    ['Mediainfarkt: typische Symptome?', 'Kontralaterale, armbetonte Hemiparese mit Gesichtsbeteiligung, Sensibilitätsstörung, bei dominanter Hemisphäre Aphasie'],
    ['Anteriorinfarkt: typische Symptome?', 'Kontralaterale, beinbetonte Parese']
  ],
  quiz: [
    { q: 'Welche Hirnhaut liegt dem Gehirn direkt auf?', o: ['Pia mater', 'Dura mater', 'Arachnoidea', 'Periost'], a: 0 },
    { q: 'Wo wird der Liquor gebildet?', o: ['Arachnoidalzotten', 'Plexus choroideus', 'Aquädukt', 'Sinus sagittalis superior'], a: 1 },
    { q: 'Welche Blutung ist typischerweise arteriell mit freiem Intervall?', o: ['Subduralblutung', 'Subarachnoidalblutung', 'Epiduralblutung', 'intrazerebrale Blutung'], a: 2 },
    { q: 'Ein Mediainfarkt rechts verursacht typischerweise …', o: ['beinbetonte Hemiparese rechts', 'Ataxie rechts', 'Querschnittsymptomatik', 'armbetonte Hemiparese links mit Gesichtsbeteiligung'], a: 3 },
    { q: 'Wie viel Liquor wird pro Tag gebildet?', o: ['ca. 500 ml', '50 ml', '5 l', '1,5 l'], a: 0 },
    { q: 'Welche Arterien bilden die A. basilaris?', o: ['Aa. carotides internae', 'Aa. vertebrales', 'Aa. cerebri mediae', 'Aa. carotides externae'], a: 1 }
  ]
});

PHYSIO.extend('ana-ns-bahnen', {
  body: `
## Vertiefung: Bahnen und Kreuzungsorte – Grundlage für Querschnitts- und Schlaganfallbilder
| Bahn | Qualität | 1. Neuron | Kreuzung | Endet |
|---|---|---|---|---|
| **Pyramidenbahn** (Tractus corticospinalis) | Willkürmotorik | Gyrus praecentralis | ca. 80 % in der **Pyramidenkreuzung** (Medulla oblongata), Rest segmental | α-Motoneuron im Vorderhorn |
| **Hinterstrangbahn** (Fasciculus gracilis/cuneatus) | epikritische Sensibilität: Feintastsinn, Vibration, Tiefensensibilität | Spinalganglion | **Lemniscus medialis** in der Medulla oblongata | Thalamus → Gyrus postcentralis |
| **Vorderseitenstrangbahn** (Tractus spinothalamicus) | protopathisch: Schmerz, Temperatur, grober Druck | Spinalganglion | **segmental** im Rückenmark (Commissura alba) | Thalamus → Gyrus postcentralis |
| **Kleinhirnseitenstrangbahnen** (Tractus spinocerebellares) | unbewusste Propriozeption | Spinalganglion | posterior ungekreuzt, anterior doppelt gekreuzt → Ergebnis ipsilateral | Kleinhirn (gleiche Seite) |
| **Extrapyramidale Bahnen** (z. B. Tractus reticulospinalis, vestibulospinalis, rubrospinalis) | Haltung, Tonus, Gleichgewicht | Hirnstammkerne | unterschiedlich | Vorderhorn |

- **Brown-Séquard-Syndrom** (halbseitige Rückenmarksschädigung): **gleiche Seite** Lähmung + Ausfall der Tiefensensibilität (Pyramidenbahn und Hinterstrang kreuzen erst oben), **Gegenseite** Ausfall von Schmerz und Temperatur (Vorderseitenstrang kreuzt segmental).
- **1. Motoneuron (zentral) geschädigt:** spastische Lähmung, gesteigerte Reflexe, Babinski positiv. **2. Motoneuron (peripher) geschädigt:** schlaffe Lähmung, Reflexe ↓, Atrophie, Faszikulationen.
`,
  cards: [
    ['Wo kreuzt die Pyramidenbahn?', 'Zu ca. 80 % in der Pyramidenkreuzung der Medulla oblongata, der Rest segmental im Rückenmark'],
    ['Welche Qualitäten leitet die Hinterstrangbahn?', 'Epikritische Sensibilität: Feintastsinn, Vibration, Lage- und Bewegungssinn (Tiefensensibilität)'],
    ['Wo kreuzt die Hinterstrangbahn?', 'In der Medulla oblongata (Lemniscus medialis) nach Umschaltung in den Hinterstrangkernen'],
    ['Welche Qualitäten leitet der Tractus spinothalamicus?', 'Protopathische Sensibilität: Schmerz, Temperatur, grober Druck und Berührung'],
    ['Wo kreuzt der Tractus spinothalamicus?', 'Segmental im Rückenmark (über die Commissura alba anterior)'],
    ['Brown-Séquard-Syndrom: Ausfälle?', 'Ipsilateral: Lähmung und Ausfall der Tiefensensibilität; kontralateral: Ausfall von Schmerz- und Temperaturempfinden'],
    ['Zeichen einer Schädigung des 1. Motoneurons?', 'Spastische Lähmung, gesteigerte Muskeleigenreflexe, Pyramidenbahnzeichen (Babinski), kaum Atrophie'],
    ['Zeichen einer Schädigung des 2. Motoneurons?', 'Schlaffe Lähmung, abgeschwächte/fehlende Reflexe, Muskelatrophie, Faszikulationen'],
    ['Welche Bahn leitet unbewusste Propriozeption zum Kleinhirn?', 'Tractus spinocerebellaris anterior und posterior (Kleinhirnseitenstrangbahnen)']
  ],
  quiz: [
    { q: 'Wo kreuzt der größte Teil der Pyramidenbahn?', o: ['im Rückenmark segmental', 'im Thalamus', 'in der Medulla oblongata', 'in der Capsula interna'], a: 2 },
    { q: 'Welche Bahn leitet Schmerz und Temperatur?', o: ['Hinterstrangbahn', 'Pyramidenbahn', 'Tractus spinocerebellaris posterior', 'Tractus spinothalamicus'], a: 3 },
    { q: 'Rückenmark rechts halbseitig durchtrennt – wo fällt das Schmerzempfinden aus?', o: ['rechts', 'beidseits', 'gar nicht', 'links'], a: 3 },
    { q: 'Welche Sensibilität leitet der Hinterstrang?', o: ['Vibration und Lagesinn', 'Schmerz', 'Temperatur', 'viszeraler Schmerz'], a: 0 },
    { q: 'Was spricht für eine Schädigung des 1. Motoneurons?', o: ['Faszikulationen', 'Spastik und gesteigerte Reflexe', 'schlaffe Lähmung', 'ausgeprägte Muskelatrophie'], a: 1 },
    { q: 'Die Kleinhirnseitenstrangbahnen leiten …', o: ['bewusste Tiefensensibilität', 'Willkürmotorik', 'unbewusste Propriozeption zum Kleinhirn', 'Schmerz'], a: 2 },
    { q: 'Ein positives Babinski-Zeichen weist hin auf …', o: ['periphere Nervenläsion', 'Kleinhirnschaden', 'Muskelerkrankung', 'Schädigung der Pyramidenbahn'], a: 3 }
  ]
});

PHYSIO.extend('ana-ns-hirnnerven', {
  body: `
## Vertiefung: Hirnnerven – Übersicht mit Funktion und Prüfung
| Nr. | Name | Qualität | Hauptaufgabe | Prüfung |
|---|---|---|---|---|
| I | N. olfactorius | sensorisch | Riechen | Geruchsproben |
| II | N. opticus | sensorisch | Sehen | Visus, Gesichtsfeld |
| III | N. oculomotorius | motorisch + parasympathisch | 4 äußere Augenmuskeln, M. levator palpebrae, Pupillenverengung, Akkommodation | Augenfolgebewegungen, Pupillenreaktion |
| IV | N. trochlearis | motorisch | M. obliquus superior (Blick nach unten-innen) | Blick nach unten innen |
| V | N. trigeminus | sensibel + motorisch (V3) | Gesichtssensibilität, Kaumuskeln | Berührung im Gesicht, Zubeißen, Kornealreflex |
| VI | N. abducens | motorisch | M. rectus lateralis (Blick nach außen) | Blick zur Seite |
| VII | N. facialis | motorisch + sensorisch + parasympathisch | mimische Muskulatur, Geschmack vordere ⅔ Zunge, Tränen-/Speicheldrüsen | Stirnrunzeln, Augen schließen, Pfeifen |
| VIII | N. vestibulocochlearis | sensorisch | Hören, Gleichgewicht | Flüstertest, Nystagmus |
| IX | N. glossopharyngeus | gemischt | Schlucken, Geschmack hinteres ⅓, Ohrspeicheldrüse, Sinus caroticus | Würgreflex |
| X | N. vagus | gemischt, wichtigster Parasympathikus | Kehlkopf/Stimme, Schlucken, Organe bis zur linken Kolonflexur | Gaumensegel, Stimme |
| XI | N. accessorius | motorisch | M. sternocleidomastoideus, M. trapezius | Schulterheben, Kopfdrehen |
| XII | N. hypoglossus | motorisch | Zungenmuskulatur | Zunge herausstrecken (weicht zur gelähmten Seite ab) |

- **Zentrale vs. periphere Fazialisparese:** Bei der **zentralen** (z. B. Schlaganfall) bleibt das **Stirnrunzeln** möglich, weil die Stirnmuskeln von beiden Hirnhälften versorgt werden. Bei der **peripheren** ist die ganze Gesichtshälfte inkl. Stirn betroffen, das Auge schließt nicht (Bell-Phänomen).
`,
  cards: [
    ['Welcher Hirnnerv innerviert den M. obliquus superior?', 'N. trochlearis (IV)'],
    ['Welche Augenmuskeln innerviert der N. oculomotorius?', 'M. rectus superior, inferior, medialis, M. obliquus inferior, M. levator palpebrae superioris (+ parasympathisch M. sphincter pupillae, M. ciliaris)'],
    ['Zentrale vs. periphere Fazialisparese – Unterschied?', 'Zentral: Stirnrunzeln möglich (Stirn bilateral versorgt), nur untere Gesichtshälfte gelähmt. Peripher: gesamte Gesichtshälfte inkl. Stirn, Lidschluss unvollständig'],
    ['Was ist das Bell-Phänomen?', 'Bei peripherer Fazialisparese dreht sich beim Versuch, das Auge zu schließen, der Augapfel sichtbar nach oben'],
    ['Wie prüft man den N. accessorius?', 'Schultern gegen Widerstand heben (M. trapezius) und Kopf gegen Widerstand drehen (M. sternocleidomastoideus)'],
    ['Welche Hirnnerven sind rein sensorisch?', 'I (olfactorius), II (opticus), VIII (vestibulocochlearis)'],
    ['Welcher Hirnnerv versorgt die Geschmacksempfindung der vorderen zwei Drittel der Zunge?', 'N. facialis (VII, über die Chorda tympani)'],
    ['Welcher Hirnnerv ist für den Würgreflex (afferent) zuständig?', 'N. glossopharyngeus (IX); efferent N. vagus (X)']
  ],
  quiz: [
    { q: 'Welcher Hirnnerv innerviert den M. obliquus superior?', o: ['N. trochlearis', 'N. oculomotorius', 'N. abducens', 'N. opticus'], a: 0 },
    { q: 'Bei welcher Fazialisparese kann der Patient noch die Stirn runzeln?', o: ['peripherer Fazialisparese', 'bei beiden nicht', 'zentraler Fazialisparese', 'nur beim Bell-Phänomen'], a: 2 },
    { q: 'Welcher Hirnnerv ist rein sensorisch?', o: ['N. trigeminus', 'N. vestibulocochlearis', 'N. facialis', 'N. vagus'], a: 1 },
    { q: 'Wie prüft man den N. hypoglossus?', o: ['Würgreflex auslösen', 'Kauen lassen', 'Zunge herausstrecken lassen', 'Stirn runzeln lassen'], a: 2 },
    { q: 'Welcher Nerv leitet den Geschmack der vorderen zwei Drittel der Zunge?', o: ['N. glossopharyngeus', 'N. hypoglossus', 'N. vagus', 'N. facialis'], a: 3 },
    { q: 'Welcher Hirnnerv versorgt die Kaumuskeln?', o: ['N. trigeminus (V3)', 'N. facialis', 'N. hypoglossus', 'N. accessorius'], a: 0 }
  ]
});

PHYSIO.extend('ana-ns-vegetativ', {
  body: `
## Vertiefung: Sympathikus und Parasympathikus im Vergleich
| | Sympathikus | Parasympathikus |
|---|---|---|
| Ursprung | Seitenhorn **Th1–L2** (thorakolumbal) | Hirnstamm (Hirnnerven III, VII, IX, X) und **S2–S4** (kraniosakral) |
| Umschaltung | nah am Rückenmark: Grenzstrang (Truncus sympathicus) bzw. prävertebrale Ganglien | organnah bzw. im Organ |
| Transmitter am Organ | Noradrenalin (Ausnahme Schweißdrüsen: Acetylcholin) | Acetylcholin |
| Herz | Frequenz und Kraft ↑ | Frequenz ↓ |
| Bronchien | Erweiterung | Verengung, Schleimsekretion ↑ |
| Gefäße | Verengung (Haut, Darm), Erweiterung (Muskulatur) | kaum direkte Wirkung |
| Magen-Darm | Peristaltik ↓ | Peristaltik und Sekretion ↑ |
| Pupille | Erweiterung (Mydriasis) | Verengung (Miosis) |
| Blase | Speichern (Detrusor erschlafft, Sphinkter zu) | Entleerung (Detrusor kontrahiert) |
| Zustand | „Fight or Flight“ | „Rest and Digest“ |

- **Physiotherapie:** Atemtherapie, Entspannungsverfahren und Massage dämpfen den Sympathikus; Kälte, Schmerz, Stress aktivieren ihn. Bei **Querschnitt oberhalb Th6** droht die **autonome Dysreflexie** (Blutdruckkrise bei Reizen unterhalb der Läsion, z. B. volle Blase).
`,
  cards: [
    ['Wirkung des Sympathikus auf die Bronchien?', 'Erweiterung (Bronchodilatation)'],
    ['Wirkung des Parasympathikus auf das Herz?', 'Senkt die Herzfrequenz (über den N. vagus)'],
    ['Transmitter des Sympathikus am Erfolgsorgan?', 'Noradrenalin (Ausnahme Schweißdrüsen: Acetylcholin)'],
    ['Was ist der Grenzstrang?', 'Kette sympathischer Ganglien beidseits der Wirbelsäule (Truncus sympathicus)'],
    ['Was ist die autonome Dysreflexie?', 'Überschießende Sympathikusreaktion mit Blutdruckkrise bei Querschnittlähmung oberhalb Th6, ausgelöst durch Reize unterhalb der Läsion (z. B. volle Blase)']
  ],
  quiz: [
    { q: 'Wo liegen die Ursprungsneurone des Sympathikus?', o: ['Hirnstamm', 'Seitenhorn Th1–L2', 'Vorderhorn C5–Th1', 'S2–S4'], a: 1 },
    { q: 'Welche Wirkung hat der Parasympathikus auf die Pupille?', o: ['Erweiterung', 'keine', 'Verengung', 'Lichtstarre'], a: 2 },
    { q: 'Welcher Hirnnerv ist der wichtigste parasympathische Nerv?', o: ['N. facialis', 'N. oculomotorius', 'N. glossopharyngeus', 'N. vagus'], a: 3 },
    { q: 'Welche Wirkung hat der Sympathikus auf die Darmperistaltik?', o: ['Hemmung', 'Steigerung', 'keine', 'nur im Dickdarm Steigerung'], a: 0 },
    { q: 'Ab welcher Querschnittshöhe droht eine autonome Dysreflexie?', o: ['unterhalb L1', 'oberhalb Th6', 'nur bei S2–S4', 'nur bei C1'], a: 1 },
    { q: 'Welcher Transmitter wirkt postganglionär am Herzen beim Parasympathikus?', o: ['Noradrenalin', 'Dopamin', 'Acetylcholin', 'Serotonin'], a: 2 }
  ]
});

PHYSIO.extend('ana-ns-reflexe', {
  body: `
## Vertiefung: Reflexbogen und Prüfung
- **Eigenreflex (monosynaptisch):** Rezeptor und Effektor im **selben** Muskel. Beispiel PSR: Schlag auf das Lig. patellae → Dehnung der Muskelspindeln im M. quadriceps → Ia-Faser → Spinalganglion → Hinterhorn → direkt auf das α-Motoneuron im Vorderhorn → Kontraktion des M. quadriceps; gleichzeitig **reziproke Hemmung** der ischiocruralen Muskeln über ein Interneuron. Nicht ermüdbar, kurze Latenz.
- **Fremdreflex (polysynaptisch):** Rezeptor und Effektor in **verschiedenen** Organen, z. B. Flexorreflex (Rückzug bei Schmerz) mit **gekreuztem Streckreflex** auf der Gegenseite, Bauchhautreflex, Fußsohlenreflex. Ermüdbar, längere Latenz.
- **Golgi-Sehnenorgan:** misst Spannung in der Sehne → hemmt den eigenen Muskel (autogene Hemmung, Schutz vor Überlastung) – wird z. B. bei Anspannungs-Entspannungs-Dehnen genutzt.
- **γ-Motoneurone** stellen die Empfindlichkeit der Muskelspindel ein (Muskeltonus).
- **Bewertung:** abgeschwächt/fehlend → peripher (Wurzel, Nerv, Muskel); gesteigert mit verbreiterten Reflexzonen, Kloni → zentral (1. Motoneuron).
`,
  cards: [
    ['Eigenreflex: Definition und Beispiel?', 'Rezeptor und Effektor im selben Muskel, monosynaptisch – z. B. Patellarsehnenreflex'],
    ['Fremdreflex: Definition und Beispiel?', 'Rezeptor und Effektor in verschiedenen Organen, polysynaptisch – z. B. Flexorreflex, Bauchhautreflex'],
    ['Was ist die reziproke Hemmung?', 'Beim Eigenreflex wird der Antagonist über ein hemmendes Interneuron gleichzeitig entspannt'],
    ['Was ist der gekreuzte Streckreflex?', 'Beim Wegziehen eines Beins (Flexorreflex) wird das Gegenbein gestreckt, um das Gewicht zu tragen'],
    ['Was misst das Golgi-Sehnenorgan?', 'Die Spannung in der Sehne → autogene Hemmung des eigenen Muskels'],
    ['Aufgabe der γ-Motoneurone?', 'Stellen die Vorspannung und Empfindlichkeit der Muskelspindeln ein'],
    ['Gesteigerte Reflexe mit Kloni sprechen für …', 'eine zentrale Läsion (1. Motoneuron)']
  ],
  quiz: [
    { q: 'Welcher Rezeptor löst den Muskeleigenreflex aus?', o: ['Golgi-Sehnenorgan', 'Pacini-Körperchen', 'freie Nervenendigung', 'Muskelspindel'], a: 3 },
    { q: 'Wie viele Synapsen hat der Eigenreflexbogen (ohne Hemmung des Antagonisten)?', o: ['eine', 'keine', 'zwei', 'viele'], a: 0 },
    { q: 'Was ist ein Fremdreflex?', o: ['Patellarsehnenreflex', 'Flexorreflex', 'Achillessehnenreflex', 'Bizepssehnenreflex'], a: 1 },
    { q: 'Was bewirkt das Golgi-Sehnenorgan bei hoher Spannung?', o: ['Kontraktion des eigenen Muskels', 'Kontraktion des Antagonisten', 'Hemmung des eigenen Muskels', 'Erhöhung des Tonus'], a: 2 },
    { q: 'Abgeschwächte Reflexe sprechen eher für eine Läsion …', o: ['des 1. Motoneurons', 'des Kleinhirns', 'des Thalamus', 'des 2. Motoneurons bzw. peripher'], a: 3 }
  ]
});

PHYSIO.extend('ana-sinne-auge', {
  cards: [
    ['Aufbau der Augapfelwand von außen nach innen?', 'Tunica fibrosa (Sklera, Kornea), Tunica vasculosa (Choroidea, Ziliarkörper, Iris), Tunica interna (Retina)'],
    ['Was ist Akkommodation?', 'Anpassung der Linsenbrechkraft für die Nähe durch Kontraktion des M. ciliaris (parasympathisch, N. III)'],
    ['Wo kreuzen die Sehnervenfasern?', 'Im Chiasma opticum kreuzen die Fasern der nasalen Netzhauthälften'],
    ['Welche Hirnnerven bewegen das Auge?', 'III (oculomotorius), IV (trochlearis), VI (abducens)']
  ],
  quiz: [
    { q: 'Welche Rezeptoren sind für das Farbsehen zuständig?', o: ['Zapfen', 'Stäbchen', 'Ganglienzellen', 'Müller-Zellen'], a: 0 },
    { q: 'Was ist der blinde Fleck?', o: ['die Fovea centralis', 'der Austritt des N. opticus', 'die Linse', 'die Iris'], a: 1 },
    { q: 'Welcher Muskel ermöglicht die Akkommodation?', o: ['M. rectus medialis', 'M. levator palpebrae', 'M. ciliaris', 'M. dilatator pupillae'], a: 2 },
    { q: 'Wo kreuzen die nasalen Sehnervenfasern?', o: ['Corpus geniculatum laterale', 'Okzipitallappen', 'Retina', 'Chiasma opticum'], a: 3 },
    { q: 'Welcher Hirnnerv ermöglicht den Blick nach außen?', o: ['N. abducens', 'N. trochlearis', 'N. oculomotorius', 'N. opticus'], a: 0 }
  ]
});

PHYSIO.extend('ana-sinne-ohr-gleichgewicht', {
  cards: [
    ['Drei Abschnitte des Ohrs?', 'Äußeres Ohr (Ohrmuschel, Gehörgang), Mittelohr (Trommelfell, Gehörknöchelchen, Paukenhöhle, Tuba auditiva), Innenohr (Cochlea, Vestibularapparat)'],
    ['Gehörknöchelchen?', 'Hammer (Malleus), Amboss (Incus), Steigbügel (Stapes)'],
    ['Wozu dient die Tuba auditiva?', 'Druckausgleich zwischen Mittelohr und Rachen (Nasopharynx)'],
    ['Was messen die Bogengänge?', 'Drehbeschleunigungen (Rotation) in drei Ebenen'],
    ['Was messen Sacculus und Utriculus?', 'Linearbeschleunigung und Lage im Raum (Schwerkraft) über Otolithen'],
    ['Was ist der gutartige Lagerungsschwindel (BPLS)?', 'Losgelöste Otolithen geraten in einen Bogengang → kurzer Drehschwindel bei Kopfbewegungen; Therapie: Lagerungsmanöver (z. B. nach Epley/Sémont)'],
    ['Welche drei Systeme liefern Information für das Gleichgewicht?', 'Vestibulärsystem, visuelles System, Propriozeption (Tiefensensibilität)']
  ],
  quiz: [
    { q: 'Welches Gehörknöchelchen sitzt im ovalen Fenster?', o: ['Hammer', 'Steigbügel', 'Amboss', 'Trommelfell'], a: 1 },
    { q: 'Was messen die Bogengänge?', o: ['Schall', 'Linearbeschleunigung', 'Drehbeschleunigung', 'Schwerkraft'], a: 2 },
    { q: 'Wozu dient die Tuba auditiva?', o: ['Schallverstärkung', 'Gleichgewicht', 'Liquorabfluss', 'Druckausgleich im Mittelohr'], a: 3 },
    { q: 'Welche Behandlung hilft beim gutartigen Lagerungsschwindel?', o: ['Lagerungsmanöver (z. B. Epley)', 'Bettruhe', 'Wärmetherapie', 'Halskrause'], a: 0 },
    { q: 'Was gehört NICHT zu den drei Informationssystemen des Gleichgewichts?', o: ['Vestibulärsystem', 'Geschmackssinn', 'Propriozeption', 'visuelles System'], a: 1 }
  ]
});

PHYSIO.extend('ana-sinne-geruch-geschmack', {
  body: `
## Vertiefung
- **Riechen:** Riechschleimhaut (Regio olfactoria) im Dach der Nasenhöhle; Riechzellen sind bipolare Neurone, die sich regenerieren; Fasern ziehen als Fila olfactoria durch die **Lamina cribrosa** des Siebbeins zum Bulbus olfactorius (N. I). Die Riechbahn erreicht als einzige Sinnesbahn die Rinde **ohne Umschaltung im Thalamus** und hat enge Verbindung zum limbischen System (Gefühle, Erinnerung).
- **Schmecken:** Geschmacksknospen v. a. in Wall-, Blätter- und Pilzpapillen; Qualitäten süß, sauer, salzig, bitter, umami. Leitung: vordere ⅔ der Zunge N. VII (Chorda tympani), hinteres ⅓ N. IX, Epiglottis N. X.
- **Klinik:** Riechverlust nach Schädel-Hirn-Trauma (Abriss der Fila olfactoria an der Lamina cribrosa), frühes Symptom bei Morbus Parkinson.
`,
  cards: [
    ['Durch welche Struktur ziehen die Riechfasern?', 'Lamina cribrosa des Siebbeins (Os ethmoidale)'],
    ['Welche Nerven leiten Geschmack?', 'Vordere ⅔ der Zunge: N. facialis (Chorda tympani); hinteres ⅓: N. glossopharyngeus; Epiglottis: N. vagus'],
    ['Warum verlieren Patienten nach SHT manchmal den Geruchssinn?', 'Die Fila olfactoria reißen an der Lamina cribrosa ab']
  ],
  quiz: [
    { q: 'Durch welche Struktur ziehen die Fila olfactoria?', o: ['Foramen ovale', 'Canalis opticus', 'Lamina cribrosa', 'Foramen magnum'], a: 2 },
    { q: 'Welcher Nerv leitet den Geschmack des hinteren Zungendrittels?', o: ['N. facialis', 'N. trigeminus', 'N. hypoglossus', 'N. glossopharyngeus'], a: 3 },
    { q: 'Welche Sinnesbahn wird NICHT im Thalamus umgeschaltet?', o: ['Riechbahn', 'Sehbahn', 'Hörbahn', 'Geschmacksbahn'], a: 0 },
    { q: 'Welche ist KEINE Geschmacksqualität?', o: ['umami', 'scharf', 'bitter', 'sauer'], a: 1, e: 'Scharf ist eine Schmerz-/Temperaturempfindung (N. trigeminus).' }
  ]
});

PHYSIO.extend('ana-sinne-haut', {
  cards: [
    ['Schichten der Haut?', 'Epidermis (Oberhaut, mehrschichtig verhorntes Plattenepithel), Dermis/Corium (Lederhaut), Subcutis (Unterhaut, Fettgewebe)'],
    ['Merkel-Zellen messen …', 'Druck (langsam adaptierend)'],
    ['Meissner-Körperchen messen …', 'Berührung/Feintastsinn (schnell adaptierend), v. a. Fingerkuppen'],
    ['Vater-Pacini-Körperchen messen …', 'Vibration (sehr schnell adaptierend), in der Subcutis'],
    ['Ruffini-Körperchen messen …', 'Dehnung der Haut (langsam adaptierend)'],
    ['Freie Nervenendigungen messen …', 'Schmerz (Nozizeption) und Temperatur'],
    ['Aufgaben der Haut?', 'Schutz (mechanisch, chemisch, UV, Keime), Temperaturregulation, Sinnesorgan, Wasserhaushalt, Vitamin-D-Bildung, Kommunikation'],
    ['Warum ist Dekubitusprophylaxe in der Physiotherapie wichtig?', 'Dauerdruck über Knochenvorsprüngen (Sacrum, Ferse, Trochanter) unterbricht die Hautdurchblutung → Gewebsnekrose; Umlagern, Mobilisation, Druckentlastung']
  ],
  quiz: [
    { q: 'Welche Rezeptoren messen Vibration?', o: ['Merkel-Zellen', 'Ruffini-Körperchen', 'Vater-Pacini-Körperchen', 'freie Nervenendigungen'], a: 2 },
    { q: 'Welche Hautschicht enthält vor allem Fettgewebe?', o: ['Epidermis', 'Dermis', 'Stratum corneum', 'Subcutis'], a: 3 },
    { q: 'Wodurch wird Schmerz in der Haut registriert?', o: ['freie Nervenendigungen', 'Meissner-Körperchen', 'Merkel-Zellen', 'Ruffini-Körperchen'], a: 0 },
    { q: 'Welche Stelle ist bei Rückenlage besonders dekubitusgefährdet?', o: ['Oberschenkelvorderseite', 'Os sacrum', 'Handfläche', 'Bauch'], a: 1 },
    { q: 'Welche Aufgabe hat die Haut NICHT?', o: ['Temperaturregulation', 'Vitamin-D-Bildung', 'Bildung von Insulin', 'Schutz vor UV-Strahlung'], a: 2 }
  ]
});
