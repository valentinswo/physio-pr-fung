/* Muskelgruppen nach Bewegung – automatisch erzeugt mit tools/gen_muskelgruppen.py */
PHYSIO.topic({
  id: 'ana-mt-bewegungen', subject: 'ana-bewegung', lpe: 2, section: 'Muskeltabellen (U · A · I · F)',
  title: 'Muskelgruppen nach Bewegung (alle Gelenke)',
  focus: 'Zu jeder Bewegung in Schultergürtel, Schulter, Ellenbogen, Handgelenk, Hüfte, Knie und Sprunggelenken alle beteiligten Muskeln nennen.',
  body: `## So lernst du hier
Vorne steht ein Gelenk mit einer Bewegung, hinten stehen **alle** Muskeln, die sie ausführen – Hauptmuskeln zuerst, (Klammer) = Hilfsmuskel. Die Tafeln zeigen immer die Antagonisten nebeneinander.

## Schultergürtel (Scapula)

![Schultergürtel (Scapula) – Antagonisten-Tafel](img/fg-schulterguertel.svg)

## Schultergelenk (Art. glenohumeralis)

![Schultergelenk (Art. glenohumeralis) – Antagonisten-Tafel](img/fg-schultergelenk.svg)

## Ellenbogengelenk und Radioulnargelenke

![Ellenbogengelenk und Radioulnargelenke – Antagonisten-Tafel](img/fg-ellenbogen.svg)

## Handgelenke (proximales und distales)

![Handgelenke (proximales und distales) – Antagonisten-Tafel](img/fg-handgelenk.svg)

## Hüftgelenk (Art. coxae)

![Hüftgelenk (Art. coxae) – Antagonisten-Tafel](img/fg-huefte.svg)

## Kniegelenk (Art. genus)

![Kniegelenk (Art. genus) – Antagonisten-Tafel](img/fg-knie.svg)

## Oberes und unteres Sprunggelenk

![Oberes und unteres Sprunggelenk – Antagonisten-Tafel](img/fg-fuss.svg)

`,
  cards: [
    ['Schultergürtel (Scapula) – Elevation', '- M. trapezius pars descendens\n- M. levator scapulae\n- Mm. rhomboidei'],
    ['Schultergürtel (Scapula) – Depression', '- M. trapezius pars ascendens\n- M. pectoralis minor\n- M. subclavius\n- M. serratus ant. pars inferior'],
    ['Schultergürtel (Scapula) – Protraktion (Scapula-Abd)', '- M. serratus anterior\n- M. pectoralis minor\n- (M. pectoralis major, indirekt)'],
    ['Schultergürtel (Scapula) – Retraktion (Scapula-Add)', '- M. trapezius pars transversa\n- Mm. rhomboidei\n- M. trapezius desc./asc.\n- M. levator scapulae'],
    ['Schultergürtel (Scapula) – Ventralrotation (Pfanne nach kranial)', '- M. serratus anterior (pars inferior)\n- M. trapezius pars descendens\n- M. trapezius pars ascendens'],
    ['Schultergürtel (Scapula) – Dorsalrotation (Pfanne nach kaudal)', '- Mm. rhomboidei\n- M. levator scapulae\n- M. pectoralis minor'],
    ['Schultergelenk (Art. glenohumeralis) – Flexion (Anteversion)', '- M. deltoideus pars clavicularis\n- M. pectoralis major pars clavicularis\n- M. biceps brachii\n- M. coracobrachialis'],
    ['Schultergelenk (Art. glenohumeralis) – Extension (Retroversion)', '- M. latissimus dorsi\n- M. teres major\n- M. deltoideus pars spinalis\n- M. triceps brachii caput longum'],
    ['Schultergelenk (Art. glenohumeralis) – Abduktion', '- M. deltoideus pars acromialis\n- M. supraspinatus (Starter)\n- M. biceps brachii caput longum'],
    ['Schultergelenk (Art. glenohumeralis) – Adduktion', '- M. pectoralis major\n- M. latissimus dorsi\n- M. teres major\n- M. triceps caput longum\n- M. coracobrachialis'],
    ['Schultergelenk (Art. glenohumeralis) – Außenrotation', '- M. infraspinatus\n- M. teres minor\n- M. deltoideus pars spinalis'],
    ['Schultergelenk (Art. glenohumeralis) – Innenrotation', '- M. subscapularis\n- M. pectoralis major\n- M. latissimus dorsi\n- M. teres major\n- M. deltoideus pars clavicularis'],
    ['Ellenbogengelenk und Radioulnargelenke – Flexion', '- M. brachialis\n- M. biceps brachii\n- M. brachioradialis\n- M. pronator teres\n- (M. extensor carpi radialis longus)'],
    ['Ellenbogengelenk und Radioulnargelenke – Extension', '- M. triceps brachii\n- M. anconeus'],
    ['Ellenbogengelenk und Radioulnargelenke – Pronation', '- M. pronator quadratus (Haupt-)\n- M. pronator teres\n- (M. flexor carpi radialis)\n- (M. brachioradialis aus Supination)'],
    ['Ellenbogengelenk und Radioulnargelenke – Supination', '- M. biceps brachii (bei gebeugtem EG)\n- M. supinator\n- (M. brachioradialis aus Pronation)\n- (M. extensor pollicis longus)'],
    ['Handgelenke (proximales und distales) – Palmarflexion', '- M. flexor carpi radialis\n- M. flexor carpi ulnaris\n- M. palmaris longus\n- Mm. flexores digitorum superf./prof.\n- M. flexor pollicis longus'],
    ['Handgelenke (proximales und distales) – Dorsalextension', '- Mm. extensores carpi radialis longus + brevis\n- M. extensor carpi ulnaris\n- M. extensor digitorum\n- M. extensor indicis / digiti minimi'],
    ['Handgelenke (proximales und distales) – Radialabduktion', '- M. extensor carpi radialis longus\n- M. flexor carpi radialis\n- M. abductor pollicis longus\n- M. extensor pollicis longus + brevis'],
    ['Handgelenke (proximales und distales) – Ulnarabduktion', '- M. extensor carpi ulnaris\n- M. flexor carpi ulnaris'],
    ['Hüftgelenk (Art. coxae) – Flexion', '- M. iliopsoas\n- M. rectus femoris\n- M. tensor fasciae latae\n- M. sartorius\n- M. pectineus, Mm. adductores longus/brevis\n- ventrale Fasern Mm. glutei medius/minimus'],
    ['Hüftgelenk (Art. coxae) – Extension', '- M. gluteus maximus\n- M. semitendinosus, M. semimembranosus\n- M. biceps femoris caput longum\n- M. adductor magnus (dorsaler Teil)\n- dorsale Fasern M. gluteus medius'],
    ['Hüftgelenk (Art. coxae) – Abduktion', '- M. gluteus medius (wichtigster)\n- M. gluteus minimus\n- M. tensor fasciae latae\n- M. gluteus maximus (kranialer Teil)\n- M. piriformis'],
    ['Hüftgelenk (Art. coxae) – Adduktion', '- M. adductor magnus, longus, brevis, minimus\n- M. pectineus\n- M. gracilis\n- M. gluteus maximus (kaudaler Teil)\n- M. quadratus femoris'],
    ['Hüftgelenk (Art. coxae) – Außenrotation', '- M. gluteus maximus\n- M. piriformis, Mm. gemelli\n- M. obturatorius internus + externus\n- M. quadratus femoris\n- M. iliopsoas, M. sartorius'],
    ['Hüftgelenk (Art. coxae) – Innenrotation', '- M. gluteus medius + minimus (ventrale Fasern)\n- M. tensor fasciae latae\n- (M. adductor magnus, Pars tendinea)'],
    ['Kniegelenk (Art. genus) – Flexion', '- M. semitendinosus, M. semimembranosus\n- M. biceps femoris\n- M. gracilis, M. sartorius\n- M. gastrocnemius\n- M. popliteus'],
    ['Kniegelenk (Art. genus) – Extension', '- M. quadriceps femoris (einziger Strecker):\n- M. rectus femoris\n- M. vastus medialis, lateralis, intermedius'],
    ['Kniegelenk (Art. genus) – Innenrotation (nur in Beugung)', '- M. semitendinosus\n- M. semimembranosus\n- M. gracilis, M. sartorius (Pes anserinus)\n- M. popliteus'],
    ['Kniegelenk (Art. genus) – Außenrotation (nur in Beugung)', '- M. biceps femoris (einziger kräftiger AR)\n- (M. tensor fasciae latae über Tractus)'],
    ['Oberes und unteres Sprunggelenk – Dorsalextension (OSG)', '- M. tibialis anterior\n- M. extensor digitorum longus\n- M. extensor hallucis longus\n- (M. fibularis tertius)'],
    ['Oberes und unteres Sprunggelenk – Plantarflexion (OSG)', '- M. triceps surae (M. gastrocnemius + M. soleus)\n- M. tibialis posterior\n- M. flexor digitorum longus\n- M. flexor hallucis longus\n- Mm. fibularis longus + brevis'],
    ['Oberes und unteres Sprunggelenk – Inversion / Supination (USG)', '- M. triceps surae\n- M. tibialis posterior\n- M. tibialis anterior\n- M. flexor digitorum longus\n- M. flexor hallucis longus'],
    ['Oberes und unteres Sprunggelenk – Eversion / Pronation (USG)', '- M. fibularis longus\n- M. fibularis brevis\n- M. extensor digitorum longus\n- (M. fibularis tertius)']
  ],
  quiz: [
    { q: 'Schultergürtel (Scapula): Welcher Muskel bewirkt Elevation?', o: ['M. serratus ant. pars inferior', 'M. levator scapulae', 'M. trapezius pars ascendens', 'M. pectoralis minor'], a: 1, e: 'Elevation: M. trapezius pars descendens, M. levator scapulae, Mm. rhomboidei' },
    { q: 'Schultergürtel (Scapula): Welcher Muskel bewirkt Depression?', o: ['M. levator scapulae', 'M. trapezius pars descendens', 'M. subclavius', 'Mm. rhomboidei'], a: 2, e: 'Depression: M. trapezius pars ascendens, M. pectoralis minor, M. subclavius, M. serratus ant. pars inferior' },
    { q: 'Schultergürtel (Scapula): Welcher Muskel bewirkt Protraktion (Scapula-Abd)?', o: ['M. levator scapulae', 'M. trapezius desc./asc.', 'M. trapezius pars transversa', 'M. pectoralis minor'], a: 3, e: 'Protraktion (Scapula-Abd): M. serratus anterior, M. pectoralis minor, (M. pectoralis major, indirekt)' },
    { q: 'Schultergürtel (Scapula): Welcher Muskel bewirkt Ventralrotation (Pfanne nach kranial)?', o: ['Mm. rhomboidei', 'M. levator scapulae', 'M. serratus anterior (pars inferior)', 'M. pectoralis minor'], a: 2, e: 'Ventralrotation (Pfanne nach kranial): M. serratus anterior (pars inferior), M. trapezius pars descendens, M. trapezius pars ascendens' },
    { q: 'Schultergürtel (Scapula): Welcher Muskel bewirkt Dorsalrotation (Pfanne nach kaudal)?', o: ['M. pectoralis minor', 'M. serratus anterior (pars inferior)', 'M. trapezius pars ascendens', 'M. trapezius pars descendens'], a: 0, e: 'Dorsalrotation (Pfanne nach kaudal): Mm. rhomboidei, M. levator scapulae, M. pectoralis minor' },
    { q: 'Schultergelenk (Art. glenohumeralis): Welcher Muskel bewirkt Flexion (Anteversion)?', o: ['M. latissimus dorsi', 'M. biceps brachii', 'M. teres major', 'M. deltoideus pars spinalis'], a: 1, e: 'Flexion (Anteversion): M. deltoideus pars clavicularis, M. pectoralis major pars clavicularis, M. biceps brachii, M. coracobrachialis' },
    { q: 'Schultergelenk (Art. glenohumeralis): Welcher Muskel bewirkt Extension (Retroversion)?', o: ['M. pectoralis major pars clavicularis', 'M. latissimus dorsi', 'M. coracobrachialis', 'M. biceps brachii'], a: 1, e: 'Extension (Retroversion): M. latissimus dorsi, M. teres major, M. deltoideus pars spinalis, M. triceps brachii caput longum' },
    { q: 'Schultergelenk (Art. glenohumeralis): Welcher Muskel bewirkt Abduktion?', o: ['M. pectoralis major', 'M. supraspinatus (Starter)', 'M. teres major', 'M. latissimus dorsi'], a: 1, e: 'Abduktion: M. deltoideus pars acromialis, M. supraspinatus (Starter), M. biceps brachii caput longum' },
    { q: 'Schultergelenk (Art. glenohumeralis): Welcher Muskel bewirkt Adduktion?', o: ['M. biceps brachii caput longum', 'M. supraspinatus (Starter)', 'M. coracobrachialis', 'M. deltoideus pars acromialis'], a: 2, e: 'Adduktion: M. pectoralis major, M. latissimus dorsi, M. teres major, M. triceps caput longum, M. coracobrachialis' },
    { q: 'Schultergelenk (Art. glenohumeralis): Welcher Muskel bewirkt Außenrotation?', o: ['M. infraspinatus', 'M. teres major', 'M. deltoideus pars clavicularis', 'M. subscapularis'], a: 0, e: 'Außenrotation: M. infraspinatus, M. teres minor, M. deltoideus pars spinalis' },
    { q: 'Schultergelenk (Art. glenohumeralis): Welcher Muskel bewirkt Innenrotation?', o: ['M. infraspinatus', 'M. deltoideus pars spinalis', 'M. teres major', 'M. teres minor'], a: 2, e: 'Innenrotation: M. subscapularis, M. pectoralis major, M. latissimus dorsi, M. teres major, M. deltoideus pars clavicularis' },
    { q: 'Ellenbogengelenk und Radioulnargelenke: Welcher Muskel bewirkt Extension?', o: ['M. anconeus', 'M. pronator teres', 'M. brachialis', 'M. brachioradialis'], a: 0, e: 'Extension: M. triceps brachii, M. anconeus' },
    { q: 'Handgelenke (proximales und distales): Welcher Muskel bewirkt Palmarflexion?', o: ['M. extensor digitorum', 'M. extensor indicis / digiti minimi', 'M. flexor carpi radialis', 'M. extensor carpi ulnaris'], a: 2, e: 'Palmarflexion: M. flexor carpi radialis, M. flexor carpi ulnaris, M. palmaris longus, Mm. flexores digitorum superf./prof., M. flexor pollicis longus' },
    { q: 'Handgelenke (proximales und distales): Welcher Muskel bewirkt Dorsalextension?', o: ['M. extensor digitorum', 'M. flexor carpi radialis', 'M. flexor carpi ulnaris', 'Mm. flexores digitorum superf./prof.'], a: 0, e: 'Dorsalextension: Mm. extensores carpi radialis longus + brevis, M. extensor carpi ulnaris, M. extensor digitorum, M. extensor indicis / digiti minimi' },
    { q: 'Handgelenke (proximales und distales): Welcher Muskel bewirkt Ulnarabduktion?', o: ['M. flexor carpi ulnaris', 'M. extensor carpi radialis longus', 'M. flexor carpi radialis', 'M. extensor pollicis longus + brevis'], a: 0, e: 'Ulnarabduktion: M. extensor carpi ulnaris, M. flexor carpi ulnaris' },
    { q: 'Hüftgelenk (Art. coxae): Welcher Muskel bewirkt Flexion?', o: ['M. adductor magnus (dorsaler Teil)', 'M. gluteus maximus', 'M. sartorius', 'dorsale Fasern M. gluteus medius'], a: 2, e: 'Flexion: M. iliopsoas, M. rectus femoris, M. tensor fasciae latae, M. sartorius, M. pectineus, Mm. adductores longus/brevis, ventrale Fasern Mm. glutei medius/minimus' },
    { q: 'Hüftgelenk (Art. coxae): Welcher Muskel bewirkt Extension?', o: ['M. tensor fasciae latae', 'M. rectus femoris', 'dorsale Fasern M. gluteus medius', 'M. sartorius'], a: 2, e: 'Extension: M. gluteus maximus, M. semitendinosus, M. semimembranosus, M. biceps femoris caput longum, M. adductor magnus (dorsaler Teil), dorsale Fasern M. gluteus medius' },
    { q: 'Hüftgelenk (Art. coxae): Welcher Muskel bewirkt Abduktion?', o: ['M. pectineus', 'M. adductor magnus, longus, brevis, minimus', 'M. tensor fasciae latae', 'M. gluteus maximus (kaudaler Teil)'], a: 2, e: 'Abduktion: M. gluteus medius (wichtigster), M. gluteus minimus, M. tensor fasciae latae, M. gluteus maximus (kranialer Teil), M. piriformis' },
    { q: 'Hüftgelenk (Art. coxae): Welcher Muskel bewirkt Adduktion?', o: ['M. gluteus minimus', 'M. piriformis', 'M. pectineus', 'M. gluteus medius (wichtigster)'], a: 2, e: 'Adduktion: M. adductor magnus, longus, brevis, minimus, M. pectineus, M. gracilis, M. gluteus maximus (kaudaler Teil), M. quadratus femoris' },
    { q: 'Hüftgelenk (Art. coxae): Welcher Muskel bewirkt Innenrotation?', o: ['M. piriformis, Mm. gemelli', 'M. quadratus femoris', 'M. gluteus medius + minimus (ventrale Fasern)', 'M. obturatorius internus + externus'], a: 2, e: 'Innenrotation: M. gluteus medius + minimus (ventrale Fasern), M. tensor fasciae latae, (M. adductor magnus, Pars tendinea)' },
    { q: 'Kniegelenk (Art. genus): Welcher Muskel bewirkt Flexion?', o: ['M. vastus medialis, lateralis, intermedius', 'M. rectus femoris', 'M. quadriceps femoris (einziger Strecker):', 'M. biceps femoris'], a: 3, e: 'Flexion: M. semitendinosus, M. semimembranosus, M. biceps femoris, M. gracilis, M. sartorius, M. gastrocnemius, M. popliteus' },
    { q: 'Kniegelenk (Art. genus): Welcher Muskel bewirkt Extension?', o: ['M. gastrocnemius', 'M. gracilis, M. sartorius', 'M. semitendinosus, M. semimembranosus', 'M. rectus femoris'], a: 3, e: 'Extension: M. quadriceps femoris (einziger Strecker):, M. rectus femoris, M. vastus medialis, lateralis, intermedius' },
    { q: 'Kniegelenk (Art. genus): Welcher Muskel bewirkt Außenrotation (nur in Beugung)?', o: ['M. semitendinosus', 'M. biceps femoris (einziger kräftiger AR)', 'M. popliteus', 'M. semimembranosus'], a: 1, e: 'Außenrotation (nur in Beugung): M. biceps femoris (einziger kräftiger AR), (M. tensor fasciae latae über Tractus)' },
    { q: 'Oberes und unteres Sprunggelenk: Welcher Muskel bewirkt Dorsalextension (OSG)?', o: ['M. flexor digitorum longus', 'M. tibialis anterior', 'M. tibialis posterior', 'M. triceps surae (M. gastrocnemius + M. soleus)'], a: 1, e: 'Dorsalextension (OSG): M. tibialis anterior, M. extensor digitorum longus, M. extensor hallucis longus, (M. fibularis tertius)' },
    { q: 'Oberes und unteres Sprunggelenk: Welcher Muskel bewirkt Plantarflexion (OSG)?', o: ['M. tibialis anterior', 'M. triceps surae (M. gastrocnemius + M. soleus)', 'M. extensor digitorum longus', 'M. extensor hallucis longus'], a: 1, e: 'Plantarflexion (OSG): M. triceps surae (M. gastrocnemius + M. soleus), M. tibialis posterior, M. flexor digitorum longus, M. flexor hallucis longus, Mm. fibularis longus + brevis' },
    { q: 'Oberes und unteres Sprunggelenk: Welcher Muskel bewirkt Inversion / Supination (USG)?', o: ['M. fibularis longus', 'M. fibularis brevis', 'M. extensor digitorum longus', 'M. flexor digitorum longus'], a: 3, e: 'Inversion / Supination (USG): M. triceps surae, M. tibialis posterior, M. tibialis anterior, M. flexor digitorum longus, M. flexor hallucis longus' },
    { q: 'Oberes und unteres Sprunggelenk: Welcher Muskel bewirkt Eversion / Pronation (USG)?', o: ['M. triceps surae', 'M. tibialis posterior', 'M. fibularis brevis', 'M. flexor hallucis longus'], a: 2, e: 'Eversion / Pronation (USG): M. fibularis longus, M. fibularis brevis, M. extensor digitorum longus, (M. fibularis tertius)' }
  ],
  sources: 'Deine Muskeltabelle; Schünke et al., Prometheus LernAtlas.'
});
