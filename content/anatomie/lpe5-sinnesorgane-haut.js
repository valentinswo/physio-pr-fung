/* Anatomie · LPE 5: Anatomie der Sinnesorgane und der Haut (10 Ustd.)
 * Lehrplan Sachsen: Auge; Gehör- und Gleichgewichtsorgan; Zusammenspiel von Augenmuskeln, Halsmuskeln und
 * Gleichgewichtsorgan; Geruchs- und Geschmacksorgane; Haut und Anhangsgebilde.
 */

PHYSIO.topic({
  id: 'ana-sinne-auge',
  subject: 'ana-neuro', lpe: 5, section: 'Sinnesorgane',
  title: 'Auge: Aufbau, Sehbahn und Augenmuskeln',
  focus: 'Schichten des Augapfels, Linse/Akkommodation, Netzhaut, Sehbahn mit Gesichtsfeldausfällen, äußere Augenmuskeln mit Innervation, Schutzeinrichtungen.',
  body: `
## Augapfel (Bulbus oculi) – drei Schichten
| Schicht | Anteile | Funktion |
|---|---|---|
| **äußere Augenhaut** (Tunica fibrosa) | **Sklera** (Lederhaut, weiß) · **Cornea** (Hornhaut, durchsichtig, gefäßfrei, stark sensibel – V1) | Form, Schutz; Cornea = stärkste Lichtbrechung |
| **mittlere Augenhaut** (Tunica vasculosa, Uvea) | **Choroidea** (Aderhaut, Ernährung der Netzhaut) · **Corpus ciliare** (Ziliarkörper: M. ciliaris, Kammerwasserbildung) · **Iris** (Regenbogenhaut mit Pupille) | Ernährung, Akkommodation, Blende |
| **innere Augenhaut** (Tunica interna) | **Retina** (Netzhaut) | Lichtwahrnehmung |

## Lichtbrechender Apparat
- **Cornea** → **vordere Augenkammer** (Kammerwasser) → **Pupille** → **Linse** → **Glaskörper** (Corpus vitreum) → Retina
- **Kammerwasser**: Bildung im Ziliarkörper → hintere → vordere Kammer → Abfluss im Kammerwinkel (Schlemm-Kanal); Abflussstörung → **Glaukom** (grüner Star, Augeninnendruck ↑)
- **Linse**: an Zonulafasern aufgehängt; **Akkommodation** (Nahsehen): **M. ciliaris kontrahiert** (Parasympathikus, N. III) → Zonulafasern erschlaffen → Linse rundet sich (Brechkraft ↑); im Alter Elastizitätsverlust (**Presbyopie**); Linsentrübung = **Katarakt** (grauer Star)
- **Pupille**: **M. sphincter pupillae** (Parasympathikus, III) → Verengung; **M. dilatator pupillae** (Sympathikus) → Erweiterung; Pupillenreflex auf Licht

## Netzhaut (Retina)
- **Photorezeptoren**: **Stäbchen** (ca. 120 Mio., hell-dunkel, Dämmerungssehen, Peripherie) und **Zapfen** (ca. 6 Mio., Farb- und Scharfsehen, konzentriert in der **Fovea centralis** der Macula lutea – Stelle des schärfsten Sehens)
- Umschaltung: Photorezeptor → bipolare Zelle → Ganglienzelle (Axone bilden den **N. opticus**)
- **Papille** (Discus n. optici, blinder Fleck): Austritt des Sehnervs, keine Rezeptoren
- Versorgung: A. centralis retinae (aus A. ophthalmica)

## Sehbahn
**Retina → N. opticus → Chiasma opticum** (Kreuzung der Fasern der **nasalen** Netzhauthälften = temporale Gesichtsfelder) **→ Tractus opticus → Corpus geniculatum laterale** (Thalamus) **→ Sehstrahlung → primäre Sehrinde (Okzipitallappen)**
| Läsionsort | Ausfall |
|---|---|
| N. opticus (einseitig) | Blindheit des betroffenen Auges |
| Chiasma (Mitte, z. B. Hypophysentumor) | **bitemporale Hemianopsie** („Scheuklappen“) |
| Tractus opticus / Sehstrahlung / Sehrinde | **homonyme Hemianopsie** der Gegenseite (z. B. nach Posteriorinfarkt) |

## Äußere Augenmuskeln
| Muskel | Hauptfunktion | Innervation |
|---|---|---|
| M. rectus superior | Blick nach oben | N. oculomotorius (III) |
| M. rectus inferior | Blick nach unten | III |
| M. rectus medialis | Blick nach innen (Adduktion) | III |
| **M. rectus lateralis** | Blick nach außen (Abduktion) | **N. abducens (VI)** |
| **M. obliquus superior** | Blick nach unten-innen (Senkung in Adduktion), Innenrollung | **N. trochlearis (IV)** |
| M. obliquus inferior | Blick nach oben-innen, Außenrollung | III |
| M. levator palpebrae superioris | Oberlid heben | III (+ glatter Anteil sympathisch) |

## Schutz- und Hilfseinrichtungen
Augenhöhle (Orbita, Fettkörper), **Augenlider** (M. orbicularis oculi – N. VII, Lidschlag), Wimpern, Augenbrauen, **Bindehaut** (Konjunktiva), **Tränenapparat** (Tränendrüse oben-lateral → Tränenfilm → Tränenpünktchen → Tränennasengang → unterer Nasengang), **Kornealreflex** (afferent V1, efferent VII)
`,
  cards: [
    ['Drei Schichten des Augapfels?', 'äußere (Sklera, Cornea), mittlere (Choroidea, Ziliarkörper, Iris), innere (Retina)'],
    ['Wo findet die stärkste Lichtbrechung statt?', 'an der Cornea'],
    ['Wie funktioniert die Akkommodation fürs Nahsehen?', 'M. ciliaris kontrahiert → Zonulafasern entspannt → Linse rundet sich → Brechkraft ↑'],
    ['Stäbchen vs. Zapfen?', 'Stäbchen: hell-dunkel, Dämmerung, Peripherie · Zapfen: Farbe, Schärfe, Fovea centralis'],
    ['Was ist der blinde Fleck?', 'Papille – Austrittsstelle des N. opticus ohne Rezeptoren'],
    ['Verlauf der Sehbahn?', 'Retina → N. opticus → Chiasma → Tractus opticus → Corpus geniculatum laterale → Sehstrahlung → Okzipitallappen'],
    ['Welche Fasern kreuzen im Chiasma?', 'die der nasalen Netzhauthälften (temporale Gesichtsfelder)'],
    ['Ausfall bei Chiasmaläsion?', 'bitemporale Hemianopsie'],
    ['Ausfall bei Läsion des rechten Tractus opticus?', 'homonyme Hemianopsie nach links'],
    ['Augenmuskeln von IV und VI?', 'IV: M. obliquus superior · VI: M. rectus lateralis'],
    ['Pupillenverengung/-erweiterung – Muskeln und Innervation?', 'M. sphincter pupillae (Parasympathikus, III) · M. dilatator pupillae (Sympathikus)'],
    ['Glaukom vs. Katarakt?', 'Glaukom: Augeninnendruck ↑ (Kammerwasserabfluss gestört) · Katarakt: Linsentrübung']
  ],
  quiz: [
    { q: 'Wo liegt die Stelle des schärfsten Sehens?', o: ['Fovea centralis', 'Papille', 'Ora serrata', 'Iris'], a: 0 },
    { q: 'Ein Hypophysentumor drückt auf das Chiasma. Welcher Ausfall?', o: ['homonyme Hemianopsie', 'bitemporale Hemianopsie', 'einseitige Blindheit', 'Doppelbilder'], a: 1 },
    { q: 'Welcher Muskel wird vom N. abducens innerviert?', o: ['M. rectus medialis', 'M. obliquus superior', 'M. rectus lateralis', 'M. levator palpebrae'], a: 2 },
    { q: 'Bei der Akkommodation auf die Nähe …', o: ['erschlafft der M. ciliaris', 'flacht die Linse ab', 'erweitert sich die Pupille', 'kontrahiert der M. ciliaris'], a: 3 },
    { q: 'Welche Schicht gehört zur mittleren Augenhaut?', o: ['Choroidea', 'Sklera', 'Cornea', 'Retina'], a: 0 }
  ],
  oral: [
    { q: 'Beschreiben Sie Aufbau des Auges und Verlauf der Sehbahn mit typischen Ausfällen!', a: 'Schichten mit Anteilen · lichtbrechender Apparat, Akkommodation, Pupille · Retina (Stäbchen/Zapfen, Fovea, Papille) · Sehbahn mit Kreuzung · Ausfälle (Opticus, Chiasma, Tractus/Sehrinde) · Augenmuskeln und Innervation · Schutzeinrichtungen.' }
  ],
  sources: 'Lehrplan Sachsen LPE 5 (Auge).'
});

PHYSIO.topic({
  id: 'ana-sinne-ohr-gleichgewicht',
  subject: 'ana-neuro', lpe: 5, section: 'Sinnesorgane',
  title: 'Gehör- und Gleichgewichtsorgan + Zusammenspiel mit Augen- und Halsmuskeln',
  focus: 'Äußeres/Mittel-/Innenohr, Hörvorgang, Vestibularapparat (Bogengänge, Makulaorgane), vestibulookulärer und vestibulospinaler Reflex, Zusammenspiel von Augenmuskeln, Halsmuskeln und Gleichgewichtsorgan (Lehrplan explizit).',
  body: `
## Äußeres Ohr
Ohrmuschel (elastischer Knorpel) und **äußerer Gehörgang** (Meatus acusticus externus) bis zum **Trommelfell** (Membrana tympani) → Schallleitung

## Mittelohr
- **Paukenhöhle** (Cavitas tympani) im Felsenbein mit den **Gehörknöchelchen**: **Hammer** (Malleus, am Trommelfell) – **Amboss** (Incus) – **Steigbügel** (Stapes, im ovalen Fenster)
- **Impedanzanpassung**: Übertragung des Schalls von Luft auf Flüssigkeit (Hebel + Flächenverhältnis Trommelfell/ovales Fenster ca. 20:1)
- **M. stapedius** (N. VII) und M. tensor tympani (V3): Schutz bei Lärm
- **Tuba auditiva** (Ohrtrompete, Eustachi-Röhre) → Nasenrachen: Druckausgleich (Schlucken, Gähnen)

## Innenohr (Labyrinth) im Felsenbein
Knöchernes Labyrinth mit Perilymphe, darin häutiges Labyrinth mit Endolymphe:
### Hörorgan – Schnecke (Cochlea)
- 2,5 Windungen; Scala vestibuli – **Ductus cochlearis** (Scala media) mit dem **Corti-Organ** (Haarzellen auf der Basilarmembran) – Scala tympani
- **Hörvorgang**: Schall → Trommelfell → Gehörknöchelchen → ovales Fenster → Wanderwelle der Perilymphe → Auslenkung der Basilarmembran → Abscherung der **Haarzellen** → Erregung → **N. cochlearis** → Hörbahn → primäre Hörrinde (Temporallappen)
- Tonotopie: hohe Frequenzen an der Basis, tiefe an der Spitze; Hörbereich ca. 16 Hz–20 kHz
- Schwerhörigkeit: Schallleitungs- (äußeres/Mittelohr) vs. Schallempfindungsstörung (Innenohr/Nerv)

### Gleichgewichtsorgan – Vestibularapparat
| Anteil | Bau | registriert |
|---|---|---|
| **3 Bogengänge** (Ductus semicirculares: anterior, posterior, lateralis) | stehen etwa senkrecht zueinander (3 Raumebenen); in den Ampullen **Cupula** mit Haarzellen | **Drehbeschleunigungen** (Kopfrotation) – Endolymphe bleibt träge zurück und lenkt die Cupula aus |
| **Makulaorgane**: **Utriculus** (Macula horizontal) und **Sacculus** (Macula vertikal) | Haarzellen mit **Otolithenmembran** (Kalkkristalle) | **Linearbeschleunigungen** und **Lage des Kopfes im Schwerefeld** |

→ **N. vestibularis** (VIII) → **Vestibulariskerne** (Hirnstamm) → Verbindungen zu Kleinhirn, Augenmuskelkernen, Rückenmark (Tractus vestibulospinalis), Thalamus/Cortex

**Störungen**: Drehschwindel, Nystagmus, Fallneigung, Übelkeit; z. B. **benigner paroxysmaler Lagerungsschwindel (BPLS)** – Otolithen in einem Bogengang (Therapie: Befreiungsmanöver), Neuritis vestibularis, Morbus Menière

## Zusammenspiel von Augenmuskeln, Halsmuskeln und Gleichgewichtsorgan
Ziel: **stabiles Bild auf der Netzhaut** und **aufrechte Kopf- und Körperhaltung** bei Bewegung.
1. **Vestibulookulärer Reflex (VOR)**: Kopfdrehung → Bogengänge → Vestibulariskerne → **Augenmuskelkerne (III, IV, VI)** über den Fasciculus longitudinalis medialis → Augen bewegen sich **gleich schnell entgegengesetzt** zur Kopfbewegung → Blick bleibt auf dem Ziel (Puppenkopfphänomen). Bei anhaltender Drehung: **Nystagmus** (langsame Folge-, schnelle Rückstellbewegung).
2. **Vestibulospinaler Reflex**: Vestibulariskerne → Tractus vestibulospinalis → **Hals-, Rumpf- und Extremitätenmuskulatur** (v. a. Extensoren) → Gleichgewichtsreaktionen, Stellreflexe (Kopf wird senkrecht gehalten)
3. **Vestibulokollischer Reflex**: Gleichgewichtsorgan → **Halsmuskeln** stabilisieren den Kopf im Raum
4. **Zervikookulärer und zervikale Reflexe**: **Propriozeptoren der Nackenmuskeln** (sehr dichte Muskelspindeln in den **Mm. suboccipitales**!) und Kopfgelenke melden die Stellung des Kopfes zum Rumpf → beeinflussen Augen- und Haltungsmotorik (tonische Halsreflexe beim Säugling)
5. **Optokinetik**: Augen melden Bewegung der Umwelt → ergänzt das Vestibularsystem
6. **Kleinhirn** (Vestibulocerebellum) integriert alle Informationen und passt die Reflexe an (Lernen, Kompensation)

> **Physio-Bezug:** Gleichgewicht = Zusammenspiel von **Vestibularsystem, Sehen und Propriozeption** (Füße, Gelenke, **HWS**). Zervikogener Schwindel bei HWS-Störungen; vestibuläre Rehabilitation (Blickstabilisationsübungen, Habituation), Gleichgewichtstraining mit Reduktion visueller/propriozeptiver Information (Augen zu, weiche Unterlage).
`,
  cards: [
    ['Gehörknöchelchen von außen nach innen?', 'Hammer (Malleus) – Amboss (Incus) – Steigbügel (Stapes)'],
    ['Funktion des Mittelohrs?', 'Impedanzanpassung: Schallübertragung von Luft auf Flüssigkeit'],
    ['Funktion der Tuba auditiva?', 'Druckausgleich zwischen Mittelohr und Nasenrachen'],
    ['Wo liegt das Hörorgan und wie heißt es?', 'in der Cochlea (Schnecke) – Corti-Organ mit Haarzellen'],
    ['Was registrieren die Bogengänge?', 'Drehbeschleunigungen'],
    ['Was registrieren Utriculus und Sacculus?', 'Linearbeschleunigungen und Lage des Kopfes im Schwerefeld (Otolithen)'],
    ['Welcher Nerv leitet die Gleichgewichtsinformation?', 'N. vestibularis (Teil des N. VIII)'],
    ['Was ist der vestibulookuläre Reflex?', 'Kopfbewegung → Augen bewegen sich gleich schnell entgegengesetzt → stabiles Netzhautbild'],
    ['Was bewirkt der vestibulospinale Reflex?', 'Aktivierung von Hals-, Rumpf- und Extremitätenmuskeln für Gleichgewicht und Haltung'],
    ['Welche Halsmuskeln haben besonders viele Muskelspindeln?', 'Mm. suboccipitales (Kopfstellung zum Rumpf)'],
    ['Drei Säulen des Gleichgewichts?', 'Vestibularsystem, visuelles System, Propriozeption (inkl. HWS)'],
    ['Was ist BPLS?', 'benigner paroxysmaler Lagerungsschwindel – Otolithen im Bogengang; Therapie Befreiungsmanöver']
  ],
  quiz: [
    { q: 'Welcher Teil des Vestibularapparats registriert Drehbeschleunigungen?', o: ['Utriculus', 'Bogengänge', 'Sacculus', 'Cochlea'], a: 1 },
    { q: 'Welches Gehörknöchelchen sitzt im ovalen Fenster?', o: ['Hammer', 'Amboss', 'Steigbügel', 'keines'], a: 2 },
    { q: 'Beim vestibulookulären Reflex bewegen sich die Augen …', o: ['in Richtung der Kopfbewegung', 'entgegengesetzt zur Kopfbewegung', 'gar nicht', 'nur nach oben'], a: 1 },
    { q: 'Über welche Bahn wirkt das Gleichgewichtsorgan auf die Rumpf- und Beinmuskulatur?', o: ['Tractus corticospinalis', 'Tractus spinothalamicus', 'Fasciculus gracilis', 'Tractus vestibulospinalis'], a: 3 },
    { q: 'Wo liegen die Gleichgewichts- und Hörorgane?', o: ['Felsenbein (Os temporale)', 'Os sphenoidale', 'Os occipitale', 'Os ethmoidale'], a: 0 }
  ],
  oral: [
    { q: 'Erläutern Sie das Zusammenspiel von Augenmuskeln, Halsmuskeln und Gleichgewichtsorgan!', a: 'Aufbau Vestibularapparat (Bogengänge: Drehung; Makulaorgane: Linear/Schwerkraft) · N. vestibularis → Vestibulariskerne · VOR (Augenmuskelkerne III, IV, VI, Nystagmus) · vestibulospinaler/-kollischer Reflex (Halsmuskeln, Extensoren) · Nackenpropriozeption (Suboccipitales) · Kleinhirn · Physio: Gleichgewichtstraining, zervikogener Schwindel, BPLS.' }
  ],
  sources: 'Lehrplan Sachsen LPE 5 (Gehör- und Gleichgewichtsorgan; Zusammenspiel von Augenmuskeln, Halsmuskeln und Gleichgewichtsorgan).'
});

PHYSIO.topic({
  id: 'ana-sinne-geruch-geschmack',
  subject: 'ana-neuro', lpe: 5, section: 'Sinnesorgane',
  title: 'Geruchs- und Geschmacksorgan',
  focus: 'Riechschleimhaut und Riechbahn (N. I), Geschmacksknospen, Geschmacksqualitäten und Innervation (VII, IX, X).',
  body: `
## Geruchsorgan
- **Riechschleimhaut** (Regio olfactoria) im Dach der Nasenhöhle (obere Nasenmuschel, Septum), ca. 5 cm² je Seite
- **Riechzellen** = primäre Sinneszellen (bipolare Nervenzellen, regenerieren lebenslang) mit Zilien im Schleim
- Axone bilden die **Nn. olfactorii (I)** → durch die **Lamina cribrosa** → **Bulbus olfactorius** → Tractus olfactorius → Riechrinde (Temporallappen) und **limbisches System** (Amygdala) – **ohne** obligate Thalamusumschaltung → starke emotionale Wirkung von Gerüchen, Erinnerungen
- Riechstörung (**Anosmie**): nach SHT (Abriss an der Lamina cribrosa), Virusinfekt, früh bei Parkinson/Alzheimer
- Riechen beeinflusst den Geschmack („Aroma“)

## Geschmacksorgan
- **Geschmacksknospen** (ca. 2.000–5.000) mit sekundären Sinneszellen, v. a. in den **Zungenpapillen**: Wallpapillen (Grenze vorderes/hinteres Drittel), Blätterpapillen (seitlich), Pilzpapillen (vorne); Fadenpapillen haben **keine** Geschmacksknospen (Tastsinn)
- auch an Gaumen, Rachen, Kehldeckel
- **5 Grundqualitäten**: **süß, sauer, salzig, bitter, umami** (+ Fettsäuren diskutiert); alle Qualitäten an der gesamten Zunge wahrnehmbar (die alte „Zungenkarte“ gilt als überholt)
- **Innervation**:
  - vordere **2/3 der Zunge**: **N. facialis (VII)** über die Chorda tympani
  - hinteres **1/3**: **N. glossopharyngeus (IX)**
  - Kehldeckel/Rachen: **N. vagus (X)**
  - (Allgemeinsensibilität vordere 2/3: N. lingualis aus V3; Motorik der Zunge: N. hypoglossus XII)
- Geschmacksbahn → Nucleus tractus solitarii (Hirnstamm) → Thalamus → Inselrinde/Gyrus postcentralis
- **Funktion**: Nahrungskontrolle (bitter/sauer = Warnung), reflektorische Speichel- und Magensaftsekretion
`,
  cards: [
    ['Wo liegt die Riechschleimhaut?', 'im Dach der Nasenhöhle (Regio olfactoria)'],
    ['Weg der Riechbahn?', 'Riechzellen → Nn. olfactorii durch Lamina cribrosa → Bulbus olfactorius → Riechrinde + limbisches System'],
    ['Besonderheit der Riechbahn?', 'keine obligate Thalamusumschaltung, enge Verbindung zum limbischen System (Emotion, Erinnerung)'],
    ['Fünf Geschmacksqualitäten?', 'süß, sauer, salzig, bitter, umami'],
    ['Welche Papillen haben keine Geschmacksknospen?', 'Fadenpapillen'],
    ['Geschmacksinnervation vordere 2/3 und hinteres 1/3 der Zunge?', 'vorne: N. facialis (Chorda tympani) · hinten: N. glossopharyngeus'],
    ['Welcher Nerv bewegt die Zunge?', 'N. hypoglossus (XII)'],
    ['Häufige Ursache einer Anosmie nach Unfall?', 'Abriss der Riechfäden an der Lamina cribrosa (Schädel-Hirn-Trauma)']
  ],
  quiz: [
    { q: 'Welcher Nerv vermittelt den Geschmack im hinteren Zungendrittel?', o: ['N. facialis', 'N. glossopharyngeus', 'N. hypoglossus', 'N. trigeminus'], a: 1 },
    { q: 'Durch welche Struktur ziehen die Riechfäden?', o: ['Canalis opticus', 'Foramen rotundum', 'Lamina cribrosa', 'Foramen ovale'], a: 2 },
    { q: 'Welche Zungenpapillen dienen v. a. dem Tastsinn?', o: ['Wallpapillen', 'Pilzpapillen', 'Blätterpapillen', 'Fadenpapillen'], a: 3 }
  ],
  oral: [
    { q: 'Beschreiben Sie Geruchs- und Geschmacksorgan mit Innervation!', a: 'Riechschleimhaut, Riechzellen (primär, regenerativ), Nn. olfactorii, Lamina cribrosa, Bulbus, limbische Verbindung · Geschmacksknospen, Papillen, 5 Qualitäten · Innervation VII/IX/X + V3 (Sensibilität) + XII (Motorik).' }
  ],
  sources: 'Lehrplan Sachsen LPE 5 (Geruchs- und Geschmacksorgane).'
});

PHYSIO.topic({
  id: 'ana-sinne-haut',
  subject: 'ana-neuro', lpe: 5, section: 'Haut',
  title: 'Haut und Anhangsgebilde',
  focus: 'Schichtenaufbau (Epidermis, Dermis, Subcutis), Funktionen, Hautrezeptoren, Anhangsgebilde (Haare, Nägel, Drüsen) – Bezug zu Massage, Dekubitus, Wundheilung.',
  body: `
## Funktionen der Haut
Größtes Organ (ca. 1,5–2 m², ca. 16 % des Körpergewichts inkl. Subcutis):
**Schutz** (mechanisch, chemisch, UV, Keime – Säureschutzmantel pH ~5,5), **Wärmeregulation** (Durchblutung, Schwitzen), **Sinnesorgan** (Tast-, Druck-, Vibrations-, Temperatur-, Schmerzempfindung), **Wasserhaushalt** (Verdunstungsschutz), **Speicher** (Fett), **Vitamin-D-Bildung**, Immunabwehr (Langerhans-Zellen), Kommunikation (Erröten, Mimik)

## Schichten
### Epidermis (Oberhaut) – mehrschichtig verhorntes Plattenepithel, gefäßfrei
von innen nach außen:
1. **Stratum basale** (Teilung, Melanozyten → Pigment, Merkel-Zellen)
2. **Stratum spinosum** (Stachelzellschicht, Desmosomen, Langerhans-Zellen)
3. **Stratum granulosum** (Körnerzellschicht, Beginn der Verhornung)
4. (Stratum lucidum – nur an Leistenhaut: Handflächen, Fußsohlen)
5. **Stratum corneum** (Hornschicht, abgestorbene Zellen, Barriere)
- Erneuerung ca. **4 Wochen**

### Dermis (Corium, Lederhaut) – Bindegewebe
- **Stratum papillare**: lockeres Bindegewebe, Papillen verzahnen mit der Epidermis, **Kapillaren** (Ernährung der Epidermis), Meissner-Körperchen
- **Stratum reticulare**: **straffes geflechtartiges Bindegewebe** (Kollagen + elastische Fasern) → Reißfestigkeit, Elastizität; **Spaltlinien** (Langer-Linien) – Schnittführung bei OP
- enthält Gefäße, Nerven, Rezeptoren, Haarfollikel, Drüsen

### Subcutis (Unterhaut)
- lockeres Bindegewebe + **Fettgewebe** (Wärmeisolation, Energiespeicher, Polster); Verschiebeschicht zur Körperfaszie; Vater-Pacini-Körperchen
- Lokalisation von Ödemen; Injektionsort (subkutan)

## Hautrezeptoren (Mechano-, Thermo-, Nozizeptoren)
| Rezeptor | Lage | Wahrnehmung |
|---|---|---|
| **Merkel-Zellen** | Stratum basale | Druck (langsam adaptierend), Form |
| **Meissner-Tastkörperchen** | Papillen der Dermis (v. a. Fingerkuppen, Lippen) | Berührung (schnell adaptierend) |
| **Ruffini-Körperchen** | Dermis | Dehnung (langsam adaptierend) |
| **Vater-Pacini-Lamellenkörperchen** | Subcutis | **Vibration** (sehr schnell adaptierend) |
| Haarfollikelrezeptoren | um Haarwurzel | Berührung/Bewegung der Haare |
| **freie Nervenendigungen** | Epidermis/Dermis | **Schmerz** (Nozizeptoren), Temperatur (Kälte-/Wärmerezeptoren), Juckreiz |

## Anhangsgebilde
- **Haare**: Haarschaft, Haarwurzel im **Haarfollikel**, Haarzwiebel (Matrix), **M. arrector pili** (glatter Muskel, Sympathikus → „Gänsehaut“) und Talgdrüse
- **Nägel**: verhornte Platten auf dem Nagelbett, Wachstum von der Nagelmatrix (ca. 3 mm/Monat); Veränderungen als Krankheitszeichen (Uhrglasnägel)
- **Drüsen**:
  - **Talgdrüsen** (holokrin, am Haarfollikel) – Hautfett, Geschmeidigkeit
  - **ekkrine Schweißdrüsen** (fast überall, v. a. Hand/Fuß/Stirn) – Wärmeregulation (Sympathikus, cholinerg)
  - **apokrine Duftdrüsen** (Achsel, Genitalregion) – ab Pubertät
  - **Brustdrüse** (umgewandelte apokrine Drüse)

## Physio-Bezug
- **Massage** wirkt über Haut-, Unterhaut- und Bindegewebsrezeptoren (Durchblutung, Tonus, Schmerzdämpfung); **Bindegewebsmassage/Reflexzonen** über kutiviszerale Reflexe
- **Dekubitus**: Druck > Kapillardruck über Knochenvorsprüngen (Sacrum, Ferse, Trochanter) → Ischämie → Prophylaxe durch Lagerungswechsel
- **Narben**: Narbenmobilisation (Verschieblichkeit der Schichten), Spaltlinien
- **Wundheilungsphasen**: Entzündung (0–5 Tage) → Proliferation (bis ca. 3 Wochen) → Umbau/Remodeling (Monate) – Belastungsdosierung
- Sensibilitätsprüfung (spitz/stumpf, warm/kalt, Vibration mit Stimmgabel) bei neurologischer Befundung
`,
  cards: [
    ['Funktionen der Haut?', 'Schutz, Wärmeregulation, Sinnesorgan, Wasserhaushalt, Speicher, Vitamin-D-Bildung, Immunabwehr, Kommunikation'],
    ['Drei Hauptschichten der Haut?', 'Epidermis – Dermis (Corium) – Subcutis'],
    ['Schichten der Epidermis von innen nach außen?', 'Stratum basale, spinosum, granulosum, (lucidum), corneum'],
    ['Wie lange dauert die Erneuerung der Epidermis?', 'ca. 4 Wochen'],
    ['Woraus besteht das Stratum reticulare der Dermis?', 'straffem geflechtartigem Bindegewebe (Kollagen + elastische Fasern)'],
    ['Welcher Rezeptor nimmt Vibration wahr und wo liegt er?', 'Vater-Pacini-Körperchen in der Subcutis'],
    ['Wo liegen Meissner-Körperchen und was registrieren sie?', 'in den Dermispapillen; Berührung (schnell adaptierend)'],
    ['Schmerzrezeptoren der Haut?', 'freie Nervenendigungen (Nozizeptoren)'],
    ['Funktion des M. arrector pili und Innervation?', 'Aufrichten der Haare („Gänsehaut“), Sympathikus'],
    ['Talg- vs. Schweißdrüsen?', 'Talgdrüsen am Haarfollikel (Hautfett) · ekkrine Schweißdrüsen: Wärmeregulation'],
    ['Prädilektionsstellen für Dekubitus?', 'Sacrum, Fersen, Trochanter major, Sitzbeinhöcker, Hinterkopf, Ellenbogen'],
    ['Phasen der Wundheilung?', 'Entzündung – Proliferation – Remodeling (Umbau)']
  ],
  quiz: [
    { q: 'Welche Schicht der Haut ist gefäßfrei?', o: ['Epidermis', 'Stratum papillare', 'Stratum reticulare', 'Subcutis'], a: 0 },
    { q: 'Welcher Rezeptor registriert Vibration?', o: ['Merkel-Zelle', 'Vater-Pacini-Körperchen', 'Meissner-Körperchen', 'freie Nervenendigung'], a: 1 },
    { q: 'In welcher Epidermisschicht finden Zellteilungen statt?', o: ['Stratum corneum', 'Stratum granulosum', 'Stratum basale', 'Stratum lucidum'], a: 2 },
    { q: 'Welches Epithel bildet die Epidermis?', o: ['einschichtiges Plattenepithel', 'Übergangsepithel', 'Flimmerepithel', 'mehrschichtig verhorntes Plattenepithel'], a: 3 },
    { q: 'Das Stratum lucidum kommt vor …', o: ['nur an Handflächen und Fußsohlen', 'überall', 'nur im Gesicht', 'nur an behaarter Haut'], a: 0 }
  ],
  oral: [
    { q: 'Beschreiben Sie Aufbau und Funktionen der Haut und ihre Bedeutung für die Physiotherapie!', a: 'Funktionen · Epidermis (Schichten, Zellen, Erneuerung) · Dermis (papillare/reticulare, Spaltlinien) · Subcutis · Rezeptoren mit Lage und Qualität · Anhangsgebilde · Physio: Massage/Reflexzonen, Dekubitus, Narben, Wundheilung, Sensibilitätsprüfung.' }
  ],
  sources: 'Lehrplan Sachsen LPE 5 (Haut und Anhangsgebilde).'
});
