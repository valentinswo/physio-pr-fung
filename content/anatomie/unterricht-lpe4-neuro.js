/* Anatomie LPE 4 - Ergaenzungen aus dem Heft "Neuroanatomie" (inkl. Selbststudium-Pruefungsfragen) */

PHYSIO.extend('ana-ns-gliederung', {
  body: `
## Aus deinem Unterricht: Funktionen und Gliederung
- **Grundfunktionen**: Reizaufnahme, -weiterleitung, -verarbeitung, -antwort · **höhere Funktionen**: Motorik, Denken, Emotionen, Gedächtnis
- **topografisch**: **ZNS** (Gehirn + RM; in Liquor eingebettet = Polsterung; knöchern geschützt; Verarbeitung) · **PNS** (12 Hirnnerven-, 31 Spinalnervenpaare; Leitung; verletzungsgefährdet)
- **funktionell**: **somatisch** (willkürliche Skelettmuskulatur, bewusste Wahrnehmung) · **vegetativ/autonom** (Parasympathikus = „Ruhenerv“: Regeneration, Aufbau von Kraftreserven · Sympathikus: Leistungssteigerung, Stress, Abbau von Energiereserven, Blutdruck ↑)

### Somatisches NS – Schema
Rezeptor → **somatosensible (afferente)** Faser → ZNS → **somatomotorische (efferente)** Faser → Effektor quergestreifte Skelettmuskulatur
- **Exterozeptoren** (oberflächlich): Nozi-, Mechano- (Druck, Zug, Berührung), Thermorezeptoren
- **Propriozeptoren** (tief): **Muskelspindel** (Längenänderung), **Golgi-Sehnenorgan** (Spannung/Tonus), Mechanorezeptoren in Kapsel (Membrana fibrosa) und Bändern (Gelenkstellung)

### Vegetatives NS – Schema
Rezeptoren der Organe (**Chemo**- – Blutgase, **Presso**- – Blutdruck, Mechanorezeptoren) → **viszerosensible** Faser → ZNS → **viszeromotorische** Faser (Sympathikus/Parasympathikus, **immer 2 Neurone**) → Effektor glatte Muskulatur, Herzmuskel, Drüsen

## Neuron und Synapse
- **Perikaryon** mit Kern, Mitochondrien, **Nissl-Schollen (raues ER)**, Neurofilamente/-fibrillen (Stütze, Transport), Vesikel mit Transmittern
- **Dendriten**: viele, kurz, baumartig → **afferent** · **Neurit/Axon**: 1 pro Neuron, lang → **efferent**
- **Neuronentypen**: multipolar (viele Dendriten, 1 Neurit – Motoneuron) · bipolar (1 Dendrit, 1 Neurit – Retina) · **pseudounipolar** (Dendrit und Neurit an einem Pol; **1. sensibles Neuron im Spinalganglion** – die Erregung läuft am Perikaryon vorbei, das geschützt nahe dem ZNS liegt) · unipolar (nur Neurit)
- **chemische Synapse**: langsamer, **nur eine Richtung** (Vesikel – präsynaptische Membran – synaptischer Spalt – postsynaptische Membran mit Rezeptoren); erregend (EPSP) oder hemmend (IPSP) · **elektrische Synapse** (Nexus/gap junction): schneller, **beide Richtungen**

## Neuroglia
- **PNS**: **Schwann-Zellen** (Myelin) · **ZNS**: **Oligodendrozyten** (Myelin, Isolation) · **Astrozyten** (Ernährung, **Blut-Hirn-Schranke**, Stütze, Narbenbildung) · **Mikroglia** (klein, mobil, Immunabwehr) · **Ependym** (kleidet Ventrikel und Zentralkanal aus, Liquorproduktion, Stoffaustausch)

## Graue und weiße Substanz
- **Substantia grisea**: Perikaryen → **Informationsverarbeitung**; im PNS als **Ganglion** (Ansammlung von Perikaryen: Spinal-, Grenzstrang-, prävertebrale Ganglien)
- **Substantia alba**: myelinisierte Fortsätze → **Informationsleitung**; Nervenfaser = Axon + Glia/Myelinscheide

## Die 7 Faserqualitäten
| Qualität | Vorkommen | Beispiel |
|---|---|---|
| allgemein somatosensibel | Spinal- + Hirnnerven | Extero-, Propriozeptoren |
| speziell somatosensibel | nur Hirnnerven | Retina, Cochlea, Vestibularorgan |
| somatomotorisch | Spinal- + Hirnnerven | Skelettmuskulatur |
| allgemein viszerosensibel | Spinal- + Hirnnerven | innere Organe, Chemorezeptoren |
| speziell viszerosensibel | nur Hirnnerven | Riechschleimhaut, Geschmack |
| allgemein viszeromotorisch | Spinal- + Hirnnerven | glatte Muskulatur, Herz, Drüsen |
| speziell viszeromotorisch | nur Hirnnerven | Kiemenbogenmuskulatur: mimische, Kau-, Schlund-, Kehlkopfmuskeln, Trapezius/SCM |
`,
  cards: [
    ['Grundfunktionen des Nervensystems?', 'Reizaufnahme, -weiterleitung, -verarbeitung, -antwort'],
    ['Exterozeptoren vs. Propriozeptoren – Beispiele?', 'Extero: Nozi-, Mechano-, Thermorezeptoren der Haut · Proprio: Muskelspindel, Golgi-Sehnenorgan, Kapsel-/Bandrezeptoren'],
    ['Was misst die Muskelspindel, was das Golgi-Sehnenorgan?', 'Muskelspindel: Länge/Längenänderung · Golgi-Sehnenorgan: Spannung/Tonus'],
    ['Effektoren des vegetativen NS?', 'glatte Muskulatur, Herzmuskel, Drüsen'],
    ['Wo liegt das pseudounipolare Neuron und warum ist es sinnvoll gebaut?', 'im Spinalganglion (1. sensibles Neuron); die Erregung läuft am geschützt liegenden Perikaryon vorbei'],
    ['Chemische vs. elektrische Synapse?', 'chemisch: langsamer, nur eine Richtung, Transmitter · elektrisch (gap junction): schneller, beide Richtungen'],
    ['EPSP vs. IPSP?', 'erregendes vs. hemmendes postsynaptisches Potenzial'],
    ['Gliazellen des ZNS und ihre Aufgaben?', 'Oligodendrozyten (Myelin), Astrozyten (Ernährung, Blut-Hirn-Schranke, Narbe), Mikroglia (Abwehr), Ependym (Liquor)'],
    ['Was ist ein Ganglion?', 'Ansammlung von Perikaryen im PNS (z. B. Spinalganglion, Grenzstrangganglion)'],
    ['Welche Faserqualitäten kommen nur in Hirnnerven vor?', 'speziell somatosensibel, speziell viszerosensibel, speziell viszeromotorisch'],
    ['Was ist speziell viszeromotorisch?', 'Innervation der Kiemenbogenmuskulatur: mimische, Kau-, Schlund-, Kehlkopfmuskeln, Trapezius/SCM']
  ],
  quiz: [
    { q: 'Welcher Neuronentyp bildet das 1. sensible Neuron im Spinalganglion?', o: ['multipolar', 'bipolar', 'pseudounipolar', 'unipolar'], a: 2 },
    { q: 'Welche Gliazelle bildet die Blut-Hirn-Schranke mit?', o: ['Schwann-Zelle', 'Astrozyt', 'Mikroglia', 'Ependym'], a: 1 },
    { q: 'Welche Faserqualität gibt es auch in Spinalnerven?', o: ['speziell somatosensibel', 'speziell viszerosensibel', 'allgemein viszeromotorisch', 'speziell viszeromotorisch'], a: 2 }
  ],
  sources: 'Heft Neuroanatomie: Funktion/Gliederung NS, Schemata somatisch/vegetativ, Neuron, Neuroglia, Faserqualitäten.'
});

PHYSIO.extend('ana-ns-gehirn', {
  body: `
## Aus deinem Unterricht: Neuro-Map (Frontalschnitt)
| Nr. | Struktur | Funktion |
|---|---|---|
| – | **Telencephalon** (Cortex cerebri, Fissura longitudinalis) | Emotionen, Sprachverständnis, Sprachfähigkeit, Willkürmotorik, Bewusstsein |
| – | **Diencephalon** | Verbindung, Atmung/Kreislauf/Stoffwechsel, Nahrungs-/Flüssigkeitsaufnahme, Körpertemperatur, Schlaf-Wach-Rhythmus (Hypothalamus) |
| – | **Cerebellum** | Koordination, Gleichgewicht – Ausfall: **ataktisches Syndrom**; arbeitet immer **gleichseitig** |
| 1 | **Medulla oblongata** | Atem- und Kreislaufzentrum |
| 2 | **Pons** | Umschaltstation, Atemmodulation |
| 3 | **Mesencephalon** | Steuerung der Augenbewegungen, Kontrolle unterer Hirnabschnitte |
| 4 | **Ventrikel** | Liquorsynthese (Plexus choroideus) |
| 5 | **Thalamus** | „**Tor zum Bewusstsein**“: Integration und Filter der sensiblen/sensorischen Systeme |
| 6 | **Nucleus caudatus** (Schweifkern) | Basalganglion, Motorikmodulation |
| 7 | **Nucleus lentiformis** = Putamen + Globus pallidus | Basalganglion |
| 8 | **Corpus callosum** (Balken) | Informationsaustausch zwischen den Hemisphären |
| 9 | **Capsula interna** | Durchtritt der Projektionsbahnen (Pyramidenbahn) |

**Basalganglienstörung** → Hypokinese (**Parkinson**) oder Hyperkinese (**Chorea Huntington**).
`,
  cards: [
    ['Welche Funktion hat der Thalamus?', '„Tor zum Bewusstsein“ – Integration und Filter sensibler/sensorischer Informationen'],
    ['Woraus besteht der Nucleus lentiformis?', 'Putamen + Globus pallidus'],
    ['Funktion des Corpus callosum?', 'Informationsaustausch zwischen den beiden Hemisphären'],
    ['Folgen einer Basalganglienstörung?', 'Hypokinese (Parkinson) oder Hyperkinese (Chorea Huntington)'],
    ['Folge eines Kleinhirnausfalls?', 'ataktisches Syndrom (gleichseitig)']
  ],
  oral: [
    { q: 'Neuro-Map: Benennen Sie im Frontalschnitt die Strukturen 1–9 und ihre Funktion!', a: '1 Medulla oblongata (Atmung, Kreislauf) · 2 Pons · 3 Mesencephalon (Augenbewegung) · 4 Ventrikel (Liquor) · 5 Thalamus (Tor zum Bewusstsein) · 6 Nucleus caudatus · 7 Nucleus lentiformis (Putamen + Pallidum) · 8 Corpus callosum (Hemisphärenverbindung) · 9 Capsula interna (Pyramidenbahn) · dazu Tel-, Di-, Cerebellum mit Funktionen.' }
  ],
  sources: 'Heft Neuroanatomie: Neuro-Map.'
});

PHYSIO.extend('ana-ns-rueckenmark', {
  focus: 'Prüfungsfrage aus dem Selbststudium: „Erläutern und veranschaulichen Sie den Aufbau des Rückenmarks“ – in 7–10 min mündlich, mit Tafelskizze und Wirbelmodell.',
  body: `
## Aus deinem Unterricht: Prüfungsantwort Rückenmark (7–10 min)
1. **Funktion**: Substantia grisea = **Verarbeitung** (Reflexe, einfacher und schneller als das Gehirn) · Substantia alba = **Leitung** (auf- und absteigende Bahnen)
2. **Lage**: im Wirbelkanal, umgeben von RM-Häuten und Liquor; **Beginn am Foramen magnum** (Übergang aus der Medulla oblongata), **Ende L1/L2** als **Conus medullaris**; **Filum terminale** (Glia, befestigt das RM am Sakralkanal); darunter **Cauda equina**
3. **Verdickungen**: **Intumescentia cervicalis** und **lumbosacralis** – Ursache: Versorgung der Extremitäten (mehr Neurone)
4. **Oberfläche**: ventral **Fissura mediana anterior**, **Sulcus anterolateralis** (Austritt Radix anterior) · dorsal **Sulcus medianus posterior**, **Sulcus posterolateralis** (Eintritt Radix posterior)
5. **31 Segmente**: 8 C (C1 tritt zwischen Occiput und Atlas aus), 12 Th, 5 L, 5 S, 1 Co
6. **Querschnitt**: Schmetterling aus grauer Substanz – **Cornu anterius** (motorisch), **posterius** (sensibel), **laterale** (vegetativ, Th1–L2), **Commissura grisea** mit Zentralkanal; weiße Substanz: **Funiculus anterior, lateralis, posterior**
7. (Zusatz, kein Pflichtinhalt) **Rexed-Laminae I–X**: I–VII Hinterhorn/sensibel, VIII–IX Vorderhorn/motorisch

## Verschaltung (Unterrichtsschema)
- **somatisch**: Reiz (z. B. heiße Rolle auf der Haut) → Spinalnerv → **Radix posterior mit Spinalganglion** → Hinterhorn → (Interneuron) → Vorderhorn → **Radix anterior** → Muskel
- **vegetativ (Brustorgane)**: viszeromotorisch aus dem **Seitenhorn** → **R. communicans albus** → **Grenzstrangganglion** (Umschaltung) → **R. communicans griseus** → Gefäße/Herz · Bauchorgane: Umschaltung im **prävertebralen Ganglion**
- **Head-Zonen**: viszerale und Hautafferenzen konvergieren im Hinterhorn desselben Segments → Organschmerz wird in die Haut projiziert
`,
  oral: [
    { q: 'Selbststudium-Prüfungsfrage: Erläutern und veranschaulichen Sie den Aufbau des Rückenmarks! (7–10 min, Tafel + Wirbelmodell)', a: 'Funktion grau/weiß · Lage (Foramen magnum bis L1/L2, Häute, Liquor) · Conus medullaris, Filum terminale, Cauda equina · Intumeszenzen (Extremitäten) · Fissura mediana anterior, Sulci · 31 Segmente (8/12/5/5/1), Segment ≠ Wirbel · Querschnitt: Vorder-, Hinter-, Seitenhorn, Commissura grisea, Funiculi mit Bahnen · Radices, Spinalganglion, Spinalnerv · ggf. Reflexbogen und Querschnittssymptome.' }
  ],
  sources: 'Heft Neuroanatomie: Selbststudium 22.09.2025 Rückenmark, Verschaltungsschemata.'
});

PHYSIO.topic({
  id: 'ana-ns-reflexe',
  subject: 'ana-neuro', lpe: 4, section: 'Zentrales Nervensystem',
  title: 'Reflexe: Muskeldehnungs- und Sehnenreflex',
  focus: 'Eigen- vs. Fremdreflex; phasischer und tonischer Muskeldehnungsreflex (Rezeptor, Afferenz, Efferenz, Beispiele aus der Physio) und autogene Hemmung über das Golgi-Sehnenorgan.',
  body: `
## Definitionen
- **Reflex** = immer gleich ablaufende, unwillkürliche Antwort auf einen bestimmten Reiz; Verschaltung schnell über die graue Substanz des RM
- **Eigenreflex**: Rezeptor und Effektor im **selben Organ** (Muskeldehnungsreflex, z. B. PSR) – monosynaptisch
- **Fremdreflex**: Rezeptor und Effektor **nicht** im selben Organ – polysynaptisch (Treten auf einen spitzen Stein, Griff auf die heiße Herdplatte → Fluchtreflex)

## Muskelspindel
- liegt parallel zu den Arbeitsfasern; enthält **Kernsackfasern** (phasisch, schnelle Dehnung) und **Kernkettenfasern** (tonisch, Dauerdehnung), umwunden von Ia- und II-Afferenzen
- die Spindelinformation läuft auch über den RM zum **Kleinhirn derselben Seite**

## Vergleich
| | **phasischer Muskeldehnungsreflex** | **tonischer Muskeldehnungsreflex** | **Sehnenreflex (autogene Hemmung)** |
|---|---|---|---|
| adäquater Reiz | **schnelle** Verlängerung | **langsame** Verlängerung (Schwerkraft) | Spannung im Muskel-Sehnen-Übergang |
| Rezeptor | Muskelspindel – **Kernsackfasern** | Muskelspindel – **Kernkettenfasern** | **Golgi-Sehnenorgan** |
| Afferenz | **Ia** | Ia und **II** | **Ib** |
| Verschaltung | monosynaptisch auf α-Motoneuron; **reziproke Hemmung** des Antagonisten über Interneuron | polysynaptisch, Beteiligung von Kleinhirn/Hirnstamm | **hemmendes Interneuron** (IPSP) auf das α-Motoneuron |
| Effekt | schnelle Kontraktion desselben Muskels | Haltungstonus (Antischwerkraft) | **Hemmung des eigenen Muskels** → Schutz vor Überlastung |
| Beispiele | Stufe übersehen, Umknicken am Bordstein, **Stretch in der PNF**, PSR | aufrechte Haltung | Entspannungstechniken, Dehnung nach Anspannung |

## Weg des Muskeldehnungsreflexes
Muskelspindel gedehnt → **Ia-Afferenz** → **Spinalganglion** (pseudounipolar) → Radix posterior → Hinterhorn → **α-Motoneuron im Vorderhorn** → Radix anterior → **derselbe Muskel** kontrahiert (autogen) · gleichzeitig Interneuron → Antagonist gehemmt
`,
  cards: [
    ['Definition Reflex?', 'immer gleich ablaufende unwillkürliche Antwort auf einen bestimmten Reiz'],
    ['Eigen- vs. Fremdreflex?', 'Eigenreflex: Rezeptor und Effektor im selben Organ (monosynaptisch) · Fremdreflex: verschiedene Organe (polysynaptisch, z. B. Fluchtreflex)'],
    ['Kernsack- vs. Kernkettenfasern?', 'Kernsack: schnelle Dehnung (phasisch) · Kernkette: langsame Dauerdehnung (tonisch)'],
    ['Phasischer Muskeldehnungsreflex: Reiz, Rezeptor, Afferenz?', 'schnelle Verlängerung · Kernsackfasern der Muskelspindel · Ia'],
    ['Tonischer Muskeldehnungsreflex: Reiz und Afferenzen?', 'langsame Verlängerung (Schwerkraft) · Ia und II, Kleinhirn/Hirnstamm beteiligt'],
    ['Was ist reziproke Hemmung?', 'beim Dehnungsreflex wird der Antagonist über ein hemmendes Interneuron gehemmt'],
    ['Sehnenreflex/autogene Hemmung: Rezeptor, Afferenz, Wirkung?', 'Golgi-Sehnenorgan, Ib-Afferenz, hemmendes Interneuron → Hemmung des eigenen Muskels (Überlastungsschutz)'],
    ['Physio-Beispiele für den phasischen Dehnungsreflex?', 'Stufe übersehen, Umknicken am Bordstein, Stretch-Reiz in der PNF'],
    ['Mit welcher Seite arbeitet das Kleinhirn?', 'immer mit der gleichen (ipsilateralen) Körperseite']
  ],
  quiz: [
    { q: 'Welcher Rezeptor löst die autogene Hemmung aus?', o: ['Kernsackfaser', 'Kernkettenfaser', 'Golgi-Sehnenorgan', 'Meissner-Körperchen'], a: 2 },
    { q: 'Welche Afferenz gehört zum Golgi-Sehnenorgan?', o: ['Ia', 'Ib', 'II', 'Aδ'], a: 1 },
    { q: 'Was ist ein Fremdreflex?', o: ['Patellarsehnenreflex', 'Achillessehnenreflex', 'Wegziehen von der heißen Herdplatte', 'Bizepssehnenreflex'], a: 2 },
    { q: 'Welcher Reiz löst den tonischen Dehnungsreflex aus?', o: ['schnelle Dehnung', 'langsame Dehnung durch die Schwerkraft', 'Sehnenspannung', 'Schmerz'], a: 1 }
  ],
  oral: [
    { q: 'Erläutern Sie den Muskeldehnungsreflex und die autogene Hemmung mit Bedeutung für die Physiotherapie!', a: 'Definition Reflex, Eigen/Fremd · Muskelspindel (Kernsack/Kernkette) → Ia → Spinalganglion → α-Motoneuron → gleicher Muskel, reziproke Hemmung · phasisch vs. tonisch · Golgi-Sehnenorgan → Ib → hemmendes Interneuron → Schutz · Physio: Stretch (PNF), Reflexprüfung, Entspannungstechniken (Anspannen-Entspannen), Gleichgewichtsreaktionen.' }
  ],
  sources: 'Heft Neuroanatomie: Reflexe, Muskeldehnungsreflex, Sehnenreflex.'
});

PHYSIO.extend('ana-ns-bahnen', {
  body: `
## Aus deinem Unterricht: Bahnen im Detail
**Aufsteigend (sensibel)**
- **Hinterstrangbahn** (Fasciculus gracilis/cuneatus, **Lemniscus-System**): **epikritische Sensibilität** = Tiefensensibilität (Muskelspindel – Länge, Golgi-Sehnenorgan – Tonus, Kapsel-/Bandrezeptoren – Stellung) und feine Berührung; **3 Neurone** vom Rezeptor bis zum Cortex; Kreuzung erst in der Medulla oblongata
- **Tractus spinothalamicus** (**Vorderseitenstrangbahn**): **protopathische Sensibilität** = Schmerz, Temperatur, grobe Berührung, auch Eingeweidesensibilität; Kreuzung bereits auf Segmenthöhe
  - **Beispiel**: rechte RM-Hälfte zerstört → **rechts** Tiefensensibilität gestört, **links** Schmerz-/Temperaturempfinden gestört (Brown-Séquard)
- **Tractus spinocerebellaris anterior/posterior** (Kleinhirnseitenstrangbahnen): unbewusste Propriozeption zum Kleinhirn, **immer gleichseitig**

**Absteigend (motorisch)**
- **Pyramidenbahn** (Tractus corticospinalis lateralis/anterior): Perikaryen im **Cortex**, v. a. **distale Extremitätenmuskeln, Feinmotorik**
- **Tractus corticonuclearis (corticobulbaris)**: zu den motorischen **Hirnnervenkernen** – Kopf, Gesicht, Hals
- **Extrapyramidale Bahnen**: Perikaryen im **Hirnstamm**, v. a. **proximale Extremitäten und Rumpf/Hals**, Automatismen, erhalten Informationen von Kleinhirn und Cortex
  - **Tractus rubrospinalis**: unterstützt die Pyramidenbahn, **erregt Flexoren, hemmt Extensoren**
  - **Tractus vestibulospinalis** (aus den Nuclei vestibulares): **erregt Extensoren, hemmt Flexoren** (Antischwerkraft, Gleichgewicht)
  - **Tractus reticulospinalis**: gekreuzt und ungekreuzt; gekreuzte Streck-Beuge-Muster (Lokomotionszentrum auf Pons-Höhe); Formatio reticularis enthält Atem- und Kreislaufzentrum
`,
  cards: [
    ['Epikritische vs. protopathische Sensibilität – Bahn?', 'epikritisch (Tiefensensibilität, feine Berührung): Hinterstrang · protopathisch (Schmerz, Temperatur, grobe Berührung): Tractus spinothalamicus'],
    ['Wie viele Neurone hat die Hinterstrangbahn bis zum Cortex?', '3'],
    ['Rechte RM-Hälfte zerstört – welche Ausfälle?', 'rechts Tiefensensibilität (+ Motorik), links Schmerz/Temperatur'],
    ['Kleinhirnseitenstrangbahnen – Besonderheit?', 'unbewusste Propriozeption zum Kleinhirn, immer gleichseitig'],
    ['Pyramidenbahn vs. extrapyramidale Bahnen – Zielmuskeln?', 'Pyramidenbahn: distal, Feinmotorik (Perikaryen im Cortex) · extrapyramidal: proximal, Rumpf/Hals, Automatismen (Perikaryen im Hirnstamm)'],
    ['Wirkung von Tractus rubrospinalis und vestibulospinalis?', 'rubrospinalis erregt Flexoren · vestibulospinalis erregt Extensoren'],
    ['Wohin zieht der Tractus corticonuclearis?', 'zu den motorischen Hirnnervenkernen (Kopf, Gesicht, Hals)']
  ],
  quiz: [
    { q: 'Welche Bahn leitet Schmerz und Temperatur?', o: ['Hinterstrangbahn', 'Tractus spinothalamicus', 'Tractus spinocerebellaris', 'Pyramidenbahn'], a: 1 },
    { q: 'Welche Bahn erregt vor allem die Extensoren?', o: ['Tractus rubrospinalis', 'Tractus vestibulospinalis', 'Tractus corticonuclearis', 'Tractus spinothalamicus'], a: 1 },
    { q: 'Wo liegen die Perikaryen der extrapyramidalen Bahnen?', o: ['Cortex', 'Hirnstamm', 'Spinalganglion', 'Kleinhirnrinde'], a: 1 }
  ],
  sources: 'Heft Neuroanatomie: Bahnsysteme, Beispiel Halbseitenläsion.'
});

PHYSIO.extend('ana-ns-hirnnerven', {
  body: `
## Aus deinem Unterricht: Kerngebiet und Austritt
| Nerv | Kerngebiet | Austritt | Merkpunkte |
|---|---|---|---|
| **III** Oculomotorius | Mesencephalon | Fissura orbitalis superior | 4 äußere Augenmuskeln + M. levator palpebrae; parasympathisch M. ciliaris, M. sphincter pupillae |
| **V1** Ophthalmicus | (V: Mesencephalon, Pons, Medulla, RM) | Fissura orbitalis superior (Hautast: Foramen supraorbitale) | Stirn, Auge, Nase |
| **V2** Maxillaris | | Foramen rotundum (Foramen infraorbitale) | Wange, Oberkiefer |
| **V3** Mandibularis | | Foramen ovale (Foramen mentale) | Kinn, Unterkiefer, vordere 2/3 der Zunge taktil, **Kaumuskulatur** |
| **VII** Facialis | Pons | Porus acusticus internus → Foramen stylomastoideum | mimische Muskulatur, Geschmack vordere 2/3, Tränen-, Unterzungen-, Unterkieferdrüse |
| **IX** Glossopharyngeus | Medulla oblongata | Foramen jugulare | Ohrspeicheldrüse, Schlundmuskeln, hinteres 1/3 der Zunge (taktil + Geschmack), Mittelohr, **Sinus caroticus** (Blutdruck), **Glomus caroticum** (pO₂/pCO₂/pH) |
| **X** Vagus | Medulla oblongata | Foramen jugulare | Organe bis zur linken Kolonflexur, Kehlkopf-/Schlundmuskulatur, Ohrmuschel/Gehörgang sensibel, Geschmack Epiglottis, Dehnungsrezeptoren Lunge/Herz/Aortenbogen |
| **XI** Accessorius | Medulla/Halsmark | tritt durch das Foramen magnum ein, Austritt Foramen jugulare | Trapezius, SCM |
| **XII** Hypoglossus | Medulla oblongata | Canalis nervi hypoglossi | Zungenmuskulatur |
`,
  cards: [
    ['Austrittsstellen V1, V2, V3?', 'V1 Fissura orbitalis superior · V2 Foramen rotundum · V3 Foramen ovale'],
    ['Welche Nerven verlassen den Schädel durch das Foramen jugulare?', 'IX, X, XI'],
    ['Verlauf des N. facialis durch den Schädel?', 'Porus acusticus internus → Foramen stylomastoideum'],
    ['Welcher Hirnnerv versorgt Sinus und Glomus caroticum?', 'N. glossopharyngeus (IX)'],
    ['Bis wohin reicht die Organversorgung des N. vagus?', 'bis zur linken Kolonflexur (Cannon-Böhm-Punkt)'],
    ['Besonderheit im Verlauf des N. accessorius?', 'tritt durch das Foramen magnum in den Schädel ein und verlässt ihn durch das Foramen jugulare']
  ],
  sources: 'Heft Neuroanatomie: Hirnnerventabelle mit Kerngebiet und Austritt.'
});

PHYSIO.extend('ana-ns-spinalnerven', {
  focus: 'Prüfungsschwerpunkte mündliche Prüfung (Moodle): „Zeichnen und erläutern Sie den Aufbau des Plexus brachialis / lumbalis / sacralis einschließlich der motorischen Innervation“.',
  body: `
## Aus deinem Unterricht: Plexus zeichnen
- **Plexus** = Nervengeflecht aus den **Rr. ventrales** der Spinalnerven; Spinalnerv C5 tritt zwischen Wirbel C4 und C5 aus (C-Nerven **oberhalb** ihres Wirbels, ab Th1 unterhalb)

### Plexus brachialis (C5–Th1) – Prüfungsformat
Segment-Zylinder → **Trunci** → **Fasciculi** → Nerven
- **Pars supraclavicularis**: **N. dorsalis scapulae** (Rhomboidei, Levator scapulae) · **N. suprascapularis** (Supra-/Infraspinatus) · N. subclavius · **N. thoracicus longus** (Serratus anterior)
- Truncus **superior C5–C6**, **medius C7**, **inferior C8–Th1**
- **Fasciculus lateralis**: **N. musculocutaneus** (Coracobrachialis, Biceps, Brachialis), laterale Medianuswurzel, Nn. pectorales
- **Fasciculus posterior**: **N. axillaris** (Deltoideus, Teres minor), **N. radialis**, Nn. subscapulares, **N. thoracodorsalis** (Latissimus, Teres major)
- **Fasciculus medialis**: **N. ulnaris**, mediale Medianuswurzel
- **Skalenuslücke**: Scaleni (HWS-Lateralflexion, Rippenheber) verspannt → **Skalenus-anterior-Syndrom** (Kompression von Plexus und A. subclavia)

### Läsionen – Merksatz „**Schwören Medianus, Krallen Ulnaris, Radialis fallen**“
- **N. medianus → Schwurhand**: Flexion Finger 1–3 fällt aus (FPL, FDS, FDP-Anteil 2–3), außerdem FCR, Palmaris longus, Pronatoren, Lumbricales 1–2, Thenar
- **N. ulnaris → Krallenhand**: MCP-Flexion fällt aus (Interossei, Lumbricales 3–4), FCU, FDP 4–5, Hypothenar, Adductor pollicis, FPB caput profundum
- **N. radialis → Fallhand**: alle Extensoren (Triceps, Brachioradialis, ECRL/ECRB, ED, ECU, EPL/EPB, APL, Supinator) → **kein kraftvoller Faustschluss**, weil die Handgelenksextension fehlt, die die **aktive Insuffizienz der Fingerflexoren** verhindert

### Plexus lumbalis (Th12–L4) – Merksatz „**In Indien gibt es kein frisches Obst**“
**I**liohypogastricus (Th12–L1) · **I**lioinguinalis (L1) · **G**enitofemoralis (L1–L2, M. cremaster) · (es) · **K**utaneus femoris lateralis (rein sensibel) · **F**emoralis (L2–L4: Iliopsoas, Quadriceps, Sartorius, Pectineus) · **O**bturatorius (L2–L4: Adduktoren)

### Plexus sacralis (L4–S3)
- **N. gluteus superior** (TFL, Gluteus medius/minimus) · **N. gluteus inferior** (Gluteus maximus) · Äste zu Gemelli, Obturatorius internus, Quadratus femoris
- **N. ischiadicus**: gemeinsame Hülle, teilt sich am distalen Oberschenkel in **N. tibialis** (Wade, Fußsohle) und **N. fibularis communis** → **profundus** (Tibialis anterior, EHL, EDL) und **superficialis** (Fibulares)
`,
  cards: [
    ['Merksatz für die Nerven des Plexus lumbalis?', '„In Indien gibt es kein frisches Obst“ – Iliohypogastricus, Ilioinguinalis, Genitofemoralis, Kutaneus femoris lat., Femoralis, Obturatorius'],
    ['Merksatz für Handnervenläsionen?', '„Schwören Medianus, Krallen Ulnaris, Radialis fallen“'],
    ['Warum ist bei Radialisläsion kein kraftvoller Faustschluss möglich?', 'die Handgelenksextension fehlt → aktive Insuffizienz der Fingerflexoren'],
    ['Warum entsteht bei Ulnarisläsion eine Krallenhand?', 'Interossei und Lumbricales 3–4 fallen aus → keine MCP-Flexion/IP-Extension'],
    ['Trunci des Plexus brachialis?', 'superior C5–C6, medius C7, inferior C8–Th1'],
    ['Nerven der Pars supraclavicularis?', 'N. dorsalis scapulae, N. suprascapularis, N. subclavius, N. thoracicus longus'],
    ['Was innerviert der N. thoracodorsalis?', 'M. latissimus dorsi (und Teres major)'],
    ['Was ist das Skalenus-anterior-Syndrom?', 'Kompression von Plexus brachialis und A. subclavia in der Skalenuslücke'],
    ['Aufteilung des N. ischiadicus?', 'am distalen Oberschenkel in N. tibialis und N. fibularis communis (→ profundus und superficialis)'],
    ['N. gluteus superior vs. inferior?', 'superior: Gluteus medius/minimus, TFL · inferior: Gluteus maximus'],
    ['Segmente Plexus lumbalis und sacralis?', 'lumbalis Th12–L4 · sacralis L4–S3']
  ],
  quiz: [
    { q: 'Welcher Nerv gehört NICHT zum Plexus lumbalis?', o: ['N. femoralis', 'N. obturatorius', 'N. gluteus superior', 'N. genitofemoralis'], a: 2 },
    { q: 'Welche Handstellung entsteht bei einer Medianusläsion beim Faustschluss?', o: ['Krallenhand', 'Schwurhand', 'Fallhand', 'Affenhand'], a: 1 },
    { q: 'Aus welchem Fasciculus geht der N. axillaris hervor?', o: ['lateralis', 'medialis', 'posterior', 'Truncus superior direkt'], a: 2 },
    { q: 'Welcher Nerv versorgt den M. tibialis anterior?', o: ['N. tibialis', 'N. fibularis superficialis', 'N. fibularis profundus', 'N. femoralis'], a: 2 }
  ],
  oral: [
    { q: 'Prüfungsschwerpunkt: Zeichnen und erläutern Sie den Aufbau des Plexus brachialis einschließlich der motorischen Innervation!', a: 'Segmente C5–Th1 · Rr. ventrales → Trunci (sup. C5–6, med. C7, inf. C8–Th1) → Divisiones → Fasciculi (lat., post., med. zur A. axillaris) · Pars supraclavicularis (dorsalis scapulae, suprascapularis, thoracicus longus) · Endäste mit Muskeln: musculocutaneus, axillaris, radialis, medianus, ulnaris · Skalenuslücke · Läsionsbilder Schwur-, Krallen-, Fallhand.' },
    { q: 'Prüfungsschwerpunkt: Zeichnen und erläutern Sie den Aufbau des Plexus lumbalis und sacralis einschließlich der motorischen Innervation!', a: 'Plexus lumbalis Th12–L4 (Merksatz „In Indien gibt es kein frisches Obst“): femoralis (Iliopsoas, Quadriceps, Sartorius, Pectineus), obturatorius (Adduktoren), sensible Äste · Plexus sacralis L4–S3: gluteus superior (Med./Min., TFL), inferior (Max.), kurze Hüftmuskeln, ischiadicus → tibialis (Flexoren Unterschenkel, Fußsohle) + fibularis communis → profundus (Extensoren) / superficialis (Fibulares) · klinische Bezüge (Trendelenburg, Fallfuß).' }
  ],
  sources: 'Heft Neuroanatomie: Selbststudium Plexus lumbosacralis, Plexus brachialis zeichnen, Faustschluss/Nervenläsion.'
});
