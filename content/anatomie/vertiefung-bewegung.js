/* Vertiefung Bewegungssystem: zusätzliche Fragen und Karten für die Themen mit bisher wenig Übungsmaterial.
 * Quellen: deine Hefter/Karteikarten (Testate OE, UE, Truncus), Schünke (Prometheus), Gray's Anatomy (1918). */

PHYSIO.extend('ana-orientierung', {
  body: `
## Vertiefung: Ebenen, Achsen und Bewegungen zusammendenken
| Ebene | Achse senkrecht dazu | Bewegungen |
|---|---|---|
| Sagittalebene | Transversalachse (frontotransversal) | Flexion – Extension |
| Frontalebene | Sagittalachse (sagittotransversal) | Abduktion – Adduktion, Lateralflexion |
| Transversalebene | Longitudinalachse (frontosagittal) | Innen-/Außenrotation, Rotation der WS, Pro-/Supination |

> **Merke:** Eine Bewegung findet immer **in** einer Ebene und **um** die Achse statt, die senkrecht auf dieser Ebene steht.
`,
  cards: [
    ['In welcher Ebene und um welche Achse findet Abduktion statt?', 'In der Frontalebene um eine Sagittalachse'],
    ['In welcher Ebene und um welche Achse findet Flexion/Extension statt?', 'In der Sagittalebene um eine Transversalachse'],
    ['In welcher Ebene und um welche Achse findet Rotation statt?', 'In der Transversalebene um eine Longitudinalachse'],
    ['Was bedeutet ipsilateral / kontralateral?', 'gleiche Seite / Gegenseite'],
    ['Was bedeutet palmar, plantar, dorsal am Fuß?', 'palmar = hohlhandseitig, plantar = fußsohlenseitig, dorsal am Fuß = fußrückenseitig']
  ],
  quiz: [
    { q: 'Um welche Achse erfolgt die Abduktion im Hüftgelenk?', o: ['Sagittalachse', 'Transversalachse', 'Longitudinalachse', 'Frontalachse'], a: 0 },
    { q: 'In welcher Ebene findet die Rotation der Wirbelsäule statt?', o: ['Sagittalebene', 'Transversalebene', 'Frontalebene', 'Medianebene'], a: 1 },
    { q: 'Was bedeutet „proximal“?', o: ['zur Körpermitte hin', 'zum Rücken hin', 'zum Rumpf hin gelegen (bei Extremitäten)', 'zur Fußsohle hin'], a: 2 },
    { q: 'Welche Ebene teilt den Körper in eine rechte und linke Hälfte?', o: ['Frontalebene', 'Transversalebene', 'Horizontalebene', 'Medianebene (Mediansagittalebene)'], a: 3 },
    { q: 'Was bedeutet „kranial“?', o: ['zum Kopf hin', 'zum Steiß hin', 'zur Bauchseite hin', 'zur Seite hin'], a: 0 },
    { q: 'Flexion und Extension finden um welche Achse statt?', o: ['Longitudinalachse', 'Transversalachse', 'Sagittalachse', 'Vertikalachse'], a: 1 },
    { q: 'Was bedeutet „superficialis“?', o: ['tief', 'innen', 'oberflächlich', 'außen'], a: 2 },
    { q: 'Welche Bewegung findet in der Frontalebene statt?', o: ['Flexion der Hüfte', 'Pronation', 'Außenrotation der Schulter', 'Lateralflexion der Wirbelsäule'], a: 3 }
  ]
});

PHYSIO.extend('ana-oe-knochen', {
  body: `
## Vertiefung: Knochenpunkte und was dort ansetzt
| Knochenpunkt | Ursprung (U) / Ansatz (A) |
|---|---|
| Processus coracoideus | U: M. biceps caput breve, M. coracobrachialis · A: M. pectoralis minor · Bänder: Lig. coracoclaviculare, coracoacromiale, coracohumerale |
| Tuberculum supraglenoidale | U: M. biceps caput longum |
| Tuberculum infraglenoidale | U: M. triceps caput longum |
| Fossa supraspinata / infraspinata / subscapularis | U: M. supraspinatus / M. infraspinatus / M. subscapularis |
| Margo lateralis scapulae | U: M. teres minor (oben), M. teres major (unten, nahe Angulus inferior) |
| Tuberculum majus | A: M. supraspinatus, M. infraspinatus, M. teres minor (oben → unten) |
| Tuberculum minus | A: M. subscapularis |
| Crista tuberculi majoris | A: M. pectoralis major |
| Crista tuberculi minoris | A: M. latissimus dorsi, M. teres major |
| Tuberositas deltoidea | A: M. deltoideus |
| Epicondylus medialis | U: oberflächliche Beuger (M. pronator teres, M. flexor carpi radialis, M. palmaris longus, M. flexor digitorum superficialis, M. flexor carpi ulnaris) |
| Epicondylus lateralis | U: Strecker (M. extensor carpi radialis brevis, M. extensor digitorum, M. extensor digiti minimi, M. extensor carpi ulnaris), M. supinator, M. anconeus |
| Crista supracondylaris lateralis | U: M. brachioradialis, M. extensor carpi radialis longus |
| Tuberositas radii | A: M. biceps brachii |
| Tuberositas ulnae / Processus coronoideus | A: M. brachialis |
| Olecranon | A: M. triceps brachii |
| Processus styloideus radii | A: M. brachioradialis |
| Os pisiforme | A: M. flexor carpi ulnaris (Sesambein in dessen Sehne) |

> **Merke für die Epikondylen:** medial = **Beuger** + Pronator teres („Golferellenbogen“), lateral = **Strecker** + Supinator („Tennisellenbogen“).
`,
  cards: [
    ['Was entspringt am Epicondylus medialis humeri?', 'Oberflächliche Unterarmbeuger: M. pronator teres, M. flexor carpi radialis, M. palmaris longus, M. flexor digitorum superficialis, M. flexor carpi ulnaris'],
    ['Was entspringt am Epicondylus lateralis humeri?', 'Strecker: M. extensor carpi radialis brevis, M. extensor digitorum, M. extensor digiti minimi, M. extensor carpi ulnaris, außerdem M. supinator, M. anconeus'],
    ['Was entspringt an der Crista supracondylaris lateralis?', 'M. brachioradialis und M. extensor carpi radialis longus'],
    ['Was setzt an der Crista tuberculi minoris an?', 'M. latissimus dorsi und M. teres major'],
    ['Was setzt am Olecranon an?', 'M. triceps brachii (und M. anconeus an der Seitenfläche)'],
    ['Welche Muskeln entspringen am Processus coracoideus, welcher setzt an?', 'U: M. biceps caput breve, M. coracobrachialis · A: M. pectoralis minor'],
    ['Wo setzt der M. brachioradialis an?', 'Processus styloideus radii'],
    ['Was entspringt am Margo lateralis scapulae?', 'M. teres minor (kranial) und M. teres major (kaudal, nahe dem Angulus inferior)'],
    ['Reihenfolge der Ansätze am Tuberculum majus von kranial nach kaudal?', 'M. supraspinatus, M. infraspinatus, M. teres minor'],
    ['Was ist der Tennisellenbogen anatomisch?', 'Reizung der Strecker-Ursprünge am Epicondylus lateralis (v. a. M. extensor carpi radialis brevis)'],
    ['Was ist der Golferellenbogen anatomisch?', 'Reizung der Beuger-Ursprünge am Epicondylus medialis']
  ],
  quiz: [
    { q: 'Welcher Muskel setzt am Tuberculum minus an?', o: ['M. subscapularis', 'M. supraspinatus', 'M. infraspinatus', 'M. teres minor'], a: 0 },
    { q: 'Wo entspringt der M. biceps brachii caput longum?', o: ['Processus coracoideus', 'Tuberculum supraglenoidale', 'Tuberculum infraglenoidale', 'Acromion'], a: 1 },
    { q: 'Was setzt an der Tuberositas radii an?', o: ['M. brachialis', 'M. supinator', 'M. biceps brachii', 'M. pronator teres'], a: 2 },
    { q: 'Welche Muskeln entspringen am Epicondylus lateralis humeri?', o: ['Beuger des Unterarms', 'M. brachialis und M. biceps', 'M. pronator teres und M. palmaris longus', 'Strecker des Unterarms und M. supinator'], a: 3 },
    { q: 'Welcher Muskel setzt am Processus coracoideus an?', o: ['M. pectoralis minor', 'M. coracobrachialis', 'M. biceps caput breve', 'M. subclavius'], a: 0 },
    { q: 'Wo setzt der M. deltoideus an?', o: ['Tuberculum majus', 'Tuberositas deltoidea', 'Crista tuberculi majoris', 'Sulcus intertubercularis'], a: 1 },
    { q: 'Das Os pisiforme ist ein Sesambein in der Sehne des …', o: ['M. flexor carpi radialis', 'M. extensor carpi ulnaris', 'M. flexor carpi ulnaris', 'M. palmaris longus'], a: 2 },
    { q: 'Welcher Muskel entspringt am Tuberculum infraglenoidale?', o: ['M. teres minor', 'M. biceps caput longum', 'M. subscapularis', 'M. triceps brachii caput longum'], a: 3 },
    { q: 'Was setzt an der Crista tuberculi majoris an?', o: ['M. pectoralis major', 'M. latissimus dorsi', 'M. teres major', 'M. subscapularis'], a: 0 },
    { q: 'Welcher Muskel entspringt an der Crista supracondylaris lateralis?', o: ['M. extensor carpi ulnaris', 'M. brachioradialis', 'M. anconeus', 'M. pronator teres'], a: 1 },
    { q: 'Welcher Knochen gehört zur proximalen Handwurzelreihe?', o: ['Os capitatum', 'Os trapezoideum', 'Os lunatum', 'Os hamatum'], a: 2 }
  ]
});

PHYSIO.extend('ana-oe-muskeln-schultergürtel', {
  cards: [
    ['M. trapezius: drei Teile und ihre Hauptfunktion?', '- Pars descendens: Elevation, Ventralrotation der Scapula\n- Pars transversa: Retraktion\n- Pars ascendens: Depression, Ventralrotation'],
    ['M. serratus anterior: Ursprung, Ansatz, Innervation?', 'U: 1.–9. Rippe · A: Margo medialis scapulae (Angulus superior bis inferior) · I: N. thoracicus longus'],
    ['Mm. rhomboidei: Ursprung und Ansatz?', 'U: Dornfortsätze HW6/7 (minor) und BW1–4 (major) · A: Margo medialis scapulae unterhalb der Spina'],
    ['M. levator scapulae: Ursprung und Ansatz?', 'U: Querfortsätze HW1–4 · A: Angulus superior scapulae'],
    ['M. pectoralis minor: Ursprung und Ansatz?', 'U: 3.–5. Rippe · A: Processus coracoideus'],
    ['M. subclavius: Funktion?', 'Zieht die Clavicula nach medial-kaudal, sichert das Sternoklavikulargelenk'],
    ['Welche Schultergürtelmuskeln sind Atemhilfsmuskeln?', 'M. pectoralis minor, M. serratus anterior, M. trapezius pars descendens (bei fixiertem Schultergürtel)']
  ],
  quiz: [
    { q: 'Welcher Nerv innerviert den M. trapezius?', o: ['N. dorsalis scapulae', 'N. thoracicus longus', 'N. suprascapularis', 'N. accessorius (+ Plexus cervicalis)'], a: 3 },
    { q: 'Wo setzt der M. levator scapulae an?', o: ['Angulus superior scapulae', 'Acromion', 'Angulus inferior', 'Processus coracoideus'], a: 0 },
    { q: 'Welcher Teil des M. trapezius retrahiert vor allem?', o: ['Pars descendens', 'Pars transversa', 'Pars ascendens', 'Pars clavicularis'], a: 1 },
    { q: 'Von welchen Rippen entspringt der M. pectoralis minor?', o: ['1.–2. Rippe', '6.–9. Rippe', '3.–5. Rippe', '10.–12. Rippe'], a: 2 },
    { q: 'Welcher Muskel deprimiert die Scapula?', o: ['M. levator scapulae', 'Mm. rhomboidei', 'M. trapezius pars descendens', 'M. trapezius pars ascendens'], a: 3 },
    { q: 'Wo entspringt der M. serratus anterior?', o: ['1.–9. Rippe', 'Dornfortsätze BW1–4', 'Querfortsätze HW1–4', 'Crista iliaca'], a: 0 },
    { q: 'Wo setzt der M. subclavius an?', o: ['1. Rippe', 'Unterseite der Clavicula', 'Processus coracoideus', 'Acromion'], a: 1 },
    { q: 'Welcher Muskel ist KEIN Retraktor der Scapula?', o: ['Mm. rhomboidei', 'M. trapezius pars transversa', 'M. serratus anterior', 'M. levator scapulae'], a: 2 }
  ]
});

PHYSIO.extend('ana-ue-knochen', {
  body: `
## Vertiefung: Knochenpunkte des Beckens und Beins mit Muskelursprüngen/-ansätzen
| Knochenpunkt | Ursprung (U) / Ansatz (A) |
|---|---|
| Spina iliaca anterior superior (SIAS) | U: M. sartorius, M. tensor fasciae latae; Leistenband |
| Spina iliaca anterior inferior (SIAI) | U: M. rectus femoris (Caput rectum) |
| Tuber ischiadicum | U: M. semitendinosus, M. semimembranosus, M. biceps femoris caput longum, M. adductor magnus (Pars tendinea), M. quadratus femoris |
| Os pubis (Ramus superior/inferior) | U: Adduktoren, M. gracilis, M. pectineus |
| Fossa iliaca | U: M. iliacus |
| Trochanter major | A: M. gluteus medius, M. gluteus minimus, M. piriformis, M. obturatorius internus, Mm. gemelli |
| Fossa trochanterica | A: M. obturatorius externus |
| Trochanter minor | A: M. iliopsoas |
| Tuberositas glutea | A: M. gluteus maximus (kaudaler Teil) |
| Linea aspera | U: Vastus medialis + lateralis, Caput breve M. biceps femoris · A: Adduktoren |
| Tuberositas tibiae | A: M. quadriceps femoris über das Lig. patellae |
| Pes anserinus (mediale Tibia) | A: M. sartorius, M. gracilis, M. semitendinosus |
| Tuberculum Gerdy (Condylus lateralis tibiae) | A: Tractus iliotibialis (M. tensor fasciae latae, M. gluteus maximus) |
| Caput fibulae | A: M. biceps femoris; Lig. collaterale laterale |
| Tuber calcanei | A: M. triceps surae (Achillessehne) |
| Tuberositas ossis metatarsalis V | A: M. fibularis brevis |
| Os cuneiforme mediale / Basis MT I | A: M. tibialis anterior (medial), M. fibularis longus (plantar) |
| Tuberositas ossis navicularis | A: M. tibialis posterior (Hauptansatz) |
`,
  cards: [
    ['Was entspringt am Tuber ischiadicum?', 'M. semitendinosus, M. semimembranosus, M. biceps femoris caput longum, M. adductor magnus (Pars tendinea), M. quadratus femoris'],
    ['Was setzt an der Fossa trochanterica an?', 'M. obturatorius externus'],
    ['Was setzt an der Tuberositas glutea an?', 'M. gluteus maximus (kaudaler Teil)'],
    ['Was setzt am Tuberculum Gerdy an?', 'Tractus iliotibialis'],
    ['Was setzt an der Tuberositas tibiae an?', 'Lig. patellae (Endsehne des M. quadriceps femoris)'],
    ['Wo setzt der M. tibialis posterior an?', 'v. a. Tuberositas ossis navicularis, außerdem Ossa cuneiformia und Basen MT II–IV'],
    ['Wo setzt der M. fibularis longus an?', 'Os cuneiforme mediale und Basis Os metatarsale I (von plantar)'],
    ['Was setzt am Tuber calcanei an?', 'M. triceps surae über die Achillessehne (und M. plantaris)']
  ],
  quiz: [
    { q: 'Welcher Muskel entspringt an der SIAI?', o: ['M. sartorius', 'M. tensor fasciae latae', 'M. iliacus', 'M. rectus femoris'], a: 3 },
    { q: 'Was setzt an der Fossa trochanterica an?', o: ['M. obturatorius externus', 'M. piriformis', 'M. gluteus medius', 'M. quadratus femoris'], a: 0 },
    { q: 'Welche Muskeln setzen am Trochanter major an?', o: ['M. iliopsoas', 'M. gluteus medius und minimus, M. piriformis', 'M. gluteus maximus', 'M. adductor magnus'], a: 1 },
    { q: 'Wo entspringen die ischiocruralen Muskeln (außer Caput breve)?', o: ['Os pubis', 'SIAS', 'Tuber ischiadicum', 'Linea aspera'], a: 2 },
    { q: 'Wo setzt der Tractus iliotibialis an?', o: ['Caput fibulae', 'Tuberositas tibiae', 'Malleolus lateralis', 'Tuberculum Gerdy'], a: 3 },
    { q: 'Was setzt an der Tuberositas ossis navicularis an?', o: ['M. tibialis posterior', 'M. tibialis anterior', 'M. fibularis brevis', 'M. flexor hallucis longus'], a: 0 },
    { q: 'Welcher Muskel entspringt NICHT am Tuber ischiadicum?', o: ['M. semitendinosus', 'M. biceps femoris caput breve', 'M. semimembranosus', 'M. quadratus femoris'], a: 1, e: 'Das Caput breve entspringt an der Linea aspera.' },
    { q: 'Welche Struktur liegt am lateralen Kniegelenk und dient dem M. biceps femoris als Ansatz?', o: ['Tuberositas tibiae', 'Condylus medialis tibiae', 'Caput fibulae', 'Patella'], a: 2 }
  ]
});

PHYSIO.extend('ana-ue-kniemuskeln', {
  cards: [
    ['M. quadriceps femoris: vier Köpfe?', 'M. rectus femoris, M. vastus medialis, M. vastus lateralis, M. vastus intermedius'],
    ['Welcher Kopf des M. quadriceps ist zweigelenkig?', 'M. rectus femoris (SIAI → über die Hüfte)'],
    ['M. sartorius: Funktion in Hüfte und Knie?', 'Hüfte: Flexion, Abduktion, Außenrotation · Knie: Flexion, Innenrotation („Schneidersitzmuskel“)'],
    ['M. popliteus: Ursprung, Ansatz, Funktion?', 'U: Condylus lateralis femoris (und Hinterhorn des Außenmeniskus) · A: dorsale Tibia oberhalb der Linea musculi solei · F: Innenrotation der Tibia, entriegelt das Knie, zieht den Außenmeniskus nach dorsal'],
    ['M. semimembranosus: Besonderheit am Knie?', 'Strahlt in die Kapsel (Lig. popliteum obliquum) und in das Hinterhorn des Innenmeniskus ein'],
    ['Welche Muskeln bilden die Grenzen der Kniekehle?', 'Oben medial: M. semimembranosus/semitendinosus, oben lateral: M. biceps femoris, unten: beide Köpfe des M. gastrocnemius']
  ],
  quiz: [
    { q: 'Welcher Kopf des M. quadriceps femoris überquert auch das Hüftgelenk?', o: ['M. vastus medialis', 'M. vastus intermedius', 'M. vastus lateralis', 'M. rectus femoris'], a: 3 },
    { q: 'Welcher Muskel zieht den Außenmeniskus bei der Beugung nach dorsal?', o: ['M. popliteus', 'M. biceps femoris', 'M. semimembranosus', 'M. gastrocnemius'], a: 0 },
    { q: 'Welcher Muskel strahlt in das Hinterhorn des Innenmeniskus ein?', o: ['M. sartorius', 'M. semimembranosus', 'M. gracilis', 'M. vastus medialis'], a: 1 },
    { q: 'Wo setzt der M. sartorius an?', o: ['Tuberositas tibiae', 'Caput fibulae', 'Pes anserinus (mediale Tibia)', 'Condylus lateralis tibiae'], a: 2 },
    { q: 'Wer innerviert die ischiocruralen Muskeln (außer Caput breve)?', o: ['N. femoralis', 'N. obturatorius', 'N. fibularis communis', 'N. tibialis (Anteil des N. ischiadicus)'], a: 3 },
    { q: 'Welcher Muskel ist KEIN Kniebeuger?', o: ['M. vastus lateralis', 'M. gracilis', 'M. gastrocnemius', 'M. popliteus'], a: 0 },
    { q: 'Wo entspringt der M. sartorius?', o: ['SIAI', 'SIAS', 'Tuber ischiadicum', 'Os pubis'], a: 1 }
  ]
});

PHYSIO.extend('ana-rumpf-untere-hws', {
  cards: [
    ['Mm. scaleni: Ursprung und Ansatz?', 'U: Querfortsätze der HWS (HW2/3–HW7) · A: anterior + medius: 1. Rippe, posterior: 2. Rippe'],
    ['Mm. scaleni: Funktion?', 'beidseitig: Heben der 1./2. Rippe (Inspiration), Flexion HWS (bei fixiertem Thorax) · einseitig: Lateralflexion zur gleichen Seite'],
    ['Was ist die Skalenuslücke?', 'Spalt zwischen M. scalenus anterior und medius über der 1. Rippe – Durchtritt von Plexus brachialis und A. subclavia (V. subclavia liegt davor)'],
    ['M. longus colli: Funktion?', 'Flexion der HWS (beidseitig), stabilisiert die HWS-Lordose; einseitig Lateralflexion'],
    ['Untere HWS: Extensoren?', 'M. splenius cervicis, M. longissimus cervicis, M. iliocostalis cervicis, M. semispinalis cervicis, M. multifidus, Mm. interspinales, M. trapezius pars descendens, M. levator scapulae']
  ],
  quiz: [
    { q: 'Wo setzt der M. scalenus posterior an?', o: ['1. Rippe', 'Clavicula', '2. Rippe', 'Sternum'], a: 2 },
    { q: 'Welche Strukturen ziehen durch die Skalenuslücke?', o: ['V. subclavia und N. phrenicus', 'A. carotis communis und N. vagus', 'N. accessorius und V. jugularis', 'Plexus brachialis und A. subclavia'], a: 3 },
    { q: 'Welcher Muskel ist ein tiefer HWS-Flexor?', o: ['M. longus colli', 'M. splenius cervicis', 'M. semispinalis cervicis', 'M. levator scapulae'], a: 0 },
    { q: 'Was bewirken die Mm. scaleni bei der Atmung?', o: ['Senken der Rippen', 'Heben der 1. und 2. Rippe (Inspiration)', 'Kompression des Bauchraums', 'nichts'], a: 1 },
    { q: 'Welcher Muskel ist KEIN Extensor der unteren HWS?', o: ['M. splenius cervicis', 'M. semispinalis cervicis', 'M. scalenus anterior', 'M. levator scapulae'], a: 2 },
    { q: 'Einseitige Kontraktion der Mm. scaleni bewirkt …', o: ['Rotation zur gleichen Seite', 'Extension', 'Elevation der Scapula', 'Lateralflexion zur gleichen Seite'], a: 3 }
  ]
});

PHYSIO.extend('ana-rumpf-rueckenmuskeln', {
  body: `
## Vertiefung: Systematik der autochthonen Rückenmuskulatur
| Trakt | System | Muskeln |
|---|---|---|
| **Lateraler Trakt** (oberflächlich) | sakrospinales System | M. iliocostalis (lumborum, thoracis, cervicis), M. longissimus (thoracis, cervicis, capitis) |
| | spinotransversales System | M. splenius capitis, M. splenius cervicis |
| | intertransversales System | Mm. intertransversarii, Mm. levatores costarum |
| **Medialer Trakt** (tief) | spinales System | Mm. interspinales, M. spinalis |
| | transversospinales System | Mm. rotatores breves/longi, M. multifidus, M. semispinalis |
| **Kurze Nackenmuskeln** | suboccipitale Gruppe | Mm. recti capitis posteriores major/minor, Mm. obliqui capitis superior/inferior |

- Alle werden von den **Rr. dorsales** der Spinalnerven innerviert (kurze Nackenmuskeln: N. suboccipitalis = R. dorsalis C1).
- Sie liegen in einem osteofibrösen Kanal aus Wirbelbögen, Dorn- und Querfortsätzen und der **Fascia thoracolumbalis**.
- **Medialer Trakt** = Feinsteuerung und segmentale Stabilität (v. a. M. multifidus), **lateraler Trakt** = große Bewegungen und Aufrichtung.
`,
  cards: [
    ['Welche Systeme gehören zum lateralen Trakt?', 'Sakrospinales System (M. iliocostalis, M. longissimus), spinotransversales System (Mm. splenii), intertransversales System (Mm. intertransversarii, Mm. levatores costarum)'],
    ['Welche Systeme gehören zum medialen Trakt?', 'Spinales System (Mm. interspinales, M. spinalis) und transversospinales System (Mm. rotatores, M. multifidus, M. semispinalis)'],
    ['Welche Muskeln gehören zum spinotransversalen System?', 'M. splenius capitis und M. splenius cervicis'],
    ['Verlauf der Mm. rotatores?', 'Vom Querfortsatz zum Dornfortsatz des nächsthöheren (breves) bzw. übernächsten (longi) Wirbels'],
    ['Verlauf des M. multifidus?', 'Vom Querfortsatz (bzw. Os sacrum) über 2–4 Segmente zum Dornfortsatz'],
    ['Verlauf des M. semispinalis?', 'Vom Querfortsatz über 5–7 Segmente zum Dornfortsatz bzw. zum Hinterhaupt'],
    ['Funktion des transversospinalen Systems einseitig?', 'Rotation zur Gegenseite (und Lateralflexion zur gleichen Seite)'],
    ['Funktion des M. multifidus für die Stabilität?', 'Segmentaler Stabilisator der LWS, besonders tiefe Fasern; atrophiert bei Rückenschmerz']
  ],
  quiz: [
    { q: 'Welcher Muskel gehört zum transversospinalen System?', o: ['M. multifidus', 'M. iliocostalis', 'M. splenius capitis', 'M. longissimus'], a: 0 },
    { q: 'Welche Muskeln gehören zum sakrospinalen System?', o: ['Mm. rotatores', 'M. iliocostalis und M. longissimus', 'Mm. interspinales', 'Mm. splenii'], a: 1 },
    { q: 'Die Mm. rotatores breves ziehen vom Querfortsatz zum Dornfortsatz …', o: ['des übernächsten Wirbels', 'desselben Wirbels', 'des nächsthöheren Wirbels', '5–7 Segmente höher'], a: 2 },
    { q: 'Welcher Rückenmuskel gilt als wichtigster segmentaler Stabilisator der LWS?', o: ['M. latissimus dorsi', 'M. quadratus lumborum', 'M. iliocostalis lumborum', 'M. multifidus'], a: 3 },
    { q: 'Das transversospinale System rotiert einseitig …', o: ['zur gleichen Seite', 'gar nicht', 'zur Gegenseite', 'nur die HWS'], a: 2 },
    { q: 'Zu welchem Trakt gehört der M. splenius capitis?', o: ['lateraler Trakt, spinotransversales System', 'medialer Trakt, spinales System', 'medialer Trakt, transversospinales System', 'kurze Nackenmuskeln'], a: 0 },
    { q: 'Welcher Muskel gehört NICHT zur autochthonen Rückenmuskulatur?', o: ['M. semispinalis', 'M. latissimus dorsi', 'M. spinalis', 'Mm. intertransversarii'], a: 1 }
  ]
});

PHYSIO.extend('ana-rumpf-bauchwand', {
  cards: [
    ['M. rectus abdominis: Ursprung, Ansatz, Innervation?', 'U: Knorpel 5.–7. Rippe, Processus xiphoideus · A: Os pubis (Crista pubica, Symphyse) · I: Nn. intercostales Th5–Th12'],
    ['Faserverlauf M. obliquus externus abdominis?', 'Von lateral-oben nach medial-unten („Hände in die Hosentaschen“)'],
    ['Faserverlauf M. obliquus internus abdominis?', 'Fächerförmig von lateral-unten nach medial-oben (senkrecht zum Externus)'],
    ['Faserverlauf M. transversus abdominis?', 'Quer (horizontal) – „Korsettmuskel“'],
    ['Was ist die Rektusscheide?', 'Sehnige Hülle des M. rectus abdominis aus den Aponeurosen der drei seitlichen Bauchmuskeln'],
    ['Was ist die Linea alba?', 'Sehnige Mittellinie zwischen beiden Mm. recti vom Processus xiphoideus bis zur Symphyse'],
    ['Was ist eine Rektusdiastase?', 'Auseinanderweichen der Mm. recti an der Linea alba (z. B. nach Schwangerschaft)'],
    ['Was ist der Leistenkanal und was läuft hindurch?', 'Kanal oberhalb des Leistenbands durch die Bauchwand; Mann: Samenstrang, Frau: Lig. teres uteri; außerdem N. ilioinguinalis'],
    ['M. quadratus lumborum: Ursprung, Ansatz, Funktion?', 'U: Crista iliaca · A: 12. Rippe, Querfortsätze LW1–4 · F: Lateralflexion LWS, Senken der 12. Rippe (Exspiration), Beckenhebung']
  ],
  quiz: [
    { q: 'Welcher Bauchmuskel verläuft horizontal?', o: ['M. obliquus externus abdominis', 'M. obliquus internus abdominis', 'M. transversus abdominis', 'M. rectus abdominis'], a: 2 },
    { q: 'Wo setzt der M. rectus abdominis an?', o: ['Crista iliaca', 'Lig. inguinale', '12. Rippe', 'Os pubis (Crista pubica, Symphyse)'], a: 3 },
    { q: 'Wie verlaufen die Fasern des M. obliquus externus abdominis?', o: ['von lateral-oben nach medial-unten', 'von lateral-unten nach medial-oben', 'horizontal', 'senkrecht'], a: 0 },
    { q: 'Wodurch wird die Rektusscheide gebildet?', o: ['durch die Fascia thoracolumbalis', 'durch die Aponeurosen der seitlichen Bauchmuskeln', 'durch das Peritoneum', 'durch die Linea alba allein'], a: 1 },
    { q: 'Welcher Muskel senkt die 12. Rippe und lateralflektiert die LWS?', o: ['M. psoas major', 'M. rectus abdominis', 'M. quadratus lumborum', 'M. iliacus'], a: 2 },
    { q: 'Wer innerviert die Bauchmuskeln?', o: ['Rr. dorsales der Spinalnerven', 'N. phrenicus', 'N. femoralis', 'Nn. intercostales (Th5–Th12), N. iliohypogastricus, N. ilioinguinalis'], a: 3 },
    { q: 'Was zieht beim Mann durch den Leistenkanal?', o: ['Samenstrang', 'A. femoralis', 'N. femoralis', 'Harnleiter'], a: 0 }
  ]
});

PHYSIO.extend('ana-rumpf-bws-lws-muskeln', {
  cards: [
    ['M. psoas major: Ursprung und Ansatz?', 'U: Wirbelkörper und Querfortsätze Th12–L4 (L5) · A: Trochanter minor (gemeinsam mit M. iliacus als M. iliopsoas)'],
    ['M. psoas major: Wirkung auf die LWS?', 'Bei fixiertem Bein: Flexion der LWS bzw. Zug in die Lordose (je nach Ausgangsstellung), einseitig Lateralflexion'],
    ['Welche Muskeln extendieren die BWS?', 'M. iliocostalis thoracis, M. longissimus thoracis, M. spinalis thoracis, M. semispinalis thoracis, M. multifidus, Mm. rotatores'],
    ['Welche Muskeln rotieren die BWS?', 'Mm. rotatores, M. multifidus, M. semispinalis (zur Gegenseite), M. iliocostalis, M. longissimus (gleiche Seite), Mm. obliqui abdominis'],
    ['Warum ist die Rotation in der LWS gering?', 'Die Facettengelenke der LWS stehen sagittal – sie erlauben Flexion/Extension, sperren aber die Rotation']
  ],
  quiz: [
    { q: 'Wo setzt der M. psoas major an?', o: ['Trochanter major', 'Trochanter minor', 'Linea aspera', 'Tuber ischiadicum'], a: 1 },
    { q: 'Warum ist die Rotation in der LWS gering?', o: ['wegen der Rippen', 'wegen der dicken Bandscheiben', 'wegen der sagittal stehenden Facettengelenke', 'wegen des Lig. longitudinale anterius'], a: 2 },
    { q: 'Welcher Muskel ist KEIN BWS-Extensor?', o: ['M. longissimus thoracis', 'M. spinalis thoracis', 'M. semispinalis thoracis', 'M. rectus abdominis'], a: 3 },
    { q: 'Wo entspringt der M. psoas major?', o: ['Wirbelkörper und Querfortsätze Th12–L4', 'Fossa iliaca', 'Crista iliaca', 'Os sacrum'], a: 0 },
    { q: 'In welchem Wirbelsäulenabschnitt ist die Rotation am größten (pro Segment)?', o: ['LWS', 'obere HWS (Atlantoaxialgelenk)', 'Os sacrum', 'untere BWS'], a: 1 }
  ]
});

PHYSIO.extend('ana-kopf-hals', {
  cards: [
    ['Suprahyale Muskeln?', 'M. digastricus, M. stylohyoideus, M. mylohyoideus, M. geniohyoideus'],
    ['Infrahyale Muskeln?', 'M. sternohyoideus, M. sternothyroideus, M. thyrohyoideus, M. omohyoideus'],
    ['Innervation der infrahyalen Muskeln?', 'Ansa cervicalis (Plexus cervicalis, C1–C3)'],
    ['Funktion der suprahyalen Muskeln?', 'Heben das Zungenbein (Schlucken), senken den Unterkiefer (Mundöffnung), bilden den Mundboden'],
    ['M. sternocleidomastoideus: Ursprung, Ansatz, Innervation?', 'U: Manubrium sterni und mediales Claviculadrittel · A: Processus mastoideus, Linea nuchalis superior · I: N. accessorius (+ Plexus cervicalis)'],
    ['Was ist das Trigonum caroticum?', 'Halsdreieck zwischen M. sternocleidomastoideus, M. omohyoideus und M. digastricus – hier ist die A. carotis tastbar'],
    ['Was ist der Schiefhals (Torticollis)?', 'Verkürzung des M. sternocleidomastoideus: Kopf zur betroffenen Seite geneigt, Gesicht zur Gegenseite gedreht']
  ],
  quiz: [
    { q: 'Welcher Muskel gehört zu den infrahyalen Muskeln?', o: ['M. mylohyoideus', 'M. digastricus', 'M. omohyoideus', 'M. geniohyoideus'], a: 2 },
    { q: 'Wie werden die infrahyalen Muskeln innerviert?', o: ['N. facialis', 'N. hypoglossus allein', 'N. mandibularis', 'Ansa cervicalis'], a: 3 },
    { q: 'Wie steht der Kopf beim muskulären Schiefhals links?', o: ['nach links geneigt, Gesicht nach rechts gedreht', 'nach rechts geneigt, Gesicht nach links gedreht', 'gestreckt und nach links gedreht', 'gebeugt ohne Rotation'], a: 0 },
    { q: 'Wo setzt der M. sternocleidomastoideus an?', o: ['Angulus mandibulae', 'Processus mastoideus und Linea nuchalis superior', 'Querfortsätze HW1–4', 'Os hyoideum'], a: 1 },
    { q: 'Welche Muskeln senken den Unterkiefer?', o: ['M. masseter und M. temporalis', 'M. pterygoideus medialis', 'suprahyale Muskeln (bei fixiertem Zungenbein), M. pterygoideus lateralis', 'M. orbicularis oris'], a: 2 }
  ]
});
