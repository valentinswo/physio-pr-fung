/* Anatomie - Bewegungssystem: Ergaenzungen aus den Heften "Anatomie-Bewegungssystem" (Teil 1: Grundlagen und untere Extremitaet).
 * Muss nach den Grundthemen laden (PHYSIO.extend).
 */

/* ---------- Grundlagen (Heft 1) ---------- */

PHYSIO.extend('ana-orientierung', {
  body: `
## Aus deinem Unterricht (Bewegungssystem): Begriffe, Ebenen, Achsen
- **Teilgebiete**: deskriptive Anatomie (makroskopisch = mit dem Auge sichtbar, mikroskopisch = nur mit Hilfsmittel) · systematische (Zusammenwirken der Organsysteme) · topographische (Lage) · funktionelle Anatomie (Abgrenzung zur Physiologie schwierig)
- **Nomenklatur** = Sammlung von Begriffen zur Benennung der Körperteile. Regeln: möglichst kurz, Adjektive nur mit Sinn, einprägsam/belehrend/beschreibend, **ein Organ → ein Begriff**, **keine Eigennamen**, erstes Wort groß, weitere klein
- **Gliederung** systematisch (Organsysteme) vs. topographisch: Caput – Collum – Truncus (i. e. S. Thorax, Abdomen, Pelvis; i. w. S. = Körperstamm) – obere und untere Extremität (paarig)
- **Normalstellung**: aufrecht stehend, Kopf nach vorn, Daumen nach außen, Handflächen nach vorn, Beine hüftbreit
- Lage: am Körperstamm **cranial/caudal**, an den Extremitäten **proximal/distal**; distale obere Extremität **palmar/dorsal**, **ulnar/radial**; distale untere Extremität **dorsal/plantar**, **tibial/fibular**; internus/externus, profundus/superficialis, central/peripher

| Bewegung | Ebene | Achse (funktionelle Bewegungslehre) | Achse (Anatomie) |
|---|---|---|---|
| Extension – Flexion | Sagittalebene | frontotransversale Achse | transversale Achse |
| Abduktion – Adduktion | Frontalebene | sagittotransversale Achse | sagittale Achse |
| Außen- – Innenrotation | Transversalebene | frontosagittale Achse | longitudinale Achse |

> Merke: Eine Bewegung findet **in** einer Ebene **um** die Achse statt, die senkrecht auf dieser Ebene steht.
`,
  cards: [
    ['Regeln der anatomischen Nomenklatur?', 'möglichst kurz, Adjektive nur mit Sinn, einprägsam/beschreibend, ein Organ ein Begriff, keine Eigennamen, erstes Wort groß'],
    ['Teilgebiete der Anatomie?', 'deskriptiv (makro-/mikroskopisch), systematisch, topographisch, funktionell'],
    ['Abduktion/Adduktion: Ebene und Achse (FBL)?', 'Frontalebene – sagittotransversale Achse'],
    ['Extension/Flexion: Ebene und Achse (FBL)?', 'Sagittalebene – frontotransversale Achse'],
    ['Rotation: Ebene und Achse (FBL)?', 'Transversalebene – frontosagittale Achse'],
    ['Lagebezeichnungen an der distalen unteren Extremität?', 'dorsal (Fußrücken) / plantar (Fußsohle), tibial / fibular']
  ],
  sources: 'Heft Anatomie-Bewegungssystem 1: Einführung, Grundbegriffe.'
});

PHYSIO.extend('ana-knochenlehre', {
  body: `
## Aus deinem Unterricht (Bewegungssystem): Knochenlehre
**Funktionen des Knochens**: passiver Bewegungsapparat (Stütze, Gelenkbildung) · Befestigung der Muskulatur (Halten/Bewegung) · blutbildendes Knochenmark · Schutz (Gehirn – Schädel, Herz/Lunge – Brustkorb) · Calciumspeicher · Formgebung

| Knochenform | Beispiele |
|---|---|
| **Ossa longa** (Röhrenknochen) | Humerus, Radius, Ulna, Femur, Tibia, Fibula, Mittelhand-, Mittelfuß-, Fingerknochen |
| **Ossa brevia** (kurze Knochen) | Hand- und Fußwurzelknochen (Calcaneus, Talus) |
| **Ossa plana** (platte Knochen) | Calvaria, Scapula, Os coxae, Sternum, Costae – „Rahmenkonstruktion“ |
| **Ossa pneumatica** (lufthaltig) | Os frontale, Maxilla, Os ethmoidale, Os sphenoidale |
| **Ossa irregularia** | Wirbel, Knochen des Gesichtsschädels und der Schädelbasis |
| **Ossa sesamoidea** (in Sehnen eingelagert) | Patella, Os pisiforme |

### Makroskopischer Bau eines Os longum
proximale **Epiphyse** (Gelenkbildungszone: Caput, Condylus) – **Metaphyse** (Wachstumszone, Collum; rotes Knochenmark) – **Diaphyse** (Corpus/Schaft mit **Cavitas medullaris**) – Metaphyse – distale Epiphyse; **Epiphysenfuge** (hyaliner Knorpel = Wachstumsfuge); **Apophysen** = Knochenvorsprünge (Trochanter, Epicondylus); **Facies articularis** (Gelenkfläche, hyalin)
- Die Verknöcherung startet in der Diaphyse; Facies articularis und Epiphysenfuge verknöchern (zunächst) nicht
- Substantia **compacta/corticalis** außen (kompakt, umhüllend) – Substantia **spongiosa** innen (schwammartig, Trabekel nach Druck- und Zuglinien = Trajektorien)

### Periost
- **Stratum fibrosum**: straffes, kollagenes, geflechtartiges Bindegewebe (adäquater Reiz Zug); **Sharpey-Fasern** strahlen in den Knochen ein und verankern die Knochenhaut; kann mit Muskeln verwachsen; enthält **Nozizeptoren** (Knochenhaut ist schmerzempfindlich)
- **Stratum osteogenicum**: unreife Knorpel- und Knochenzellen, Stammzellen (Osteoblasten) – sehr zellreich, stark durchblutet → **Dickenwachstum, Regeneration, Ernährung**
- überzieht den Knochen überall **außer an den Gelenkflächen**

### Funktionelle Anpassung des Knochens
Belastungsarten: **Druck** (Stauchung), **Zug** (Dehnung), **Torsion** (Drehung), **Biegung**, **Abscherkräfte**
1. **Knochen ist lebendes Gewebe**: Osteoblasten bauen auf, Osteozyten, Osteoklasten bauen ab · Osteoporose = verstärkter Abbau/Entmineralisierung · Glasknochenkrankheit = zu wenig Kollagen → wenig Elastizität, viele Brüche · Rachitis = Knochenweichheit durch zu geringe Mineralisierung (Vitamin-D-Mangel, kein Sonnenlicht)
2. **Komposit-Bauweise**: ca. **30 % kollagene Fasern** (Zugfestigkeit, „Elastizität“) + **70 % Hydroxylapatit** (Mineralsalze, v. a. Calcium → Härte); Vitamin D ist nötig, um Mineralien einzulagern
3. **Leichtbauweise**: minimale Masse, maximale Stabilität – Spongiosa mit Trabekeln, dünne Corticalis, dicke Compacta im Diaphysenbereich (Zug: dünn, Druck: dick), Markhöhle spart Gewicht
4. **Biegung und Zuggurtung**: Knochen sind immer leicht gebogen (auch die Wirbelsäule: Lordose/Kyphose) → größere Belastbarkeit; durch die Krümmung wird Druck in Zug umgewandelt. **Zuggurtung** = Muskeln auf der **Konvexseite** reduzieren durch Kontraktion die Biegebeanspruchung (Merkhilfe aus dem Unterricht: „konvex trank er das Bier aus“ = dicker Bauch nach außen)

### Knochenpunkte – Fachbegriffe
| Begriff | Bedeutung | Begriff | Bedeutung |
|---|---|---|---|
| Ala | Flügel | Labium | Lippe |
| Angulus | Winkel | Limbus | Rand, Saum |
| Area | Fläche, Feld | Linea | Linie |
| Capitulum | Köpfchen | Malleolus | Knöchel |
| Caput | Kopf | Margo | Rand |
| Collum | Hals | Pecten | Kamm |
| Condylus | Gelenkknorren | Ramus | Ast |
| Corpus | Körper, Schaft | Spina | Dorn, Stachel |
| Crista | Leiste, Kamm | Sulcus | Furche, Rinne |
| Eminentia | Vorsprung, Erhebung | Trochanter | Rollhügel |
| Epicondylus | Vorsprung auf einem Condylus | Trochlea | Rolle |
| Facies | Fläche | Tuber | Höcker, Buckel |
| Foramen | Loch, Öffnung | Tuberculum | kleiner Höcker |
| Fossa / Fovea | Grube / Grübchen | Tuberositas | Rauigkeit |
| Incisura | Einschnitt, Kerbe | | |
`,
  cards: [
    ['Sechs Funktionen des Knochens?', 'Stütze/Gelenkbildung, Muskelbefestigung, Blutbildung, Schutz, Calciumspeicher, Formgebung'],
    ['Beispiele für Ossa pneumatica?', 'Os frontale, Maxilla, Os ethmoidale, Os sphenoidale'],
    ['Beispiele für Ossa sesamoidea?', 'Patella, Os pisiforme'],
    ['Abschnitte eines Os longum von proximal nach distal?', 'Epiphyse – Metaphyse – Diaphyse – Metaphyse – Epiphyse (+ Epiphysenfuge, Apophysen)'],
    ['Was ist eine Apophyse?', 'Knochenvorsprung/Ausbuchtung für Muskel- und Bandansätze (z. B. Trochanter, Epicondylus)'],
    ['Stratum fibrosum des Periosts – Bau und Besonderheit?', 'straffes geflechtartiges kollagenes BG, Sharpey-Fasern zur Verankerung, Nozizeptoren'],
    ['Stratum osteogenicum – Funktion?', 'Stammzellen/Osteoblasten: Dickenwachstum, Regeneration, Ernährung des Knochens'],
    ['Wo fehlt das Periost?', 'an den Gelenkflächen (Facies articulares)'],
    ['Belastungsarten des Knochens?', 'Druck, Zug, Torsion, Biegung, Abscherkräfte'],
    ['Komposit-Bauweise des Knochens?', 'ca. 30 % Kollagenfasern (Zugfestigkeit) + 70 % Hydroxylapatit (Härte)'],
    ['Was ist das Prinzip der Leichtbauweise?', 'minimale Masse bei maximaler Stabilität: Spongiosa-Trabekel, Markhöhle, Compacta nur wo nötig'],
    ['Osteoporose, Glasknochenkrankheit, Rachitis – Ursache?', 'Osteoporose: verstärkter Abbau · Glasknochen: zu wenig Kollagen · Rachitis: zu geringe Mineralisierung (Vitamin D)'],
    ['Tuberositas, Tuberculum, Tuber?', 'Rauigkeit · kleiner Höcker · großer Höcker'],
    ['Fossa vs. Fovea?', 'Grube vs. kleines Grübchen'],
    ['Incisura, Sulcus, Foramen?', 'Einschnitt · Furche · Loch']
  ],
  quiz: [
    { q: 'Zu welcher Knochenform gehört die Scapula?', o: ['Os longum', 'Os breve', 'Os planum', 'Os pneumaticum'], a: 2 },
    { q: 'Welcher Anteil sorgt für die Härte des Knochens?', o: ['Kollagen', 'Hydroxylapatit', 'Elastin', 'Proteoglykane'], a: 1 },
    { q: 'Wo liegt die Wachstumszone eines Röhrenknochens?', o: ['Diaphyse', 'Metaphyse/Epiphysenfuge', 'Apophyse', 'Markhöhle'], a: 1 },
    { q: 'Was bedeutet „Tuberositas“?', o: ['Grube', 'Rauigkeit', 'Rolle', 'Kamm'], a: 1 },
    { q: 'Auf welcher Seite eines gebogenen Knochens wirkt die Zuggurtung?', o: ['konkav', 'konvex', 'proximal', 'distal'], a: 1 }
  ],
  oral: [
    { q: 'Erläutern Sie die funktionelle Anpassung des Knochens!', a: 'Belastungsarten (Druck, Zug, Torsion, Biegung, Abscherung) · lebendes Gewebe: Osteoblasten/-klasten, Remodellierung, Beispiele Osteoporose/Rachitis/Glasknochen · Komposit (30 % Kollagen, 70 % Hydroxylapatit) · Leichtbauweise (Spongiosa, Trajektorien, Markhöhle) · Biegung und Zuggurtung (Konvexseite, WS-Krümmungen).' }
  ],
  sources: 'Heft Anatomie-Bewegungssystem 1: Knochenlehre, Arbeitsblatt Knochenpunkte.'
});

PHYSIO.extend('ana-gelenklehre', {
  focus: 'Synarthrosen vs. Diarthrosen, Gelenkaufbau nach Schema **A Gelenkpartner – B Kapsel – C Hilfseinrichtungen – D Gelenkmechanik**, Synovia, Gelenkerguss, Gelenktypen mit Achsen und Beispielen.',
  body: `
## Aus deinem Unterricht (Bewegungssystem): Gelenklehre
**Gelenk** = Kontaktstelle zwischen Skelettelementen, in der diese gegeneinander verstellt werden können; dazu gehören die Oberflächen der Skelettelemente und die mit ihnen verbundenen Strukturen.

| | **Synarthrosen** (Haften, Fugen) | **Diarthrosen** (echte Gelenke, Articulationes, Junctura synovialis) |
|---|---|---|
| Gelenkspalt | keiner – kontinuierliche Knochenverbindung | mit Synovia gefüllt – diskontinuierlich |
| Beweglichkeit | gering bis mittelgradig | mittelgradig bis sehr gut |

**Synarthrosen** (verbindendes Gewebe an den adäquaten Reiz angepasst):
- **Syndesmose** (Junctura fibrosa, Bandhaft): straffes, kollagenes, parallelfaseriges BG, Reiz **Zug** – Syndesmosis tibiofibularis, Suturae (Schädelnähte)
- **Synchondrose** (Junctura cartilaginea, Knorpelhaft): hyaliner Knorpel, Reiz **Druck** – Synchondrosis sternocostalis, Epiphysenfuge; Sonderform **Symphyse** (Faserknorpel = Mischgewebe aus straffem kollagenem BG und hyalinem Knorpel, Reiz **Druck und Zug**) – Symphysis pubica, Symphysis intervertebralis
- **Synostose** (Junctura ossea, Knochenhaft): physiologisch Suturae und Epiphysenfugen (verknöchern mit der Zeit, Wachstumshormon), pathologisch z. B. Synchondrosis sternocostalis

### A) Gelenkpartner
- **Art. simplex** (2 Gelenkpartner) vs. **Art. composita** (> 2 Gelenkpartner, funktionelle Einheit aus mehreren Teilgelenken)
- **Punctum fixum** = fester Partner (Extremität: proximaler, Körperstamm: caudaler GP) · **Punctum mobile** = beweglicher Partner (distal bzw. cranial)
- Formen: konkav, konvex, bikonkav, bikonvex, plan, unregelmäßig
- **Facies articularis**: meist hyaliner Knorpel (Ausnahme Faserknorpel: Kiefergelenk, ISG), Rest des Epiphysenknorpels, **1–4 mm** dick (je kleiner das Gelenk, desto dünner), spiegelglatt → reibungsarmes Gleiten, schützt den subchondralen Knochen, gleicht Unebenheiten aus, verteilt Last flächig (druckelastisch)
- **Ernährung** des Knorpels: keine Gefäße → Diffusion aus Synovia und subchondralem Knochen; nötig ist **intermittierender Druck** (Be- und Entlastung), damit die Synovia verteilt wird
- **Regeneration**: kaum – Ersatz durch minderwertiges Gewebe (Bindegewebe, Faserknorpel)

### B) Gelenkkapsel (Capsula articularis)
- **Membrana fibrosa** (außen): straffes, kollagenes, geflechtartiges BG, zugfest in alle Richtungen, über Sharpey-Fasern fest mit dem Knochen verbunden, meist an der **Knochen-Knorpel-Grenze (KKG)** befestigt; dick/eng/straff → Stabilität, dünn/weit/schlaff → Mobilität; neigt zum **Schrumpfen** → muss bewegt und gedehnt werden; Rezeptoren: Mechanorezeptoren (Druck, Gelenkstellung – Propriozeption) und Nozizeptoren (freie Nervenendigungen)
- **Falten und Recessus** (Reserveräume) verkleben bei Inaktivität → Bewegungseinschränkung
- **Kapselspanner**: Muskeln/Sehnen, die mit der Membrana fibrosa verwachsen sind und das Einklemmen der Kapsel verhindern
- **Membrana synovialis** (innen): Synovialdeckzellen und Blutgefäße → bildet die **Synovia**; venöses System transportiert kleine Stoffe ab
- **Synovia**: fadenziehend, klar, bernsteinfarben → (1) Versorgung des hyalinen Knorpels über Diffusion, (2) reibungsarmes Gleiten, (3) Ausgleich von Unebenheiten und Inkongruenzen, (4) Adhäsionskräfte („Haftfunktion“) → Gelenkschluss
- **Gelenkerguss**: Entzündung der Membrana synovialis → Gefäßweitstellung, mehr Flüssigkeit, minderwertige Synovia in Spalt und Recessus → Schwellung, Wärme, Schmerz durch Spannung der Membrana fibrosa. Bei **Kälte** wird die Synovia dickflüssiger → Bewegung erschwert

### C) Hilfseinrichtungen (passiv, optimieren die Gelenkfunktion)
- **Bänder**: straffes parallelfaseriges BG (Reiz Zug); extrakapsulär oder intrakapsulär (extraartikulär zwischen den Kapselschichten bzw. intraartikulär in der Gelenkhöhle, z. B. Kreuzbänder); **Verstärkungs-**, **Hemm-** (z. B. Kollateralbänder des Knies hemmen Ab-/Adduktion) und **Führungsbänder**; enthalten Rezeptoren (messen Bewegungsausmaß → Gehirn → Muskelkontraktion); können verkürzen
- **Discus/Meniscus**: transportable, verformbare „Gelenkpfannen“ aus Faserknorpel (Druck und Zug); Discus = Scheibe, teilt die Gelenkhöhle in zwei Kammern; Meniscus = halbmondförmig; Ernährung über Synovia; übernehmen die Rolle des konkaven Partners, Stoßdämpfung
- **Labrum articulare**: Faserknorpelring am Pfannenrand → vergrößert die Pfanne (Hüfte), verstärkt die Konkavität (Schulter), Druckentlastung, Schutz des Knochenrandes, besserer Gelenkschluss
- **Bursa synovialis**: säckchenförmig, gebaut wie die Kapsel, zwischen Strukturen (Sehne – Knochen), Reiz Scherkräfte, reduziert Reibung; **kommunizierend** (Verbindung zur Gelenkhöhle, z. B. Bursa suprapatellaris) oder **nicht-kommunizierend** (Bursa praepatellaris)
- **Corpus adiposum**: gekapselter Baufettkörper, Druckpolster, Verschiebeschicht – z. B. Hoffa-Fettkörper (Corpus adiposum infrapatellare)

### D) Gelenktypen
| Gelenk | Form | Achse(n) | Bewegung | Beispiel |
|---|---|---|---|---|
| **Ginglymus** (Scharnier) | 1 konvexer, 1 konkaver GP (Sagittalansicht) | frontotransversal | Ext/Flex | Humeroulnargelenk, OSG |
| **Art. trochoidea** (Drehgelenk) | konkav/konvex in Transversalansicht; Radgelenk (P. m. konkav), Zapfengelenk (P. m. konvex) | frontosagittal | IR/AR, Pro/Sup | prox. und dist. Radioulnargelenk |
| **Art. ellipsoidea** (Eigelenk) | bikonkav/bikonvex, oval | frontotransversal + sagittotransversal | Ext/Flex, Abd/Add | proximales Handgelenk |
| **Art. sellaris** (Sattelgelenk) | jeder GP in einer Ebene konkav, in der anderen konvex | 2 Achsen | Ext/Flex, Abd/Add | Daumensattelgelenk |
| **Art. spheroidea** (Kugelgelenk) | bikonvex/bikonkav | 3 Achsen | Ext/Flex, Abd/Add, AR/IR | Hüft-, Schultergelenk |
| **Art. plana** | plane Flächen | – (Gleiten) | Translation | kleine Wirbelgelenke |
| **Amphiarthrose** | unregelmäßig, straffes Gelenk | – | Wackelbewegungen | ISG |

**Bewegungshemmung**: knöchern (Ellbogenextension), ligamentär (Knie Abd/Add, Knie- und Hüftextension), muskulär (Schulter AR/Ext), Weichteilhemmung, Leerendgefühl (bei Schmerz) · **Bewegungsführung**: knöchern (Hüftpfanne), Bänder (Knie, Hüfte), Muskeln (Schulter)
`,
  cards: [
    ['Definition Gelenk (Unterricht)?', 'Kontaktstelle zwischen Skelettelementen, in der diese gegeneinander verstellt werden können (inkl. Oberflächen und verbundener Strukturen)'],
    ['Syndesmose, Synchondrose, Synostose – Gewebe und Beispiel?', 'Bandhaft (Syndesmosis tibiofibularis) · Knorpelhaft (Epiphysenfuge) · Knochenhaft (verknöcherte Schädelnähte)'],
    ['Was ist eine Symphyse?', 'Sonderform der Synchondrose aus Faserknorpel (Druck + Zug): Symphysis pubica, Bandscheiben'],
    ['Punctum fixum an Extremität und Rumpf?', 'Extremität: proximaler GP · Körperstamm: caudaler GP'],
    ['Wie dick ist hyaliner Gelenkknorpel?', '1–4 mm, je kleiner das Gelenk desto dünner'],
    ['Wie wird Gelenkknorpel ernährt?', 'Diffusion aus Synovia und subchondralem Knochen – braucht intermittierende Be- und Entlastung'],
    ['Wann bedeutet die Kapsel Stabilität, wann Mobilität?', 'dick, eng, straff → Stabilität · dünn, weit, schlaff → Mobilität'],
    ['Was sind Kapselspanner?', 'Muskeln/Sehnen, die mit der Membrana fibrosa verwachsen sind und das Einklemmen der Kapsel verhindern'],
    ['Vier Funktionen der Synovia?', 'Knorpelernährung, reibungsarmes Gleiten, Ausgleich von Inkongruenzen, Adhäsion/Gelenkschluss'],
    ['Was passiert beim Gelenkerguss?', 'Synovitis → Gefäßweitstellung, mehr minderwertige Flüssigkeit → Schwellung, Wärme, Schmerz durch Kapselspannung'],
    ['Drei Funktionstypen von Bändern?', 'Verstärkungs-, Hemm- und Führungsbänder'],
    ['Kommunizierende vs. nicht-kommunizierende Bursa?', 'mit bzw. ohne Verbindung zur Gelenkhöhle (Bursa suprapatellaris vs. praepatellaris)'],
    ['Radgelenk vs. Zapfengelenk?', 'Radgelenk: Punctum mobile konkav · Zapfengelenk: Punctum mobile konvex']
  ],
  quiz: [
    { q: 'Welche Bindegewebsart bildet eine Syndesmose?', o: ['hyaliner Knorpel', 'Faserknorpel', 'straffes kollagenes BG', 'Knochen'], a: 2 },
    { q: 'Welches Gelenk ist ein Eigelenk?', o: ['Humeroulnargelenk', 'proximales Handgelenk', 'Daumensattelgelenk', 'Hüftgelenk'], a: 1 },
    { q: 'Was gehört NICHT zu den Funktionen der Synovia?', o: ['Knorpelernährung', 'Adhäsion', 'Bildung von Kollagen', 'Ausgleich von Inkongruenzen'], a: 2 },
    { q: 'Welche Bursa kommuniziert mit der Kniegelenkhöhle?', o: ['Bursa praepatellaris', 'Bursa suprapatellaris', 'Bursa infrapatellaris subcutanea', 'Bursa olecrani'], a: 1 },
    { q: 'Bei welcher Gelenkform ist jeder Partner in einer Ebene konkav und in der anderen konvex?', o: ['Kugelgelenk', 'Eigelenk', 'Sattelgelenk', 'Scharniergelenk'], a: 2 }
  ],
  oral: [
    { q: 'Februar-Testat: Erläutern Sie den allgemeinen Aufbau einer Junctura synovialis nach Schema A–D!', a: 'A Gelenkpartner (simplex/composita, P. fixum/mobile, Form, hyaliner Knorpel mit Ernährung) · B Kapsel (Membrana fibrosa/synovialis, Synovia mit 4 Funktionen, Recessus, Kapselspanner, Rezeptoren) · C Hilfseinrichtungen (Bänder, Disci/Menisci, Labrum, Bursen, Fettkörper) · D Mechanik (Gelenktyp, Achsen, Freiheitsgrade, Hemmung/Führung).' }
  ],
  sources: 'Heft Anatomie-Bewegungssystem 1: Gelenklehre.'
});

PHYSIO.extend('ana-muskellehre', {
  body: `
## Aus deinem Unterricht (Bewegungssystem): allgemeine Muskellehre
- Skelettmuskel: quergestreift, **somatisch innerviert, willkürlich** · Ursprung (Origo, Caput – Punctum fixum) – Muskelbauch (Venter) – Ansatz (Insertio – Punctum mobile); Sehnen aus straffem, parallelfaserigem kollagenem BG
- **Muskelformen**: nach Lage Faser/Sehne **M. fusiformis** (spindelförmig: lange Fasern → große Verkürzung) · **M. (uni)pennatus** (gefiedert: mehr kurze Fasern → mehr Kraft, weniger Hub) · bipennatus · multipennatus; mehrbäuchig (M. rectus abdominis); mehrköpfig (Biceps, Triceps, Quadriceps); nach Form: sphincter/orbicularis (ringförmig), triangularis, quadratus, planus

### Hilfseinrichtungen der Muskeln
| Struktur | Bau/Funktion |
|---|---|
| **Sehne** | straffes parallelfaseriges BG (Reiz Zug), stranghaft oder flächig (**Aponeurose**); verbindet Muskel mit Knochen (Einwachsen ins Periost/Stratum fibrosum) |
| **Bursa synovialis** | schützt Muskel/Sehne, die direkt um einen Knochen herumläuft |
| **Vagina tendinis** (Sehnenscheide) | verbessert die Gleitfähigkeit: inneres (viszerales) Blatt – Sehne – äußeres (parietales) Blatt – Mesotendineum – Stratum fibrosum; kann sich entzünden |
| **Retinaculum** | bandhaft, sichert Sehnen am Knochen |
| **Os sesamoideum** | verknöcherte Sehnenanteile: Schutz bei Druck, vergrößern den Kraftarm (Patella) |
| **Hypomochlion** | Dreh- und Stützpunkt einer Sehne → ändert die Zugrichtung (Patella, Retinacula, Knochenvorsprünge) |

### Biomechanik
- **Agonist** (Hauptspieler) · **Antagonist** (Gegenspieler) · **Synergist** (Mitspieler, kann Teilfunktion übernehmen). Beispiel Ellbogenflexion: Agonisten Biceps brachii, Brachioradialis, Brachialis – Antagonist Triceps brachii
- **Kontraktionsformen**: isometrisch (Länge gleich, Spannung variiert, Kraft = Last) · isotonisch (Länge variiert, Spannung gleich – in Reinform praktisch nicht vorhanden) · **auxoton** (beides): **konzentrisch** (Ansatz nähert sich dem Ursprung, Last heben, Kraft > Last) und **exzentrisch** (Muskel verlängert sich, Last absetzen, Kraft < Last)
- **Aktive Insuffizienz** = Unfähigkeit, sich so weit zu verkürzen, dass in allen überquerten Gelenken die Endposition erreicht wird · **passive Insuffizienz** = Unfähigkeit, sich so weit zu dehnen … (Beispiel: Hände zu den Zehen – Hüftbeugung + Knieextension dehnen die Ischiocruralen zu stark). Eingelenkige Muskeln sind nur pathologisch, mehrgelenkige physiologisch insuffizient
- **Anatomischer Querschnitt** (dickste Stelle) vs. **physiologischer Querschnitt** (senkrecht durch alle Fasern – bei gefiederten Muskeln größer → Maß für die Kraft)
- **Sehnenkraft**: F(Sehne) = F(Muskel) · cos α (α = Fiederungswinkel)

### Muskelwirkung zeichnen (Schritte)
1 Ursprungsfläche markieren · 2 Ansatzfläche markieren · 3 Muskelwirklinie (Verlauf) · 4 Muskelkraft F(M) · 5 Drehpunkt · 6 Drehpunkt + Ansatz = **longitudinale Wirklinie** · 7 Lot vom Ansatz auf die longitudinale = **rotatorische Wirklinie** · 8 Parallelverschiebung · 9 F(long) + F(rot)
- **F(rot)** → welche Bewegung entsteht · **F(long)** → Kompression oder Traktion der Gelenkpartner

### Osteo- und Arthrokinematik
- **Osteokinematik** = Bewegung der Knochen im Raum (Ext/Flex, Abd/Add, AR/IR)
- **Arthrokinematik** = Verhalten der Gelenkflächen zueinander: **Rollen** (Rotation – Kontaktpunkte ändern sich, Fortbewegung), **Gleiten** (Translation – Bewegung ohne Streckengewinn), **Kompression** (Druck), **Traktion** (Zug)
- **Konkav-Konvex-Regel**: Ist das Punctum mobile **konkav**, gleitet die Gelenkfläche in **dieselbe** Richtung wie der Knochen; ist es **konvex**, gleitet sie in die **entgegengesetzte** Richtung
- **Belastung** = Summe aller Kräfte, die auf ein Gelenk wirken · **Beanspruchung** = Kraft bezogen auf die tatsächliche Kontaktfläche
`,
  cards: [
    ['Fusiformer vs. gefiederter Muskel?', 'fusiform: lange Fasern, großer Verkürzungsweg · gefiedert: viele kurze Fasern, mehr Kraft'],
    ['Aufbau einer Sehnenscheide?', 'inneres (viszerales) Blatt, Sehne, äußeres (parietales) Blatt, Mesotendineum, Stratum fibrosum'],
    ['Funktionen der Ossa sesamoidea?', 'Schutz der Sehne bei Druck, Vergrößerung des Kraftarms'],
    ['Konzentrisch vs. exzentrisch?', 'konzentrisch: Ansatz nähert sich Ursprung, Kraft > Last · exzentrisch: Verlängerung, Kraft < Last (Last absetzen)'],
    ['Aktive Insuffizienz – Definition?', 'Muskel kann sich nicht so weit verkürzen, dass in allen überquerten Gelenken die Endstellung erreicht wird'],
    ['Passive Insuffizienz – Beispiel?', 'Hände zu den Zehen: Ischiocrurale lassen Hüftflexion bei gestrecktem Knie nicht vollständig zu'],
    ['Anatomischer vs. physiologischer Querschnitt?', 'anatomisch: dickste Stelle · physiologisch: senkrecht zu allen Fasern (Maß für Kraft)'],
    ['Formel für die Sehnenkraft bei Fiederung?', 'F(Sehne) = F(Muskel) · cos α'],
    ['Was zeigt F(long), was F(rot)?', 'F(long): Kompression/Traktion im Gelenk · F(rot): Bewegungsrichtung'],
    ['Konkav-Konvex-Regel?', 'P. mobile konkav → Gleiten gleichsinnig zur Knochenbewegung · konvex → gegensinnig'],
    ['Rollen vs. Gleiten?', 'Rollen: Kontaktpunkte wechseln, Fortbewegung · Gleiten: Translation ohne Streckengewinn'],
    ['Belastung vs. Beanspruchung?', 'Belastung: Summe der Kräfte · Beanspruchung: Kraft pro tatsächlicher Kontaktfläche']
  ],
  quiz: [
    { q: 'Das Punctum mobile ist konvex. Wohin gleitet die Gelenkfläche?', o: ['in Bewegungsrichtung', 'entgegen der Bewegungsrichtung', 'gar nicht', 'nach proximal'], a: 1 },
    { q: 'Welche Kontraktionsform liegt beim Absetzen einer Last vor?', o: ['isometrisch', 'konzentrisch', 'exzentrisch', 'isotonisch'], a: 2 },
    { q: 'Welche Kraftkomponente bestimmt die Bewegungsrichtung?', o: ['F(long)', 'F(rot)', 'Gewichtskraft', 'Reibung'], a: 1 }
  ],
  sources: 'Heft Anatomie-Bewegungssystem 2: allgemeine Muskellehre, Biomechanik.'
});

/* ---------- Untere Extremität (Hefte 1 und 2) ---------- */

PHYSIO.extend('ana-ue-knochen', {
  body: `
## Aus deinem Unterricht: Leitfäden Knochen der unteren Extremität
- **Femur** (Os longum): Caput femoris mit hyaliner Fläche und **Fovea capitis** (Gefäße) – Collum – Trochanter major (lateral) und minor (medial) als Apophysen; ventral **Linea intertrochanterica**, dorsal **Crista intertrochanterica**; Fossa trochanterica; distal des Trochanter minor **Linea pectinea**, distal des Trochanter major **Tuberositas glutea** → setzen sich als **Linea aspera** (Labium mediale + laterale) fort und enden an den Epicondylen; Tuberculum adductorium; distal Condylus medialis/lateralis, ventral **Facies patellaris**, dorsal **Fossa intercondylaris** (ohne Knorpel) mit Linea intercondylaris und dreiseitige **Facies poplitea**
- **Tibia**: Caput tibiae mit Condylus medialis/lateralis und je einer **Facies articularis superior**, dazwischen **Eminentia intercondylaris** und **Area intercondylaris anterior/posterior** (ohne Knorpel), lateral Facies articularis fibularis; Schaft dreiseitig: Margo anterior mit **Tuberositas tibiae**, Facies medialis/lateralis/posterior, Margo medialis, Margo interosseus, **Linea m. solei**; distal **Malleolus medialis**, Facies articularis inferior und Facies articularis malleoli
- **Fibula**: Caput (mit Apex) und Facies articularis capitis fibulae – Corpus mit Margo interosseus (Membrana interossea cruris) – **Malleolus lateralis** mit Gelenkfläche
- **Fuß**: Ossa tarsi – **Calcaneus** (Tuber calcanei, **Sustentaculum tali**), **Talus** (Trochlea tali mit 3 hyalinen Flächen, Collum, Caput), **Os naviculare** (Tuberositas), **Ossa cuneiformia** I–III, **Os cuboideum**; Ossa metatarsi I–V (Basis, Corpus, Caput; Tuberositas ossis metatarsi V; zwei Sesambeine plantar am Caput I); Phalanges: 5 proximales, 4 mediae, 5 distales (Tuberositas phalangis distalis statt Gelenkfläche)
- Der Fuß aus vielen Knochen ist beweglich, passt sich dem Untergrund an, ermöglicht das Abrollen und federt die Gewichtskraft ab
- **Os coxae**: Os ilium (Crista iliaca mit Labium externum, Linea intermedia, Labium internum; SIAS, SIAI, SIPS, SIPI; Fossa iliaca, Facies auricularis, Tuberositas iliaca, Linea arcuata, Lineae gluteae anterior/posterior/inferior), Os ischii (Spina ischiadica, Tuber ischiadicum, Incisura ischiadica major/minor), Os pubis (Pecten ossis pubis, Tuberculum pubicum, Facies symphysialis, Ramus superior/inferior); Foramen obturatum; Acetabulum
`,
  cards: [
    ['Femur ventral vs. dorsal: Verbindung der Trochanteren?', 'ventral Linea intertrochanterica · dorsal Crista intertrochanterica'],
    ['Woraus geht die Linea aspera hervor?', 'aus Linea pectinea (distal Trochanter minor) und Tuberositas glutea (distal Trochanter major)'],
    ['Welche Strukturen am Tibiakopf tragen keinen Knorpel?', 'Eminentia intercondylaris, Area intercondylaris anterior und posterior'],
    ['Wo setzt der M. soleus an der Tibia an?', 'an der Linea m. solei der Facies posterior'],
    ['Welche Knochen bilden die Fußwurzel?', 'Calcaneus, Talus, Os naviculare, Ossa cuneiformia I–III, Os cuboideum'],
    ['Wie viele hyaline Flächen hat die Trochlea tali?', 'drei (oben + zwei Knöchelflächen)'],
    ['Was trägt das Sustentaculum tali?', 'den Talus (Talusstütze am Calcaneus)'],
    ['Drei Anteile der Crista iliaca?', 'Labium externum, Linea intermedia, Labium internum']
  ],
  sources: 'Heft Anatomie-Bewegungssystem 1: Arbeitsblätter und Leitfäden Knochen der unteren Extremität.'
});

PHYSIO.extend('ana-ue-hueftgelenk', {
  focus: 'SOL Art. coxae: funktioneller Aufbau nach A–D am Skelett demonstrieren – CE-, CC- und Antetorsionswinkel, Kapsel mit Zona orbicularis, Labrum, Bänder mit Hemmfunktion, Bewegungsausmaße.',
  body: `
## Aus deinem Unterricht: SOL Art. coxae
Das Hüftgelenk ist das **proximalste Gelenk der unteren Extremität** und verbindet Körperstamm und Bein. Es muss **Stabilität** (Stehen, Sitzen) und **Mobilität** (Gehen, Treppensteigen, Aufstehen, An-/Ausziehen) gewährleisten.

### A) Gelenkpartner (Art. simplex)
- **Punctum fixum**: Os coxae mit **Acetabulum** (aus Corpus ossis ilii, ischii und pubis); begrenzt durch den **Limbus acetabuli**, caudal unterbrochen durch die **Incisura acetabuli**; artikulierende Fläche = halbmondförmige **Facies lunata**; **Fossa acetabuli** ohne Knorpel (Bindegewebe, Fett, Gefäßkanal); bikonkav; Pfanne nach **lateral, caudal, ventral** ausgerichtet
- **CE-Winkel** (Centrum-Ecken-Winkel, Frontalebene): wie weit die Pfanne den Kopf von cranial umgreift; Norm **30°** · zu klein → **Hüftdysplasie** (weniger Überdachung, weniger Fläche für dieselbe Kraft → Arthroserisiko) · zu groß (Coxa profunda ab ca. 40°) → eingeschränkte Bewegung, **Impingement**, bei Älteren Osteophyten
- **Punctum mobile**: Caput femoris, bikonvex, ca. **2/3 einer Kugel** hyalin überzogen, nach **medial, cranial, ventral** ausgerichtet; bei Extension + AR steigt die Luxationsgefahr
- **CC-Winkel** (Collum-Corpus-Winkel, Frontalebene): **126 ± 6°** beim Erwachsenen · **Coxa vara** < 126° (funktionelle Beinlänge kürzer, Risiko Genu valgum, Druck auf die Fossa acetabuli, Trajektorientyp fehlt) · **Coxa valga** > 140° (Druck auf den cranialen Pfannenrand; mit Dysplasie kann der Kopf „herausrutschen“)
- **Antetorsionswinkel** (Transversalebene, Kondylenachse zu Schenkelhalsachse): **12°** (4–20°)
- Fazit: sehr kongruent, großer Kontakt; zwei **Schwachstellen**: caudaler Pfanneneinschnitt und ventrale Ausrichtung beider Partner (Erbe der Vierfüßerstellung → großes Flexionsausmaß)

### B) Kapsel
**dick, eng, straff** · proximal am Limbus acetabuli, mit dem Lig. transversum acetabuli verwachsen · distal ventral an der **Linea intertrochanterica**, dorsal ca. **1 Querfinger über der Crista intertrochanterica** am Collum · Trochanter major und minor liegen **außerhalb** · Faserbündel: longitudinal, schräg (wie die Bänder spiralig), **ringförmig = Zona orbicularis** (an der dünnsten Stelle des Halses → sichert den Kopf nach dem **Knopf-Knopfloch-Prinzip**), bogenförmig von Pfannenrand zu Pfannenrand („Helmverschluss unter dem Kinn“). Die Bänder spiralisieren sich in Extension (geringes Pensum) und entspiralisieren in Flexion (großes Pensum).

### C) Hilfseinrichtungen
- **Labrum acetabuli**: Faserknorpellippe am Pfannenrand → Pfanne reicht über den Äquator des Kopfes = **Enarthrose (Nussgelenk)**; verbessert den Gelenkschluss, puffert Stoßkräfte am Bewegungsende (Druck → Zug), schützt den Pfannenrand
- **Lig. transversum acetabuli**: verschließt die Incisura acetabuli, zum Kopf hin hyalin überzogen → ergänzt die Facies lunata zum Ring (schließt die caudale Schwachstelle)
- **Lig. capitis femoris**: Fossa acetabuli → Fovea capitis femoris, intrakapsulär, schützt die Arterie zum Hüftkopf
- Extrakapsuläre Verstärkungsbänder (ventrales **„Z“**, alle vom Limbus zur Linea intertrochanterica, sichern die ventrale Ausrichtung):

| Band | Verlauf | hemmt |
|---|---|---|
| **Lig. iliofemorale** (Pars transversa + descendens) | Limbus/Corpus ossis ilii und **SIAI** → Linea intertrochanterica (transversa Richtung Trochanter major, descendens Richtung Trochanter minor) | **Ext**, AR, Add (laterale Fasern), Abd (mediale Fasern) |
| **Lig. pubofemorale** | Corpus/Ramus superior ossis pubis → Ansatz der Pars descendens (Trochanter minor) | **Ext**, AR, Abd |
| **Lig. ischiofemorale** | hinterer Pfannenrand (Corpus ossis ischii) → über den Schenkelhals zum Trochanter major | **Ext**, IR, Add |

Propriozeptoren in den Bändern sind wichtig für die Bewegungsführung; aus den Hemmfunktionen lassen sich Bewegungseinschränkungen ableiten.

### D) Gelenkmechanik
Kugelgelenk (Nussgelenk), 3 Achsen:
| Bewegung | Ebene | Achse | Ausmaß |
|---|---|---|---|
| Flex/Ext | Sagittalebene | frontotransversal | 130 / 0 / 10–15 |
| AR/IR | Transversalebene | frontosagittal | 30–45 / 0 / 20–30 |
| Abd/Add | Frontalebene | sagittotransversal | 50–60 / 0 / 30–40 |

**Zirkumduktion** = kreisende Bewegung, das Femur beschreibt eine Kegelbahn.
**Gelenkschluss** durch Adhäsion der Synovia, die dicke/straffe Kapsel mit den drei Bändern (hemmen alle die Extension) sowie Muskel- und Gewichtskraft (→ gelenkresultierende Kraft = geometrische Summe, wirkt auf den Drehpunkt).
`,
  cards: [
    ['Ausrichtung von Acetabulum und Caput femoris?', 'Acetabulum: lateral, caudal, ventral · Caput: medial, cranial, ventral'],
    ['CE-Winkel: Norm, zu klein, zu groß?', 'Norm 30° · zu klein: Hüftdysplasie · zu groß (Coxa profunda): Impingement, Bewegungseinschränkung'],
    ['CC-Winkel beim Erwachsenen?', '126 ± 6°'],
    ['Coxa vara vs. valga?', 'vara: CC-Winkel < 126° · valga: > 140°'],
    ['Antetorsionswinkel des Femurs?', 'ca. 12° (4–20°)'],
    ['Zwei Schwachstellen des Hüftgelenks?', 'caudaler Pfanneneinschnitt (Incisura acetabuli) und ventrale Ausrichtung beider Gelenkpartner'],
    ['Distaler Kapselansatz am Femur?', 'ventral Linea intertrochanterica, dorsal ca. 1 Querfinger über der Crista intertrochanterica; Trochanteren extrakapsulär'],
    ['Was ist die Zona orbicularis?', 'ringförmige Kapselfasern am dünnsten Halsabschnitt – sichern den Kopf (Knopf-Knopfloch-Prinzip)'],
    ['Warum ist das Hüftgelenk ein Nussgelenk?', 'durch das Labrum acetabuli reicht die Pfanne über den Äquator des Kopfes'],
    ['Funktion des Lig. capitis femoris?', 'schützt die Arterie, die durch das Band zum Hüftkopf zieht'],
    ['Lig. iliofemorale: Ursprung und Hemmung?', 'SIAI/Pfannenrand Os ilium → Linea intertrochanterica · hemmt Ext, AR, Add (lateral), Abd (medial)'],
    ['Lig. pubofemorale: hemmt?', 'Ext, AR, Abd'],
    ['Lig. ischiofemorale: hemmt?', 'Ext, IR, Add'],
    ['Bewegungsausmaße Hüfte (Neutral-Null)?', 'Flex/Ext 130/0/10–15 · AR/IR 30–45/0/20–30 · Abd/Add 50–60/0/30–40'],
    ['Welche Bewegung hemmen alle drei Hüftbänder?', 'die Extension']
  ],
  quiz: [
    { q: 'Welcher CE-Winkel spricht für eine Hüftdysplasie?', o: ['20°', '30°', '35°', '45°'], a: 0 },
    { q: 'Wo setzt die Hüftkapsel dorsal an?', o: ['an der Crista intertrochanterica', 'ca. 1 Querfinger über der Crista intertrochanterica', 'am Trochanter minor', 'an der Linea aspera'], a: 1 },
    { q: 'Welches Band hemmt die Innenrotation?', o: ['Lig. iliofemorale', 'Lig. pubofemorale', 'Lig. ischiofemorale', 'Lig. capitis femoris'], a: 2 },
    { q: 'Welche Struktur ergänzt die Facies lunata zum Ring?', o: ['Labrum acetabuli', 'Lig. transversum acetabuli', 'Zona orbicularis', 'Lig. capitis femoris'], a: 1 },
    { q: 'Wie groß ist die physiologische Hüftflexion?', o: ['90°', '110°', '130°', '160°'], a: 2 }
  ],
  oral: [
    { q: 'SOL/Testat: Erläutern und demonstrieren Sie den funktionellen Aufbau der Art. coxae am Skelett!', a: 'Bedeutung (Stabilität/Mobilität, ADL) · A: Acetabulum (3 Knochen, Facies lunata, Fossa, Incisura, Ausrichtung, CE-Winkel 30°), Caput (2/3 Kugel, Ausrichtung, CC 126°, Antetorsion 12°, Coxa vara/valga), Schwachstellen · B: Kapsel dick/eng/straff, Ansätze, Zona orbicularis · C: Labrum (Nussgelenk), Lig. transversum, Lig. capitis femoris, iliofemorale/pubofemorale/ischiofemorale mit Hemmung · D: Kugelgelenk, Achsen/Ebenen, ROM, Gelenkschluss.' }
  ],
  sources: 'Heft Anatomie-Bewegungssystem 2: SOL Art. coxae (Text und Fragen), handschriftliche Notizen.'
});

PHYSIO.extend('ana-ue-hueftmuskeln', {
  body: `
## Aus deinem Unterricht: Muskeln des Hüftgelenks
- **Sagittalebene**: Muskeln **vor** der frontotransversalen Achse = Flexoren, **dahinter** = Extensoren (am Knie ist es umgekehrt!) · **Frontalebene**: medial der sagittotransversalen Achse = Adduktoren, lateral = Abduktoren
- **M. iliopsoas** (psoas major + iliacus): Flex, Add, AR; verstärkt die LWS-Lordose; Lig. inguinale als **Hypomochlion**; iliacus neigt zur Verkürzung
- **Merksatz Adduktoren-Ursprünge** (von cranial nach caudal): „**P**eter **l**iegt **g**ern **b**ei **M**aria“ = **P**ectineus (Pecten/Ramus superior ossis pubis) – adductor **l**ongus (Ramus superior) – **g**racilis (Ramus inferior) – adductor **b**revis (Ramus inferior) – adductor **m**agnus (Ramus inferior ossis pubis + Ramus ossis ischii)

| Funktion | Muskeln |
|---|---|
| **Flexoren** | iliopsoas, rectus femoris, sartorius, tensor fasciae latae, ventrale Fasern glut. medius/minimus, gracilis, pectineus, adductor brevis/longus, kurze vordere Fasern adductor magnus |
| **Extensoren** | gluteus maximus, biceps femoris (Caput longum), semitendinosus, semimembranosus, dorsale Fasern glut. medius/minimus, lange hintere Fasern adductor magnus, piriformis, gemelli, obturatorii, quadratus femoris |
| **Abduktoren** | tensor fasciae latae, gluteus medius, gluteus minimus, proximaler Anteil gluteus maximus, piriformis, sartorius |
| **Adduktoren** | gracilis, pectineus, adductor brevis/longus/magnus, iliopsoas, distaler Anteil gluteus maximus, gemelli, obturatorii, quadratus femoris, Ischiocrurale |
| **Außenrotatoren** | pelvitrochantere Gruppe (piriformis, gemelli, obturatorius internus/externus, quadratus femoris), iliopsoas, gluteus maximus, dorsale Fasern glut. medius/minimus, gracilis, pectineus, adductor brevis/longus, sartorius, biceps (longum) |
| **Innenrotatoren** | ventrale Fasern glut. medius/minimus, tensor fasciae latae, lange hintere Fasern adductor magnus |

### Stabilisation
- **Sagittal**: Körperschwerpunkt (KSP) hinter der Hüftachse → passiv durch die Bänder, aktiv durch die Flexoren (Becken in Extension/Retroversion) · KSP auf der Achse → kaum Sicherung nötig · KSP vor der Achse → keine passive Sicherung, aktiv durch die Extensoren (Becken in Anteversion/Flexion)
- **Frontal, Zweibeinstand**: Ab- und Adduktoren brauchen ausgewogenen Tonus (z. B. Adduktoren rechts verkürzt → Belastung rechts größer, Ausgleich durch Oberkörperverlagerung nach links)
- **Einbeinstand**: der KSP liegt auf der Spielbeinseite; **Glut. medius und minimus** des Standbeins halten das Becken
  - **Trendelenburg-Hinken**: Abduktoren zu schwach → Becken sinkt zur **Spielbeinseite** ab
  - **Duchenne-Hinken**: Oberkörper wird über das Standbein verlagert → Lastarm kürzer, weniger Muskelkraft nötig (Schmerzvermeidung)
- **Rechenbeispiel aus dem Unterricht** (Einbeinstand): m = 88 kg, Teilmasse ohne Standbein 81 % = 71,28 kg → F(G) = 71,28 kg · 9,81 m/s² = 699,26 N; Lastarm 0,17 m, Kraftarm 0,06 m → F(M) = 699,26 N · 0,17 m / 0,06 m ≈ **1980,5 N** isometrische Abduktorenkraft, um das Becken waagerecht zu halten
`,
  cards: [
    ['Merksatz für die Adduktoren-Ursprünge?', '„Peter liegt gern bei Maria“: pectineus, add. longus, gracilis, add. brevis, add. magnus'],
    ['Welche Muskeln sind Innenrotatoren der Hüfte?', 'ventrale Fasern glut. medius/minimus, tensor fasciae latae, lange hintere Fasern add. magnus'],
    ['Welche Muskeln bilden die pelvitrochantere Gruppe?', 'piriformis, gemellus superior/inferior, obturatorius internus/externus, quadratus femoris (Außenrotatoren)'],
    ['Welche Muskeln halten im Einbeinstand das Becken?', 'M. gluteus medius und minimus des Standbeins'],
    ['Trendelenburg- vs. Duchenne-Hinken?', 'Trendelenburg: Becken sinkt zur Spielbeinseite (Abduktoren schwach) · Duchenne: Oberkörper über das Standbein (Lastarm kürzer)'],
    ['Wie groß ist laut Unterrichtsbeispiel die Abduktorenkraft im Einbeinstand (88 kg)?', 'ca. 1980 N – fast das Dreifache der Teilkörper-Gewichtskraft (699 N)'],
    ['KSP vor der Hüftachse – wer sichert?', 'keine passive Sicherung, aktiv die Hüftextensoren']
  ],
  quiz: [
    { q: 'Welcher Muskel ist KEIN Abduktor der Hüfte?', o: ['M. gluteus medius', 'M. tensor fasciae latae', 'M. gracilis', 'M. piriformis'], a: 2 },
    { q: 'Was sieht man beim Trendelenburg-Zeichen?', o: ['Becken sinkt zur Standbeinseite', 'Becken sinkt zur Spielbeinseite', 'Oberkörper neigt zur Spielbeinseite', 'Knie knickt ein'], a: 1 },
    { q: 'Welcher Adduktor entspringt am weitesten caudal/dorsal?', o: ['M. pectineus', 'M. adductor longus', 'M. adductor magnus', 'M. gracilis'], a: 2 }
  ],
  oral: [
    { q: 'Erläutern Sie die Stabilisation des Hüftgelenks in der Frontalebene im Einbeinstand!', a: 'KSP auf der Spielbeinseite → Drehmoment kippt Becken · Gegenmoment durch glut. medius/minimus (Hebelarme ca. 6 cm vs. 17 cm → ca. 3-fache Kraft, Beispiel 1980 N) · gelenkresultierende Kraft · Insuffizienz: Trendelenburg, Duchenne (Kompensation, Schmerz) · Physio-Bezug: Abduktorentraining, Gehhilfe auf Gegenseite.' }
  ],
  sources: 'Heft Anatomie-Bewegungssystem 2: Muskulatur und Stabilisation des Hüftgelenks, Exkurs Biomechanik.'
});

PHYSIO.extend('ana-ue-kniegelenk', {
  body: `
## Aus deinem Unterricht: Art. genus nach A–D
Das Knie ist auf **Mobilität** ausgelegt, **bandgeführt** und damit deutlich instabiler – das am häufigsten verletzte Gelenk (Gehen, Aufstehen, Fahrradfahren; Stabilität im Stand).

### A) Gelenkpartner (Art. composita, 3 GP, 2 Teilgelenke)
- **Art. femorotibialis**: proximal Femurcondylen – keine feste Drehachse (variiert mit der Stellung); sagittal **stark konvex**, Krümmung nimmt nach dorsal zu; frontal schwach konvex und divergierend; transversal divergieren sie nach dorsal, der **Condylus medialis** ist in sich gekrümmt. Distal Tibia mit Facies articulares superiores: **Condylus medialis tibiae leicht konkav**, **lateralis leicht konvex** → schlechte Kongruenz (Ausgleich durch Menisken); Tibiaplateau nach dorsal geneigt
- **Art. femoropatellaris**: proximal Femur mit **Facies patellaris** (konkav in Transversalansicht), distal **Patella** mit zwei Facetten auf der Rückseite („Dachfirst“ → Konvexität)

### B) Kapsel
verbindet alle 3 GP, Patella eingebunden; **dünn, weit, schlaff**; Ansatz Tibia und Patella an der Knochen-Knorpel-Grenze, ventral am Femur **1–2 Querfinger über** der KKG (**Recessus suprapatellaris** → ermöglicht das Gleiten der Patella), dorsal an der KKG und Linea intercondylaris, unterhalb der Epicondylen (Epicondylen frei). **Corpus adiposum infrapatellare** (Hoffa) schützt die Quadricepssehne.

### C) Hilfseinrichtungen
| Band | Verlauf | Funktion |
|---|---|---|
| **Lig. collaterale tibiale** (Innenband) | Epicondylus medialis femoris → Margo medialis tibiae (z. T. Tuberositas); flächig, dreiseitig, mit Kapsel und **Meniscus medialis verwachsen** | hemmt **Abduktion (Valgus)**; Verstärkung |
| **Lig. collaterale fibulare** | Epicondylus lateralis femoris → Caput fibulae | hemmt **Adduktion (Varus)** |
| Kollateralbänder gemeinsam | – | in Extension gespannt → **keine Rotation**; mit zunehmender Beugung entspannt → Rotation möglich; hemmen endgradige Extension |
| **Lig. cruciatum anterius** | Area intercondylaris anterior → Innenseite des **lateralen** Femurcondylus | verhindert **Ventralverschiebung der Tibia**, hemmt Ext, begrenzt IR |
| **Lig. cruciatum posterius** | Area intercondylaris posterior → Innenseite des **medialen** Femurcondylus | verhindert **Dorsalverschiebung der Tibia**, hemmt Ext, begrenzt IR |
| **Lig. patellae** | eigentlich Ansatzsehne des Quadriceps (rectus femoris, vastus intermedius); Retinacula patellae mediale/laterale aus den Vasti | führt und sichert die Patella, kontrolliert Ext/Flex |
| **Lig. popliteum obliquum** | schräg vom Condylus medialis tibiae zum Epicondylus lateralis femoris, distal Teil der Semimembranosussehne | hemmt Ext, begrenzt AR, verstärkt hintere Kapsel |
| **Lig. popliteum arcuatum** | vom Fibulaköpfchen bogenförmig über den M. popliteus in die Kapsel | hemmt Ext und Varisierung, verstärkt hintere Kapsel |

- **Kreuzbänder**: intrakapsulär, **extraartikulär**, sehr dick, Fasern unterschiedlich lang und verdreht → in keiner Stellung völlig entspannt (am entspanntesten bei 30–50° Flexion); viele Propriozeptoren; **Schubladentest**: Ventralverschiebung bei gebeugtem Knie → vorderes, Dorsalverschiebung → hinteres Kreuzband
- **Menisci**: halbmondförmige, keilförmige Faserknorpelscheiben; **medialis C-förmig**, **lateralis fast ringförmig**; Funktion: transportable, verformbare Pfanne, Ausgleich der Inkongruenz. Befestigung: auf dem Tibiaplateau, außen mit der Membrana fibrosa verwachsen, medialis mit dem Innenband; ventral über das **Lig. transversum genus** verbunden; Hörner an der Eminentia intercondylaris; Hinterhörner: medial **Semimembranosus**, lateral **Popliteus**
  - **Bewegung**: Femurcondylen „nehmen die Menisken mit“ – bei **Flexion nach hinten**, bei **Extension nach vorn**; aktiv: Quadriceps zieht sie über die Patella nach vorn, Popliteus und Semimembranosus nach hinten. Bei **AR** der Tibia: medialis nach hinten, lateralis nach vorn; bei **IR** umgekehrt
- **Bursen** (gleitbeutelreich): kommunizierend – Bursa suprapatellaris, Bursa m. semimembranosi, Bursae subtendineae m. gastrocnemii medialis/lateralis; nicht kommunizierend – Bursa subcutanea praepatellaris, subfascialis und subtendinea praepatellaris, Bursa infrapatellaris profunda, subcutanea infrapatellaris

### D) Gelenkmechanik
- **Osteokinematik**: Ext/Flex **5–10 / 0 / 140** (Hauptfreiheitsgrad); bei gebeugtem Knie AR/IR **30 / 0 / 10**
- **Arthrokinematik**: von Ext zu Flex rollen die Femurcondylen zunächst (medial bis 10–15°, lateral bis 20° Flex), dann geht das Rollen in Gleiten über (endgradig nur Gleiten). Weil der laterale Condylus länger rollt, entsteht bei Flexion eine **IR der Tibia**; die Extension ist mit **AR** gekoppelt – ist die IR blockiert, ist keine endgradige Flexion möglich
- **Schlussrotation**: in den letzten 10° Extension AR von 5–10°; Ursachen: Form der Condylen, Kreuzbänder, Tractus iliotibialis; passiver Mechanismus, wird aktiv durch den **M. popliteus** (Flex, IR) aufgelöst
`,
  cards: [
    ['Welche Teilgelenke bilden das Kniegelenk?', 'Art. femorotibialis und Art. femoropatellaris (3 Gelenkpartner)'],
    ['Form der Tibiacondylen?', 'medial leicht konkav, lateral leicht konvex → Inkongruenz'],
    ['Kniekapsel ventral am Femur – Besonderheit?', 'Ansatz 1–2 Querfinger über der KKG → Recessus suprapatellaris'],
    ['Was hemmt das Lig. collaterale tibiale?', 'Abduktion (Valgusstress), endgradige Extension'],
    ['Warum ist im gestreckten Knie keine Rotation möglich?', 'die Kollateralbänder sind in Extension gespannt'],
    ['Lig. cruciatum anterius: Verlauf und Funktion?', 'Area intercondylaris anterior → Innenseite lateraler Femurcondylus · verhindert Ventralverschiebung der Tibia, hemmt Ext, begrenzt IR'],
    ['Lig. cruciatum posterius: Verlauf und Funktion?', 'Area intercondylaris posterior → Innenseite medialer Femurcondylus · verhindert Dorsalverschiebung der Tibia'],
    ['Wann sind die Kreuzbänder am entspanntesten?', 'bei ca. 30–50° Flexion'],
    ['Lig. popliteum obliquum – Herkunft und Funktion?', 'Teil der Semimembranosussehne · hemmt Ext, begrenzt AR, verstärkt hintere Kapsel'],
    ['Form von Meniscus medialis und lateralis?', 'medialis C-förmig, lateralis fast ringförmig'],
    ['Warum verletzt sich der Innenmeniskus häufiger?', 'er ist mit dem Innenband verwachsen und weniger beweglich'],
    ['Welche Muskeln ziehen die Menisken nach hinten?', 'M. semimembranosus (medial) und M. popliteus (lateral)'],
    ['Meniskusbewegung bei Außenrotation der Tibia?', 'Meniscus medialis nach hinten, lateralis nach vorn'],
    ['Bewegungsausmaß Knie?', 'Ext/Flex 5–10/0/140; bei Beugung AR/IR 30/0/10'],
    ['Kommunizierende Bursen am Knie?', 'Bursa suprapatellaris, Bursa m. semimembranosi, Bursae subtendineae m. gastrocnemii']
  ],
  quiz: [
    { q: 'Ein positiver vorderer Schubladentest weist hin auf …', o: ['hinteres Kreuzband', 'vorderes Kreuzband', 'Innenband', 'Außenmeniskus'], a: 1 },
    { q: 'Welcher Muskel löst die Schlussrotation auf?', o: ['M. quadriceps', 'M. popliteus', 'M. biceps femoris', 'M. gastrocnemius'], a: 1 },
    { q: 'Wohin bewegen sich die Menisken bei Flexion?', o: ['nach vorn', 'nach hinten', 'nach medial', 'gar nicht'], a: 1 },
    { q: 'Welches Band hemmt die Varusbewegung?', o: ['Lig. collaterale tibiale', 'Lig. collaterale fibulare', 'Lig. patellae', 'Lig. transversum genus'], a: 1 },
    { q: 'Mit welcher Rotation der Tibia ist die Kniestreckung gekoppelt?', o: ['Innenrotation', 'Außenrotation', 'keine', 'Pronation'], a: 1 }
  ],
  oral: [
    { q: 'Testat: Erläutern und demonstrieren Sie den funktionellen Aufbau des Kniegelenks!', a: 'Mobilität/bandgeführt · A: femorotibial (Condylenform sagittal/frontal/transversal, Tibiaplateau, Inkongruenz) + femoropatellar · B: Kapsel dünn/weit/schlaff, Ansätze, Recessus suprapatellaris, Hoffa · C: Kollateralbänder, Kreuzbänder (Verlauf, Schublade), Lig. patellae/Retinacula, dorsaler Bandapparat, Menisken (Form, Befestigung, Bewegung), Bursen · D: ROM, Rollgleiten, Kopplung Flex–IR, Schlussrotation, Popliteus.' }
  ],
  sources: 'Heft Anatomie-Bewegungssystem 2: Art. genus A–D.'
});

PHYSIO.extend('ana-ue-kniemuskeln', {
  body: `
## Aus deinem Unterricht: Muskeln und Stabilisation des Kniegelenks
| Funktion | Muskeln |
|---|---|
| **Flexoren** | biceps femoris (longum + breve), semitendinosus, semimembranosus, sartorius, popliteus, gracilis, gastrocnemius, plantaris |
| **Extensoren** | quadriceps femoris (rectus femoris, vastus intermedius, medialis, lateralis) |
| **Außenrotatoren** (bei gebeugtem Knie) | biceps femoris |
| **Innenrotatoren** | semitendinosus, semimembranosus, popliteus, sartorius, gracilis |

- **Sagittal**: **Genu recurvatum** (überstreckt) → dorsaler Kapsel-Band-Apparat, Kreuz- und Kollateralbänder stark belastet (Beispiel: ständige Überstreckung in Ruhe → Kreuzbandriss) · Ausgleich zwischen aktiven Strukturen · **Genu antecurvatum** (gebeugt) → keine passive Sicherung, Gefahr von **Beugekontrakturen**
- **Frontal**: Kniegelenk-Außenwinkel ca. **170–175°**
  - **Genu valgum** (X-Bein): passiv Lig. collaterale tibiale, Meniscus lateralis, Kreuzbänder, Lig. popliteum obliquum, Retinaculum patellae mediale · aktiv die **Innenzügler**: vastus medialis, sartorius, gracilis, semimembranosus, semitendinosus, gastrocnemius (Caput mediale)
  - **Genu varum** (O-Bein): passiv Lig. collaterale fibulare, Meniscus medialis, Kreuzbänder, Lig. popliteum arcuatum, Retinaculum patellae laterale · aktiv die **Außenzügler**: vastus lateralis, tensor fasciae latae/Tractus iliotibialis, biceps femoris (Caput longum), gastrocnemius (Caput laterale), plantaris, proximale Fasern gluteus maximus
`,
  cards: [
    ['Einziger Außenrotator des Kniegelenks?', 'M. biceps femoris'],
    ['Innenrotatoren des Knies?', 'semitendinosus, semimembranosus, popliteus, sartorius, gracilis'],
    ['Innenzügler bei Genu valgum?', 'vastus medialis, sartorius, gracilis, semimembranosus, semitendinosus, gastrocnemius caput mediale'],
    ['Außenzügler bei Genu varum?', 'vastus lateralis, TFL/Tractus iliotibialis, biceps caput longum, gastrocnemius caput laterale, plantaris, glut. maximus'],
    ['Physiologischer Kniegelenk-Außenwinkel?', 'ca. 170–175°'],
    ['Risiko beim Genu recurvatum?', 'Überlastung des dorsalen Kapsel-Band-Apparats und der Kreuzbänder']
  ],
  quiz: [
    { q: 'Welcher Muskel gehört zu den Außenzüglern?', o: ['M. sartorius', 'M. gracilis', 'M. vastus lateralis', 'M. semitendinosus'], a: 2 },
    { q: 'Welche passive Struktur ist beim Genu valgum besonders belastet?', o: ['Lig. collaterale fibulare', 'Lig. collaterale tibiale', 'Lig. popliteum arcuatum', 'Meniscus medialis'], a: 1 }
  ],
  sources: 'Heft Anatomie-Bewegungssystem 2: Muskeln und Stabilisation des Kniegelenks.'
});

PHYSIO.extend('ana-ue-fuss-gelenke', {
  body: `
## Aus deinem Unterricht: Verbindungen Tibia–Fibula und Gelenke des Fußes
- **Art. tibiofibularis**: P. f. Facies articularis fibularis tibiae, P. m. Facies articularis capitis fibulae; Kapsel eng, straff, dick (KKG); kurze Bänder; **Amphiarthrose** – kleine Wackelbewegungen, v. a. bei Dorsalextension im OSG
- **Membrana interossea cruris**: flächige, mehrschichtige, parallelfaserige BG-Platte zwischen den Schäften, beteiligt an der Kraftübertragung
- **Syndesmosis tibiofibularis**: distale bandhafte Verbindung (**Lig. tibiofibulare anterius + posterius**) → bildet die **Malleolengabel** · Fraktur Weber B → Syndesmosenanriss, Weber C → Syndesmosenriss

**Überblick Fußgelenke**: Rückfuß = Art. talocruralis (OSG) + Art. talotarsalis (USG = Art. talocalcaneonavicularis + Art. subtalaris) · Pro-/Supination: Chopart-Linie (Art. talonavicularis + calcaneocuboidea), Lisfranc-Linie (Artt. tarsometatarsales), Art. cuneonavicularis, Artt. intercuneiformes, Art. cuneocuboidea · Zehen: MTP, IP (Großzehe), PIP, DIP

### OSG (Art. talocruralis)
- **A**: proximal Malleolengabel – Facies articularis inferior tibiae (sagittal konkav, frontal konvexer First = Führung) + Facies articulares malleoli medialis/lateralis (Führung des Scharniergelenks); distal **Trochlea tali** – sagittal konvex, frontal konkave Rinne, transversal **vorn breiter** als hinten → **DE stabiler**, **PF instabiler** (Umknicken meist in PF)
- **B**: Kapsel dünn, weit, schlaff; KKG, vorn am Collum tali; vorderer und hinterer Recessus; Kapselspanner
- **C**: Syndesmosenbänder; **Lig. collaterale mediale = Lig. deltoideum** (4 Teile vom Malleolus medialis: Pars tibionavicularis, tibiotalaris anterior, tibiocalcanea, tibiotalaris posterior); **Lig. collaterale laterale**: Lig. talofibulare anterius, talofibulare posterius, calcaneofibulare → Verstärkung, Führung von DE/PF, Hemmung seitlicher Bewegungen
- **D**: Scharniergelenk, Achse frontotransversal durch beide Malleolen – lateral distaler und weiter dorsal; **PF/DE 50–60 / 0 / 20–30**

### USG (Art. talotarsalis)
- **Art. talocalcaneonavicularis** (vorn/medial): P. f. Caput tali (bikonvex), P. m. osteofibröse Pfanne aus Os naviculare, Calcaneus mit Sustentaculum tali und **Lig. calcaneonaviculare plantare (Pfannenband)**
- **Art. subtalaris** (hinten/lateral): Unterseite Talus (frontal konkav) – Oberseite Calcaneus
- Kapsel „Mittelding“; beide Gelenkhöhlen durch das **Lig. talocalcaneum interosseum** (intraartikulär, dick, verdreht – verhindert Abrutschen des Talus nach medial) getrennt; ohne Sicherung kippt der Talus nach medial, rutscht nach vorn-medial, der Tuber calcanei weicht nach lateral → **Pes valgus**
- Bänder: medial Pars tibionavicularis/tibiocalcanea und Lig. talocalcaneum mediale → **hemmen Eversion**; lateral Lig. calcaneofibulare und talocalcaneum laterale → **hemmen Inversion**; Lig. bifurcatum
- **D**: Drehgelenk mit schräger Achse: **Inversion 30–40°**, **Eversion 20°**

### Chopart, Lisfranc und Amphiarthrosen
- **Pro-/Supination**: P. f. Calcaneus, P. m. die angeschlossenen Fußwurzel- und Mittelfußknochen; Achse frontosagittal (Bewegung in der Frontalebene, etwa durch den 2. Zeh). **Supination** = Innenrand gehoben (geschlossene Kette: Kleinzehenballen wird heruntergedrückt), **Pronation** = Innenrand gesenkt
- **Chopart (Art. tarsi transversa)**, S-förmige Linie: medial Art. talonavicularis (Caput tali bikonvex – Naviculare bikonkav), lateral Art. calcaneocuboidea (Calcaneus konkav, Cuboid konvex; Kapsel eng, straff, dick → Stabilität)
- **Lisfranc (Artt. tarsometatarsales)**: Cuneiformia + Cuboid (plan) – Basen MT I–V (I–III mit Cuneiformia, IV–V mit Cuboid); Kapseln eng/straff → **Amphiarthrosen**, deren Summe die größere Bewegung ergibt
- Bänder: Lig. calcaneonaviculare plantare, Lig. bifurcatum (Calcaneus → Naviculare und Cuboid), **Lig. plantare longum** (oberflächlich Tuber calcanei → Basen MT II–IV, tief → Cuboid), Lig. metatarsale transversum profundum, **Plantaraponeurose** (flächige Sehnenplatte von der Ferse zu den Zehen)

### Zehengelenke
- **MTP I–V**: Caput MT bikonvex – Basis Phalanx proximalis bikonkav (Köpfe deutlich größer → Mobilität); plantare Faserknorpelplatte; Kapsel dünn, weit, schlaff mit dorsalem und plantarem Recessus; Kollateralbänder limitieren Abd/Add, führen Ext/Flex; **Art. ellipsoidea**: Ext/Flex **90 / 0 / 40**, Abd/Add (Bezug 2. Zeh)
- **IP/PIP/DIP**: Caput (SE konvex, FE konkave Rinne) – Basis (SE konkav, FE konvexer First); Scharniergelenke, Abd/Add komplett gehemmt
`,
  cards: [
    ['Welche Bänder bilden die Syndesmosis tibiofibularis?', 'Lig. tibiofibulare anterius und posterius'],
    ['Weber B vs. Weber C?', 'B: Syndesmosenanriss · C: Syndesmosenriss'],
    ['Teile des Lig. deltoideum?', 'Pars tibionavicularis, tibiotalaris anterior, tibiocalcanea, tibiotalaris posterior'],
    ['Teile des lateralen Kollateralbands am OSG?', 'Lig. talofibulare anterius, talofibulare posterius, calcaneofibulare'],
    ['Bewegungsausmaß OSG?', 'PF/DE 50–60/0/20–30'],
    ['Verlauf der OSG-Achse?', 'durch beide Malleolen, lateral distaler und dorsaler'],
    ['Welche Teilgelenke hat das USG?', 'Art. talocalcaneonavicularis (vorn) und Art. subtalaris (hinten)'],
    ['Funktion des Lig. talocalcaneum interosseum?', 'trennt die USG-Kammern, verhindert Abrutschen des Talus nach medial'],
    ['Bewegungsausmaß USG?', 'Inversion 30–40°, Eversion 20°'],
    ['Teilgelenke der Chopart-Linie?', 'Art. talonavicularis und Art. calcaneocuboidea'],
    ['Lig. plantare longum: Verlauf?', 'Tuber calcanei → oberflächlich Basen MT II–IV, tief Os cuboideum'],
    ['MTP-Gelenke: Typ und Bewegungsausmaß?', 'Eigelenke, Ext/Flex 90/0/40, Abd/Add'],
    ['Supination – Definition am Fuß?', 'Anheben des Fußinnenrands (Pronation = Senken)']
  ],
  quiz: [
    { q: 'Welches Band ist beim typischen Supinationstrauma am häufigsten verletzt?', o: ['Lig. deltoideum', 'Lig. talofibulare anterius', 'Lig. plantare longum', 'Lig. bifurcatum'], a: 1 },
    { q: 'Welche Gelenke gehören zur Lisfranc-Linie?', o: ['talonaviculare + calcaneocuboidea', 'tarsometatarsales', 'metatarsophalangeae', 'intercuneiformes'], a: 1 },
    { q: 'Was hemmt die Eversion?', o: ['Lig. calcaneofibulare', 'Pars tibiocalcanea des Lig. deltoideum', 'Lig. talofibulare anterius', 'Lig. tibiofibulare anterius'], a: 1 }
  ],
  oral: [
    { q: 'Erläutern Sie den funktionellen Aufbau des oberen und unteren Sprunggelenks!', a: 'OSG A: Malleolengabel + Trochlea (vorn breiter → DE stabil), B: Kapsel dünn/weit, C: Syndesmose, Lig. deltoideum (4 Teile), laterale Bänder (3), D: Scharnier, Achse durch Malleolen, PF/DE 50/0/30 · USG A: talocalcaneonavicular (Pfannenband) + subtalar, Lig. talocalcaneum interosseum, Bänder mit Hemmung Inv/Ev, D: schräge Achse, Inv 30–40°/Ev 20° · Klinik: Supinationstrauma, Weber-Frakturen.' }
  ],
  sources: 'Heft Anatomie-Bewegungssystem 2: Tibia–Fibula, Gelenke des Fußes und der Zehen.'
});

PHYSIO.extend('ana-ue-fussgewoelbe', {
  body: `
## Aus deinem Unterricht: Gewölbekonstruktion des Fußes
Das Gewölbe entsteht durch **Inversion im USG** und gleichzeitige **Pronation in Chopart/Lisfranc** (Verwringung). Funktion: das Körpergewicht kompensieren (Druck- in Zugkräfte umwandeln) und sich unebenen Flächen anpassen.
- **3 Stützpfeiler**: Caput ossis metatarsi I, **Tuber calcanei**, Caput ossis metatarsi V – Aufteilung der Gewichtskraft: Tuber **1/2**, Caput I **1/3**, Caput V **1/6**
- **3 Hauptbögen**: Tuber calcanei – Caput MT I = **mediales Längsgewölbe** · Tuber – Caput MT V = **laterales Längsgewölbe** · Caput MT I – V = **Quergewölbe**

| | **Mediales Längsgewölbe** | **Laterales Längsgewölbe** |
|---|---|---|
| Knochen | Calcaneus, Talus, Naviculare, Cuneiforme mediale, MT I | Calcaneus, Cuboid, MT V |
| Verbindungen | 4: Art. subtalaris, talocalcaneonavicularis, cuneonavicularis, tarsometatarsalis I | 2: Art. calcaneocuboidea (Chopart), lat. Lisfranc |
| Bewertung | **höchstes**, sehr bewegliches Gewölbe → braucht starke Sicherung | deutlich flacher, mit Weichteilen aufgefüllt, weniger beweglich |
| passive Sicherung | Lig. plantare longum (oberflächlich), **Lig. calcaneonaviculare plantare**, Plantaraponeurose, kurze Bänder | Lig. plantare longum (tiefe Fasern Tuber–Cuboid), Plantaraponeurose, kurze Bänder |
| aktive Sicherung | **flexor hallucis longus** (hebt das Sustentaculum), **tibialis posterior** (zieht das Naviculare nach hinten, Taluskopf nach oben, entlastet das Pfannenband), **fibularis longus** (Basis MT I nach oben), flexor digitorum longus, **abductor hallucis** (vom hintersten zum vordersten Pfeiler = effektivster Muskel) | **fibularis brevis** (Tuberositas MT V nach hinten oben), **fibularis longus** (Calcaneus/Cuboid nach oben), **abductor digiti minimi** (effektivster Muskel) |

**Quergewölbe**
- **I – Köpfe der Ossa metatarsi**: Stützpfeiler Caput I und V, keine gelenkigen Verbindungen, 4 Hohlräume, nicht hoch, mit Weichteilen aufgefüllt, sehr flexibel/instabil · passiv **Lig. metatarsale transversum profundum**, aktiv **adductor hallucis, Caput transversum** (spannt das Band)
- **II – Ossa cuneiformia + Cuboid**: Stützpfeiler Cuneiforme mediale und Cuboid; Artt. intercuneiformes, cuneocuboidea · passiv **Keilform der Cuneiformia** (knöcherne Sicherung), kurze Bänder · aktiv fibularis longus
- **III – Naviculare + Cuboid**: frei hängendes Gewölbe · aktiv **tibialis posterior**
`,
  cards: [
    ['Wie entsteht die Gewölbekonstruktion des Fußes?', 'Verwringung: Inversion im USG + Pronation in Chopart/Lisfranc'],
    ['Die drei Stützpfeiler des Fußes?', 'Tuber calcanei, Caput MT I, Caput MT V'],
    ['Lastverteilung auf die Stützpfeiler?', 'Tuber 1/2, Caput I 1/3, Caput V 1/6'],
    ['Effektivster Muskel für das mediale Längsgewölbe?', 'M. abductor hallucis (vom Tuber bis zum Caput MT I)'],
    ['Wie sichert der M. tibialis posterior das Gewölbe?', 'zieht das Naviculare nach hinten, drückt den Taluskopf nach oben, entlastet das Pfannenband'],
    ['Aktive Sicherung des lateralen Längsgewölbes?', 'fibularis brevis, fibularis longus, abductor digiti minimi'],
    ['Passive Sicherung des vorderen Quergewölbes?', 'Lig. metatarsale transversum profundum (aktiv: adductor hallucis caput transversum)'],
    ['Wodurch wird das Quergewölbe auf Höhe der Cuneiformia knöchern gesichert?', 'durch die Keilform der Ossa cuneiformia']
  ],
  quiz: [
    { q: 'Welches Gewölbe ist das höchste?', o: ['laterales Längsgewölbe', 'mediales Längsgewölbe', 'vorderes Quergewölbe', 'hinteres Quergewölbe'], a: 1 },
    { q: 'Welcher Muskel sichert aktiv das vordere Quergewölbe?', o: ['M. abductor hallucis', 'M. adductor hallucis (Caput transversum)', 'M. fibularis brevis', 'M. soleus'], a: 1 },
    { q: 'Welcher Stützpfeiler trägt den größten Anteil?', o: ['Caput MT I', 'Caput MT V', 'Tuber calcanei', 'alle gleich'], a: 2 }
  ],
  oral: [
    { q: 'Erläutern Sie Aufbau und Sicherung der Fußgewölbe!', a: 'Verwringung (USG-Inversion + Chopart/Lisfranc-Pronation) · 3 Pfeiler mit Lastverteilung · mediales Längsgewölbe (Knochen, 4 Gelenke, höchstes/beweglichstes, passiv: Pfannenband, Lig. plantare longum, Plantaraponeurose; aktiv: abductor hallucis, tibialis posterior, FHL, fibularis longus, FDL) · laterales (Knochen, flach, fibulares brevis/longus, abductor digiti minimi) · Quergewölbe I–III mit Sicherung · Klinik: Senk-/Spreizfuß.' }
  ],
  sources: 'Heft Anatomie-Bewegungssystem 2: Fußgewölbe.'
});

PHYSIO.extend('ana-ue-muskeln-us-fuss', {
  body: `
## Aus deinem Unterricht: Muskelschema OSG/USG und Zehen
**Quadrantenschema** (Achsenkreuz aus OSG- und USG-Achse):
| Quadrant | Funktion | Muskeln |
|---|---|---|
| I | DE + Inversion/Supination | tibialis anterior, extensor hallucis longus |
| II | DE + Eversion/Pronation | extensor digitorum longus |
| III | PF + Eversion/Pronation | fibularis longus, fibularis brevis |
| IV | PF + Inversion/Supination | triceps surae, tibialis posterior, flexor hallucis longus, flexor digitorum longus |

| Gelenk | Bewegung | Muskeln |
|---|---|---|
| OSG | **DE** | tibialis anterior, extensor digitorum longus, extensor hallucis longus |
| OSG | **PF** | triceps surae (gastrocnemius, plantaris, soleus), tibialis posterior, flexor digitorum longus, flexor hallucis longus, fibularis longus + brevis |
| USG | **Inversion** | triceps surae, tibialis posterior, flexor digitorum longus, flexor hallucis longus, tibialis anterior, extensor hallucis longus |
| USG | **Eversion** | fibularis longus + brevis, extensor digitorum longus |
| Chopart/Lisfranc | **Supination** | tibialis posterior, flexor digitorum longus, flexor hallucis longus, tibialis anterior, extensor hallucis longus |
| Chopart/Lisfranc | **Pronation** | fibularis longus + brevis, extensor digitorum longus |

**Zehen 3/4**: MTP-Flexion lumbricales, interossei, flexor digitorum brevis + longus, (quadratus plantae) · MTP-Extension extensor digitorum brevis + longus · Abd interossei dorsales, Add interossei plantares · PIP-Flexion flexor digitorum brevis + longus · PIP/DIP-Extension extensor digitorum longus (+ brevis), lumbricales, interossei · DIP-Flexion flexor digitorum longus
- Lange Muskeln liegen in der Regel oberflächlicher als kurze
- Klinik: Druck auf den **N. fibularis profundus/communis** am Fibulaköpfchen (z. B. lange Seitenlage) → Ausfall der Fußheber → **Fallfuß/Steppergang**
`,
  cards: [
    ['Quadrant I im Fußmuskelschema (DE + Supination)?', 'M. tibialis anterior, M. extensor hallucis longus'],
    ['Quadrant III (PF + Pronation)?', 'M. fibularis longus und brevis'],
    ['Welche Muskeln sind Evertoren?', 'fibularis longus + brevis, extensor digitorum longus'],
    ['Welche Muskeln sind Dorsalextensoren im OSG?', 'tibialis anterior, extensor digitorum longus, extensor hallucis longus'],
    ['Folge einer Läsion des N. fibularis profundus?', 'Fußheberschwäche → Fallfuß, Steppergang'],
    ['Wer abduziert und wer adduziert die Zehen?', 'Abd: interossei dorsales · Add: interossei plantares (Bezug 2. Zeh)']
  ],
  quiz: [
    { q: 'Welcher Muskel ist DE und Supinator?', o: ['M. extensor digitorum longus', 'M. tibialis anterior', 'M. fibularis brevis', 'M. tibialis posterior'], a: 1 },
    { q: 'Welcher Muskel gehört zu Quadrant IV?', o: ['M. tibialis posterior', 'M. fibularis longus', 'M. extensor hallucis longus', 'M. extensor digitorum longus'], a: 0 }
  ],
  sources: 'Heft Anatomie-Bewegungssystem 2: Muskulatur des Fußes und der Zehen.'
});
