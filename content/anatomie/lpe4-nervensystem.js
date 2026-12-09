/* Anatomie · LPE 4: Anatomie des Nervensystems (40 Ustd.)
 * Lehrplan Sachsen: ZNS (Entwicklung und Gliederung, Rückenmark, Gehirn, Hirn- und Rückenmarksgefäße,
 * Hirn- und Rückenmarkshäute, Ventrikelsystem und Liquorzirkulation), PNS (Hirnnervenpaare, Rückenmarksnervenpaare
 * und ihre Versorgung), vegetatives NS (Sympathicus, Parasympathicus), funktionelle Anatomie (Bahnsysteme,
 * limbisches System).
 * Abgleich: Heft „Neuroanatomie“ (Selbststudium-Blätter, Hirnnerven-Tabelle, Trepel Neuroanatomie 4. A.).
 * Handschriftliche Inhalte werden nach PDF-Export ergänzt.
 */

PHYSIO.topic({
  id: 'ana-ns-gliederung',
  subject: 'ana-neuro', lpe: 4, section: 'Zentrales Nervensystem',
  title: 'Gliederung und Entwicklung des Nervensystems',
  focus: 'Gliederung nach Lage (ZNS/PNS) und Funktion (somatisch/vegetativ, afferent/efferent), graue/weiße Substanz, Entwicklung aus dem Neuralrohr (Überblick).',
  body: `
## Gliederung
**Nach der Lage:**
- **ZNS** (Zentralnervensystem): **Gehirn** (Encephalon) und **Rückenmark** (Medulla spinalis) – geschützt durch Schädel/Wirbelkanal, Hirnhäute, Liquor
- **PNS** (peripheres Nervensystem): **12 Hirnnervenpaare**, **31 Spinalnervenpaare**, Ganglien, Plexus

**Nach der Funktion:**
- **somatisches** (animales) NS: Wahrnehmung der Umwelt, willkürliche Motorik
- **vegetatives** (autonomes) NS: Steuerung der Organe – **Sympathikus**, **Parasympathikus**, **enterisches NS** (Darmwandnervensystem)
- **afferent** (sensibel/sensorisch, zum ZNS) – **efferent** (motorisch/sekretorisch, vom ZNS weg)

## Graue und weiße Substanz
- **graue Substanz** (Substantia grisea): **Nervenzellkörper** (Perikaryen) → im Gehirn außen (**Rinde**, Cortex) und in Kernen; im Rückenmark **innen** (Schmetterlingsfigur)
- **weiße Substanz** (Substantia alba): **myelinisierte Nervenfasern** (Bahnen) → im Gehirn innen; im Rückenmark **außen** (Stränge)
- **Kern** (Nucleus) = Ansammlung von Nervenzellkörpern im ZNS · **Ganglion** = im PNS
- **Bahn** (Tractus) = Faserbündel im ZNS · **Nerv** = im PNS

## Entwicklung (Überblick)
- Aus dem **Ektoderm**: Neuralplatte → **Neuralrohr** (Verschluss ca. 4. Woche; Störung → Spina bifida/Anenzephalie, Prophylaxe Folsäure) + **Neuralleiste** (→ Spinalganglien, vegetative Ganglien, Schwann-Zellen, Nebennierenmark)
- Cranial bilden sich **3 primäre Hirnbläschen**: Prosencephalon (Vorderhirn), Mesencephalon (Mittelhirn), Rhombencephalon (Rautenhirn)
- daraus **5 sekundäre**: **Telencephalon** (Endhirn = Großhirn) und **Diencephalon** (Zwischenhirn) · **Mesencephalon** (Mittelhirn) · **Metencephalon** (Pons + Kleinhirn) und **Myelencephalon** (Medulla oblongata)
- Hohlraum des Neuralrohrs → **Ventrikelsystem** und Zentralkanal

## Gliederung des Gehirns
| Abschnitt | Teile |
|---|---|
| **Großhirn** (Telencephalon) | 2 Hemisphären, Rinde, Basalganglien, Balken |
| **Zwischenhirn** (Diencephalon) | Thalamus, Hypothalamus, Epithalamus (Zirbeldrüse), Hypophyse (Anhang) |
| **Hirnstamm** (Truncus encephali) | **Mittelhirn** (Mesencephalon), **Brücke** (Pons), **verlängertes Mark** (Medulla oblongata) |
| **Kleinhirn** (Cerebellum) | 2 Hemisphären, Vermis (Wurm) |
`,
  cards: [
    ['Gliederung des NS nach der Lage?', 'ZNS (Gehirn + Rückenmark) und PNS (Hirnnerven, Spinalnerven, Ganglien)'],
    ['Gliederung des NS nach der Funktion?', 'somatisch (willkürlich) und vegetativ/autonom (Sympathikus, Parasympathikus, enterisch)'],
    ['Afferent / efferent?', 'afferent: zum ZNS (sensibel) · efferent: vom ZNS weg (motorisch)'],
    ['Graue vs. weiße Substanz?', 'grau: Nervenzellkörper · weiß: myelinisierte Fasern'],
    ['Wo liegt die graue Substanz im Rückenmark / im Großhirn?', 'Rückenmark innen (Schmetterling) · Großhirn außen (Rinde) und in Kernen'],
    ['Kern vs. Ganglion?', 'Kern: Zellkörperansammlung im ZNS · Ganglion: im PNS'],
    ['Wie viele Hirn- und Spinalnervenpaare gibt es?', '12 Hirnnervenpaare, 31 Spinalnervenpaare'],
    ['Aus welchem Keimblatt entsteht das Nervensystem?', 'Ektoderm (Neuralrohr und Neuralleiste)'],
    ['5 sekundäre Hirnbläschen?', 'Telencephalon, Diencephalon, Mesencephalon, Metencephalon, Myelencephalon'],
    ['Abschnitte des Hirnstamms?', 'Mittelhirn, Pons, Medulla oblongata']
  ],
  quiz: [
    { q: 'Was gehört NICHT zum Hirnstamm?', o: ['Thalamus', 'Mesencephalon', 'Pons', 'Medulla oblongata'], a: 0 },
    { q: 'Eine Ansammlung von Nervenzellkörpern im PNS heißt …', o: ['Kern', 'Ganglion', 'Tractus', 'Plexus'], a: 1 },
    { q: 'Wo liegt die weiße Substanz im Rückenmark?', o: ['innen', 'außen', 'nur im Vorderhorn', 'gar nicht'], a: 1 },
    { q: 'Aus dem Telencephalon entsteht …', o: ['das Kleinhirn', 'der Thalamus', 'das Großhirn', 'die Medulla oblongata'], a: 2 }
  ],
  oral: [
    { q: 'Geben Sie einen Überblick über die Gliederung des Nervensystems!', a: 'ZNS/PNS · somatisch/vegetativ · afferent/efferent · graue/weiße Substanz, Kern/Ganglion, Tractus/Nerv · Entwicklung Neuralrohr → Hirnbläschen · Gliederung Gehirn (Groß-, Zwischen-, Klein-, Hirnstamm).' }
  ],
  sources: 'Lehrplan Sachsen LPE 4 (Entwicklung und Gliederung, Überblick); Heft Neuroanatomie.'
});

PHYSIO.topic({
  id: 'ana-ns-rueckenmark',
  subject: 'ana-neuro', lpe: 4, section: 'Zentrales Nervensystem',
  title: 'Rückenmark (Medulla spinalis) und Spinalnerv',
  focus: 'Lage und Segmente, Querschnitt (Hörner, Stränge), Aufbau des Spinalnervs, Reflexbogen, Querschnittssyndrom.',
  body: `
## Lage und äußere Form
- im **Wirbelkanal**, vom **Foramen magnum** bis etwa **L1/L2** (Conus medullaris); beim Neugeborenen bis L3 (Ascensus durch Wachstum der Wirbelsäule)
- darunter **Cauda equina** (Pferdeschweif: Nervenwurzeln L2–Co) im Duralsack (bis S2) → **Lumbalpunktion** sicher zwischen **L3/L4 oder L4/L5**
- **Intumescentia cervicalis** (C4–Th1, Arme) und **lumbosacralis** (L1–S3, Beine): Verdickungen
- **31 Segmente**: 8 zervikale (C1–C8), 12 thorakale, 5 lumbale, 5 sakrale, 1 kokzygeales
- Da das Rückenmark kürzer ist als der Wirbelkanal, liegen die Segmente **höher** als die gleichnamigen Wirbel (z. B. Lumbalsegmente auf Höhe Th10–L1)

## Querschnitt
**Graue Substanz** (Schmetterlingsfigur):
- **Vorderhorn** (Cornu anterius): **α-Motoneurone** (Skelettmuskulatur), γ-Motoneurone (Muskelspindel) → motorisch
- **Hinterhorn** (Cornu posterius): Umschaltung sensibler Afferenzen (Schmerz, Temperatur)
- **Seitenhorn** (Cornu laterale, **Th1–L2/3**: Sympathikus; **S2–S4**: Parasympathikus) → vegetativ
- Zentralkanal in der Mitte

**Weiße Substanz** (Funiculi):
- **Hinterstrang** (Funiculus posterior): Fasciculus gracilis (Bein) + cuneatus (Arm) → Tiefensensibilität, feine Berührung
- **Seitenstrang** (Funiculus lateralis): Pyramidenseitenstrangbahn (motorisch), Tractus spinothalamicus lateralis (Schmerz/Temperatur), Kleinhirnseitenstrangbahnen
- **Vorderstrang** (Funiculus anterior): Pyramidenvorderstrangbahn, Tractus spinothalamicus anterior (grobe Berührung)

## Spinalnerv (N. spinalis)
- **Hinterwurzel** (Radix posterior, **sensibel**, mit **Spinalganglion** – pseudounipolare Zellen) + **Vorderwurzel** (Radix anterior, **motorisch**) → vereinigen sich im **Foramen intervertebrale** zum **gemischten Spinalnerv**
- teilt sich in:
  - **R. posterior** → autochthone Rückenmuskulatur und Rückenhaut
  - **R. anterior** → Rumpfwand (Interkostalnerven) und Extremitäten (über die **Plexus**)
  - R. meningeus (Hirnhäute, Wirbelkanal) · Rr. communicantes (Verbindung zum Grenzstrang)
- Austritt: C1–C7 **oberhalb** des gleichnamigen Wirbels, C8 zwischen C7/Th1, ab Th1 **unterhalb** des gleichnamigen Wirbels

## Reflexbogen
- **Eigenreflex** (monosynaptisch): Rezeptor und Effektor im selben Organ – **Muskeldehnungsreflex** (Muskelspindel → Ia-Afferenz → α-Motoneuron → derselbe Muskel), z. B. **PSR (L3–L4)**, **ASR (S1)**, **BSR (C5–C6)**, **TSR (C7)**
- **Fremdreflex** (polysynaptisch): Rezeptor und Effektor in verschiedenen Organen – z. B. Bauchhautreflex, Fluchtreflex, Babinski (pathologisch beim Erwachsenen = Pyramidenbahnzeichen)

## Querschnittslähmung
- **Komplett**: unterhalb der Läsion Verlust von Motorik, Sensibilität und Blasen-/Mastdarmkontrolle
- **Akutphase**: **spinaler Schock** (schlaffe Lähmung, Areflexie) → später **spastische** Lähmung (Läsion des 1. Motoneurons) mit Hyperreflexie
- **Tetraplegie** (zervikal, alle vier Extremitäten; oberhalb C4 Zwerchfellausfall) vs. **Paraplegie** (thorakal/lumbal, Beine)
- **Cauda-equina-Syndrom**: schlaffe Lähmung, Reithosenanästhesie, Blasen-/Mastdarmstörung → **Notfall**
- **Brown-Séquard-Syndrom** (halbseitige Läsion): ipsilateral Lähmung + Verlust der Tiefensensibilität, kontralateral Verlust von Schmerz/Temperatur
`,
  cards: [
    ['Bis wohin reicht das Rückenmark beim Erwachsenen?', 'bis etwa L1/L2 (Conus medullaris)'],
    ['Was ist die Cauda equina?', 'Bündel der Nervenwurzeln L2–Co unterhalb des Conus medullaris'],
    ['Wo wird lumbal punktiert und warum dort?', 'L3/L4 oder L4/L5 – unterhalb des Rückenmarks, nur Cauda equina'],
    ['Anzahl Rückenmarkssegmente?', '31: 8 C, 12 Th, 5 L, 5 S, 1 Co'],
    ['Funktion Vorder-, Hinter-, Seitenhorn?', 'Vorderhorn motorisch (α-Motoneurone) · Hinterhorn sensibel · Seitenhorn vegetativ (Th1–L2 Sympathikus, S2–4 Parasympathikus)'],
    ['Welche Bahnen liegen im Hinterstrang?', 'Fasciculus gracilis und cuneatus – Tiefensensibilität, feine Berührung'],
    ['Hinterwurzel vs. Vorderwurzel?', 'Hinterwurzel sensibel mit Spinalganglion · Vorderwurzel motorisch'],
    ['Äste des Spinalnervs?', 'R. posterior, R. anterior, R. meningeus, Rr. communicantes'],
    ['Was versorgt der R. posterior?', 'autochthone Rückenmuskulatur und Haut des Rückens'],
    ['Eigenreflex vs. Fremdreflex?', 'Eigen: monosynaptisch, Rezeptor = Effektororgan (PSR) · Fremd: polysynaptisch, verschiedene Organe (Bauchhautreflex)'],
    ['Segmente von PSR, ASR, BSR, TSR?', 'PSR L3–4 · ASR S1 · BSR C5–6 · TSR C7'],
    ['Spinaler Schock?', 'Akutphase der Querschnittläsion: schlaffe Lähmung, Areflexie; später Spastik'],
    ['Brown-Séquard-Syndrom?', 'halbseitige Rückenmarksläsion: ipsilateral Lähmung + Tiefensensibilität ↓, kontralateral Schmerz/Temperatur ↓'],
    ['Warnzeichen Cauda-equina-Syndrom?', 'Reithosenanästhesie, Blasen-/Mastdarmstörung, schlaffe Beinlähmung → Notfall']
  ],
  quiz: [
    { q: 'Wo liegen die α-Motoneurone?', o: ['Hinterhorn', 'Seitenhorn', 'Spinalganglion', 'Vorderhorn'], a: 3 },
    { q: 'Welcher Reflex prüft das Segment S1?', o: ['ASR', 'PSR', 'BSR', 'TSR'], a: 0 },
    { q: 'Wo liegen die Zellkörper der sensiblen Neurone?', o: ['Vorderhorn', 'Spinalganglion', 'Seitenhorn', 'Thalamus'], a: 1 },
    { q: 'Was innerviert der R. anterior eines thorakalen Spinalnervs?', o: ['autochthone Rückenmuskeln', 'Zwerchfell', 'Interkostalmuskeln und Bauchwand', 'Hirnhäute'], a: 2 },
    { q: 'Wo ist das Seitenhorn mit sympathischen Neuronen ausgebildet?', o: ['C1–C8', 'S2–S4', 'überall', 'Th1–L2/3'], a: 3 },
    { q: 'Der Muskeldehnungsreflex ist …', o: ['monosynaptisch', 'polysynaptisch', 'ein Fremdreflex', 'nur pathologisch'], a: 0 }
  ],
  oral: [
    { q: 'Beschreiben Sie Lage und Aufbau des Rückenmarks und eines Spinalnervs!', a: 'Lage bis L1/2, Cauda equina, Intumeszenzen, Segmente vs. Wirbel · Querschnitt grau (Hörner mit Funktion) / weiß (Stränge mit Bahnen) · Spinalnerv: Wurzeln, Spinalganglion, Äste · Reflexbogen (PSR) · Querschnittsbilder.' }
  ],
  sources: 'Lehrplan Sachsen LPE 4 (Rückenmark); Heft Neuroanatomie.'
});

PHYSIO.topic({
  id: 'ana-ns-gehirn',
  subject: 'ana-neuro', lpe: 4, section: 'Zentrales Nervensystem',
  title: 'Gehirn: Großhirn, Zwischenhirn, Hirnstamm, Kleinhirn',
  focus: 'Hirnlappen und funktionelle Rindenfelder (Homunculus), Basalganglien, Thalamus/Hypothalamus, Hirnstamm, Kleinhirn mit Funktion und Ausfallerscheinungen (neurologischer Bezug!).',
  body: `
## Großhirn (Telencephalon)
- zwei **Hemisphären**, verbunden durch den **Balken** (Corpus callosum); Oberfläche mit **Gyri** (Windungen) und **Sulci** (Furchen)
- Furchen: **Sulcus centralis** (zwischen Frontal- und Parietallappen), **Sulcus lateralis** (Sylvius, über dem Temporallappen)

### Lappen und Rindenfelder
| Lappen | Wichtige Areale | Funktion / Ausfall |
|---|---|---|
| **Frontallappen** | **primär motorischer Cortex** (Gyrus praecentralis), prämotorischer Cortex, **Broca-Areal** (meist links), präfrontaler Cortex | Willkürmotorik (Ausfall: kontralaterale zentrale Parese), Bewegungsplanung, **motorische Sprache** (Broca-Aphasie: Sprechen mühsam, Verstehen erhalten), Persönlichkeit, Antrieb |
| **Parietallappen** | **primär somatosensibler Cortex** (Gyrus postcentralis), Assoziationsfelder | Körperwahrnehmung (Ausfall: kontralaterale Sensibilitätsstörung), räumliche Orientierung (Neglect – meist bei rechtsseitiger Läsion) |
| **Temporallappen** | primäre Hörrinde (Heschl), **Wernicke-Areal**, Hippocampus (medial) | Hören, **Sprachverständnis** (Wernicke-Aphasie: flüssig, aber inhaltsleer, Verstehen gestört), Gedächtnis |
| **Okzipitallappen** | **primäre Sehrinde** (Area striata, Sulcus calcarinus) | Sehen (Ausfall: homonyme Hemianopsie) |
| **Insel** (Insula) | in der Tiefe des Sulcus lateralis | Geschmack, viszerale Wahrnehmung |

- **Homunculus**: somatotope Gliederung von Motorik und Sensibilität – Bein/Fuß an der **Mantelkante** (medial; Versorgung **A. cerebri anterior**), Arm/Hand/Gesicht **lateral** (Versorgung **A. cerebri media**); Hand, Gesicht und Zunge sehr groß repräsentiert
- **Lateralisation**: Sprache meist **links** dominant

### Basalganglien (Stammganglien)
- **Nucleus caudatus**, **Putamen** (zusammen Striatum), **Globus pallidus**; funktionell mit **Substantia nigra** (Mittelhirn) und **Nucleus subthalamicus**
- Funktion: **Modulation der Motorik** (Starten/Stoppen, Bewegungsumfang, Tonus) – „extrapyramidales System“
- Störungen: **Morbus Parkinson** (Dopaminmangel aus der Substantia nigra → Rigor, Tremor, Akinese, posturale Instabilität), Chorea Huntington (Hyperkinesen)
- **Capsula interna**: Engstelle aller auf- und absteigenden Bahnen zwischen Basalganglien und Thalamus → kleine Läsion = große Halbseitenlähmung

## Zwischenhirn (Diencephalon)
- **Thalamus**: „**Tor zum Bewusstsein**“ – Umschaltstation fast aller sensiblen/sensorischen Bahnen (außer Riechen) zur Rinde; Teil motorischer Regelkreise
- **Hypothalamus**: **oberstes Zentrum des vegetativen und endokrinen Systems** – Körpertemperatur, Hunger/Durst, Wasserhaushalt (ADH), Schlaf-Wach-Rhythmus, Sexualverhalten, Steuerung der Hypophyse
- **Epithalamus** mit **Zirbeldrüse** (Melatonin)
- **Hypophyse** am Hypophysenstiel

## Hirnstamm (Truncus encephali)
- **Mittelhirn** (Mesencephalon): Substantia nigra, Nucleus ruber, Vierhügelplatte (Seh-/Hörreflexe), Kerne III und IV
- **Brücke** (Pons): Verbindung zum Kleinhirn, Kerne V–VIII
- **Medulla oblongata**: **Atem- und Kreislaufzentrum**, Schluck-, Husten-, Brechreflex; **Pyramidenkreuzung**; Kerne IX–XII
- **Formatio reticularis**: netzartig durch den Hirnstamm – Wachheit (aufsteigendes retikuläres Aktivierungssystem), Atmung, Kreislauf, Muskeltonus
- Durchgangsstation aller auf- und absteigenden Bahnen; Austritt der Hirnnerven III–XII

## Kleinhirn (Cerebellum)
- in der hinteren Schädelgrube; **Vermis** (Wurm) + 2 Hemisphären; über 3 Kleinhirnstiele mit dem Hirnstamm verbunden
- **Funktionen**: **Koordination** und Feinabstimmung der Motorik, **Gleichgewicht** (Vestibulocerebellum), **Muskeltonus**, Haltung (Spinocerebellum, Vermis), Planung/Timing zielgerichteter Bewegungen und **motorisches Lernen** (Cerebrocerebellum, Hemisphären)
- wirkt **ipsilateral** (doppelte Kreuzung)
- **Ausfall** (gleiche Seite): **Ataxie** (Stand-, Gang-, Rumpfataxie), **Dysmetrie**, **Intentionstremor**, **Dysdiadochokinese** (keine raschen Wechselbewegungen), Hypotonie, Nystagmus, skandierende Sprache
`,
  cards: [
    ['Welche Furche trennt Frontal- und Parietallappen?', 'Sulcus centralis'],
    ['Wo liegt der primär motorische Cortex?', 'Gyrus praecentralis (Frontallappen)'],
    ['Wo liegt der primär somatosensible Cortex?', 'Gyrus postcentralis (Parietallappen)'],
    ['Broca- vs. Wernicke-Areal?', 'Broca (Frontallappen): motorische Sprache · Wernicke (Temporallappen): Sprachverständnis'],
    ['Wo liegt die primäre Sehrinde?', 'Okzipitallappen (Sulcus calcarinus)'],
    ['Wo ist das Bein im Homunculus repräsentiert und welche Arterie versorgt es?', 'an der Mantelkante medial – A. cerebri anterior'],
    ['Bestandteile der Basalganglien?', 'Nucleus caudatus, Putamen, Globus pallidus (+ Substantia nigra, Nucleus subthalamicus)'],
    ['Ursache des Morbus Parkinson?', 'Untergang dopaminerger Neurone der Substantia nigra'],
    ['Funktion des Thalamus?', 'Umschaltstation sensibler Bahnen zur Rinde („Tor zum Bewusstsein“)'],
    ['Funktion des Hypothalamus?', 'oberstes vegetatives/endokrines Zentrum: Temperatur, Hunger, Durst, Schlaf, Hypophysensteuerung'],
    ['Lebenswichtige Zentren der Medulla oblongata?', 'Atem- und Kreislaufzentrum (+ Schluck-, Hustenreflex)'],
    ['Was ist die Capsula interna?', 'Engstelle aller Projektionsbahnen zwischen Thalamus und Basalganglien – kleine Läsion → große Hemiparese'],
    ['Funktionen des Kleinhirns?', 'Koordination, Gleichgewicht, Muskeltonus, motorisches Lernen'],
    ['Kleinhirnsymptome?', 'Ataxie, Dysmetrie, Intentionstremor, Dysdiadochokinese, Hypotonie, Nystagmus (ipsilateral)']
  ],
  quiz: [
    { q: 'Eine Läsion des linken Gyrus praecentralis führt zu …', o: ['Lähmung links', 'Lähmung rechts', 'Sehstörung', 'Ataxie links'], a: 1 },
    { q: 'Welche Struktur ist bei Morbus Parkinson primär betroffen?', o: ['Kleinhirn', 'Thalamus', 'Substantia nigra', 'Hippocampus'], a: 2 },
    { q: 'Wo liegt das Atemzentrum?', o: ['Hypothalamus', 'Kleinhirn', 'Thalamus', 'Medulla oblongata'], a: 3 },
    { q: 'Kleinhirnläsionen zeigen sich auf der …', o: ['gleichen Seite', 'Gegenseite', 'beiden Seiten immer gleich', 'nur im Gesicht'], a: 0 },
    { q: 'Was ist typisch für eine Broca-Aphasie?', o: ['mühsames Sprechen bei erhaltenem Verständnis', 'flüssiges, inhaltsleeres Sprechen', 'Hörverlust', 'Leseunfähigkeit allein'], a: 0 },
    { q: 'Welcher Hirnteil steuert die Körpertemperatur?', o: ['Thalamus', 'Hypothalamus', 'Kleinhirn', 'Pons'], a: 1 }
  ],
  oral: [
    { q: 'Erläutern Sie Gliederung und funktionelle Areale des Großhirns und deren Bedeutung bei Schlaganfall!', a: 'Hemisphären, Balken, Lappen mit Rindenfeldern (motorisch, sensibel, Broca, Wernicke, Seh-, Hörrinde) · Homunculus und Gefäßgebiete (ACA Bein, MCA Arm/Gesicht/Sprache) · Basalganglien, Capsula interna · kontralaterale Symptome, Aphasie, Neglect, Hemianopsie.' },
    { q: 'Beschreiben Sie Aufbau und Funktion des Kleinhirns und die Symptome bei Ausfall!', a: 'Lage, Vermis/Hemisphären, Stiele · Vestibulo-, Spino-, Cerebrocerebellum mit Funktionen · ipsilaterale Wirkung · Ataxie, Dysmetrie, Intentionstremor, Dysdiadochokinese, Hypotonie, Nystagmus · Physio: Koordinationstraining (Frenkel).' }
  ],
  sources: 'Lehrplan Sachsen LPE 4 (Gehirn); Heft Neuroanatomie (Trepel).'
});

PHYSIO.topic({
  id: 'ana-ns-haeute-liquor-gefaesse',
  subject: 'ana-neuro', lpe: 4, section: 'Zentrales Nervensystem',
  title: 'Hirn- und Rückenmarkshäute, Ventrikelsystem, Liquor, Hirngefäße',
  focus: 'Meningen mit Räumen und Blutungsformen, Ventrikel und Liquorzirkulation, arterielle Versorgung (Circulus arteriosus, Versorgungsgebiete) und venöser Abfluss.',
  body: `
## Hirn- und Rückenmarkshäute (Meningen)
| Schicht | Eigenschaft |
|---|---|
| **Dura mater** (harte Hirnhaut) | außen, straff; im Schädel mit dem Periost verwachsen, bildet die **Sinus durae matris** (venöse Blutleiter), **Falx cerebri** (zwischen den Hemisphären) und **Tentorium cerebelli** (zwischen Groß- und Kleinhirn); im Wirbelkanal als **Duralsack** bis S2 |
| **Arachnoidea** (Spinnwebenhaut) | mittlere, zarte Haut; **Arachnoidalzotten** (Granulationes arachnoideae) → Liquorresorption in die Sinus |
| **Pia mater** (weiche Hirnhaut) | liegt der Hirn-/Rückenmarksoberfläche direkt auf, folgt allen Furchen; Ligg. denticulata (Rückenmark) |

**Räume:**
- **Epiduralraum**: im Schädel nur potenziell (Dura am Knochen), im **Wirbelkanal echter Raum** mit Fett und Venenplexus (**Periduralanästhesie**)
- **Subduralraum**: potenziell zwischen Dura und Arachnoidea
- **Subarachnoidalraum**: zwischen Arachnoidea und Pia, **mit Liquor gefüllt**, Hirngefäße verlaufen hier; Erweiterungen = Zisternen (Cisterna magna; lumbal: Cisterna lumbalis → Liquorpunktion)

**Blutungen:**
| Blutung | Quelle | Verlauf |
|---|---|---|
| **epidural** | meist **A. meningea media** (Schläfenbeinfraktur) | arteriell, freies Intervall, rasche Bewusstseinstrübung |
| **subdural** | **Brückenvenen** (zwischen Hirnoberfläche und Sinus) | venös, akut oder **chronisch** (ältere Menschen, Gerinnungshemmer, Stürze) |
| **subarachnoidal (SAB)** | meist **Aneurysma**-Ruptur am Circulus arteriosus | „Vernichtungskopfschmerz“, Meningismus |

## Ventrikelsystem und Liquor
- **2 Seitenventrikel** (Großhirnhemisphären) → Foramina interventricularia (Monro) → **III. Ventrikel** (Zwischenhirn) → **Aquaeductus mesencephali** (Mittelhirn) → **IV. Ventrikel** (zwischen Pons/Medulla und Kleinhirn) → Aperturae (Luschka lateral, Magendie median) → **Subarachnoidalraum**; nach kaudal Zentralkanal
- **Liquor cerebrospinalis**: klare Flüssigkeit, Gesamtmenge ca. **150 ml**, Produktion ca. **500 ml/Tag** (→ ca. 3–4× täglicher Austausch) im **Plexus choroideus** der Ventrikel
- **Resorption** über die **Arachnoidalzotten** in die venösen Sinus und entlang der Nervenwurzeln
- **Funktionen**: mechanischer Schutz (**Auftrieb** – Gehirn wiegt im Liquor nur ca. 50 g statt 1.400 g), Stoffaustausch, Druckausgleich
- **Hydrocephalus**: Liquoraufstau (Abflussbehinderung, Resorptionsstörung) → Ventrikelerweiterung, Hirndruck; Therapie Shunt

## Arterielle Versorgung des Gehirns
- **A. carotis interna** (beidseits) → **A. cerebri anterior** + **A. cerebri media** (+ A. ophthalmica, A. communicans posterior)
- **A. vertebralis** (beidseits, aus A. subclavia; Foramina transversaria C6–C1, Foramen magnum) → vereinigen sich zur **A. basilaris** (vor der Pons) → **Aa. cerebri posteriores**; Äste zu Kleinhirn und Hirnstamm
- **Circulus arteriosus cerebri (Willisii)**: Ring an der Hirnbasis aus Aa. cerebri anteriores + **A. communicans anterior** + **Aa. communicantes posteriores** + Aa. cerebri posteriores → Umgehungskreislauf (oft unvollständig); Prädilektionsstelle für Aneurysmen

| Arterie | Versorgungsgebiet | typischer Ausfall bei Infarkt |
|---|---|---|
| **A. cerebri anterior** | mediale Fläche Frontal-/Parietallappen (**Bein-Areal**), Balken | kontralaterale beinbetonte Parese |
| **A. cerebri media** | laterale Hemisphärenfläche (**Arm, Gesicht**, Sprache), Basalganglien, **Capsula interna** | kontralaterale **arm- und gesichtsbetonte Hemiparese**, Aphasie (links), Neglect (rechts) – **häufigster Schlaganfall** |
| **A. cerebri posterior** | Okzipitallappen, unterer Temporallappen, Thalamus | Hemianopsie |
| **A. basilaris / vertebralis** | Hirnstamm, Kleinhirn | Schwindel, Ataxie, Hirnnervenausfälle, Tetraparese, Bewusstseinsstörung |

## Venöser Abfluss
Oberflächliche und tiefe Hirnvenen → **Sinus durae matris** (Sinus sagittalis superior, transversus, sigmoideus, rectus, cavernosus) → **V. jugularis interna** (Foramen jugulare). Hirnvenen haben **keine Klappen**.

## Rückenmarksgefäße
- **A. spinalis anterior** (aus den Aa. vertebrales; vordere 2/3 des Rückenmarks) und **Aa. spinales posteriores** (Hinterstränge), verstärkt durch segmentale Zuflüsse (größte: A. radicularis magna Adamkiewicz, ca. Th9–L2)
- **A.-spinalis-anterior-Syndrom**: Lähmung + dissoziierte Empfindungsstörung (Schmerz/Temperatur weg), Hinterstrangfunktion erhalten
`,
  cards: [
    ['Die drei Hirnhäute von außen nach innen?', 'Dura mater – Arachnoidea – Pia mater'],
    ['Was bildet die Dura mater im Schädel?', 'Sinus durae matris, Falx cerebri, Tentorium cerebelli'],
    ['Wo fließt der Liquor?', 'im Subarachnoidalraum (und in den Ventrikeln)'],
    ['Epiduralraum im Wirbelkanal?', 'echter Raum mit Fett und Venenplexus (Periduralanästhesie)'],
    ['Epidurale vs. subdurale Blutung?', 'epidural: arteriell, A. meningea media, freies Intervall · subdural: venös, Brückenvenen, oft chronisch beim Älteren'],
    ['Ursache der Subarachnoidalblutung?', 'meist rupturiertes Aneurysma am Circulus arteriosus'],
    ['Weg des Liquors durch das Ventrikelsystem?', 'Seitenventrikel → Foramen Monro → III. Ventrikel → Aquaeductus → IV. Ventrikel → Aperturen → Subarachnoidalraum'],
    ['Wo wird Liquor gebildet und resorbiert?', 'Bildung: Plexus choroideus · Resorption: Arachnoidalzotten → venöse Sinus'],
    ['Liquormenge und Tagesproduktion?', 'ca. 150 ml; ca. 500 ml/Tag'],
    ['Funktionen des Liquors?', 'Auftrieb/mechanischer Schutz, Stoffaustausch, Druckausgleich'],
    ['Woher stammen die Hirnarterien?', '2 × A. carotis interna + 2 × A. vertebralis (→ A. basilaris)'],
    ['Bestandteile des Circulus arteriosus Willisii?', 'Aa. cerebri anteriores, A. communicans anterior, Aa. communicantes posteriores, Aa. cerebri posteriores (+ Carotis interna)'],
    ['Versorgungsgebiet A. cerebri media und typischer Infarkt?', 'laterale Hemisphäre (Arm, Gesicht, Sprache), Capsula interna – arm-/gesichtsbetonte Hemiparese, Aphasie'],
    ['Versorgungsgebiet A. cerebri anterior?', 'mediale Hemisphäre – Bein-Areal'],
    ['Wohin fließt das venöse Hirnblut?', 'Sinus durae matris → V. jugularis interna']
  ],
  quiz: [
    { q: 'In welchem Raum zirkuliert der Liquor?', o: ['Epiduralraum', 'Subduralraum', 'Subarachnoidalraum', 'zwischen Pia und Hirn'], a: 2 },
    { q: 'Ein Infarkt der A. cerebri anterior führt v. a. zu …', o: ['armbetonter Parese', 'Hemianopsie', 'Ataxie', 'beinbetonter Parese'], a: 3 },
    { q: 'Wo wird Liquor gebildet?', o: ['Plexus choroideus', 'Arachnoidalzotten', 'Sinus sagittalis', 'Hypophyse'], a: 0 },
    { q: 'Eine epidurale Blutung stammt meist aus der …', o: ['A. cerebri media', 'A. meningea media', 'V. jugularis', 'Brückenvene'], a: 1 },
    { q: 'Was verbindet der Aquaeductus mesencephali?', o: ['Seitenventrikel und III. Ventrikel', 'III. und IV. Ventrikel', 'IV. Ventrikel und Zentralkanal', 'beide Seitenventrikel'], a: 1 },
    { q: 'Welche Arterien vereinigen sich zur A. basilaris?', o: ['Aa. carotides internae', 'Aa. cerebri posteriores', 'Aa. vertebrales', 'Aa. communicantes'], a: 2 }
  ],
  oral: [
    { q: 'Beschreiben Sie die arterielle Versorgung des Gehirns und die Folgen eines Mediainfarkts!', a: 'Carotis-interna- und Vertebralis-Basilaris-Stromgebiet · Circulus arteriosus (Bestandteile, Umgehung, Aneurysmen) · ACA/MCA/PCA mit Gebieten · Mediainfarkt: kontralaterale arm-/gesichtsbetonte Hemiparese, Hemihypästhesie, Aphasie (dominant), Neglect · Physio: Bobath/Neurorehabilitation.' },
    { q: 'Erläutern Sie Hirnhäute, Ventrikelsystem und Liquorzirkulation!', a: 'Dura/Arachnoidea/Pia, Räume, Blutungen · Ventrikel und Verbindungen · Liquor: Bildung (Plexus choroideus), Menge, Fluss, Resorption (Arachnoidalzotten), Funktionen · Hydrocephalus · Lumbalpunktion.' }
  ],
  sources: 'Lehrplan Sachsen LPE 4 (Hirn- und Rückenmarksgefäße, Hirn- und Rückenmarkshäute, Ventrikelsystem und Liquorzirkulation).'
});

PHYSIO.topic({
  id: 'ana-ns-bahnen',
  subject: 'ana-neuro', lpe: 4, section: 'Funktionelle Anatomie',
  title: 'Bahnsysteme und limbisches System',
  focus: 'Pyramidenbahn (Verlauf, Kreuzung, 1./2. Motoneuron, zentrale vs. periphere Lähmung), extrapyramidales System, Hinterstrangbahn, Vorderseitenstrangbahn, Kleinhirnbahnen; limbisches System.',
  body: `
## Absteigende (motorische) Bahnen
### Pyramidenbahn (Tractus corticospinalis)
- Ursprung: **1. Motoneuron** im **Gyrus praecentralis** (motorischer Cortex)
- Verlauf: Corona radiata → **Capsula interna** → Hirnstamm (Hirnschenkel, Pons) → Pyramiden der Medulla oblongata
- **Kreuzung**: ca. **80–90 %** in der **Decussatio pyramidum** (untere Medulla) → **Tractus corticospinalis lateralis** (Seitenstrang); Rest ungekreuzt als **anterior** (Vorderstrang, kreuzt erst segmental)
- Umschaltung im **Vorderhorn** auf das **2. Motoneuron** (α-Motoneuron) → Muskel
- **Tractus corticonuclearis**: Fasern zu den motorischen **Hirnnervenkernen**
- Funktion: **willkürliche, feine Motorik** (v. a. Hand und Finger)

### Zentrale vs. periphere Lähmung
| | **zentral** (1. Motoneuron: Cortex, Capsula interna, Pyramidenbahn) | **peripher** (2. Motoneuron: Vorderhorn, Wurzel, Plexus, Nerv) |
|---|---|---|
| Tonus | **erhöht (Spastik)** (nach Akutphase) | **schlaff** |
| Reflexe | **gesteigert**, pathologische Reflexe (**Babinski** positiv) | **abgeschwächt/erloschen** |
| Atrophie | gering (Inaktivität) | **ausgeprägt**, Faszikulationen |
| Verteilung | Muskelgruppen/Körperhälfte (Hemiparese, kontralateral bei Läsion oberhalb der Kreuzung) | Muskeln eines Segments/Nervs |
| Beispiele | Schlaganfall, MS, Querschnitt | Bandscheibenvorfall mit Wurzelkompression, Nervenverletzung, Polio |

### Extrapyramidales System
Motorische Bahnen außerhalb der Pyramidenbahn mit Ursprung in Hirnstammkernen (**Tractus rubrospinalis**, **reticulospinalis**, **vestibulospinalis**, tectospinalis) und Regelkreisen über Basalganglien und Kleinhirn → **Haltemotorik, Muskeltonus, unwillkürliche Begleitbewegungen**, Gleichgewichtsreaktionen; Störung → z. B. Parkinson (Rigor, Akinese), Chorea.

## Aufsteigende (sensible) Bahnen
| Bahn | Qualität | Verlauf | Kreuzung |
|---|---|---|---|
| **Hinterstrangbahn** (Fasciculus gracilis – Bein, Fasciculus cuneatus – Arm) | **Tiefensensibilität** (Propriozeption), **feine Berührung**, Vibration, Zwei-Punkte-Diskrimination | Spinalganglion → **ungekreuzt** im Hinterstrang nach oben → Hinterstrangkerne (Medulla) → **Kreuzung** (Lemniscus medialis) → Thalamus → Gyrus postcentralis | in der **Medulla oblongata** |
| **Vorderseitenstrangbahn** (Tractus spinothalamicus lateralis/anterior) | **Schmerz, Temperatur** (lateralis), grobe Berührung/Druck (anterior) | Spinalganglion → Hinterhorn (Umschaltung) → **Kreuzung im Segment** → Seitenstrang → Thalamus → Gyrus postcentralis | **auf Segmenthöhe** im Rückenmark |
| **Kleinhirnseitenstrangbahnen** (Tractus spinocerebellaris anterior/posterior) | unbewusste Tiefensensibilität | → Kleinhirn | **ungekreuzt** (bzw. doppelt gekreuzt) → ipsilateral |

> **Merke:** Die verschiedenen Kreuzungsorte erklären die **dissoziierte Empfindungsstörung** (z. B. Brown-Séquard: Tiefensensibilität gleichseitig, Schmerz/Temperatur gegenseitig gestört). Ataxie kann sensibel (Hinterstrang, verstärkt bei Augenschluss – Romberg positiv) oder zerebellär sein.

## Limbisches System
- **Strukturen**: **Hippocampus**, **Gyrus cinguli**, Gyrus parahippocampalis, **Corpus amygdaloideum** (Mandelkern), Fornix, Corpora mamillaria, Teile von Thalamus und Hypothalamus (Papez-Kreis)
- **Funktionen**: **Emotionen** (Angst, Wut, Freude – Amygdala), **Gedächtnisbildung** (Überführung ins Langzeitgedächtnis – Hippocampus), Motivation, Lernen, Triebverhalten, Verknüpfung mit vegetativen Reaktionen (Herzklopfen bei Angst)
- Klinik: Hippocampusschädigung bei **Alzheimer-Demenz** (Merkfähigkeit ↓), Korsakow-Syndrom
- **Physio-Bezug**: emotionale Beteiligung fördert Motivation und motorisches Lernen; Schmerzempfinden hat eine affektive (limbische) Komponente – chronischer Schmerz
`,
  cards: [
    ['Ursprung und Kreuzung der Pyramidenbahn?', '1. Motoneuron im Gyrus praecentralis; Kreuzung von 80–90 % in der Decussatio pyramidum (Medulla)'],
    ['Verlauf der Pyramidenbahn?', 'Cortex → Capsula interna → Hirnstamm → Pyramidenkreuzung → Seitenstrang → Vorderhorn (2. Motoneuron)'],
    ['Zeichen einer zentralen Lähmung?', 'Spastik, gesteigerte Reflexe, Babinski positiv, geringe Atrophie'],
    ['Zeichen einer peripheren Lähmung?', 'schlaffer Tonus, Reflexe ↓/erloschen, ausgeprägte Atrophie, Faszikulationen'],
    ['Aufgabe des extrapyramidalen Systems?', 'Haltemotorik, Muskeltonus, unwillkürliche Begleitbewegungen'],
    ['Qualitäten der Hinterstrangbahn und Kreuzungsort?', 'Tiefensensibilität, feine Berührung, Vibration · Kreuzung in der Medulla oblongata'],
    ['Qualitäten der Vorderseitenstrangbahn und Kreuzungsort?', 'Schmerz, Temperatur, grobe Berührung · Kreuzung auf Segmenthöhe'],
    ['Wohin ziehen die Tractus spinocerebellares?', 'zum Kleinhirn (ipsilateral) – unbewusste Propriozeption'],
    ['Strukturen des limbischen Systems?', 'Hippocampus, Gyrus cinguli, Amygdala, Fornix, Corpora mamillaria, Gyrus parahippocampalis'],
    ['Funktionen des limbischen Systems?', 'Emotionen, Gedächtnisbildung, Motivation, Triebverhalten'],
    ['Romberg-Test positiv – Hinweis?', 'sensible Ataxie (Hinterstrang): Schwanken nimmt bei Augenschluss deutlich zu']
  ],
  quiz: [
    { q: 'Wo kreuzt der Großteil der Pyramidenbahn?', o: ['Capsula interna', 'Pons', 'auf Segmenthöhe im Rückenmark', 'Medulla oblongata'], a: 3 },
    { q: 'Welche Qualität leitet die Vorderseitenstrangbahn?', o: ['Schmerz und Temperatur', 'Vibration', 'Lagesinn', 'feine Berührung'], a: 0 },
    { q: 'Ein positives Babinski-Zeichen spricht für …', o: ['periphere Nervenläsion', 'Läsion des 1. Motoneurons', 'Kleinhirnläsion', 'Muskelerkrankung'], a: 1 },
    { q: 'Welche Struktur ist für die Gedächtnisbildung zentral?', o: ['Amygdala', 'Putamen', 'Hippocampus', 'Vermis'], a: 2 },
    { q: 'Was ist typisch für eine periphere Lähmung?', o: ['Spastik', 'gesteigerte Reflexe', 'Babinski positiv', 'Muskelatrophie und schlaffer Tonus'], a: 3 }
  ],
  oral: [
    { q: 'Beschreiben Sie den Verlauf der Pyramidenbahn und vergleichen Sie zentrale und periphere Lähmung!', a: '1. Motoneuron Gyrus praecentralis → Capsula interna → Hirnstamm → Decussatio (80–90 %) → Tractus corticospinalis lat./ant. → 2. Motoneuron Vorderhorn · Tractus corticonuclearis · Tabelle zentral/peripher mit Beispielen · extrapyramidales System.' },
    { q: 'Erläutern Sie die sensiblen Bahnsysteme und das Prinzip der dissoziierten Empfindungsstörung!', a: 'Hinterstrang (Qualitäten, ungekreuzt bis Medulla) vs. Vorderseitenstrang (Schmerz/Temperatur, Kreuzung segmental) · Thalamus → Gyrus postcentralis · Kleinhirnbahnen · Brown-Séquard als Beispiel · sensible Ataxie (Romberg).' }
  ],
  sources: 'Lehrplan Sachsen LPE 4 (Funktionelle Anatomie: Bahnsysteme, limbisches System); Heft Neuroanatomie.'
});

PHYSIO.topic({
  id: 'ana-ns-hirnnerven',
  subject: 'ana-neuro', lpe: 4, section: 'Peripheres Nervensystem',
  title: 'Die 12 Hirnnervenpaare und ihre Versorgung',
  focus: 'Hirnnerven I–XII mit Qualität, Versorgungsgebiet und Ausfallsymptomatik (Tabelle im Neuro-Heft).',
  body: `
## Übersicht
| Nr. | Name | Qualität | Versorgung / Funktion | Ausfall |
|---|---|---|---|---|
| **I** | **Nn. olfactorii** | sensorisch | Riechen | Anosmie (z. B. nach Schädel-Hirn-Trauma, Parkinson-Frühzeichen) |
| **II** | **N. opticus** | sensorisch | Sehen (Sehnerv → Chiasma opticum → Tractus opticus) | Gesichtsfeldausfälle, Blindheit |
| **III** | **N. oculomotorius** | motorisch + parasympathisch | äußere Augenmuskeln (Mm. recti superior, inferior, medialis, M. obliquus inferior), **M. levator palpebrae**; parasympathisch: M. sphincter pupillae (Pupillenverengung), M. ciliaris (Akkommodation) | Auge steht nach außen-unten, **Ptosis**, weite Pupille (Mydriasis), Doppelbilder |
| **IV** | **N. trochlearis** | motorisch | **M. obliquus superior** (Blick nach unten-innen) | Doppelbilder beim Treppabsteigen/Lesen, Kopfschiefhaltung |
| **V** | **N. trigeminus** – V1 ophthalmicus, V2 maxillaris, V3 mandibularis | sensibel + motorisch (V3) | **Sensibilität des Gesichts**, Hornhaut (Kornealreflex), Mund-/Nasenschleimhaut, Zähne · **Kaumuskulatur** (V3) | Sensibilitätsausfall Gesicht, Kauschwäche; **Trigeminusneuralgie** (Schmerzattacken) |
| **VI** | **N. abducens** | motorisch | **M. rectus lateralis** (Blick nach außen) | Auge weicht nach innen ab, Doppelbilder |
| **VII** | **N. facialis** | motorisch + sensorisch + parasympathisch | **mimische Muskulatur**, M. stapedius, Venter post. digastrici · Geschmack vordere 2/3 der Zunge (Chorda tympani) · Tränen-, Nasen-, Unterkiefer- und Unterzungendrüse | **Fazialisparese** (peripher/zentral), Hyperakusis, Geschmacksstörung, trockenes Auge |
| **VIII** | **N. vestibulocochlearis** | sensorisch | **Hören** (N. cochlearis) und **Gleichgewicht** (N. vestibularis) | Hörverlust, Tinnitus, **Drehschwindel**, Nystagmus, Fallneigung |
| **IX** | **N. glossopharyngeus** | sensorisch + motorisch + parasympathisch | Geschmack hinteres 1/3 der Zunge, Sensibilität Rachen (**Würgereflex** afferent), Schlundmuskulatur, Ohrspeicheldrüse | Schluckstörung, Würgereflex ↓ |
| **X** | **N. vagus** | motorisch + sensibel + **parasympathisch** | Kehlkopf (N. laryngeus recurrens – Stimme), Rachen, Gaumensegel · **Parasympathikus** für Brust- und Bauchorgane (Herz ↓, Bronchokonstriktion, Verdauung ↑) bis zur linken Kolonflexur | **Heiserkeit** (Rekurrensparese), Schluckstörung, Gaumensegel hängt (Kulissenphänomen) |
| **XI** | **N. accessorius** | motorisch | **M. sternocleidomastoideus**, **M. trapezius** | Schulter hängt, Armhebung > 90° ↓, Kopfdrehung zur Gegenseite schwach |
| **XII** | **N. hypoglossus** | motorisch | **Zungenmuskulatur** | Zunge weicht beim Herausstrecken **zur gelähmten Seite** ab, Sprech-/Schluckstörung |

## Merkhilfen
- **Reihenfolge**: „**O**nkel **O**tto **o**rgelt **t**äglich, **t**ante **A**nna **f**ährt **v**orsichtig **g**ern **v**iele **A**lleen **h**inunter“ (Olfactorius, Opticus, Oculomotorius, Trochlearis, Trigeminus, Abducens, Facialis, Vestibulocochlearis, Glossopharyngeus, Vagus, Accessorius, Hypoglossus)
- **Parasympathische Anteile**: **III, VII, IX, X** („1973“)
- **Augenmuskeln**: **LR6 SO4**, Rest III (M. rectus lateralis – VI, M. obliquus superior – IV)

## Austrittsorte am Gehirn
I am Bulbus olfactorius (Frontallappen) · II am Chiasma (Zwischenhirn) · III, IV am **Mittelhirn** (IV als einziger dorsal) · V an der **Pons** · VI, VII, VIII am Kleinhirnbrückenwinkel/Übergang **Pons–Medulla** · IX, X, XI, XII an der **Medulla oblongata** (XI mit spinaler Wurzel aus C1–C5)

> **Physio-Bezug:** Hirnnervenausfälle nach Schlaganfall/SHT (Schlucken, Mimik, Augenbewegungen, Schwindel), vestibuläre Rehabilitation, Akzessoriusparese nach Halslymphknoten-OP.
`,
  cards: [
    ['Hirnnerven I–XII der Reihe nach?', 'Olfactorius, Opticus, Oculomotorius, Trochlearis, Trigeminus, Abducens, Facialis, Vestibulocochlearis, Glossopharyngeus, Vagus, Accessorius, Hypoglossus'],
    ['Welche Hirnnerven führen Parasympathikus?', 'III, VII, IX, X'],
    ['Welche Augenmuskeln innervieren IV und VI?', 'IV: M. obliquus superior · VI: M. rectus lateralis (Rest: III)'],
    ['Ausfall N. oculomotorius?', 'Ptosis, Mydriasis, Bulbus nach außen-unten, Doppelbilder'],
    ['Drei Äste des N. trigeminus?', 'V1 N. ophthalmicus, V2 N. maxillaris, V3 N. mandibularis'],
    ['Welcher Trigeminusast ist auch motorisch und wofür?', 'V3 – Kaumuskulatur'],
    ['Funktionen des N. facialis?', 'mimische Muskulatur, Geschmack vordere 2/3 Zunge, Tränen-/Speicheldrüsen, M. stapedius'],
    ['Funktion des N. vestibulocochlearis?', 'Hören und Gleichgewicht'],
    ['N. vagus – wichtigste Funktionen?', 'Kehlkopf/Stimme (N. recurrens), Schlucken, Parasympathikus der Brust- und Bauchorgane'],
    ['N. accessorius – Muskeln und Ausfall?', 'SCM und Trapezius; Schulter hängt, Armhebung > 90° erschwert'],
    ['Wohin weicht die Zunge bei Hypoglossusparese ab?', 'zur gelähmten Seite'],
    ['Welche Hirnnerven treten an der Medulla oblongata aus?', 'IX, X, XI, XII'],
    ['Welcher Hirnnerv tritt dorsal aus dem Hirnstamm?', 'N. trochlearis (IV)']
  ],
  quiz: [
    { q: 'Welcher Hirnnerv innerviert die Kaumuskulatur?', o: ['N. trigeminus (V3)', 'N. facialis', 'N. hypoglossus', 'N. glossopharyngeus'], a: 0 },
    { q: 'Eine Heiserkeit nach Schilddrüsen-OP deutet auf eine Läsion des …', o: ['N. hypoglossus', 'N. laryngeus recurrens (X)', 'N. accessorius', 'N. facialis'], a: 1 },
    { q: 'Welcher Hirnnerv innerviert den M. rectus lateralis?', o: ['III', 'IV', 'VI', 'VII'], a: 2 },
    { q: 'Welcher Hirnnerv führt KEINE parasympathischen Fasern?', o: ['III', 'VII', 'X', 'XI'], a: 3 },
    { q: 'Drehschwindel und Nystagmus sprechen für eine Störung des …', o: ['N. vestibulocochlearis', 'N. opticus', 'N. trochlearis', 'N. hypoglossus'], a: 0 },
    { q: 'Ptosis und weite Pupille deuten auf eine Läsion des …', o: ['N. abducens', 'N. oculomotorius', 'N. facialis', 'N. trigeminus'], a: 1 }
  ],
  oral: [
    { q: 'Nennen Sie die Hirnnerven mit Funktion und typischen Ausfallerscheinungen!', a: 'I–XII nach Tabelle mit Qualität (sensorisch/motorisch/gemischt/parasympathisch), Versorgung, Ausfall · Merkhilfen (III/VII/IX/X parasympathisch, LR6 SO4) · Austrittsorte · Bezug Schlaganfall/Schlucken/Schwindel.' }
  ],
  sources: 'Lehrplan Sachsen LPE 4 (Hirnnervenpaare und ihre Versorgung); Heft Neuroanatomie (Hirnnerven-Tabelle).'
});

PHYSIO.topic({
  id: 'ana-ns-spinalnerven',
  subject: 'ana-neuro', lpe: 4, section: 'Peripheres Nervensystem',
  title: 'Spinalnerven, Plexus, Dermatome und Kennmuskeln',
  focus: 'Rückenmarksnervenpaare und ihre Versorgung: Plexusbildung, segmentale vs. periphere Innervation, Dermatome, Kennmuskeln, Reflexe – Grundlage der Befundung.',
  body: `
## Spinalnerven
- **31 Paare**: 8 zervikal, 12 thorakal, 5 lumbal, 5 sakral, 1 kokzygeal
- **Rr. posteriores**: segmental zur **autochthonen Rückenmuskulatur** und Rückenhaut
- **Rr. anteriores**:
  - thorakal **segmental** als **Nn. intercostales** (Th1–Th11) und **N. subcostalis** (Th12) → Interkostalmuskeln, Bauchwand, Haut von Brust und Bauch
  - zervikal, lumbal und sakral → **Plexusbildung**

## Plexus
| Plexus | Segmente | wichtige Nerven |
|---|---|---|
| **Plexus cervicalis** | C1–C4 | Ansa cervicalis, **N. phrenicus (C3–C5)**, sensible Halsnerven (Erb-Punkt) |
| **Plexus brachialis** | C5–Th1 | N. axillaris, N. musculocutaneus, **N. radialis**, **N. medianus**, **N. ulnaris**, N. thoracicus longus, N. suprascapularis |
| **Plexus lumbalis** | Th12–L4 | **N. femoralis**, **N. obturatorius**, N. cutaneus femoris lateralis, N. genitofemoralis |
| **Plexus sacralis** | L4–S4 | **N. ischiadicus** (→ N. tibialis, N. fibularis communis), Nn. glutei, **N. pudendus** |

> **Prinzip**: Durch die Plexusbildung erhält ein Muskel Fasern aus **mehreren Segmenten**, und ein Segment versorgt mehrere Muskeln. Deshalb unterscheiden sich **radikuläres** (segmentales) und **peripheres** Ausfallmuster.

## Dermatome (segmentale Hautversorgung) – Orientierungspunkte
| Segment | Region |
|---|---|
| C4 | Schulterhöhe |
| C5 | lateraler Oberarm (Deltaregion) |
| **C6** | radialer Unterarm, **Daumen** |
| **C7** | **Mittelfinger** |
| **C8** | ulnare Hand, **Kleinfinger** |
| Th1 | medialer Unterarm |
| **Th4** | **Mamillenhöhe** |
| Th6 | Proc. xiphoideus |
| **Th10** | **Nabelhöhe** |
| L1 | Leiste |
| **L3** | Knie (ventral-medial) |
| **L4** | medialer Unterschenkel, **medialer Fußrand** |
| **L5** | lateraler Unterschenkel, **Fußrücken, Großzehe** |
| **S1** | **lateraler Fußrand, Ferse, Kleinzehe**, Fußsohle |
| S2 | dorsaler Oberschenkel |
| S3–S5 | Reithosenareal (Gesäß/Perineum) |

## Kennmuskeln und Reflexe
| Segment | Kennmuskel | Reflex |
|---|---|---|
| C4 | Zwerchfell | – |
| **C5** | **M. deltoideus**, M. biceps brachii | **BSR** (C5–C6) |
| **C6** | **M. biceps brachii**, M. brachioradialis, Handgelenksextensoren | **Brachioradialisreflex (BRR)** |
| **C7** | **M. triceps brachii**, M. pronator teres | **TSR** |
| **C8** | Fingerbeuger, kleine Handmuskeln (Hypothenar) | (Trömner) |
| **L3** | **M. quadriceps femoris** | **PSR** (L3–L4) |
| **L4** | M. quadriceps, **M. tibialis anterior** | PSR |
| **L5** | **M. extensor hallucis longus**, M. gluteus medius | (Tibialis-posterior-Reflex) |
| **S1** | **M. triceps surae**, Mm. fibulares, M. gluteus maximus | **ASR** |

> **Klinischer Bezug:** Bandscheibenvorfall L4/L5 komprimiert meist die **Wurzel L5** (Großzehenheberschwäche, Hypästhesie Fußrücken/Großzehe, Fersengang erschwert); Vorfall L5/S1 → **Wurzel S1** (Zehengang erschwert, ASR ↓, lateraler Fußrand). Zervikal: C5/C6 → Wurzel C6, C6/C7 → Wurzel C7.

## Periphere Nervenläsion – Einteilung (Seddon)
- **Neurapraxie**: Leitungsblock ohne Kontinuitätsunterbrechung (Druck) → vollständige Erholung in Tagen bis Wochen
- **Axonotmesis**: Axon durchtrennt, Hüllen erhalten → Regeneration ca. 1 mm/Tag (Waller-Degeneration distal)
- **Neurotmesis**: kompletter Nerv durchtrennt → operative Naht nötig
`,
  cards: [
    ['Wie viele Spinalnervenpaare gibt es?', '31 (8 C, 12 Th, 5 L, 5 S, 1 Co)'],
    ['Wie verlaufen die Rr. anteriores thorakal?', 'segmental als Nn. intercostales (Th1–Th11) und N. subcostalis (Th12)'],
    ['Segmente der vier Plexus?', 'cervicalis C1–C4 · brachialis C5–Th1 · lumbalis Th12–L4 · sacralis L4–S4'],
    ['Dermatom Daumen / Mittelfinger / Kleinfinger?', 'C6 / C7 / C8'],
    ['Dermatom Mamille / Nabel?', 'Th4 / Th10'],
    ['Dermatom Großzehe/Fußrücken vs. lateraler Fußrand?', 'L5 vs. S1'],
    ['Kennmuskel C5 / C6 / C7?', 'C5 Deltoideus · C6 Biceps/Brachioradialis · C7 Triceps'],
    ['Kennmuskel L3/L4 / L5 / S1?', 'L3/4 Quadriceps (L4 Tibialis anterior) · L5 Extensor hallucis longus · S1 Triceps surae'],
    ['Reflexe und Segmente?', 'BSR C5–6 · BRR C6 · TSR C7 · PSR L3–4 · ASR S1'],
    ['Welche Wurzel wird bei einem Vorfall L4/L5 meist komprimiert?', 'L5'],
    ['Zeichen einer Wurzel-S1-Läsion?', 'Zehenstand erschwert, ASR ↓, Hypästhesie lateraler Fußrand/Ferse'],
    ['Radikuläres vs. peripheres Ausfallmuster – Ursache des Unterschieds?', 'Plexusbildung: Muskeln erhalten Fasern aus mehreren Segmenten, Nerven enthalten mehrere Segmente'],
    ['Neurapraxie, Axonotmesis, Neurotmesis?', 'Leitungsblock · Axon durchtrennt, Hüllen intakt · ganzer Nerv durchtrennt'],
    ['Regenerationsgeschwindigkeit peripherer Nerven?', 'ca. 1 mm pro Tag']
  ],
  quiz: [
    { q: 'Welcher Kennmuskel gehört zu L5?', o: ['M. quadriceps', 'M. triceps surae', 'M. extensor hallucis longus', 'M. iliopsoas'], a: 2 },
    { q: 'Welches Dermatom versorgt den Mittelfinger?', o: ['C6', 'C8', 'Th1', 'C7'], a: 3 },
    { q: 'Der Bizepssehnenreflex prüft …', o: ['C5–C6', 'C3–C4', 'C7', 'C8'], a: 0 },
    { q: 'Welches Dermatom liegt auf Nabelhöhe?', o: ['Th4', 'Th10', 'Th7', 'L1'], a: 1 },
    { q: 'Ein Patient kann nicht auf den Zehen stehen, ASR fehlt. Welche Wurzel?', o: ['L3', 'L4', 'S1', 'L5'], a: 2 },
    { q: 'Aus welchen Segmenten bildet sich der Plexus sacralis?', o: ['Th12–L4', 'C5–Th1', 'S2–S5', 'L4–S4'], a: 3 }
  ],
  oral: [
    { q: 'Erläutern Sie die Rückenmarksnervenpaare und ihre Versorgung sowie die Befundung einer Wurzelkompression!', a: 'Spinalnerv, Rr. posteriores/anteriores, Interkostalnerven, Plexus mit Segmenten und Hauptnerven · Dermatome, Kennmuskeln, Reflexe · radikulär vs. peripher · Beispiel Vorfall L4/L5 → L5-Syndrom bzw. L5/S1 → S1-Syndrom.' }
  ],
  sources: 'Lehrplan Sachsen LPE 4 (Rückenmarksnervenpaare und ihre Versorgung).'
});

PHYSIO.topic({
  id: 'ana-ns-vegetativ',
  subject: 'ana-neuro', lpe: 4, section: 'Vegetatives Nervensystem',
  title: 'Vegetatives Nervensystem: Sympathikus und Parasympathikus',
  focus: 'Aufbau (Ursprungsorte, Ganglien, Transmitter) und Wirkungen von Sympathikus und Parasympathikus an den Organen.',
  body: `
## Grundprinzip
- **autonom** (unwillkürlich) → Steuerung von Herz, Gefäßen, Drüsen, glatter Muskulatur, Stoffwechsel
- **zwei Neurone**: **präganglionäres** Neuron (Zellkörper im ZNS) → Umschaltung im **Ganglion** → **postganglionäres** Neuron → Erfolgsorgan
- Oberzentrum: **Hypothalamus**, Hirnstamm; Verknüpfung mit dem limbischen System

## Sympathikus – „fight or flight“ (Leistung, Stress)
- **Ursprung**: **thorakolumbal** – Seitenhörner **Th1–L2/L3**
- Umschaltung meist **nah am Rückenmark** im **Grenzstrang** (Truncus sympathicus, paravertebrale Ganglienkette, zervikal: Ganglion cervicale superius, medium, stellatum) oder in prävertebralen Ganglien (Ganglion coeliacum, mesentericum)
- präganglionär kurz, postganglionär **lang**
- **Transmitter**: präganglionär Acetylcholin, postganglionär **Noradrenalin** (Ausnahme Schweißdrüsen: ACh); **Nebennierenmark** wirkt wie ein sympathisches Ganglion → **Adrenalin** ins Blut

## Parasympathikus – „rest and digest“ (Erholung, Verdauung)
- **Ursprung**: **kraniosakral** – Hirnnervenkerne **III, VII, IX, X** und Seitenhörner **S2–S4**
- Umschaltung **organnah** bzw. in der Organwand → präganglionär **lang**, postganglionär kurz
- **N. vagus (X)**: versorgt Hals-, Brust- und Bauchorgane bis zur **linken Kolonflexur** (Cannon-Böhm-Punkt); danach sakraler Parasympathikus (Colon descendens, Rektum, Blase, Genitale)
- **Transmitter**: prä- und postganglionär **Acetylcholin**

## Wirkungen
| Organ | **Sympathikus** | **Parasympathikus** |
|---|---|---|
| Pupille | **Erweiterung** (Mydriasis) | **Verengung** (Miosis) |
| Speicheldrüsen | wenig, zäher Speichel | viel, dünnflüssiger Speichel |
| Herz | **Frequenz ↑**, Kraft ↑, Überleitung ↑ | **Frequenz ↓** |
| Bronchien | **Erweiterung** | **Verengung**, Schleimsekretion ↑ |
| Blutgefäße | Verengung (Haut, Darm), Erweiterung (Skelettmuskel) → Blutdruck ↑ | (kaum Gefäßinnervation) |
| Magen-Darm | **Peristaltik ↓**, Sekretion ↓, Sphinkteren zu | **Peristaltik ↑**, Sekretion ↑ |
| Leber | **Glykogenabbau** → Blutzucker ↑ | Glykogenaufbau |
| Harnblase | Detrusor erschlafft, Sphinkter internus zu (Speicherung) | **Detrusor kontrahiert** → Entleerung |
| Schweißdrüsen | Schwitzen ↑ | – |
| Haut | Haare aufrichten (M. arrector pili), Gefäßverengung | – |
| Genitale | Ejakulation | Erektion |

> **Merke:** Sympathikus und Parasympathikus wirken an den meisten Organen **antagonistisch**; der Grundtonus bestimmt die Organfunktion.

## Enterisches Nervensystem
„Bauchhirn“: **Plexus myentericus** (Auerbach – Motorik) und **Plexus submucosus** (Meissner – Sekretion, Durchblutung) in der Darmwand; arbeitet weitgehend selbstständig, wird von Sympathikus/Parasympathikus moduliert.

## Physio-Bezug
- **Reflextherapien** (Bindegewebsmassage, Segmentmassage) nutzen **kutiviszerale Reflexe** über das Segment (**Head-Zonen**: Organe projizieren Schmerz auf Hautareale desselben Segments, z. B. Herz → linker Arm/Th1–Th5)
- Entspannungstechniken (Atmung, Wärme) fördern den Parasympathikus
- **Autonome Dysreflexie** bei Querschnitt oberhalb Th6 (Blutdruckkrise) – Notfall
- **Orthostatische Dysregulation** bei Mobilisation (Kreislauf langsam anpassen)
`,
  cards: [
    ['Ursprung des Sympathikus?', 'thorakolumbal: Seitenhörner Th1–L2/L3'],
    ['Ursprung des Parasympathikus?', 'kraniosakral: Hirnnerven III, VII, IX, X und S2–S4'],
    ['Wo wird der Sympathikus umgeschaltet?', 'im Grenzstrang (paravertebral) oder in prävertebralen Ganglien – rückenmarksnah'],
    ['Wo wird der Parasympathikus umgeschaltet?', 'organnah bzw. in der Organwand'],
    ['Transmitter postganglionär Sympathikus / Parasympathikus?', 'Noradrenalin / Acetylcholin'],
    ['Bis wohin versorgt der N. vagus den Darm?', 'bis zur linken Kolonflexur (Cannon-Böhm-Punkt)'],
    ['Wirkung Sympathikus auf Herz, Bronchien, Darm, Pupille?', 'Herz ↑, Bronchien weit, Darm ↓, Pupille weit'],
    ['Wirkung Parasympathikus auf Herz, Bronchien, Darm, Blase?', 'Herz ↓, Bronchien eng, Darm ↑, Blasenentleerung'],
    ['Was ist das Nebennierenmark funktionell?', 'ein umgewandeltes sympathisches Ganglion (Adrenalin ins Blut)'],
    ['Was sind Head-Zonen?', 'Hautareale, auf die Organe über das gemeinsame Segment Schmerz projizieren'],
    ['Teile des enterischen Nervensystems?', 'Plexus myentericus (Auerbach) und Plexus submucosus (Meissner)']
  ],
  quiz: [
    { q: 'Welcher Transmitter wird von postganglionären sympathischen Neuronen meist freigesetzt?', o: ['Noradrenalin', 'Acetylcholin', 'Dopamin', 'Serotonin'], a: 0 },
    { q: 'Was bewirkt der Parasympathikus am Herzen?', o: ['Frequenzsteigerung', 'Frequenzsenkung', 'Kraftsteigerung', 'keine Wirkung'], a: 1 },
    { q: 'Wo liegen die präganglionären Neurone des Sympathikus?', o: ['Hirnstamm', 'Sakralmark S2–S4', 'Seitenhorn Th1–L2', 'Vorderhorn'], a: 2 },
    { q: 'Welche Wirkung hat der Sympathikus auf die Bronchien?', o: ['Verengung', 'Schleimbildung', 'keine', 'Erweiterung'], a: 3 },
    { q: 'Welcher Hirnnerv ist der Hauptnerv des Parasympathikus?', o: ['N. vagus', 'N. facialis', 'N. oculomotorius', 'N. glossopharyngeus'], a: 0 }
  ],
  oral: [
    { q: 'Vergleichen Sie Aufbau und Wirkungen von Sympathikus und Parasympathikus!', a: 'Ursprung (thorakolumbal vs. kraniosakral), Lage der Ganglien, Faserlängen, Transmitter, Nebennierenmark · Wirkungstabelle (Pupille, Herz, Bronchien, Darm, Blase, Gefäße, Stoffwechsel) · enterisches NS · Physio: Reflextherapien/Head-Zonen, Entspannung.' }
  ],
  sources: 'Lehrplan Sachsen LPE 4 (Vegetatives Nervensystem: Sympathicus, Parasympathicus).'
});
