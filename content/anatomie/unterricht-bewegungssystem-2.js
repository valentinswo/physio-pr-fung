/* Anatomie - Bewegungssystem: Ergaenzungen aus den Heften "Anatomie-Bewegungssystem" (Teil 2: obere Extremitaet, Koerperstamm, Kopf). */

/* ---------- Obere Extremität (Hefte 3 und 4) ---------- */

PHYSIO.extend('ana-oe-knochen', {
  body: `
## Aus deinem Unterricht: Knochen der oberen Extremität
Fokus der oberen Extremität ist die **Greiffunktion**: Mobilität, Feinmotorik, Stützfunktion (Transfer, Stütz) – insgesamt ein instabileres Stützgebilde als die untere Extremität.
- **Clavicula**: S-förmiger Röhrenknochen (mediale Krümmung größer, nach ventral); Extremitas sternalis verdickt, Extremitas acromialis abgeplattet; **verknöchert als erster Knochen (6. Embryonalwoche)** – Mittelteil desmal, gelenkbildende Enden chondral; Facies articularis sternalis sattelförmig (nicht ganz kongruent zur Incisura clavicularis), Facies articularis acromialis plan/oval; Tuberculum conoideum und Linea trapezoidea (Bandansätze zur Scapula), Sulcus m. subclavii, Impressio lig. costoclavicularis
- **Sternum**: Manubrium (Incisura jugularis, Incisurae claviculares, Incisura costalis I) – Corpus (Incisurae costales 2–7) – Processus xiphoideus (oft gespalten oder gelocht); Angulus sterni = Höhe der 2. Rippe
- **Scapula**: platter, dreieckiger Knochen mit 3 Margines (medialis, lateralis – verdickt, superior) und 3 Anguli; Cavitas glenoidalis am Angulus lateralis über das Collum scapulae; **Tuberculum supraglenoidale** (langer Bicepskopf) und **infraglenoidale** (langer Tricepskopf); Facies costalis mit Fossa subscapularis, Facies posterior mit Fossa supra- und infraspinata, getrennt durch die **Spina scapulae** (aufsteigender Kamm, mündet ins **Acromion** = Schulterdach); **Processus coracoideus** (Rabenschnabelfortsatz) entspringt am Collum und überragt die Cavitas von ventral, das Acromion von lateral-cranial-dorsal; Incisura scapulae
- **Humerus**: Caput (Halbkugel, Radius ca. 2,5 cm, bikonvex), **Inklinationswinkel ca. 135°** (Kopf/Schaft), **Retrotorsion 14–20°** gegenüber der Epicondylenachse; Collum anatomicum; Tuberculum majus (lateral) und minus (ventral) mit Sulcus intertubercularis und Cristae tuberculi majoris/minoris; **Collum chirurgicum** (distal der Tubercula) – typische Frakturstelle; Tuberositas deltoidea, dorsal Sulcus n. radialis; distal Trochlea humeri (medial) und Capitulum humeri, Epicondylus medialis/lateralis, Fossa olecrani (dorsal) und Fossa coronoidea (ventral)
- **Hand**: 8 Ossa carpi in zwei Reihen – Merksatz „**Es fuhr ein Kahn im Mondenschein im Dreieck um das Erbsenbein. Vieleck groß und Vieleck klein, am Kopf da muss ein Haken sein.**“ = scaphoideum, lunatum, triquetrum, pisiforme · trapezium, trapezoideum, capitatum, hamatum (mit Hamulus); englisch „Some lovers try positions that they can't handle“. 5 Ossa metacarpalia (Basis, Corpus, Caput; 2 Sesambeine am Caput I), Phalanges 5 proximales, 4 mediae, 5 distales (Tuberositas phalangis distalis)
`,
  cards: [
    ['Welcher Knochen verknöchert als erster?', 'die Clavicula (6. Embryonalwoche; Mittelteil desmal)'],
    ['Wo entspringen langer Biceps- und langer Tricepskopf?', 'Tuberculum supraglenoidale bzw. infraglenoidale scapulae'],
    ['Inklinations- und Retrotorsionswinkel des Humerus?', 'Inklination ca. 135° (Heft) · Retrotorsion 14–20°'],
    ['Was ist das Collum chirurgicum?', 'Übergang distal der Tubercula zum Schaft – typische Frakturstelle'],
    ['Merksatz Handwurzelknochen?', '„Es fuhr ein Kahn im Mondenschein im Dreieck um das Erbsenbein, Vieleck groß und Vieleck klein, am Kopf da muss ein Haken sein“'],
    ['Proximale Handwurzelreihe von radial nach ulnar?', 'Os scaphoideum, lunatum, triquetrum, pisiforme'],
    ['Distale Handwurzelreihe von radial nach ulnar?', 'Os trapezium, trapezoideum, capitatum, hamatum'],
    ['Welche Fossae liegen am distalen Humerus?', 'dorsal Fossa olecrani, ventral Fossa coronoidea (und Fossa radialis)']
  ],
  sources: 'Heft Anatomie-Bewegungssystem 3 und 4: Knochen Schultergürtel, Humerus, Hand.'
});

PHYSIO.extend('ana-oe-schultergelenke', {
  body: `
## Aus deinem Unterricht: Schultergürtel und Glenohumeralgelenk
Der **Schultergürtel** ist ein **offener** knöcherner Ring: 4 Knochen (Claviculae, Scapulae), pro Seite 3 Verbindungen – **2 echte Gelenke** (Art. sternoclavicularis, acromioclavicularis) und **1 Gleitraum** (Scapula – Thorax); dorsal zwischen den Scapulae nicht geschlossen.

### Art. sternoclavicularis (SCG, „inneres Schlüsselbeingelenk“)
einziges echtes Gelenk zwischen Arm und Rumpf
- **A**: P. m. Clavicula mit Facies articularis sternalis (sattelförmig, groß, oval) – P. f. Manubrium sterni mit Incisura clavicularis (klein, schwach konkav) → **Inkongruenz**; Gelenkknorpel aus Faserknorpel
- **B**: Kapsel dick, weit, schlaff (KKG)
- **C**: **Lig. sternoclaviculare anterius** (hemmt Retraktion, Führung El./Depr.) · **posterius** (hemmt Protraktion) · **Lig. interclaviculare** (über der Incisura jugularis, hemmt Depression) · **Lig. costoclaviculare** (extrakapsulär zur 1. Rippe; führt Pro-/Retraktion, hemmt die Elevation nach ca. 10 cm) · **Discus articularis** (kreisrunde Faserknorpelscheibe: gleicht die Inkongruenz aus, wandelt Druck in Zug, teilt das Gelenk in 2 Kammern, außen mit der Membrana fibrosa verwachsen) · M. subclavius sichert den Gelenkschluss
- **D**: Sattelgelenk; Elevation/Depression **40 / 0 / 10** (Sagittalachse), Protraktion/Retraktion **30 / 0 / 25** (vertikale Achse); Clavicula rotiert bei Elevation passiv bis 30° um ihre Längsachse

### Art. acromioclavicularis (ACG)
- **A**: Acromion mit Facies articularis clavicularis und Clavicula mit Facies articularis acromialis – annähernd plan, klein, inkongruent
- **B**: Kapsel dünner als beim SCG, weit, schlaff, klein
- **C**: **Lig. acromioclaviculare** (kapsulär, verstärkt von cranial) · **Lig. coracoclaviculare** (extrakapsulär; Lig. trapezoideum lateral, Lig. conoideum medial – verhindern das Aufsteigen der Clavicula; bei Riss **Klaviertastenphänomen**) · **Lig. coracoacromiale** (bildet mit Acromion und Proc. coracoideus das **Schulterdach/Fornix humeri** → Luxationsschutz nach cranial) · Lig. transversum scapulae superius (überbrückt die Incisura scapulae) · Discus (nicht immer vorhanden) · aktiv: trapezius pars descendens (cranial) und deltoideus pars acromialis (caudal) strahlen in die Kapsel ein

### Scapulothorakaler Gleitraum
Scapula liegt der Thoraxwand verschieblich auf (Margo medialis ca. 5–6 cm von den Dornfortsätzen, Spina auf Höhe Th3, Angulus inferior Th7/8): Gleitraum 1 zwischen den Faszien von **subscapularis und serratus anterior**, Gleitraum 2 zwischen **serratus anterior und Thoraxwand**.
- **Scapulasetting**: frontal divergieren die Margines mediales nach caudal (Cavitas nach cranial-lateral); transversal steht die Scapula **30°** zur Frontalebene (Cavitas nach vorn); Winkel Scapula–Clavicula **60°** („Zangenmaulwinkel“)
- **Protraktion**: acromiales Claviculaende ca. 10 cm nach ventral, Margo medialis entfernt sich von den DF (= Scapula-Abduktion), Scapula stellt sich sagittaler, Cavitas mehr nach ventral, Zangenwinkel kleiner · **Retraktion**: ca. 3 cm nach dorsal, Scapula-Adduktion, frontaler, Zangenwinkel größer
- **Elevation** (mit Ventralrotation; Achse durch das SCG): acromiales Ende ca. 10 cm nach oben, Angulus inferior nach lateral, Cavitas nach cranial · **Depression** (mit Dorsalrotation): ca. 3 cm nach unten, Angulus inferior nach medial, Cavitas nach caudal
- **Ventralrotation** (= Außenrotation der Scapula, Cavitas nach cranial) / **Dorsalrotation** → richten die Cavitas im Raum aus

### Art. glenohumeralis
- **A**: Cavitas glenoidalis (leicht bikonkav bis plan, birnenförmig, nach cranial-lateral-ventral; überknorpelte Fläche nur **1/3–1/4 des Kopfes**; **Labrum glenoidale** vergrößert Fläche und Konkavität) – Caput humeri (bikonvex, nach cranial-medial-dorsal; Retrotorsion 15–30°). Schwachstelle: Cranialausrichtung beider Partner
- **B**: Kapsel **dünn, weit, schlaff**; am Collum anatomicum; am Sulcus intertubercularis bildet die Membrana synovialis die Sehnenscheide der **intrakapsulär verlaufenden langen Bicepssehne**; Tuberculum supraglenoidale in die Kapsel einbezogen; caudal **Recessus axillaris** (Reservefalte – verklebt bei Ruhigstellung)
- **C**: **Ligg. glenohumeralia superius, medius, inferius** (vorderer Pfannenrand → Tuberculum minus/Collum anatomicum; verstärken die vordere Kapsel, propriozeptive Messbänder) · **Lig. coracohumerale** (Proc. coracoideus → Tubercula, mit der cranialen Kapsel verwachsen, sichert die Bicepssehne) · Schulterdach mit **subacromialem Gleitraum** (Tuberculum majus gleitet bei Abd/Flex darunter; Stopp ab ca. 90° Abd) · Bursa subacromialis und subdeltoidea · **Rotatorenmanschette** als Kapselspanner: supraspinatus, infraspinatus, teres minor (Tuberculum majus), subscapularis (Tuberculum minus) → spannen die Kapsel und zentrieren den Kopf
- Klinik: **Painful Arc**, Subluxation nach cranial, kalzifizierte Supraspinatussehne durch ständigen Druck, Bursitis; beim Wurf sichern Ligg. glenohumeralia, coracohumerale und der gedehnte subscapularis ventral
- **D**: Kugelgelenk, auf Mobilität ausgerichtet → **am häufigsten luxiertes Gelenk**; glenohumeral Abd/Add **90 / 0 / 30** (mehr nur mit Scapula-Ventralrotation), AR/IR **60 / 0 / 70**, Ext 30–40, Flex 60–90

### Scapulohumeraler Rhythmus
Koordinierte Bewegung von Humerus und Scapula im Verhältnis **2 : 1** (zwei Drittel glenohumeral, ein Drittel Scapula) – z. B. 90° Abduktion = 60° Humerus + 30° Scapula.
`,
  cards: [
    ['Aus welchen Verbindungen besteht der Schultergürtel je Seite?', 'SCG, ACG (echte Gelenke) und scapulothorakaler Gleitraum'],
    ['Welche Struktur gleicht die Inkongruenz im SCG aus?', 'der Discus articularis (teilt das Gelenk in zwei Kammern)'],
    ['Was hemmt das Lig. costoclaviculare?', 'die Elevation des acromialen Claviculaendes (nach ca. 10 cm); führt Pro-/Retraktion'],
    ['Bewegungsausmaß im SCG?', 'Elevation/Depression 40/0/10, Protraktion/Retraktion 30/0/25'],
    ['Woraus besteht das Lig. coracoclaviculare und was verhindert es?', 'Lig. trapezoideum + Lig. conoideum · verhindern das Aufsteigen der Clavicula (Klaviertastenphänomen bei Riss)'],
    ['Woraus besteht das Schulterdach (Fornix humeri)?', 'Acromion, Processus coracoideus, Lig. coracoacromiale'],
    ['Die beiden scapulothorakalen Gleiträume?', '1: zwischen subscapularis und serratus anterior · 2: zwischen serratus anterior und Thoraxwand'],
    ['Was ist der Zangenmaulwinkel?', 'Winkel zwischen Scapula und Clavicula, ca. 60°'],
    ['Was passiert bei der Protraktion mit der Scapula?', 'acromiales Ende 10 cm nach ventral, Scapula-Abduktion, Cavitas nach ventral, Zangenwinkel kleiner'],
    ['Wie viel des Humeruskopfes deckt die Cavitas glenoidalis?', 'nur ca. 1/3–1/4 der Kopffläche'],
    ['Was ist der Recessus axillaris?', 'caudale Reservefalte der Schulterkapsel – verklebt bei Ruhigstellung'],
    ['Glenohumerales Bewegungsausmaß?', 'Abd/Add 90/0/30, AR/IR 60/0/70, Ext 30–40, Flex 60–90'],
    ['Scapulohumeraler Rhythmus?', 'Humerus : Scapula = 2 : 1 (bei 90° Abd 60° Humerus + 30° Scapula)']
  ],
  quiz: [
    { q: 'Welches Band hemmt im SCG die Depression?', o: ['Lig. costoclaviculare', 'Lig. interclaviculare', 'Lig. sternoclaviculare anterius', 'Lig. conoideum'], a: 1 },
    { q: 'Was beschreibt das Klaviertastenphänomen?', o: ['Instabilität im SCG', 'hochstehende Clavicula nach ACG-Sprengung', 'Scapula alata', 'Bicepssehnenluxation'], a: 1 },
    { q: 'In welchem Verhältnis bewegen sich Humerus und Scapula?', o: ['1 : 1', '2 : 1', '3 : 1', '1 : 2'], a: 1 },
    { q: 'Welche Sehne verläuft intrakapsulär im Schultergelenk?', o: ['Supraspinatus', 'lange Bicepssehne', 'Subscapularis', 'lange Tricepssehne'], a: 1 }
  ],
  oral: [
    { q: 'Erläutern Sie den Aufbau des Schultergürtels und die Bewegungen der Scapula!', a: 'offener Ring, 4 Knochen, SCG (A–D, Discus, Bänder mit Hemmung, ROM 40/0/10, 30/0/25), ACG (Bänder, Coracoclaviculare, Schulterdach), Gleiträume, Scapulasetting (30°, 60°), Pro-/Retraktion, Elevation/Depression, Ventral-/Dorsalrotation, Muskelschlingen, scapulohumeraler Rhythmus.' },
    { q: 'Erläutern Sie den funktionellen Aufbau des Glenohumeralgelenks!', a: 'A: Cavitas (birnenförmig, 1/3 Fläche, Labrum) + Caput (Retrotorsion) · B: Kapsel dünn/weit, Recessus axillaris, Bicepssehne intrakapsulär · C: Ligg. glenohumeralia, coracohumerale, Schulterdach, Bursen, Rotatorenmanschette · D: Kugelgelenk, ROM, häufigste Luxation, Phasen der Abd/Flex, Painful Arc.' }
  ],
  sources: 'Heft Anatomie-Bewegungssystem 3: Gelenke des Schultergürtels, Glenohumeralgelenk.'
});

PHYSIO.extend('ana-oe-muskeln-schultergürtel', {
  body: `
## Aus deinem Unterricht: antagonistische Muskelschlingen der Scapula
Muskelschlingen verlaufen **Rumpf – Scapula – Rumpf** und führen Gegenbewegungen aus (konzentrisch – exzentrisch):
| Schlinge | Bewegungspaar |
|---|---|
| **Rhomboideus – (unterer) Serratus** | Rotationsschlinge: Dorsalrotation ↔ Ventralrotation (VR oft vom trapezius descendens unterstützt) |
| **Levator scapulae – unterer Trapezius** | Elevation ↔ Depression |
| **oberer Trapezius – Pectoralis minor** | posteriore Elevation ↔ anteriore Depression |
| **Serratus anterior – mittlerer Trapezius** | Scapula-Abduktion ↔ Scapula-Adduktion |

Beteiligte Muskeln: trapezius (descendens, transversa, ascendens), rhomboidei, levator scapulae, serratus anterior (v. a. pars inferior), pectoralis minor, subclavius.
`,
  cards: [
    ['Welche Muskeln bilden die Rotationsschlinge der Scapula?', 'Rhomboidei (DR) und unterer Serratus anterior (VR)'],
    ['Antagonist des Levator scapulae in der Muskelschlinge?', 'unterer Trapezius (pars ascendens) – Elevation vs. Depression'],
    ['Schlinge oberer Trapezius – Pectoralis minor?', 'posteriore Elevation vs. anteriore Depression'],
    ['Schlinge Serratus anterior – mittlerer Trapezius?', 'Scapula-Abduktion vs. -Adduktion']
  ],
  sources: 'Heft Anatomie-Bewegungssystem 3: antagonistische Muskelschlingen.'
});

PHYSIO.extend('ana-oe-muskeln-schultergelenk', {
  body: `
## Aus deinem Unterricht: Bewegungsabläufe im Schulterkomplex (Phasen)
| Bewegung | Phase 1: glenohumeral | Phase 2: Schultergürtel | Phase 3: Wirbelsäule |
|---|---|---|---|
| **Abduktion** | bis 90°: **deltoideus pars acromialis**, **supraspinatus** (Starter), biceps caput longum; Stopp: Tuberculum majus am oberen Pfannenrand | bis 150°: Scapula-Ventralrotation durch **trapezius descendens + ascendens, serratus anterior pars inferior** (agonistische Schlinge, rhomboidei exzentrisch); Stopp: pectoralis minor/major | Lateralflexion zur Gegenseite: **erector spinae** kontralateral (beidseitig: Extension) |
| **Flexion/Anteversion** | 60–90°: deltoideus pars clavicularis, **coracobrachialis**, pectoralis major pars clavicularis, biceps caput breve; bandlimitiert | 120–150°: Scapula-Ventralrotation (trapezius, serratus anterior); muskulärer Stopp durch latissimus dorsi und pectoralis major pars abdominalis | erector spinae (Extension) |
| **Außenrotation** | 60°: infraspinatus, teres minor, deltoideus pars spinalis (supraspinatus); Stopp Glenohumeralbänder | Scapula-Adduktion/Retraktion | ipsilaterale Rotation |
| **Innenrotation** | 70°: latissimus dorsi, teres major, pectoralis major, deltoideus pars clavicularis, subscapularis (biceps); Stopp Tuberculum minus | Scapula-Abduktion/Protraktion | kontralaterale Rotation |
| **Extension** | 30–40°: latissimus dorsi, teres major, deltoideus pars spinalis, (infraspinatus, teres minor), subscapularis | Scapula-Dorsalrotation | Flexion der BWS |
| **Adduktion** | 30°: latissimus dorsi, teres major, pectoralis major, deltoideus spinalis + clavicularis, infraspinatus, teres minor, coracobrachialis, biceps caput breve, triceps caput longum | Scapula-Dorsalrotation | ipsilaterale Lateralflexion |

- **M. deltoideus** funktionell in **7 Anteile** gegliedert (Kapandji): die Abduktion beginnt mit den Anteilen III + IV (pars acromialis), ab ca. 60° helfen II und V mit
- **Kraftvolle Adduktion gegen Widerstand**: teres major (Angulus inferior → Crista tuberculi minoris) würde ohne Fixierung die Scapula drehen (Umkehr von P. f. und P. m.) → die **Rhomboidei fixieren die Scapula** (Synergismus); Synergie Latissimus – langer Tricepskopf
- **Aktive Sicherung**: **quer** (Kompression in die Pfanne) durch die Rotatorenmanschette (supraspinatus sichert von oben, subscapularis, infraspinatus, teres minor) und den langen Bicepskopf; **längs** (gegen Luxation nach caudal beim Tragen) durch biceps, coracobrachialis, triceps caput longum, deltoideus, pectoralis major; der supraspinatus bewirkt ein **Caudalgleiten** des Kopfes bei Abduktion
`,
  cards: [
    ['Phasen der Schulterabduktion?', '1 glenohumeral bis 90° (deltoideus, supraspinatus) · 2 Scapula-Ventralrotation bis 150° (trapezius, serratus) · 3 WS-Lateralflexion (erector spinae)'],
    ['Welcher Muskel leitet die Abduktion ein?', 'M. supraspinatus'],
    ['Was stoppt die glenohumerale Abduktion bei ca. 90°?', 'das Tuberculum majus am oberen Pfannenrand/Schulterdach'],
    ['Agonisten der Scapula-Ventralrotation?', 'trapezius descendens + ascendens, serratus anterior pars inferior'],
    ['Agonisten der Anteversion in Phase 1?', 'deltoideus pars clavicularis, coracobrachialis, pectoralis major pars clavicularis, biceps caput breve'],
    ['Warum braucht der teres major bei kraftvoller Adduktion die Rhomboidei?', 'sonst würde er die Scapula drehen (P. f./P. m. umgekehrt) – Rhomboidei fixieren sie'],
    ['Aktive Quersicherung des Schultergelenks?', 'Rotatorenmanschette (supra-, infraspinatus, teres minor, subscapularis) + langer Bicepskopf'],
    ['Aktive Längssicherung beim Lastentragen?', 'biceps, coracobrachialis, triceps caput longum, deltoideus, pectoralis major']
  ],
  quiz: [
    { q: 'Welche WS-Bewegung begleitet die endgradige einseitige Abduktion?', o: ['ipsilaterale Lateralflexion', 'kontralaterale Lateralflexion', 'Flexion', 'Rotation zur Gegenseite'], a: 1 },
    { q: 'Was stoppt die Innenrotation glenohumeral?', o: ['Tuberculum minus', 'Lig. coracoacromiale', 'Labrum', 'Recessus axillaris'], a: 0 },
    { q: 'Welche Muskeln fixieren die Scapula bei kraftvoller Adduktion?', o: ['Mm. rhomboidei', 'M. serratus anterior', 'M. pectoralis minor', 'M. subclavius'], a: 0 }
  ],
  oral: [
    { q: 'Erläutern Sie den Ablauf der Abduktion des Arms mit beteiligter Muskulatur!', a: 'Phase 1 glenohumeral bis 90° (deltoideus pars acromialis, supraspinatus als Starter + Caudalgleiten, Rotatorenmanschette zentriert, Stopp Tuberculum majus) · Phase 2 Schultergürtel bis 150° (Ventralrotation: trapezius descendens/ascendens, serratus pars inferior; rhomboidei exzentrisch; scapulohumeraler Rhythmus 2:1) · Phase 3 WS (kontralateraler erector spinae) · Klinik: Painful Arc.' }
  ],
  sources: 'Heft Anatomie-Bewegungssystem 3: Abläufe der Bewegungen, Kapandji-Blätter.'
});

PHYSIO.extend('ana-oe-ellenbogen', {
  body: `
## Aus deinem Unterricht: Art. cubiti nach A–D
Mobilität und Stabilität · **Art. composita** aus drei Teilgelenken in einer Kapsel:
| Teilgelenk | proximaler GP | distaler GP | Typ |
|---|---|---|---|
| **Art. humeroulnaris** | Trochlea humeri (SE konvex, FE konkave Rinne) | Incisura trochlearis ulnae (SE konkav, FE konvexer First) | knöchern sehr stark fixiertes **Scharniergelenk** |
| **Art. humeroradialis** | Capitulum humeri (bikonvex) | Fovea articularis capitis radii (bikonkav) | Kugelgelenk (funktionell eingeschränkt) |
| **Art. radioulnaris proximalis** | Incisura radialis ulnae (konkav) | Circumferentia articularis capitis radii (konvex) | **Zapfengelenk** (P. m. konvex) |

- **B**: Kapsel dünn, weit, schlaff; proximal seitlich an der KKG und am Rand der Fossae (beide eingeschlossen), Epicondylen frei; distal am Radius bis zum Collum radii, an der Ulna KKG; Recessus am Olecranon (für Flexion) und am Radiusköpfchen (für Pro-/Supination); in den Fossae Fettkörper
- **C**: **Lig. anulare radii** (kreisförmig um den Radiuskopf, von Ulna zu Ulna, Teil der Kapsel – Führungsband für Pro-/Supination) · **Lig. collaterale ulnare** (dreiseitig vom Epicondylus medialis zu Olecranon und Proc. coronoideus) · **Lig. collaterale radiale** (Epicondylus lateralis → Lig. anulare) → Verstärkung der seitlichen Kapsel, Hemmung von Ab-/Adduktion, propriozeptive Führung der Flexion · **Bursa olecrani** zwischen Olecranon und Haut (Bursitis olecrani = „Studentenellenbogen“)
- **D**: Ext/Flex **10 / 0 / 150**, Pro/Sup **80–90 / 0 / 90–100**
- **Art. radioulnaris distalis**: Circumferentia articularis capitis ulnae (konvex) – Incisura ulnaris radii (konkav) → **Radgelenk** (P. m. konkav)
- **Cubitus varus** („O-Ellenbogen“, Abweichung < 5°) · **Cubitus valgus** (> 15°)
- **Muskeln**: biceps brachii (Caput longum: Supination + Flexion; im Schultergelenk Abd, IR, Flex · Caput breve: Supination + Flexion; Add, IR, Flex – N. musculocutaneus) · brachialis (reiner Flexor, N. musculocutaneus) · triceps brachii (Extension; Caput longum zusätzlich Add und Ext/Flex bis zur Mittelstellung – N. radialis) · anconeus (Extension, Kapselspanner – N. radialis)
- Sicherung: Kollateralbänder, triceps, biceps, brachialis, brachioradialis, oberflächliche Extensoren und Flexoren · **Epicondylitis medialis** (Flexoren, „Golferellenbogen“) / **lateralis** (Extensoren, „Tennisellenbogen“)
`,
  cards: [
    ['Drei Teilgelenke des Ellenbogens und ihr Typ?', 'humeroulnar (Scharnier), humeroradial (Kugel), radioulnar proximal (Zapfengelenk)'],
    ['Distales Radioulnargelenk – Typ?', 'Radgelenk (Punctum mobile konkav)'],
    ['Bewegungsausmaß Ellenbogen?', 'Ext/Flex 10/0/150, Pro/Sup 80–90/0/90–100'],
    ['Cubitus varus vs. valgus?', 'varus: Abweichung < 5° („O-Ellenbogen“) · valgus: > 15°'],
    ['Was ist der „Studentenellenbogen“?', 'Bursitis olecrani'],
    ['Epicondylitis medialis vs. lateralis?', 'medialis: Flexoren (Golferellenbogen) · lateralis: Extensoren (Tennisellenbogen)']
  ],
  quiz: [
    { q: 'Welches Teilgelenk des Ellenbogens ist ein Zapfengelenk?', o: ['humeroulnar', 'humeroradial', 'radioulnar proximal', 'radioulnar distal'], a: 2 },
    { q: 'Ab welcher Abweichung spricht man von Cubitus valgus?', o: ['> 5°', '> 10°', '> 15°', '> 25°'], a: 2 }
  ],
  oral: [
    { q: 'Testat: Erläutern und demonstrieren Sie den funktionellen Aufbau des Ellenbogengelenks!', a: 'Art. composita: drei Teilgelenke mit Flächenformen und Gelenktyp · Kapsel (Ansätze, Recessus, Fettkörper) · Bänder (anulare, collaterale ulnare/radiale), Bursa olecrani · ROM · distales Radioulnargelenk · Muskeln mit Innervation · Cubitus varus/valgus, Epicondylitis.' }
  ],
  sources: 'Heft Anatomie-Bewegungssystem 3: Art. cubiti.'
});

PHYSIO.extend('ana-oe-hand-gelenke', {
  body: `
## Aus deinem Unterricht: Handgelenk, Daumen- und Fingergelenke
Das **„Handgelenk“** ist eine funktionelle Einheit aus **Art. radiocarpalis** (proximal) und **Art. mediocarpalis** (distal) (+ Erbsenbeingelenk) und ermöglicht der Hand optimale Griffstellungen. Zwei Freiheitsgrade: **DE/PF 85–90 / 0 / 85–90**, **Radial-/Ulnarabduktion 15 / 0 / 45** (Werte abhängig von Unterarm- und Fingerstellung).
- **Art. radiocarpalis**: P. f. Radius mit Facies articularis carpea (bikonkav, nach palmar und ulnar geneigt) + **Discus ulnocarpalis**; P. m. Scaphoideum, Lunatum, Triquetrum (über überknorpelte Intercarpalbänder verbunden, zusammen eiförmig/bikonvex) – die Ulna hat keinen direkten Gelenkkontakt zum Carpus; Kapsel dünn, weit (dorsal besonders dünn), KKG + Discus, kann mit Erbsenbein- und distalem Handgelenk kommunizieren
- **Art. mediocarpalis**: zwischen proximaler und distaler Handwurzelreihe, **S-förmiger**, verzahnter Gelenkspalt; Kapsel palmar eng/straff, dorsal weiter → **Hohlhandform**
- **Bänder**: Lig. collaterale carpi radiale (Proc. styloideus radii → Scaphoideum, **hemmt Ulnarabduktion**) · Lig. collaterale carpi ulnare (Proc. styloideus ulnae → Triquetrum/Pisiforme, **hemmt Radialabduktion**) – propriozeptive Führungsbänder für DE/PF · **Lig. radiocarpale dorsale und palmare** (Radius → Lunatum = **„Lunatumbremse“** und Triquetrum = **„Triquetrumzügel“**, hemmt die Radialabduktion; limitieren DE/PF) · Ligg. intercarpalia palmaria (**Lig. carpi radiatum**, kurz, sternförmig um das Capitatum) und dorsalia (lang, bogenförmig zum Triquetrum) → **Carpusbogen/Hohlhand**
- **Mechanik**: DE und PF verteilen sich auf beide Gelenke – **PF zu ca. 70 % proximal** (radiocarpal 60° + mediocarpal 30°), **DE zu ca. 70 % distal** (mediocarpal 60° + radiocarpal 30°); dabei verformt sich der Carpus; das Capitatum ist sicher, das Lunatum unsicher eingebunden; Radial-/Ulnarabduktion überwiegend radiocarpal

### Daumen
- **Daumensattelgelenk (Art. carpometacarpalis pollicis)** – wichtigstes Gelenk der Greifhand: Os trapezium und Basis MC I jeweils sattelförmig; Kapsel weit, dünn, schlaff; palmare/dorsale Bänder, Lig. trapeziometacarpale palmare (begrenzt das Abspreizen); **Abd/Add** (90° zur Handfläche), **Ext/Flex** (in der Handflächenebene), **Opposition** = Abduktion + Flexion + Rotation (Pronation ca. 30°) zum Kleinfinger, **Reposition** zurück; Daumenstrahl insgesamt **5 Freiheitsgrade** (S.T. 0, T.M. 2, M.P. 2, I.P. 1)
- **MCP I**: Caput MC I bikonvex – Basis Phalanx proximalis bikonkav; Faserknorpelplatte; ulnares Seitenband kürzer → gekoppelte Rotation (Flexion mit Pronation und radialer Deviation, Extension mit Supination); Scharnier Ext/Flex 0 / 0 / 40–45

### Finger
- **MCP II–V**: Caput MC bikonvex – Basis Phalanx proximalis bikonkav (kleiner); Kapsel dünn, weit, palmare Faserknorpelplatte, palmarer und dorsaler Recessus; **Kollateralbänder dorsal des Drehpunkts befestigt → in Flexion gespannt** (Ab-/Adduktion nur in Streckung frei), fixieren die Extensorensehne dorsoradial; morphologisch Kugelgelenk, funktionell 2 Freiheitsgrade: Ext/Flex 45 / 0 / 90, Ab-/Adduktion (Bezug Mittelfinger), Rotation nur passiv
- **IP/PIP/DIP**: Caput (SE konvex, FE konkave dorsale Rinne, größer) – Basis (SE konkav, FE konvexer First, Faserknorpelplatte, kleiner); Kapsel dünn, weit, mit der Dorsalaponeurose verwachsen; Kollateralbänder, Lig. palmare, Kreuz- und Ringbänder der Flexorensehnenscheiden; **PIP = Fingermittelgelenk** (Ext/Flex 0 / 0 / 100), **DIP = Fingerendgelenk** (5 / 0 / 90), IP I = Daumenendgelenk
- **Ulnardeviation der MCP** (bei rheumatoider Arthritis): die Finger weichen zur Ulna ab, die Strecksehnen rutschen ulnar ab – deshalb muss die Sehne des M. extensor digitorum am Caput durch eine dorsoradiale Faserknorpelplatte über dem Gelenkzentrum fixiert sein (sonst Kraftverlust, Subluxation)
`,
  cards: [
    ['Teilgelenke des „Handgelenks“?', 'Art. radiocarpalis (proximal) und Art. mediocarpalis (distal)'],
    ['Bewegungsausmaß des Handgelenks?', 'DE/PF 85–90/0/85–90, Radial-/Ulnarabduktion 15/0/45'],
    ['Distaler Gelenkpartner der Art. radiocarpalis?', 'Scaphoideum, Lunatum, Triquetrum (Pisiforme gehört nicht dazu)'],
    ['Hat die Ulna Gelenkkontakt zum Carpus?', 'nein – dazwischen liegt der Discus ulnocarpalis'],
    ['Was sind Lunatumbremse und Triquetrumzügel?', 'Anteile der Ligg. radiocarpalia zum Lunatum bzw. Triquetrum (Triquetrumzügel hemmt Radialabduktion)'],
    ['Wo findet die Palmarflexion überwiegend statt?', 'zu ca. 70 % im proximalen Handgelenk'],
    ['Wo findet die Dorsalextension überwiegend statt?', 'zu ca. 70 % im distalen Handgelenk (mediocarpal)'],
    ['Was ist Opposition des Daumens?', 'Abduktion + Flexion + Rotation (Pronation) des MC I zum Kleinfinger'],
    ['Wie viele Freiheitsgrade hat der Daumenstrahl?', 'fünf (Sattelgelenk 2, MCP 2, IP 1)'],
    ['Warum sind die MCP-Kollateralbänder in Flexion gespannt?', 'sie setzen dorsal des Drehpunkts an – Ab-/Adduktion ist nur in Streckung frei'],
    ['PIP und DIP – deutsche Namen und ROM?', 'PIP Fingermittelgelenk 0/0/100 · DIP Fingerendgelenk 5/0/90'],
    ['Was bedeutet Ulnardeviation der Finger?', 'Abweichen der Finger in den MCP zur Ulna (z. B. rheumatoide Arthritis)']
  ],
  quiz: [
    { q: 'Welcher Knochen ist im Handgelenk am unsichersten eingebunden?', o: ['Capitatum', 'Lunatum', 'Hamatum', 'Trapezium'], a: 1 },
    { q: 'Welches Band hemmt die Ulnarabduktion?', o: ['Lig. collaterale carpi ulnare', 'Lig. collaterale carpi radiale', 'Lig. carpi radiatum', 'Lig. pisohamatum'], a: 1 },
    { q: 'Welches Gelenk ist das wichtigste der Greifhand?', o: ['MCP II', 'Daumensattelgelenk', 'distales Radioulnargelenk', 'PIP III'], a: 1 }
  ],
  oral: [
    { q: 'Erläutern Sie den funktionellen Aufbau des Handgelenks nach A–D!', a: 'funktionelle Einheit radiocarpal + mediocarpal · A: Radius mit Facies carpea (Neigung palmar/ulnar), Discus ulnocarpalis, proximale Reihe; mediocarpal S-förmig · B: Kapseln (palmar straff → Hohlhand) · C: Kollateralbänder (hemmen UA/RA), Ligg. radiocarpalia mit Lunatumbremse/Triquetrumzügel, intercarpale Bänder (Lig. carpi radiatum) → Carpusbogen · D: 2 Freiheitsgrade, ROM, Verteilung DE/PF 70 %, Carpusverformung.' }
  ],
  sources: 'Heft Anatomie-Bewegungssystem 4: Handgelenk (Symposium-Folien), Daumen- und Fingergelenke.'
});

PHYSIO.extend('ana-oe-muskeln-hand', {
  body: `
## Aus deinem Unterricht: Karpaltunnel, Sehnenfächer, Nervenläsionen
- **Karpaltunnel**: knöcherne Rinne der Handwurzel, palmar überdacht vom **Retinaculum musculorum flexorum** (vom Scaphoideum/Trapezium zum Pisiforme/Hamulus ossis hamati). Inhalt: **N. medianus** + Sehnen von **flexor digitorum superficialis**, **flexor digitorum profundus** und **flexor pollicis longus** (in Sehnenscheiden); der flexor carpi radialis läuft in einem eigenen Fach. **Nicht** hindurch: **N. ulnaris** (und A. ulnaris, Loge de Guyon) sowie der **palmaris longus**, der ins Retinaculum einstrahlt
- **Karpaltunnelsyndrom**: Engpasssyndrom mit Reizung des N. medianus → Taubheit/Kribbeln in Daumen, Zeige- und Mittelfinger, später Thenaratrophie; Ursachen: Sehnenscheidenentzündung/Überlastung der Flexoren, Schwellungen, Wassereinlagerung (Schwangerschaft), venöser Rückstau; Therapie: Schiene, Entlastung, ggf. operative Spaltung des Retinaculums
- **6 Sehnenfächer** unter dem Retinaculum musculorum extensorum: 1 abductor pollicis longus + extensor pollicis brevis · 2 extensor carpi radialis longus + brevis · 3 extensor pollicis longus · 4 extensor digitorum + extensor indicis · 5 extensor digiti minimi · 6 extensor carpi ulnaris
- **Foveola radialis (Tabatière)**: Grube zwischen den Sehnen des 1. Fachs (APL/EPB) und des 3. Fachs (EPL); im Boden das Scaphoideum (Druckschmerz bei Scaphoidfraktur) und die A. radialis
- **Nervenläsionen** – Merksatz „**Schwören Medianus, Krallen Ulnaris, Radialis fallen**“: N. medianus (pronator teres, FDS, FCR, palmaris longus, pronator quadratus, FDP 2/3, FPL, lumbricales I/II, abductor pollicis brevis, FPB caput superficiale, opponens pollicis) → Schwurhand · N. ulnaris (FCU, FDP 4/5, interossei, lumbricales III/IV, Hypothenar, adductor pollicis, FPB caput profundum) → Krallenhand · N. radialis (alle Extensoren) → Fallhand
- **Fallbeispiel FPL-Ruptur** (z. B. durch nicht entfernte Platte nach distaler Radiusfraktur): Beugung des Daumenendglieds unmöglich → Spitzgriff/Pinzettengriff gestört; nach Ersatz durch die Superficialissehne des Ringfingers fehlt dort die unabhängige PIP-Beugung (Kraftverlust beim Faustschluss)
`,
  cards: [
    ['Was zieht durch den Karpaltunnel?', 'N. medianus, Sehnen von FDS, FDP und FPL'],
    ['Welcher Nerv zieht NICHT durch den Karpaltunnel?', 'der N. ulnaris (Loge de Guyon)'],
    ['Symptome des Karpaltunnelsyndroms?', 'Kribbeln/Taubheit Daumen bis Mittelfinger (nachts), Thenaratrophie'],
    ['Inhalt des 1. Sehnenfachs?', 'abductor pollicis longus + extensor pollicis brevis'],
    ['Inhalt des 3. Sehnenfachs?', 'extensor pollicis longus'],
    ['Inhalt des 4. Sehnenfachs?', 'extensor digitorum + extensor indicis'],
    ['Was begrenzt die Tabatière?', '1. Sehnenfach (APL/EPB) und 3. Sehnenfach (EPL); Boden: Scaphoideum, A. radialis'],
    ['Folge einer FPL-Ruptur?', 'keine Beugung des Daumenendglieds – Spitzgriff gestört']
  ],
  quiz: [
    { q: 'Welche Sehne liegt im 6. Sehnenfach?', o: ['extensor digiti minimi', 'extensor carpi ulnaris', 'extensor indicis', 'extensor pollicis longus'], a: 1 },
    { q: 'Welcher Muskel strahlt in das Retinaculum flexorum ein?', o: ['M. palmaris longus', 'M. flexor carpi ulnaris', 'M. pronator teres', 'M. brachioradialis'], a: 0 }
  ],
  sources: 'Heft Anatomie-Bewegungssystem 4: Aufgaben zu Karpaltunnel, Sehnenfächern, peripheren Nervenläsionen, Fallbeispiel.'
});

/* ---------- Körperstamm (Hefte 4 und 5) ---------- */

PHYSIO.extend('ana-rumpf-becken', {
  body: `
## Aus deinem Unterricht: Pelvis, ISG und Symphyse
Das Becken ist ein **geschlossener knöcherner Ring** aus 3 Knochen (Os sacrum, 2 Ossa coxae) → **Stabilität statt Mobilität**; 3 Verbindungen: 2 × Art. sacroiliaca, Symphysis pubica. **Funktion**: Schutz und Tragen der Beckenorgane (Enddarm, Harnblase, Gebärmutter), Verbindung Körperstamm – Bein, Lastübertragung (Umwandlung von Druck in Zug), Geburtskanal.

### Art. sacroiliaca (ISG)
- **A**: Os coxae mit Facies auricularis ossis ilii (P. f.) und Os sacrum mit Facies auricularis ossis sacri (P. m.) – ohrenförmig, **Faserknorpelüberzug**, unregelmäßig und ineinander verzahnt → **Amphiarthrose**
- **B**: Kapsel dick, eng, straff (KKG)
- **C**: **Ligg. sacroiliaca anteriora, posteriora, interossea** (kurze, dicke Bandzüge verklammern die Gelenkkörper) · **Nutationsbremsen**: **Lig. sacrotuberale** (kaudales Kreuzbein → Tuber ischiadicum, dreieckige Platte), **Lig. sacrospinale** (→ Spina ischiadica; trennt Foramen ischiadicum majus – M. piriformis, N. ischiadicus – und minus – M. obturatorius internus), **Lig. iliolumbale** (Crista iliaca/Tuberositas iliaca → Proc. costalis L4/L5)
- **D**: **Nutation** = schraubige Bewegung des Os sacrum um eine quere Achse: Promontorium nach **vorn-unten**, Os coccygis nach hinten-oben · **Gegennutation** = Promontorium nach hinten-oben, Steißbein nach vorn-unten
  - Die **aufrechte physiologische Ausgangsstellung bewirkt immer eine Nutation** (Gewichtskraft am Promontorium)
  - Rückenlage: Bein gestreckt nach oben → Nutation; Bein hängt über die Tischkante → Gegennutation; normale Rückenlage mit verkürzten Hüftbeugern → Ventralkippung des Beckens → Gegennutation
  - Stand → Nutation, angehobenes Bein → Gegennutation auf dieser Seite
  - **Geburt**: Kopf tritt in den Beckeneingang → **Gegennutation** (Promontorium nach hinten oben, Eingang wird weiter); Kopf tritt aus dem Beckenausgang → **Nutation** (Steißbein nach hinten oben, Ausgang wird weiter)

### Symphysis pubica
faserknorpelige Verbindung der Ossa coxae ventral: Facies symphysialis (hyalin) + **Discus interpubicus** aus Faserknorpel (Mischgewebe straffes kollagenes BG + hyaliner Knorpel, Reiz Druck und Zug), kein echter Gelenkspalt; **Lig. pubicum superius** und **inferius (= Lig. arcuatum)**; obliquus externus abdominis (von oben) und gracilis (von unten) strahlen ein; bei Frauen ist der Beckenring breiter → mehr Zugspannung. Funktion: Weiterleitung und Umleitung von Druck und Zug.
`,
  cards: [
    ['Drei Funktionen des Beckens?', 'Schutz/Tragen der Beckenorgane, Verbindung Rumpf–Bein, Lastübertragung (Druck → Zug)'],
    ['Warum ist das ISG eine Amphiarthrose?', 'unregelmäßige, verzahnte Faserknorpelflächen, straffe Kapsel und Bänder → nur Wackelbewegungen'],
    ['Die drei Nutationsbremsen?', 'Lig. sacrotuberale, Lig. sacrospinale, Lig. iliolumbale'],
    ['Was trennt das Lig. sacrospinale?', 'Foramen ischiadicum majus (piriformis, N. ischiadicus) und minus (obturatorius internus)'],
    ['Definition Nutation?', 'Promontorium nach vorn-unten, Steißbein nach hinten-oben (schraubige Bewegung des Sacrum)'],
    ['Welche ISG-Bewegung entsteht im aufrechten Stand?', 'immer eine Nutation'],
    ['ISG-Bewegung beim Durchtritt des Kopfes durch den Beckeneingang?', 'Gegennutation – Promontorium nach hinten oben, Eingang weiter'],
    ['Woraus besteht die Symphyse?', 'Facies symphysiales + Discus interpubicus (Faserknorpel), Lig. pubicum superius und inferius (arcuatum)']
  ],
  quiz: [
    { q: 'Welche Bewegung macht das Promontorium bei der Nutation?', o: ['nach hinten-oben', 'nach vorn-unten', 'nach lateral', 'keine'], a: 1 },
    { q: 'Welches Band ist KEINE Nutationsbremse?', o: ['Lig. sacrotuberale', 'Lig. sacrospinale', 'Lig. iliolumbale', 'Lig. inguinale'], a: 3 },
    { q: 'Was bewirkt der Kopfaustritt am Beckenausgang?', o: ['Gegennutation', 'Nutation', 'Symphysenlockerung ohne ISG-Bewegung', 'Beckenretroversion'], a: 1 }
  ],
  oral: [
    { q: 'Erläutern Sie Aufbau und Bewegung des Iliosakralgelenks!', a: 'Beckenring (Stabilität) · A: Facies auriculares, Faserknorpel, verzahnt → Amphiarthrose · B: Kapsel dick/eng/straff · C: Ligg. sacroiliaca anteriora/posteriora/interossea, Nutationsbremsen (sacrotuberale, sacrospinale, iliolumbale) · D: Nutation/Gegennutation (Definition, Stand, Rückenlage, Geburt) · Symphyse.' }
  ],
  sources: 'Heft Anatomie-Bewegungssystem 4 und 5: Pelvis, ISG, Symphyse.'
});

PHYSIO.extend('ana-rumpf-wirbel', {
  body: `
## Aus deinem Unterricht: Wirbelsäule und Wirbel
- **Gliederung**: 7 Vertebrae cervicales, 12 thoracicae, 5 lumbales = **24 echte, beweglich verbundene Wirbel**; 5 Vertebrae sacrales → Os sacrum; 4–5 Vertebrae coccygeae → Os coccygis
- **Funktion**: Schutz des Rückenmarks · zwei sich widersprechende Aufgaben – **Mobilität** (Ausrichtung des Kopfes für Auge und Gleichgewichtsorgan, Einstellung der Extremitäten) und **Stabilität** (aufrechte Haltung durch die Schwingungen: Lordose konvex nach ventral, Kyphose konkav nach dorsal; Voraussetzung für Extremitätenbewegung) – „Schiffsmastkonstruktion“ mit muskulärer Verspannung; Lordosen und vor allem die Übergänge sind am häufigsten betroffen
- **Bewegungssegment** = Summe aller Verbindungen zwischen zwei benachbarten Wirbeln
- **Grundbauplan** (Os irregulare, bohnenförmiger Körper): 1 Corpus vertebrae – 2 Arcus vertebrae (Pediculus + Lamina) – Proc. articularis superior/inferior – Proc. transversus – Proc. spinosus – Foramen vertebrale (zusammen Canalis vertebralis); **Spina bifida** = Wirbelbogen ohne Verbindung; Foramen intervertebrale = Austritt des Spinalnervs (nach caudal kleiner, während die Körper massiver werden – Last nimmt zu)

| | HWS | BWS | LWS |
|---|---|---|---|
| Körper | klein | mittelgroß | am größten (größte Last) |
| Dornfortsatz | kurz, gegabelt (C7 prominent) | lang, schräg nach unten, **dachziegelartig** (Spitze 1–1,5 Wirbel tiefer tastbar) | kräftig, plan, gerade nach dorsal (limitiert Extension) |
| Querfortsatz | Foramen transversarium (A. vertebralis), „Dachrinne“ | Fovea costalis processus transversi (BW 1–10) | **Proc. costalis** = rudimentäre Rippe; Reste des QF: Proc. mammillaris + accessorius |
| Gelenkfacetten | transversal (nach cranial-dorsal) | frontal (nach dorsal-lateral) → Rotation | sagittal (superior nach medial-dorsal) |

- **Atlas (C1)**: Träger des Schädels; kein Corpus, sondern zwei **Massae laterales** mit Facies articularis superior (konkav) und inferior (plan); Arcus anterior (Tuberculum anterius, **Fovea dentis**) und posterior (Tuberculum posterius statt DF); Foramen transversarium
- **Axis (C2)**: kleiner Körper mit **Dens**, Facies articularis anterior und posterior, kurzer gegabelter DF
- **Rippenbefestigung an den BW**: Rippe 1, 11, 12 jeweils an „ihrem“ Wirbelkörper; Rippen 2–10 auf Höhe der Bandscheibe an zwei Wirbeln (Fovea costalis superior und inferior)
- **Os sacrum**: Basis, Ala, Promontorium, Facies pelvina mit Foramina sacralia anteriora, Facies dorsalis mit Crista sacralis mediana, Facies auricularis, Apex
`,
  cards: [
    ['Wie viele echte (präsakrale) Wirbel gibt es?', '24 (7 HW, 12 BW, 5 LW)'],
    ['Teile des Wirbelbogens?', 'Pediculus und Lamina arcus vertebrae'],
    ['Woran erkennt man einen Halswirbel?', 'Foramen transversarium, kleiner Körper, gegabelter DF'],
    ['Woran erkennt man einen Brustwirbel?', 'Foveae costales am Körper und Querfortsatz, dachziegelartige DF'],
    ['Was ist der Proc. costalis der LWS?', 'eine rudimentäre Rippe; Reste des Querfortsatzes sind Proc. mammillaris und accessorius'],
    ['Facettenstellung HWS, BWS, LWS?', 'HWS transversal, BWS frontal (Rotation), LWS sagittal'],
    ['Besonderheiten des Atlas?', 'kein Körper, Massae laterales, Arcus anterior mit Fovea dentis, Arcus posterior'],
    ['Welche Rippen artikulieren nur mit einem Wirbelkörper?', '1., 11. und 12. Rippe']
  ],
  quiz: [
    { q: 'Welcher Wirbel hat einen Dens?', o: ['Atlas', 'Axis', 'C7', 'Th1'], a: 1 },
    { q: 'In welchem Abschnitt stehen die Gelenkfacetten sagittal?', o: ['HWS', 'BWS', 'LWS', 'Kopfgelenke'], a: 2 },
    { q: 'Welcher Wirbel heißt Vertebra prominens?', o: ['C1', 'C2', 'C7', 'L5'], a: 2 }
  ],
  sources: 'Heft Anatomie-Bewegungssystem 4 und 5: Columna vertebralis, Grundbauplan, regionale Merkmale.'
});

PHYSIO.extend('ana-rumpf-ws-gelenke', {
  body: `
## Aus deinem Unterricht: Verbindungen der Wirbelsäule
Bewegungssegment: **I Symphysis intervertebralis** (untere HWS, BWS, LWS) – **II Artt. zygapophysiales** (ganze WS) – **III Bänder** – **IV Unkovertebralgelenke** (untere HWS) – **V Kopfgelenke**

### I Symphysis intervertebralis
- Faserknorpelverbindung (kontinuierlich): Abschlussplatten der Wirbelkörper (hyalin überzogen) + **Discus intervertebralis**
- **Anulus fibrosus**: Faserknorpelring aus mehreren Lamellen, Fasern je Lamelle parallel, benachbarte Lamellen in unterschiedliche Richtungen; wächst in den Wirbelkörper ein; adäquater Reiz **Zug** (fehlt er, wird die Faserstruktur wellig); strafft den Nucleus
- **Nucleus pulposus** (Gallertkern): hydrophil – Wasser, Glykoproteine/Proteoglykane („schleimiger Zucker“, bindet Wasser); steht unter **Quellungsdruck**, dehnt sich dreidimensional aus und strafft so den Anulus
- **Funktion**: axiale Lastübertragung (**Nucleus 75 %, Anulus 25 %** der Last), Umwandlung von Druck in Zug (der Kern wölbt sich seitlich gegen den Anulus), Flüssigkeitsabgabe unter Last
- Bei **Flexion** wandert der Nucleus nach **dorsal** (Anulus dorsal gedehnt) und bei der Aufrichtung wieder ins Zentrum; bei zu schneller Aufrichtung bleibt keine Zeit zur Zentrierung → Quetschung des Nucleus, dorsaler Anulus stark gespannt → kann insuffizient werden (Protrusion/Prolaps) – exzentrische Kräfte bei Ext, Flex, Latflex

### II Artt. zygapophysiales (Facetten-/Wirbelbogengelenke)
echte Gelenke; P. f. = caudaler GP (Proc. articularis superior), P. m. = cranialer GP (Proc. articularis inferior); nahezu plan; Ausrichtung HWS transversal, BWS frontal (wichtig für Rotation), LWS sagittal; Kapsel KKG – HWS weit/schlaff (meniskoide Falten), BWS mittel, LWS dünn/straff; kleine Translationsgelenke – Gesamtbewegung durch Summation

### III Bänder
| Band | Verlauf | Funktion |
|---|---|---|
| Lig. longitudinale anterius | Facies pelvina sacri über die Wirbelkörpervorderseiten bis zum Tuberculum anterius atlantis; an den Wirbelkörpern befestigt | hemmt **Extension** |
| Lig. longitudinale posterius | Sakralkanal über die Wirbelkörperrückseiten bis zum Axis (→ Membrana tectoria); an den Anuli befestigt | hemmt **Flexion**, verstärkt die Anuli |
| Ligg. flava (gelb, Elastin) | Lamina des unteren zur Lamina des oberen Wirbels | elastisch – helfen bei der Aufrichtung aus Flexion |
| Ligg. interspinalia | zwischen den DF | hemmen Flexion |
| Lig. supraspinale | Crista sacralis mediana über die DF-Spitzen bis C7 | hemmt Flexion (LWS–BWS) |
| Lig. nuchae | Fortsetzung von C7 bis zur Protuberantia occipitalis externa | hemmt Flexion der HWS |
| Ligg. intertransversaria | zwischen den QF | hemmen Lateralflexion zur Gegenseite |

### IV Unkovertebralgelenke
nur untere HWS, entwickeln sich erst nach der Geburt; knöcherne Führung für Ext/Flex, limitieren die Lateralflexion

### Bewegung der Wirbelsäule
- Obere HWS: wenig Flex/Ext, gute Rotation, schlechte Lateralflexion · untere HWS: gute Einstellung in allen Ebenen, übermäßige Extension vermeiden · BWS: obere Anteile durch den Thorax eingeschränkt, starke Rotation in den unteren Anteilen · LWS: sehr gute Ext/Flex, schlechte Rotation (Kompression der Facettengelenke), mittlere Lateralflexion
- **Gekoppelte Bewegung** = passives Phänomen: eine endgradige Bewegung ist nur möglich, wenn eine andere zugelassen wird (knöchern/ligamentär bedingt), z. B. endgradige Lateralflexion nur mit Rotation. Unterrichtsregel: obere HWS **gegensinnig** (Latflex rechts → Rotation links), untere HWS **gleichsinnig**; BWS und LWS: in Extension gegensinnig, in Flexion gleichsinnig
`,
  cards: [
    ['Welche Verbindungen gehören zum Bewegungssegment?', 'Symphysis intervertebralis, Facettengelenke, Bänder, (Unkovertebralgelenke, Kopfgelenke)'],
    ['Wie ist der Anulus fibrosus gebaut?', 'mehrere Faserknorpel-Lamellen mit gegenläufig ausgerichteten Fasern; Reiz Zug'],
    ['Was erzeugt den Quellungsdruck des Nucleus pulposus?', 'wasserbindende Proteoglykane/Glykoproteine'],
    ['Lastverteilung Nucleus/Anulus?', 'Nucleus 75 %, Anulus 25 %'],
    ['Wohin wandert der Nucleus bei Flexion?', 'nach dorsal – Risiko bei schneller Aufrichtung (Prolaps)'],
    ['Was hemmen die Längsbänder der WS?', 'anterius: Extension · posterius: Flexion'],
    ['Was hemmen die Ligg. intertransversaria?', 'Lateralflexion zur Gegenseite'],
    ['Wo gibt es Unkovertebralgelenke?', 'in der unteren HWS (entwickeln sich nach der Geburt)'],
    ['Gekoppelte Bewegung in oberer und unterer HWS (Unterricht)?', 'obere HWS gegensinnig, untere HWS gleichsinnig'],
    ['Warum rotiert die LWS schlecht?', 'die sagittalen Facetten komprimieren bei Rotation']
  ],
  quiz: [
    { q: 'Welches Band hemmt die Extension der WS?', o: ['Lig. longitudinale anterius', 'Lig. longitudinale posterius', 'Ligg. flava', 'Lig. supraspinale'], a: 0 },
    { q: 'Wie viel der Last trägt der Nucleus pulposus?', o: ['25 %', '50 %', '75 %', '100 %'], a: 2 },
    { q: 'Welche Bänder bestehen überwiegend aus Elastin?', o: ['Ligg. interspinalia', 'Ligg. flava', 'Lig. nuchae', 'Ligg. intertransversaria'], a: 1 }
  ],
  oral: [
    { q: 'Erläutern Sie Aufbau und Funktion der Bandscheibe und des Bewegungssegments!', a: 'Bewegungssegment-Definition und Bestandteile · Symphysis intervertebralis: Abschlussplatten, Anulus (Lamellen, Zug), Nucleus (Quellungsdruck), Lastverteilung 75/25, Druck→Zug, Flüssigkeitsverschiebung, Nucleuswanderung bei Flexion, Prolaps · Facettengelenke (Ausrichtung, Kapsel) · Bänder mit Hemmfunktion · gekoppelte Bewegungen.' }
  ],
  sources: 'Heft Anatomie-Bewegungssystem 5: Verbindungen der Wirbelsäule.'
});

PHYSIO.extend('ana-rumpf-obere-hws', {
  body: `
## Aus deinem Unterricht: Kopfgelenke
### Oberes Kopfgelenk – Art. atlantooccipitalis (C0–C1)
- **A**: P. m. Os occipitale mit den **Condyli occipitales** (paarig, bikonvex) – P. f. Atlas, Massae laterales mit Facies articularis superior (paarig, bikonkav, nach cranial-medial)
- **B**: Kapsel dünn, weit, schlaff (KKG)
- **C**: **Membrana atlantooccipitalis anterior** (Arcus anterior → vorderer Rand des Foramen magnum; hemmt Extension; Fortsetzung des Lig. longitudinale anterius) · **posterior** (Arcus posterior → hinterer Rand; hemmt Flexion; Fortsetzung von Ligg. flava/interspinalia)
- **D**: Ext/Flex **15 / 0 / 15** (gesamt ca. 30°), Lateralflexion 3–5° je Seite

### Unteres Kopfgelenk – Art. atlantoaxialis (C1–C2)
- **Art. atlantoaxialis mediana** (Radgelenk): P. f. **Dens axis** mit Facies articularis anterior und posterior – P. m. osteofibröser Ring aus **Fovea dentis** und **Lig. transversum atlantis** (zwischen den Innenrändern der Massae laterales)
- **Artt. atlantoaxiales laterales**: Massae laterales (Facies articularis inferior) – Axis (Facies articularis superior); plan, nach lateral abfallend; meniskoide Einstülpungen vergrößern die Konkavität
- Kapsel dünn, weit, schlaff; mediale Kapsel zusätzlich am Lig. transversum befestigt
- **Bänder**: Lig. transversum atlantis + Fasciculi longitudinales (Rückseite Corpus axis → Vorderrand Foramen magnum; Fortsetzung des Lig. longitudinale posterius) = **Lig. cruciforme atlantis** · **Membrana tectoria** darüber · **Lig. apicis dentis** (Dens-Spitze → Vorderrand Foramen magnum) · **Ligg. alaria** (Seitenflächen des Dens → Seitenränder des Foramen magnum) · Lig. flavum zwischen Atlas und Axis · Lig. nuchae
- **D**: **Rotation ca. 35° je Seite**
`,
  cards: [
    ['Gelenkpartner des oberen Kopfgelenks?', 'Condyli occipitales (bikonvex) und Facies articulares superiores des Atlas (bikonkav)'],
    ['Bewegung im oberen Kopfgelenk?', 'Ext/Flex 15/0/15 (Nicken), Lateralflexion 3–5° je Seite'],
    ['Was hemmen die Membranae atlantooccipitales?', 'anterior: Extension · posterior: Flexion'],
    ['Welche Strukturen bilden den Ring um den Dens?', 'Fovea dentis des Atlas und Lig. transversum atlantis'],
    ['Woraus besteht das Lig. cruciforme atlantis?', 'Lig. transversum atlantis + Fasciculi longitudinales'],
    ['Verlauf der Ligg. alaria?', 'Seitenflächen des Dens → Seitenränder des Foramen magnum'],
    ['Rotation im unteren Kopfgelenk?', 'ca. 35° je Seite']
  ],
  quiz: [
    { q: 'Welche Bewegung findet hauptsächlich im unteren Kopfgelenk statt?', o: ['Flexion', 'Extension', 'Rotation', 'Lateralflexion'], a: 2 },
    { q: 'Welches Band liegt hinter dem Dens und hält ihn in der Fovea dentis?', o: ['Lig. apicis dentis', 'Lig. transversum atlantis', 'Lig. nuchae', 'Lig. longitudinale anterius'], a: 1 }
  ],
  oral: [
    { q: 'Erläutern Sie den Aufbau der Kopfgelenke!', a: 'oberes KG (C0/C1): Condylen bikonvex/Massae bikonkav, Kapsel, Membranae atlantooccipitales, Ext/Flex 15/0/15 · unteres KG (C1/C2): mediana (Dens, Fovea dentis, Lig. transversum = Radgelenk) + laterales (plan), Bänder (cruciforme, tectoria, apicis dentis, alaria), Rotation 35° je Seite · Kopplung obere HWS gegensinnig.' }
  ],
  sources: 'Heft Anatomie-Bewegungssystem 5: Kopfgelenke.'
});

PHYSIO.extend('ana-rumpf-thorax-atmung', {
  body: `
## Aus deinem Unterricht: Thorax, Rippengelenke, Atemmechanik
- **Thorax**: Grundlage der Atmung, schützt Lunge mit Pleura, Herz mit Herzbeutel und großen Gefäßen, Ductus thoracicus, Thymus, Ösophagus; Knochen: Sternum, 12 BW, 12 Rippenpaare → Cavitas thoracis mit **Apertura thoracis superior** und **inferior** (vom Zwerchfell verschlossen); Arcus costalis begrenzt die untere Apertur; **Angulus infrasternalis** (epigastrischer Winkel): Einatmung → größer, Ausatmung → kleiner
- **Rippen**: Ossa plana, gebogen und in sich gedreht; Caput, Collum, Tuberculum costae

### Artt. costovertebrales
- **Art. capitis costae** (Dreh-Gleitgelenk): Facies articularis capitis costae (Rippen 2–10 mit zwei Flächen, getrennt durch die Crista capitis costae) – Fovea costalis superior und inferior der benachbarten Wirbelkörper; **Lig. capitis costae intraarticulare** (Anulus → Crista) teilt in zwei Kammern; Rippen 1, 11, 12 haben eine Gelenkhöhle; **Lig. capitis costae radiatum** (fächerförmig zum Wirbelkörper und Anulus, alle 12 Rippen)
- **Art. costotransversaria** (Rippen 1–10): Facies articularis tuberculi costae – Fovea costalis processus transversi; Kapsel dünn, verstärkt durch **Lig. costotransversarium laterale** (horizontal) und **superius** (vertikal zum Collum der darunterliegenden Rippe)

### Artt. sternocostales
- Rippen **2–5** echte Gelenke (Cartilago costae bikonvex – Incisura costalis bikonkav, Drehgelenke); Rippen **1, 6, 7** synchondrotisch (1 mit dem Manubrium, 6/7 mit dem Corpus); Rippen **8, 9** über Artt. interchondrales am Rippenbogen
- Lig. sternocostale intraarticulare (Angulus sterni → 2. Rippe, teilt in zwei Kammern); Ligg. sternocostalia radiata (Rippenknorpel → Periost des Sternums, Rippen 2–7)
- **Rippenknorpel** braucht den adäquaten Reiz (Bewegung), um elastisch zu bleiben – sonst Salz- und Kalkeinlagerungen (z. B. bei obstruktiven Atemwegserkrankungen)

### Thoraxmechanik
viele kleine Einzelbewegungen, widerstandsfähig durch die Elastizität der Rippenknorpel
- **Maximale Inspiration**: Erweiterung ventrodorsal und lateral (Rippenwirbelgelenke + Plastizität der Knorpel), Rippen heben sich, Angulus infrasternalis wird stumpf · **obere Rippen**: Gelenke stehen eher nebeneinander (Achse frontal) → Bewegung nach **vorn-oben** (Pumpenschwengel) · **untere Rippen**: Gelenke eher hintereinander (Achse sagittal) → Bewegung nach **außen** (Eimerhenkel)
- **Maximale Exspiration**: Senkung der Rippen, Durchmesser kleiner, Angulus spitz
- Bewegung durch Intercostalmuskeln, Scaleni und autochthone Thoraxmuskulatur

### Diaphragma (N. phrenicus)
- **Phase 1**: Kontraktion → Abflachung der Kuppeln, Centrum tendineum sinkt, Brusthöhle wird größer, Bauchorgane drücken gegen den Beckenboden, Bauchdecke wölbt sich vor
- **Phase 2**: können die Bauchorgane nicht weiter ausweichen, kehren sich P. f. und P. m. um – das **Centrum tendineum wird Punctum fixum**, Rippen und Sternum werden gehoben
- **Psoasarkade** = Sehnenbogen am hinteren Zwerchfellrand über dem M. psoas major (lateral: Quadratusarkade)
`,
  cards: [
    ['Was passiert mit dem Angulus infrasternalis bei Ein- und Ausatmung?', 'Einatmung größer (stumpf), Ausatmung kleiner (spitz)'],
    ['Teilgelenke der Artt. costovertebrales?', 'Art. capitis costae und Art. costotransversaria'],
    ['Welche Rippen haben im Rippenkopfgelenk zwei Kammern?', 'Rippen 2–10 (Lig. capitis costae intraarticulare)'],
    ['Welche Sternocostalgelenke sind echte Gelenke?', 'Rippen 2–5 (1, 6, 7 synchondrotisch)'],
    ['Pumpenschwengel vs. Eimerhenkel?', 'obere Rippen nach vorn-oben (Pumpenschwengel) · untere Rippen nach lateral (Eimerhenkel)'],
    ['Was passiert in Phase 2 der Zwerchfellkontraktion?', 'Centrum tendineum wird P. fixum → Rippen und Sternum werden gehoben'],
    ['Was ist die Psoasarkade?', 'Sehnenbogen des Zwerchfells über dem M. psoas major'],
    ['Warum braucht Rippenknorpel Bewegung?', 'sonst Verlust der Elastizität durch Salz-/Kalkeinlagerungen']
  ],
  quiz: [
    { q: 'Welche Rippe ist synchondrotisch mit dem Manubrium verbunden?', o: ['1.', '2.', '3.', '5.'], a: 0 },
    { q: 'Wie bewegen sich die unteren Rippen bei der Inspiration?', o: ['Pumpenschwengel nach vorn', 'Eimerhenkel nach lateral', 'gar nicht', 'nach caudal'], a: 1 }
  ],
  oral: [
    { q: 'Erläutern Sie die Gelenke des Thorax und die Thoraxmechanik bei der Atmung!', a: 'Thorax (Knochen, Aperturen, Angulus infrasternalis) · Rippenwirbelgelenke (capitis costae mit 2 Kammern, costotransversaria, Bänder) · Sternocostalgelenke (2–5 echt, 1/6/7 Synchondrose, 8/9 interchondral) · Mechanik: Pumpenschwengel/Eimerhenkel, max. In-/Exspiration · Diaphragma Phase 1/2 · Atemhilfsmuskeln · Rippenknorpel-Elastizität.' }
  ],
  sources: 'Heft Anatomie-Bewegungssystem 5: Thorax, Rippengelenke, Diaphragma.'
});

PHYSIO.extend('ana-rumpf-rueckenmuskeln', {
  body: `
## Aus deinem Unterricht: M. erector spinae (autochthone Rückenmuskulatur)
- **Lateraler Trakt** = zwischen Dornfortsätzen und Anguli costales (oberflächlich): **Geradsystem** (sakrospinal: iliocostalis, longissimus) → Extension, Lateralflexion · **Schrägsystem** (spinotransversal: splenius; caudaler Ursprung medial → cranialer Ansatz lateral) → Extension, **ipsilaterale** Rotation/Lateralflexion
- **Medialer Trakt** = zwischen den Querfortsätzen (tief, segmental): **Geradsystem** (interspinales, intertransversarii, spinalis) → Extension, Lateralflexion · **Schrägsystem** (transversospinal: rotatores, multifidus, semispinalis; caudaler Ursprung lateral → cranialer Ansatz medial) → Extension, **kontralaterale** Rotation
- Innervation der autochthonen Rückenmuskeln: **Rr. dorsales der Spinalnerven**; der mediale Trakt ist am ehesten verspannt
- **Obere HWS**: 4 kurze Nackenmuskeln je Seite (rectus capitis posterior major/minor, obliquus capitis superior/inferior) – siehe Muskeltabelle Rücken
`,
  cards: [
    ['Lateraler vs. medialer Trakt des Erector spinae – Lage?', 'lateral: zwischen DF und Anguli costales · medial: zwischen den Querfortsätzen'],
    ['Wohin rotiert das Schrägsystem des lateralen Trakts?', 'zur gleichen Seite (ipsilateral)'],
    ['Wohin rotiert das transversospinale System?', 'zur Gegenseite (kontralateral)'],
    ['Innervation der autochthonen Rückenmuskulatur?', 'Rr. dorsales der Spinalnerven']
  ],
  sources: 'Heft Anatomie-Bewegungssystem 5: M. erector spinae.'
});

PHYSIO.extend('ana-rumpf-bauchwand', {
  body: `
## Aus deinem Unterricht: Bauchmuskeln und Beckenboden
- **M. rectus abdominis** liegt in der **Rectusscheide** (bindegewebige Hülle aus den Sehnenplatten der breiten Bauchmuskeln, stabilisiert den Muskel); in der Schwangerschaft gedehnt → **Rectusdiastase** = Auseinanderweichen der geraden Bauchmuskeln (Schwangere, adipöse Männer)
- **Obliquus externus und internus** müssen auf **entgegengesetzten Seiten** kontrahieren, um eine Rotation auszuführen (externus: kontralateral, internus: ipsilateral; Merkhilfe externus „Hand in die Hosentasche“)
- **Synergismus** zwischen Beckenboden und M. transversus abdominis
- **Beckenboden**: innerste Schicht = Diaphragma pelvis (**M. levator ani** mit pubococcygeus, puborectalis/puboperinealis, iliococcygeus; **M. coccygeus**) · äußere Schicht (transversus perinei profundus und superficialis) · äußerste Schicht (bulbospongiosus, sphincter ani externus, ischiocavernosus) – Funktionen: Kontrolle der Schließ- und Öffnungsmuskulatur, trägt die Becken- und Bauchorgane, unterstützt Exspiration und Stabilisierung der LWS; Episiotomie = Dammschnitt
`,
  cards: [
    ['Was ist eine Rectusdiastase?', 'Auseinanderweichen der Mm. recti abdominis (Schwangerschaft, Adipositas)'],
    ['Wie arbeiten die schrägen Bauchmuskeln bei der Rumpfrotation zusammen?', 'externus der einen und internus der anderen Seite kontrahieren gemeinsam'],
    ['Mit welchem Muskel arbeitet der Beckenboden synergistisch?', 'M. transversus abdominis'],
    ['Muskeln des Diaphragma pelvis?', 'M. levator ani (pubococcygeus, puborectalis, iliococcygeus) und M. coccygeus'],
    ['Funktionen des Beckenbodens?', 'Kontinenz (Schließmuskeln), Tragen der Organe, Exspiration, LWS-Stabilisation']
  ],
  sources: 'Heft Anatomie-Bewegungssystem 5: Bauchmuskulatur, Beckenboden.'
});

/* ---------- Kopf (Heft 5) ---------- */

PHYSIO.extend('ana-kopf-schaedel', {
  body: `
## Aus deinem Unterricht: Der knöcherne Schädel (Cranium)
**Funktionen**: Schutz des Gehirns, Schutz und Beherbergung der Sinnesorgane (Augen, Nase, Ohr, Mund), Resonanzkörper, Ein-/Ausgang des Atemwegs, Eingang der Verdauung, Befestigung der mimischen Muskulatur
- funktionell: **Neurocranium** (Gehirnschädel) vs. **Viscerocranium** (Gesichtsschädel) · topographisch: **Calvaria** (Schädeldach) vs. **Schädelbasis** (Fossa cranii anterior, media, posterior)
- **Ossifikation**: desmal (Schädeldach – verformbar für den Geburtskanal; Fontanellen: Fonticulus anterior und posterior; Pathologie: Lippen-Kiefer-Gaumen-Spalte) · chondral (Schädelbasis – stabiles Grundgerüst für Gehirn, Sinnesorgane und Nerven)
- **Schädelnähte**: Sutura coronalis, sagittalis, lambdoidea, squamosa

| Knochen | Anzahl | Besonderheiten | Öffnungen (Inhalt) |
|---|---|---|---|
| Os frontale | 1 | Sinus frontalis | Foramen supraorbitale (V1 N. ophthalmicus) |
| Os parietale | 2 | Sulci arteriosi (Äste der A. meningea media → **epidurale Blutung**) | – |
| Os temporale | 2 | Felsenbeinpyramide, Proc. styloideus, **Proc. mastoideus** (Ansatz SCM), Fossa mandibularis + Tuberculum articulare (Kiefergelenk) | Porus/Meatus acusticus internus (VII, VIII) · Foramen stylomastoideum (VII – Facialisparese bei Mittelohrentzündung möglich) · Meatus acusticus externus (Schallleitung) · Canalis caroticus (A. carotis interna) · Foramen jugulare (V. jugularis interna, IX, X, XI) |
| Os occipitale | 1 | **Condyli occipitales** (oberes Kopfgelenk), Protuberantia occipitalis externa, Lineae nuchales suprema (trapezius descendens), superior, inferior | **Foramen magnum** (Übergang Medulla oblongata – Rückenmark, XI, Aa. vertebrales) · Canalis n. hypoglossi (XII) |
| Os sphenoidale | 1 | **Sella turcica** mit Fossa hypophysialis, Sulcus caroticus, Sinus sphenoidalis | Canalis opticus (II) · Fissura orbitalis superior (III, IV, V1, VI) · Foramen rotundum (V2) · Foramen ovale (V3) · Foramen spinosum (A. meningea media) |
| Os ethmoidale | 1 | Lamina cribrosa, Labyrinthus ethmoidalis (Siebbeinzellen) | Lamina cribrosa (Fila olfactoria, I) |
| Maxilla | 2 | Sinus maxillaris | Foramen infraorbitale (V2) |
| Mandibula | 1 | Caput mandibulae | Foramen mentale (V3) |
| Concha nasalis inferior, Os nasale, Os lacrimale, Os palatinum, Os zygomaticum | je 2 | 3 Nasenmuscheln vergrößern die Oberfläche (Anfeuchten der Luft) | – |
| Vomer | 1 | Pflugscharbein (Nasenscheidewand) | – |
| Os hyoideum | 1 | Zungenbein (frei, ohne gelenkige Verbindung) | – |
`,
  cards: [
    ['Neurocranium vs. Viscerocranium?', 'Gehirnschädel vs. Gesichtsschädel'],
    ['Warum ist das Schädeldach desmal verknöchert?', 'bleibt verformbar für den Durchtritt durch den Geburtskanal (Fontanellen)'],
    ['Was verläuft im Sulcus arteriosus des Os parietale und welche Gefahr besteht?', 'Äste der A. meningea media – epidurale Blutung bei Fraktur'],
    ['Was tritt durch das Foramen jugulare?', 'V. jugularis interna, N. IX, X, XI'],
    ['Was tritt durch Foramen rotundum, ovale, spinosum?', 'V2 · V3 · A. meningea media'],
    ['Was tritt durch die Fissura orbitalis superior?', 'N. III, IV, V1, VI'],
    ['Was tritt durch das Foramen stylomastoideum?', 'N. facialis (VII)'],
    ['Welcher Knochen trägt die Sella turcica?', 'Os sphenoidale (Fossa hypophysialis)'],
    ['Was liegt in der Lamina cribrosa?', 'Durchtritt der Fila olfactoria (N. I) – Os ethmoidale'],
    ['Welche Schädelknochen sind unpaar?', 'Os frontale, occipitale, sphenoidale, ethmoidale, Vomer, Mandibula (+ Os hyoideum)']
  ],
  quiz: [
    { q: 'Durch welche Öffnung tritt V3?', o: ['Foramen rotundum', 'Foramen ovale', 'Foramen spinosum', 'Foramen magnum'], a: 1 },
    { q: 'Welcher Knochen enthält den Canalis caroticus?', o: ['Os sphenoidale', 'Os temporale', 'Os occipitale', 'Os ethmoidale'], a: 1 },
    { q: 'Wo setzt der M. sternocleidomastoideus am Schädel an?', o: ['Proc. styloideus', 'Proc. mastoideus', 'Protuberantia occipitalis externa', 'Os zygomaticum'], a: 1 }
  ],
  oral: [
    { q: 'Demonstrieren Sie am Schädel die Knochen mit ihren wichtigsten Öffnungen!', a: 'Funktionen, Gliederung (Neuro-/Viscerocranium, Calvaria/Basis), Ossifikation, Nähte · Knochen mit Anzahl · Öffnungen: Foramen supraorbitale/infraorbitale/mentale (V1–V3), Canalis opticus, Fissura orbitalis superior, Foramen rotundum/ovale/spinosum, Porus acusticus internus, Foramen stylomastoideum, Foramen jugulare, Canalis caroticus, Foramen magnum, Canalis n. hypoglossi.' }
  ],
  sources: 'Heft Anatomie-Bewegungssystem 5: Arbeitsblatt Der knöcherne Schädel.'
});

PHYSIO.extend('ana-kopf-mimik-kau', {
  body: `
## Aus deinem Unterricht: mimische Muskulatur (Testat: Demonstration am Muskelmann)
Innervation: **N. facialis (VII)** – dazu gehört neuroanatomisch der Tractus corticonuclearis und die Unterscheidung zentrale vs. periphere Facialisparese (zentral bleibt die Stirn beweglich).
- **Galea aponeurotica**: Sehnenplatte der Kopfschwarte, gespannt durch den **M. epicranius** (M. occipitofrontalis mit Venter occipitalis und frontalis, M. temporoparietalis)

| Region | Muskel | Funktion |
|---|---|---|
| Auge | Venter frontalis | Augenbrauen heben, quere Stirnfalten |
| | M. corrugator supercilii | Augenbrauen zusammenziehen, senkrechte Falten (Sonnenschutz) |
| | M. orbicularis oculi (Pars orbitalis, palpebralis, lacrimalis) | Augen zukneifen bzw. Lidschluss; Schutz, Befeuchten, Tränenfluss |
| Nase | M. procerus | Stirnhaut zur Nasenwurzel, quere Falten an der Nasenwurzel |
| | M. nasalis (Pars transversa, alaris) | verengt das Nasenloch, senkt den Nasenflügel |
| | M. levator labii superioris alaeque nasi | weitet das Nasenloch, hebt die Oberlippe |
| Mund | M. orbicularis oris | Lippen spitzen, Mundschluss (Kommunikation, Nahrungsaufnahme) |
| | M. levator labii superioris, M. zygomaticus minor | Oberlippe heben, obere Zahnreihe zeigen |
| | M. zygomaticus major, M. levator anguli oris | Mundwinkel nach oben (Lachen) |
| | M. risorius | Mundwinkel breit ziehen |
| | M. depressor anguli oris | Mundwinkel nach unten |
| | M. depressor labii inferioris | Unterlippe nach unten, untere Zahnreihe zeigen |
| | M. mentalis | Unterlippe vorstülpen |
| | M. buccinator | Wange gegen die Zahnreihe, Nahrung positionieren; Blasen, Pfeifen, Saugen |
| Hals | Platysma | spannt die Halshaut |

- **Kaumuskulatur** (N. mandibularis, V3): masseter, temporalis, pterygoideus medialis und lateralis
- **Äußere Augenmuskeln**: rectus superior, inferior, medialis und obliquus inferior (**N. III**), rectus lateralis (**N. VI**), obliquus superior (**N. IV**) – Merke „LR6 SO4, Rest 3“
`,
  cards: [
    ['Was spannt die Galea aponeurotica?', 'M. epicranius (occipitofrontalis + temporoparietalis)'],
    ['Funktion des M. corrugator supercilii?', 'Augenbrauen zusammenziehen, senkrechte Stirnfalten'],
    ['Funktion des M. buccinator?', 'Wange gegen die Zahnreihe pressen, Nahrung positionieren, Blasen/Pfeifen'],
    ['Welche Muskeln ziehen den Mundwinkel nach oben?', 'M. zygomaticus major und M. levator anguli oris'],
    ['Innervation der äußeren Augenmuskeln?', 'rectus lateralis VI, obliquus superior IV, alle anderen III'],
    ['Zentrale vs. periphere Facialisparese?', 'zentral: Stirnrunzeln bleibt möglich (beidseitige Versorgung) · peripher: ganze Gesichtshälfte gelähmt']
  ],
  quiz: [
    { q: 'Welcher Muskel wird vom N. trochlearis innerviert?', o: ['M. rectus lateralis', 'M. obliquus superior', 'M. obliquus inferior', 'M. rectus medialis'], a: 1 },
    { q: 'Welcher Muskel stülpt die Unterlippe vor?', o: ['M. risorius', 'M. mentalis', 'M. procerus', 'M. buccinator'], a: 1 }
  ],
  sources: 'Heft Anatomie-Bewegungssystem 5: Arbeitsblatt mimische Muskulatur, Kaumuskulatur, äußere Augenmuskeln.'
});
