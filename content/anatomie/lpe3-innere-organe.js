/* Anatomie · LPE 3: Anatomie der inneren Organe (30 Ustd.)
 * Lehrplan Sachsen: Herz-Kreislauf-System, Lymphsystem, Respirationssystem (inkl. Zusammenwirken von Respiration,
 * Phonation und Schluckakt), Blut- und Abwehrsystem, Verdauungssystem (inkl. Bauchhöhle und Bauchfellbeziehungen),
 * Urogenitalsystem, endokrines System.
 * Abgleich: Heft „Anatomie – Innere Organe“ (Folien Respirationstrakt, Trachea, Atemmechanik, Atemvolumina,
 * Ventilation/Perfusion/Diffusion). Handschriftliche Inhalte werden nach PDF-Export ergänzt.
 */

PHYSIO.topic({
  id: 'ana-io-herz',
  subject: 'ana-innere', lpe: 3, section: 'Herz-Kreislauf',
  title: 'Herz: Lage, Aufbau, Klappen, Erregungsleitung, Versorgung',
  focus: 'Lage im Mediastinum, Wandschichten, Herzhöhlen und Klappen mit Blutfluss, Erregungsleitungssystem, Koronararterien.',
  body: `
## Lage
- im **mittleren Mediastinum** hinter dem Sternum, auf dem Zwerchfell; ca. **2/3 links**, 1/3 rechts der Medianlinie
- Herzachse schräg von rechts-hinten-oben nach links-vorne-unten; **Herzspitze** (Apex) im 5. ICR links in der Medioklavikularlinie (Herzspitzenstoß)
- Größe etwa Faust des Trägers, Gewicht ca. 300 g (0,5 % des Körpergewichts)

## Wandaufbau (von innen nach außen)
1. **Endokard** – Endothel, bildet auch die Klappen
2. **Myokard** – Herzmuskulatur, links ca. 3× dicker als rechts (Hochdrucksystem)
3. **Epikard** = viszerales Blatt des Herzbeutels
- **Perikard** (Herzbeutel): parietales Blatt (+ straffes Pericardium fibrosum) – Perikardhöhle mit wenig Flüssigkeit (Gleiten) – viszerales Blatt (Epikard)

## Herzhöhlen und Blutfluss
**Rechtes Herz** (Lungenkreislauf): V. cava superior/inferior (+ Sinus coronarius) → **rechter Vorhof** → **Trikuspidalklappe** → **rechte Kammer** → **Pulmonalklappe** → Truncus pulmonalis → Lunge
**Linkes Herz** (Körperkreislauf): Vv. pulmonales (4) → **linker Vorhof** → **Mitralklappe** (Bikuspidalklappe) → **linke Kammer** → **Aortenklappe** → Aorta

- Trennung durch **Vorhof-** und **Kammerseptum**; Ventilebene (Herzskelett aus Bindegewebe) isoliert Vorhöfe und Kammern elektrisch
- im Vorhofseptum die **Fossa ovalis** (verschlossenes Foramen ovale des Fetus)

## Herzklappen
| Typ | Klappen | Lage | Halteapparat |
|---|---|---|---|
| **Segelklappen** (Atrioventrikularklappen) | Trikuspidal- (3 Segel, rechts), Mitralklappe (2 Segel, links) | zwischen Vorhof und Kammer | **Chordae tendineae** + **Papillarmuskeln** verhindern Durchschlagen in den Vorhof |
| **Taschenklappen** (Semilunarklappen) | Pulmonal-, Aortenklappe (je 3 Taschen) | Ausflussbahnen | keine – schließen durch Rückstrom |

**Funktion**: Ventile → gerichteter Blutfluss. Systole: Segelklappen zu, Taschenklappen auf; Diastole umgekehrt.
**Auskultationspunkte**: Aorta 2. ICR rechts parasternal · Pulmonalis 2. ICR links parasternal · Trikuspidalis 4./5. ICR rechts parasternal (bzw. links) · Mitralis 5. ICR links Medioklavikularlinie (Herzspitze) · Erb-Punkt 3. ICR links

## Erregungsbildungs- und -leitungssystem
**Sinusknoten** (rechter Vorhof, Mündung V. cava sup.; Schrittmacher **60–80/min**) → Vorhofmyokard → **AV-Knoten** (Verzögerung; Ersatzrhythmus 40–50/min) → **His-Bündel** → **Tawara-Schenkel** (rechts/links) → **Purkinje-Fasern** (Kammerersatzrhythmus 20–40/min)

**Vegetative Steuerung**: **Sympathikus** → Frequenz, Kontraktionskraft, Überleitung ↑ · **Parasympathikus (N. vagus)** → Frequenz ↓ (v. a. Vorhöfe)

## Blutversorgung (Herzkranzgefäße)
- **A. coronaria dextra** und **sinistra** entspringen direkt oberhalb der Aortenklappe (Sinus aortae); Füllung v. a. in der **Diastole**
- A. coronaria sinistra → **R. interventricularis anterior** (RIVA/LAD) + **R. circumflexus**; A. coronaria dextra → R. interventricularis posterior, versorgt meist Sinus- und AV-Knoten
- Venöser Abfluss: **Sinus coronarius** → rechter Vorhof
- Funktionelle **Endarterien** → Verschluss = **Herzinfarkt**; Verengung = KHK/Angina pectoris

> **Physio-Bezug:** Belastungsdosierung (Puls, Borg-Skala), Kontraindikationen/Abbruchkriterien in der Kardiologie, Thrombose- und Pneumonieprophylaxe.
`,
  cards: [
    ['Lage des Herzens?', 'mittleres Mediastinum, 2/3 links der Medianlinie, auf dem Zwerchfell; Spitze 5. ICR links MCL'],
    ['Wandschichten des Herzens?', 'Endokard – Myokard – Epikard (+ Perikard außen)'],
    ['Blutfluss rechtes Herz?', 'Hohlvenen → re. Vorhof → Trikuspidalklappe → re. Kammer → Pulmonalklappe → Truncus pulmonalis'],
    ['Blutfluss linkes Herz?', 'Lungenvenen → li. Vorhof → Mitralklappe → li. Kammer → Aortenklappe → Aorta'],
    ['Segel- vs. Taschenklappen?', 'Segel: AV-Klappen mit Chordae + Papillarmuskeln · Taschen: Aorten-/Pulmonalklappe, schließen durch Rückstrom'],
    ['Auskultationspunkt Aortenklappe / Mitralklappe?', 'Aorta 2. ICR rechts parasternal · Mitralis 5. ICR links MCL'],
    ['Erregungsleitungssystem?', 'Sinusknoten → AV-Knoten → His-Bündel → Tawara-Schenkel → Purkinje-Fasern'],
    ['Eigenfrequenz Sinusknoten / AV-Knoten / Kammer?', '60–80 / 40–50 / 20–40 pro Minute'],
    ['Wirkung Sympathikus/Parasympathikus aufs Herz?', 'Sympathikus: Frequenz und Kraft ↑ · Parasympathikus (Vagus): Frequenz ↓'],
    ['Woher entspringen die Koronararterien und wann werden sie durchblutet?', 'aus der Aorta oberhalb der Aortenklappe; v. a. in der Diastole'],
    ['Wohin mündet der Sinus coronarius?', 'in den rechten Vorhof'],
    ['Was ist die Fossa ovalis?', 'Rest des fetalen Foramen ovale im Vorhofseptum']
  ],
  quiz: [
    { q: 'Welche Klappe liegt zwischen linkem Vorhof und linker Kammer?', o: ['Mitralklappe', 'Trikuspidalklappe', 'Aortenklappe', 'Pulmonalklappe'], a: 0 },
    { q: 'Wo liegt der primäre Schrittmacher des Herzens?', o: ['AV-Knoten', 'Sinusknoten im rechten Vorhof', 'His-Bündel', 'linke Kammer'], a: 1 },
    { q: 'Welche Struktur verhindert das Durchschlagen der Segelklappen?', o: ['Taschenklappen', 'Perikard', 'Chordae tendineae und Papillarmuskeln', 'Herzskelett allein'], a: 2 },
    { q: 'Die Koronararterien werden hauptsächlich durchblutet in der …', o: ['Systole', 'Anspannungsphase', 'Austreibungsphase', 'Diastole'], a: 3 },
    { q: 'Welche Schicht ist am dicksten?', o: ['Myokard', 'Endokard', 'Epikard', 'Perikard'], a: 0 }
  ],
  oral: [
    { q: 'Beschreiben Sie Aufbau und Funktion des Herzens einschließlich Erregungsleitung!', a: 'Lage · Wandschichten/Perikard · 4 Höhlen und Blutfluss · Segel-/Taschenklappen mit Halteapparat, Auskultationspunkte · Erregungsbildung/-leitung mit Frequenzen · vegetative Steuerung · Koronararterien (Diastole, Endarterien, Infarkt).' }
  ],
  sources: 'Lehrplan Sachsen LPE 3 (Herz-Kreislauf-System).'
});

PHYSIO.topic({
  id: 'ana-io-kreislauf',
  subject: 'ana-innere', lpe: 3, section: 'Herz-Kreislauf',
  title: 'Gefäßsystem: Kreisläufe, Arterien- und Venenstämme, Pfortaderkreislauf',
  focus: 'Körper-/Lungenkreislauf, Wandbau der Gefäße, Aorta mit Ästen und Versorgungsgebieten, große Venen, Pfortaderkreislauf (Lehrplan explizit).',
  body: `
## Kreisläufe
- **Körperkreislauf (großer Kreislauf)**: linke Kammer → Aorta → Arterien → Arteriolen → **Kapillaren** (Stoffaustausch) → Venolen → Venen → Hohlvenen → rechter Vorhof (**Hochdrucksystem**: linke Kammer + Arterien)
- **Lungenkreislauf (kleiner Kreislauf)**: rechte Kammer → Truncus pulmonalis → Aa. pulmonales (**sauerstoffarmes** Blut!) → Lungenkapillaren (Gasaustausch) → Vv. pulmonales (**sauerstoffreich**) → linker Vorhof (**Niederdrucksystem**)
- Definition: **Arterien** führen vom Herzen weg, **Venen** zum Herzen hin – unabhängig vom O₂-Gehalt

## Wandbau der Gefäße
| Schicht | Arterie | Vene |
|---|---|---|
| **Tunica intima** (Endothel) | | bildet **Venenklappen** (Extremitäten) |
| **Tunica media** (glatte Muskulatur, elastische Fasern) | **dick** (herznah elastischer Typ = Windkesselfunktion; peripher muskulärer Typ) | dünn |
| **Tunica externa/adventitia** (Bindegewebe) | | relativ dick |

- **Kapillaren**: nur Endothel + Basalmembran → Austausch
- **Venöser Rückstrom**: Venenklappen, **Muskelpumpe**, arteriovenöse Kopplung, Sog von Herz und Atmung (Inspiration)

## Aorta und ihre Äste
- **Aorta ascendens** → Koronararterien
- **Arcus aortae**: **Truncus brachiocephalicus** (→ A. subclavia dextra + A. carotis communis dextra), **A. carotis communis sinistra**, **A. subclavia sinistra**
- **Aorta descendens**: **Aorta thoracica** (Aa. intercostales posteriores, Äste zu Bronchien, Ösophagus) → Hiatus aorticus (Th12) → **Aorta abdominalis**:
  - **Truncus coeliacus** (Magen, Leber, Milz, Pankreas, Duodenum)
  - **A. mesenterica superior** (Dünndarm, Colon bis zur linken Flexur ca. 2/3 Transversum)
  - **Aa. renales** (Nieren), Aa. suprarenales, Aa. testiculares/ovaricae
  - **A. mesenterica inferior** (Colon descendens, sigmoideum, oberes Rektum)
  - Aa. lumbales
  - **Bifurcatio aortae** (Höhe **L4**) → **Aa. iliacae communes** → A. iliaca interna (Becken, Gesäß) + A. iliaca externa (Bein → A. femoralis)

## Pulstaststellen
A. temporalis superficialis (vor dem Ohr), **A. carotis** (Hals), A. axillaris, A. brachialis (Ellenbeuge medial/Sulcus bicipitalis), **A. radialis** (Handgelenk), A. femoralis (Leiste), A. poplitea (Kniekehle), **A. dorsalis pedis**, **A. tibialis posterior**

## Große Venen
- **V. cava superior**: aus den beiden **Vv. brachiocephalicae** (je V. jugularis interna + V. subclavia im **Venenwinkel**) – Kopf, Hals, Arme, Thoraxwand (über V. azygos)
- **V. cava inferior**: aus den **Vv. iliacae communes** (Höhe L5) – Beine, Becken, Nieren, Leber (Vv. hepaticae), zieht durch das Foramen venae cavae (Th8)
- **Azygos-System**: V. azygos/hemiazygos – Verbindung (Umgehungskreislauf) zwischen oberer und unterer Hohlvene

## Pfortaderkreislauf
- **V. portae hepatis** sammelt das Blut aus den **unpaaren Bauchorganen**: **Magen, Darm** (V. mesenterica superior/inferior), **Milz** (V. splenica/lienalis), **Pankreas**, Gallenblase
- führt es zur **Leber** → zweites Kapillarnetz (Sinusoide): Aufnahme/Verarbeitung der Nährstoffe, Entgiftung (First-Pass-Effekt) → **Vv. hepaticae** → V. cava inferior
- **Portokavale Anastomosen** (Ösophagusvenen, Rektumvenen, Nabelvenen „Caput medusae“) → bei **Pfortaderhochdruck** (Leberzirrhose) Varizen mit Blutungsgefahr

## Fetaler Kreislauf (Kurzüberblick)
Plazenta → V. umbilicalis → **Ductus venosus** (Leberumgehung) → V. cava inf. → rechter Vorhof → **Foramen ovale** → linker Vorhof bzw. → Truncus pulmonalis → **Ductus arteriosus** (Botalli) → Aorta (Lungenumgehung) → Aa. umbilicales → Plazenta. Nach der Geburt verschließen sich die Kurzschlüsse.
`,
  cards: [
    ['Definition Arterie/Vene?', 'Arterie: vom Herzen weg · Vene: zum Herzen hin (unabhängig vom O₂-Gehalt)'],
    ['Welches Blut führen die Aa. pulmonales?', 'sauerstoffarmes Blut'],
    ['Wandschichten der Gefäße?', 'Tunica intima, media, externa (adventitia)'],
    ['Mechanismen des venösen Rückstroms?', 'Venenklappen, Muskelpumpe, arteriovenöse Kopplung, Sog von Herz und Atmung'],
    ['Äste des Aortenbogens?', 'Truncus brachiocephalicus, A. carotis communis sinistra, A. subclavia sinistra'],
    ['Unpaare Äste der Bauchaorta?', 'Truncus coeliacus, A. mesenterica superior, A. mesenterica inferior'],
    ['Wo teilt sich die Aorta?', 'Bifurcatio aortae auf Höhe L4 in die Aa. iliacae communes'],
    ['Versorgungsgebiet Truncus coeliacus?', 'Magen, Leber, Gallenblase, Milz, Pankreas, Duodenum (Oberbauch)'],
    ['Woraus entsteht die V. cava superior?', 'aus den beiden Vv. brachiocephalicae (Venenwinkel: V. jugularis int. + V. subclavia)'],
    ['Was sammelt die Pfortader?', 'Blut der unpaaren Bauchorgane: Magen, Darm, Milz, Pankreas → zur Leber'],
    ['Folge des Pfortaderhochdrucks?', 'Umgehungskreisläufe (portokavale Anastomosen): Ösophagusvarizen, Caput medusae, Hämorrhoiden'],
    ['Wo tastet man den Puls an der unteren Extremität?', 'A. femoralis, A. poplitea, A. dorsalis pedis, A. tibialis posterior'],
    ['Fetale Kurzschlüsse?', 'Ductus venosus, Foramen ovale, Ductus arteriosus (Botalli)']
  ],
  quiz: [
    { q: 'Welches Gefäß führt sauerstoffreiches Blut?', o: ['A. pulmonalis', 'V. pulmonalis', 'V. cava inferior', 'V. portae'], a: 1 },
    { q: 'Welcher Ast entspringt NICHT dem Aortenbogen?', o: ['Truncus brachiocephalicus', 'A. subclavia sinistra', 'A. carotis communis dextra', 'A. carotis communis sinistra'], a: 2 },
    { q: 'Welches Organ gibt sein Blut NICHT in die Pfortader ab?', o: ['Milz', 'Magen', 'Pankreas', 'Niere'], a: 3 },
    { q: 'Auf welcher Höhe teilt sich die Aorta?', o: ['L4', 'Th12', 'L1', 'S1'], a: 0 },
    { q: 'Welche Schicht ist bei Arterien besonders dick?', o: ['Intima', 'Media', 'Adventitia', 'Endothel'], a: 1 }
  ],
  oral: [
    { q: 'Erläutern Sie den Pfortaderkreislauf und seine klinische Bedeutung!', a: 'Zuflüsse (V. mesenterica sup./inf., V. splenica) aus unpaaren Bauchorganen → V. portae → Leber (Sinusoide; Stoffwechsel, Entgiftung) → Vv. hepaticae → V. cava inf. · portokavale Anastomosen · Pfortaderhochdruck bei Zirrhose → Varizen, Aszites.' }
  ],
  sources: 'Lehrplan Sachsen LPE 3 (Arterien- und Venenstämme, Lungenkreislauf, Pfortaderkreislauf).'
});

PHYSIO.topic({
  id: 'ana-io-lymphsystem',
  subject: 'ana-innere', lpe: 3, section: 'Lymph-, Blut- & Abwehrsystem',
  title: 'Lymphsystem: Lymphgefäße und lymphatische Organe',
  focus: 'Bedeutung des Lymphsystems, Aufbau der Lymphbahnen bis zum Venenwinkel, Lymphknoten, Milz, Thymus, Tonsillen – Grundlage der manuellen Lymphdrainage.',
  body: `
## Bedeutung
1. **Rücktransport** von Gewebsflüssigkeit (ca. **2 l Lymphe/Tag**) und Proteinen, die nicht in die Blutkapillaren zurückkehren
2. **Abwehr**: Filterung in Lymphknoten, Bildung und Reifung von Lymphozyten
3. **Fetttransport** aus dem Darm (Chylomikronen → „Chylus“, milchig)

## Lymphgefäßsystem (von peripher nach zentral)
- **Lymphkapillaren** (blind beginnend, durchlässig, Ankerfilamente öffnen sie bei Gewebsdruck)
- **Präkollektoren** → **Kollektoren** (mit Klappen; Abschnitte zwischen zwei Klappen = **Lymphangion** mit Eigenmotorik ca. 10–12/min)
- **Lymphknoten** (regionale Stationen) → **Lymphstämme** (Trunci: lumbales, intestinalis, bronchomediastinales, subclavii, jugulares)
- **Cisterna chyli** (vor L1/L2) → **Ductus thoracicus** (durch Hiatus aorticus, im hinteren Mediastinum) → **linker Venenwinkel** (V. jugularis int. + V. subclavia)
- **Ductus lymphaticus dexter** → **rechter Venenwinkel**: drainiert nur **rechte Kopf-/Halshälfte, rechten Arm, rechte Thoraxhälfte**; alles andere (ca. 3/4 des Körpers) über den Ductus thoracicus
- Antrieb: Eigenkontraktion der Lymphangione, Muskel-/Gelenkpumpe, Atmung, arterielle Pulsation, **manuelle Lymphdrainage**

## Lymphknoten (Nodi lymphoidei)
- bohnenförmig, Kapsel; **afferente** Gefäße (mehrere) → Randsinus → Rinde (B-Zell-Follikel), Parakortex (T-Zellen), Mark → **efferentes** Gefäß am Hilus
- **Filter- und Abwehrstation**; wichtige Gruppen: zervikal, **axillär**, **inguinal**, mediastinal, mesenterial, paraaortal
- Lymphknotenentfernung/-bestrahlung (z. B. Mammakarzinom) → **sekundäres Lymphödem**

## Lymphatische Organe
| primär (Bildung/Prägung der Lymphozyten) | sekundär (Immunantwort) |
|---|---|
| **Knochenmark** (B-Lymphozyten) | **Lymphknoten** |
| **Thymus** (T-Lymphozyten; hinter dem Sternum, bildet sich ab Pubertät zurück) | **Milz** |
| | **Tonsillen** (lymphatischer Rachenring) |
| | **MALT** (Schleimhaut-assoziiert: Peyer-Plaques im Ileum, Appendix) |

### Milz (Splen, Lien)
- linker Oberbauch unter dem Zwerchfell, Höhe **9.–11. Rippe**, intraperitoneal, ca. 150 g, normal nicht tastbar
- **rote Pulpa**: Abbau überalterter Erythrozyten (Blutmauserung), Blutspeicher
- **weiße Pulpa**: Lymphozyten → Immunabwehr gegen Blutantigene
- Milzruptur (Trauma) → lebensgefährliche Blutung; Splenektomie → Infektanfälligkeit (Pneumokokken)

### Tonsillen (Waldeyer-Rachenring)
Tonsilla pharyngea (Rachenmandel, „Polypen“), Tonsillae palatinae (Gaumenmandeln), Tonsilla lingualis, Tonsillae tubariae – Abwehr am Eingang von Atem- und Verdauungsweg.

> **Ödem**: Missverhältnis zwischen Lymphlast und Transportkapazität. **Primäres** Lymphödem (Anlagestörung) vs. **sekundäres** (OP, Bestrahlung, Trauma). Therapie: **KPE** (komplexe physikalische Entstauung: MLD, Kompression, Bewegung, Hautpflege).
`,
  cards: [
    ['Drei Aufgaben des Lymphsystems?', 'Rücktransport von Gewebsflüssigkeit/Proteinen, Abwehr, Fetttransport aus dem Darm'],
    ['Wie viel Lymphe fließt pro Tag?', 'ca. 2 Liter'],
    ['Was ist ein Lymphangion?', 'Abschnitt eines Lymphkollektors zwischen zwei Klappen mit Eigenmotorik (ca. 10–12/min)'],
    ['Wohin mündet der Ductus thoracicus?', 'in den linken Venenwinkel'],
    ['Welches Gebiet drainiert der Ductus lymphaticus dexter?', 'rechte Kopf-/Halshälfte, rechter Arm, rechte Thoraxhälfte'],
    ['Was ist die Cisterna chyli?', 'Sammelstelle der Lymphe aus Bauch und Beinen vor L1/L2, Beginn des Ductus thoracicus'],
    ['Primäre lymphatische Organe?', 'Knochenmark und Thymus'],
    ['Sekundäre lymphatische Organe?', 'Lymphknoten, Milz, Tonsillen, MALT (Peyer-Plaques, Appendix)'],
    ['Funktion rote/weiße Pulpa der Milz?', 'rot: Abbau alter Erythrozyten, Blutspeicher · weiß: Immunabwehr (Lymphozyten)'],
    ['Lage der Milz?', 'linker Oberbauch, Höhe 9.–11. Rippe, intraperitoneal'],
    ['Primäres vs. sekundäres Lymphödem?', 'primär: Anlagestörung · sekundär: erworben (OP, Bestrahlung, Trauma)'],
    ['Woraus besteht die KPE?', 'Manuelle Lymphdrainage, Kompression, Bewegungstherapie, Hautpflege']
  ],
  quiz: [
    { q: 'Wohin mündet der Ductus thoracicus?', o: ['rechter Venenwinkel', 'V. cava inferior', 'linker Venenwinkel', 'Pfortader'], a: 2 },
    { q: 'Welches Organ ist ein primäres lymphatisches Organ?', o: ['Milz', 'Lymphknoten', 'Gaumenmandel', 'Thymus'], a: 3 },
    { q: 'Welche Körperregion drainiert über den Ductus lymphaticus dexter?', o: ['rechter Arm', 'rechtes Bein', 'linker Arm', 'Darm'], a: 0 },
    { q: 'Wo werden überalterte Erythrozyten hauptsächlich abgebaut?', o: ['Lymphknoten', 'rote Pulpa der Milz', 'Thymus', 'Knochenmark'], a: 1 }
  ],
  oral: [
    { q: 'Beschreiben Sie Aufbau und Funktion des Lymphgefäßsystems und seine Bedeutung für die Physiotherapie!', a: 'Funktionen · Kapillaren → Präkollektoren → Kollektoren/Lymphangione → Lymphknoten → Trunci → Cisterna chyli/Ductus thoracicus bzw. Ductus lymphaticus dexter → Venenwinkel · Antriebsmechanismen · lymphatische Organe · Ödementstehung und KPE.' }
  ],
  sources: 'Lehrplan Sachsen LPE 3 (Lymphsystem: Bedeutung, Lymphgefäße, lymphatische Organe).'
});

PHYSIO.topic({
  id: 'ana-io-blut-abwehr',
  subject: 'ana-innere', lpe: 3, section: 'Lymph-, Blut- & Abwehrsystem',
  title: 'Blut und Abwehrsystem',
  focus: 'Blutzusammensetzung, Blutzellen mit Funktion und Normwerten, unspezifische und spezifische Abwehr (Zellen und Organe).',
  body: `
## Blut – Zusammensetzung
- ca. **7–8 % des Körpergewichts** (≈ 5–6 l beim Erwachsenen)
- **Blutplasma** (ca. 55 %): 90 % Wasser, Proteine (Albumin – kolloidosmotischer Druck; Globuline – Antikörper, Transport; Fibrinogen – Gerinnung), Elektrolyte, Nährstoffe, Hormone · **Serum** = Plasma ohne Gerinnungsfaktoren
- **Blutzellen** (ca. 45 % = **Hämatokrit**): Erythrozyten, Leukozyten, Thrombozyten – gebildet im **roten Knochenmark** (Hämatopoese)

## Aufgaben des Blutes
Transport (O₂, CO₂, Nährstoffe, Hormone, Stoffwechselprodukte), Wärmeverteilung, Pufferung (pH 7,4), Abwehr, Blutstillung/Gerinnung

## Blutzellen
| Zelle | Anzahl (ca.) | Merkmale | Funktion |
|---|---|---|---|
| **Erythrozyten** | 4,5–5,5 Mio/µl | kernlos, bikonkav, Lebensdauer **120 Tage**, Abbau in Milz/Leber | **O₂-Transport** mit **Hämoglobin** (Hb ca. 12–16 g/dl), CO₂-Transport |
| **Leukozyten** | 4.000–10.000/µl | kernhaltig | **Abwehr** |
| – Granulozyten (neutrophil ca. 60 %, eosinophil, basophil) | | | Phagozytose (neutrophil), Parasiten/Allergie (eosinophil), Histamin (basophil) |
| – Monozyten → Makrophagen | | größte Leukozyten | Phagozytose, Antigenpräsentation |
| – Lymphozyten (B, T, NK) | ca. 25–40 % | | spezifische Abwehr; NK-Zellen unspezifisch |
| **Thrombozyten** | 150.000–400.000/µl | kernlose Zellfragmente, 5–10 Tage | **Blutstillung**, Gerinnung |

- **Blutgruppen**: AB0-System (Antigene auf Erythrozyten, Antikörper im Plasma) und **Rhesus-Faktor**
- **Anämie** (Hb ↓) → Belastbarkeit ↓; **Thrombopenie** → Blutungsgefahr (Vorsicht bei Massage)

## Abwehrsystem
### Unspezifische (angeborene) Abwehr – sofort, nicht lernfähig
- **Barrieren**: Haut (Säureschutzmantel), Schleimhäute, Flimmerepithel, Magensäure, Lysozym in Tränen/Speichel
- **Zellen**: neutrophile Granulozyten, Monozyten/**Makrophagen** (Phagozytose), **NK-Zellen**, dendritische Zellen
- **Humoral**: Komplementsystem, Interferone, Akute-Phase-Proteine (CRP)
- **Entzündungsreaktion**: Rubor, Calor, Tumor, Dolor, Functio laesa; Fieber

### Spezifische (erworbene) Abwehr – langsamer, lernfähig mit **Gedächtnis**
| | humoral | zellulär |
|---|---|---|
| Zellen | **B-Lymphozyten** (Prägung im Knochenmark) → **Plasmazellen** | **T-Lymphozyten** (Prägung im **Thymus**): T-Helfer (CD4), zytotoxische T-Zellen (CD8), regulatorische T-Zellen |
| Wirkung | **Antikörper** (Immunglobuline IgG, IgM, IgA, IgE, IgD) binden Antigene | Abtöten virusinfizierter/entarteter Zellen, Steuerung |
| Gedächtnis | Gedächtnis-B-Zellen | Gedächtnis-T-Zellen |

- **Organe**: primär Knochenmark und Thymus; sekundär Lymphknoten, Milz, Tonsillen, MALT
- **Immunisierung**: aktiv (Impfung mit Antigen → Gedächtnis) vs. passiv (Gabe von Antikörpern, sofort, kurz)
- Fehlreaktionen: Allergie (IgE), Autoimmunerkrankung (z. B. rheumatoide Arthritis, MS), Immundefekt (HIV befällt T-Helferzellen)
`,
  cards: [
    ['Anteil Blutplasma und Blutzellen?', 'Plasma ca. 55 %, Zellen ca. 45 % (Hämatokrit)'],
    ['Plasma vs. Serum?', 'Serum = Plasma ohne Gerinnungsfaktoren (Fibrinogen)'],
    ['Normwerte Erythrozyten, Leukozyten, Thrombozyten?', 'Ery 4,5–5,5 Mio/µl · Leuko 4.000–10.000/µl · Thrombo 150.000–400.000/µl'],
    ['Lebensdauer Erythrozyt und Abbauort?', 'ca. 120 Tage; Milz und Leber'],
    ['Wo werden Blutzellen gebildet?', 'im roten Knochenmark'],
    ['Funktion der Thrombozyten?', 'Blutstillung und Gerinnung'],
    ['Häufigste Leukozyten?', 'neutrophile Granulozyten (ca. 60 %)'],
    ['Unspezifische vs. spezifische Abwehr?', 'unspezifisch: angeboren, sofort, ohne Gedächtnis · spezifisch: erworben, lernfähig, mit Gedächtnis'],
    ['Wo werden T- bzw. B-Lymphozyten geprägt?', 'T im Thymus · B im Knochenmark'],
    ['Woraus entstehen antikörperbildende Zellen?', 'aus B-Lymphozyten → Plasmazellen'],
    ['Aktive vs. passive Immunisierung?', 'aktiv: Antigen (Impfung) → eigenes Gedächtnis · passiv: fertige Antikörper, sofort, kurz'],
    ['Kardinalzeichen der Entzündung?', 'Rubor, Calor, Tumor, Dolor, Functio laesa']
  ],
  quiz: [
    { q: 'Welche Zellen bilden Antikörper?', o: ['T-Helferzellen', 'Makrophagen', 'Plasmazellen', 'NK-Zellen'], a: 2 },
    { q: 'Wie lange lebt ein Erythrozyt etwa?', o: ['10 Tage', '30 Tage', '1 Jahr', '120 Tage'], a: 3 },
    { q: 'Wo reifen T-Lymphozyten?', o: ['Thymus', 'Milz', 'Lymphknoten', 'Leber'], a: 0 },
    { q: 'Was gehört zur unspezifischen Abwehr?', o: ['Antikörper', 'Makrophagen', 'Gedächtnis-T-Zellen', 'Plasmazellen'], a: 1 },
    { q: 'Normwert Thrombozyten?', o: ['4.000–10.000/µl', '4,5–5,5 Mio/µl', '150.000–400.000/µl', '1–2 Mio/µl'], a: 2 }
  ],
  oral: [
    { q: 'Erläutern Sie die Zusammensetzung des Blutes und die Abwehrsysteme des Körpers!', a: 'Plasma/Zellen, Hämatokrit, Aufgaben · Ery/Leuko/Thrombo mit Funktion und Normwerten · unspezifische Abwehr (Barrieren, Phagozyten, NK, Komplement, Entzündung) · spezifische Abwehr (B → Plasmazellen/Antikörper, T-Zellen) · Organe · Impfung · Bezug: Anämie/Thrombopenie in der Therapie.' }
  ],
  sources: 'Lehrplan Sachsen LPE 3 (Blut- und Abwehrsystem); Folie „Hormonsystem/Immunsystem“ (Heft Innere Organe).'
});

PHYSIO.topic({
  id: 'ana-io-atmung',
  subject: 'ana-innere', lpe: 3, section: 'Respirationssystem',
  title: 'Respirationssystem: obere und untere Atemwege, Lunge, Pleura – Atmung, Phonation, Schluckakt',
  focus: 'Oberer/unterer Respirationstrakt (Anteile, Grenzen, Aufgaben), Bronchialbaum makro-/mikroskopisch, Pulmones und Pleura, Zusammenwirken von Respiration, Phonation und Schluckakt.',
  body: `
## Gliederung
- **Oberer Respirationstrakt**: Nasenhöhle (Cavitas nasi) mit Nasennebenhöhlen, Rachen (Pharynx, Pars nasalis/oralis)
- **Unterer Respirationstrakt**: Kehlkopf (Larynx), Luftröhre (Trachea), Bronchialbaum, Lunge
- Grenze: **Kehlkopf** (Stimmlippen/Kehlkopfeingang)
- **Luftleitender Teil** (Nase bis Bronchioli terminales – anatomischer Totraum ca. 150 ml) vs. **gasaustauschender Teil** (Bronchioli respiratorii, Alveolargänge, Alveolen)

## Oberer Respirationstrakt
- **Nase**: Anwärmen, Anfeuchten, Reinigen der Luft (Nasenmuscheln vergrößern die Oberfläche, Flimmerepithel), Riechen, Resonanzraum
- **Nasennebenhöhlen** (Sinus frontalis, maxillaris, sphenoidalis, Cellulae ethmoidales): Gewichtsersparnis, Resonanz
- **Pharynx**: Kreuzung von Atem- und Speiseweg; Tuba auditiva (Druckausgleich Mittelohr)

## Kehlkopf (Larynx)
- Höhe **C4–C6**; Knorpelgerüst: **Schildknorpel** (Cartilago thyroidea, „Adamsapfel“), **Ringknorpel** (cricoidea), 2 **Stellknorpel** (arytenoideae), **Kehldeckel** (Epiglottis, elastischer Knorpel)
- **Stimmlippen** (Plicae vocales) mit Stimmritze (**Rima glottidis**) – engste Stelle der Atemwege
- Funktionen: **Verschluss der Atemwege beim Schlucken** (Epiglottis), **Stimmbildung** (Phonation), Husten (Glottisschluss + Druckaufbau)
- Innervation: **N. vagus** (N. laryngeus superior/recurrens – Rekurrensparese → Heiserkeit, z. B. nach Schilddrüsen-OP)

## Trachea
- ca. 10–12 cm, von C6 bis **Th4/5** (**Bifurcatio tracheae**, Carina)
- **Abschnitte**: Pars cervicalis und Pars thoracica
- **16–20 hufeisenförmige hyaline Knorpelspangen** (nach dorsal offen, hinten **Paries membranaceus** mit glatter Muskulatur – grenzt an den Ösophagus)
- Schleimhaut: **respiratorisches Epithel** (mehrreihiges Flimmerepithel + Becherzellen) → **mukoziliäre Clearance** (Transport Richtung Rachen)

## Bronchialbaum
- **Hauptbronchien**: rechter **kürzer, weiter, steiler** (→ Fremdkörper gelangen meist nach rechts), linker länger und flacher (Aortenbogen)
- **Lappenbronchien** (rechts 3, links 2) → **Segmentbronchien** (rechts 10, links meist 9/10) → kleinere Bronchien → **Bronchioli** (ohne Knorpel, mit glatter Muskulatur – Asthma!) → Bronchioli terminales → **Bronchioli respiratorii** → **Ductus alveolares** → **Alveolen** (ca. 300 Mio., Oberfläche ca. 100–140 m²)
- **Mikroskopisch**: mit zunehmender Verzweigung nehmen Knorpel, Drüsen und Epithelhöhe ab, glatte Muskulatur relativ zu
- **Alveolen**: Pneumozyten Typ I (Gasaustausch, dünn) und Typ II (**Surfactant** – senkt die Oberflächenspannung), Alveolarmakrophagen; **Blut-Luft-Schranke** < 1 µm

## Lunge (Pulmones)
- **rechte Lunge**: **3 Lappen** (Ober-, Mittel-, Unterlappen; Fissura obliqua + horizontalis), 10 Segmente
- **linke Lunge**: **2 Lappen** (Ober-, Unterlappen; Fissura obliqua), Incisura cardiaca, Lingula
- **Hilum** (Lungenwurzel): Hauptbronchus, A./Vv. pulmonales, Bronchialgefäße, Lymphe, Nerven
- **Vasa publica** (Aa./Vv. pulmonales – Gasaustausch) vs. **Vasa privata** (Aa. bronchiales aus der Aorta – Eigenversorgung)
- **Lungengrenzen** (Atemmittellage): vorn 6. Rippe (MCL), seitlich 8. Rippe (mittlere Axillarlinie), hinten 10. Rippe (Paravertebrallinie); Pleuragrenzen jeweils ca. 2 Rippen tiefer (Recessus)

## Pleura (Brustfell)
- **Pleura visceralis** (Lungenfell) auf der Lunge, **Pleura parietalis** (Rippenfell, schmerzempfindlich!) an Thoraxwand, Zwerchfell, Mediastinum
- **Pleuraspalt** mit wenigen ml Flüssigkeit: Adhäsion, **Unterdruck** → Lunge folgt den Thoraxbewegungen
- **Recessus costodiaphragmaticus** (Reserveraum für Inspiration, Ort von Ergüssen)
- **Pneumothorax**: Luft im Pleuraspalt → Lunge kollabiert

## Atemmechanik (Überblick)
**Inspiration** (aktiv): Zwerchfell kontrahiert und senkt sich, Mm. intercostales externi heben die Rippen → Thoraxvolumen ↑ → intrapulmonaler Druck ↓ → Luft strömt ein. **Exspiration** in Ruhe passiv (Retraktionskraft der Lunge). Thoraxerweiterung in Längsachse (Zwerchfell), sagittal (Pumpenschwengel) und transversal (Eimerhenkel).
**Ventilation – Perfusion – Diffusion**: effektiver Gasaustausch braucht ein ausgeglichenes Verhältnis von Belüftung und Durchblutung (V/Q ≈ 0,8–1); im Stand sind die Lungenspitzen relativ besser belüftet als durchblutet, die Basis besser durchblutet → Lagerungen in der Atemtherapie.

## Zusammenwirken von Respiration, Phonation und Schluckakt
- **Respiration**: Kehlkopf offen, Epiglottis aufgerichtet, Stimmritze weit
- **Phonation**: in der **Exspiration**; Stimmlippen werden angenähert und durch den Luftstrom in Schwingung versetzt (Tonhöhe über Spannung der Stimmlippen, M. cricothyroideus); Artikulation in Rachen, Mund, Nase (Resonanzräume); Atemstütze durch Zwerchfell/Bauchmuskeln
- **Schluckakt**:
  1. **orale Phase** (willkürlich): Zunge schiebt den Bissen nach hinten
  2. **pharyngeale Phase** (reflektorisch): **Atmung stoppt** (Schluckapnoe), weicher Gaumen verschließt den Nasenrachen, **Kehlkopf wird durch die suprahyoidalen Muskeln nach vorn-oben gezogen**, **Epiglottis** klappt über den Kehlkopfeingang, Stimmlippen schließen → Bissen gleitet am Kehlkopf vorbei in den Ösophagus
  3. **ösophageale Phase**: Peristaltik zum Magen
- Störung (**Dysphagie**, z. B. nach Schlaganfall) → **Aspiration** → Aspirationspneumonie; Bedeutung der Kopf-/Rumpfhaltung (Kinn leicht zur Brust)
`,
  cards: [
    ['Oberer vs. unterer Respirationstrakt?', 'oben: Nase, Nebenhöhlen, Pharynx · unten: Larynx, Trachea, Bronchialbaum, Lunge (Grenze Kehlkopf)'],
    ['Aufgaben der Nase?', 'Anwärmen, Anfeuchten, Reinigen, Riechen, Resonanz'],
    ['Knorpel des Kehlkopfs?', 'Schildknorpel, Ringknorpel, 2 Stellknorpel, Epiglottis'],
    ['Funktionen des Kehlkopfs?', 'Verschluss beim Schlucken, Stimmbildung, Husten'],
    ['Wo teilt sich die Trachea?', 'Bifurcatio tracheae auf Höhe Th4/5'],
    ['Aufbau der Trachea?', '16–20 hufeisenförmige hyaline Knorpelspangen, dorsal Paries membranaceus, Flimmerepithel'],
    ['Abschnitte der Trachea?', 'Pars cervicalis und Pars thoracica'],
    ['Warum landen aspirierte Fremdkörper meist rechts?', 'rechter Hauptbronchus ist kürzer, weiter und steiler'],
    ['Lappen der rechten/linken Lunge?', 'rechts 3 (10 Segmente) · links 2 (9–10 Segmente)'],
    ['Funktion des Surfactant?', 'senkt die Oberflächenspannung der Alveolen → verhindert Kollaps (Pneumozyten Typ II)'],
    ['Vasa publica vs. privata der Lunge?', 'publica: Aa./Vv. pulmonales (Gasaustausch) · privata: Aa. bronchiales (Eigenversorgung)'],
    ['Pleura visceralis/parietalis?', 'visceralis: Lungenfell · parietalis: Rippenfell (schmerzempfindlich); dazwischen Pleuraspalt mit Unterdruck'],
    ['Was ist der Recessus costodiaphragmaticus?', 'Reserveraum der Pleurahöhle zwischen Thoraxwand und Zwerchfell (Ergüsse sammeln sich hier)'],
    ['Wann findet Phonation statt?', 'in der Exspiration – Stimmlippen schwingen im Luftstrom'],
    ['Was passiert in der pharyngealen Schluckphase?', 'Atemstopp, Gaumensegel verschließt Nasenraum, Kehlkopf nach vorn-oben, Epiglottis deckt Kehlkopf ab'],
    ['Anatomischer Totraum?', 'luftleitender Teil ohne Gasaustausch, ca. 150 ml']
  ],
  quiz: [
    { q: 'Wie viele Lappen hat die linke Lunge?', o: ['1', '3', '4', '2'], a: 3 },
    { q: 'Welcher Knorpel bildet die Epiglottis?', o: ['elastischer Knorpel', 'hyaliner Knorpel', 'Faserknorpel', 'Knochen'], a: 0 },
    { q: 'Was verhindert beim Schlucken das Eindringen von Nahrung in die Atemwege?', o: ['Zunge allein', 'Epiglottis + Kehlkopfhebung + Glottisschluss', 'Ösophagussphinkter', 'Uvula'], a: 1 },
    { q: 'Auf welcher Höhe liegt die Bifurcatio tracheae?', o: ['C6', 'Th1', 'Th4/5', 'Th8'], a: 2 },
    { q: 'Welche Zellen bilden Surfactant?', o: ['Pneumozyten Typ I', 'Becherzellen', 'Alveolarmakrophagen', 'Pneumozyten Typ II'], a: 3 },
    { q: 'Wo endet der luftleitende Teil?', o: ['Bronchioli terminales', 'Trachea', 'Hauptbronchien', 'Alveolen'], a: 0 }
  ],
  oral: [
    { q: 'Erläutern Sie den Aufbau des Respirationstrakts von der Nase bis zur Alveole!', a: 'oberer/unterer Trakt mit Grenzen und Aufgaben · Kehlkopf · Trachea (Abschnitte, Knorpelspangen, Epithel, Clearance) · Bronchialbaum (Verzweigung, Wandbau) · Alveolen (Pneumozyten, Surfactant, Blut-Luft-Schranke) · Lunge (Lappen, Segmente, Hilum) · Pleura · Bezug Atemtherapie (Sekretmobilisation, Lagerung).' },
    { q: 'Erläutern Sie das Zusammenwirken von Respiration, Phonation und Schluckakt!', a: 'Kreuzung Atem-/Speiseweg im Pharynx · Kehlkopfstellung bei Atmung · Phonation in der Exspiration (Stimmlippen, Resonanz, Atemstütze) · Schluckphasen mit Schluckapnoe, Gaumensegel, Kehlkopfhebung (suprahyoidal), Epiglottis · Dysphagie/Aspiration.' }
  ],
  sources: 'Heft „Anatomie – Innere Organe“: Folien „Oberer/unterer Respirationstrakt“, „Trachea – Abschnitte“, „Atemmechanik“, „Ventilation/Perfusion/Diffusion“; Lehrplan LPE 3.'
});

PHYSIO.topic({
  id: 'ana-io-verdauung',
  subject: 'ana-innere', lpe: 3, section: 'Verdauungssystem',
  title: 'Verdauungssystem, Bauchhöhle und Bauchfellbeziehungen',
  focus: 'Organe des Verdauungstrakts mit Lage und Funktion, Leber/Galle/Pankreas, Peritoneum mit intra-, retro- und extraperitonealer Lage.',
  body: `
## Wandaufbau des Magen-Darm-Kanals (von innen nach außen)
**Tunica mucosa** (Schleimhaut) – **Tela submucosa** (Gefäße, Plexus submucosus/Meissner) – **Tunica muscularis** (innen Ring-, außen Längsmuskulatur, dazwischen Plexus myentericus/Auerbach → Peristaltik) – **Tunica serosa** (Peritoneum) bzw. Adventitia

## Organe
| Organ | Lage | Funktion |
|---|---|---|
| **Mundhöhle** (Zähne, Zunge, Speicheldrüsen: Parotis, Submandibularis, Sublingualis) | | mechanische Zerkleinerung, Speichel (Amylase – Stärkeverdauung beginnt) |
| **Pharynx** | | Schlucken |
| **Ösophagus** (ca. 25 cm) | hinteres Mediastinum, durch Hiatus oesophageus (Th10) | Transport (Peristaltik); 3 Engen; unterer Sphinkter gegen Reflux |
| **Magen** (Gaster) | linker Oberbauch; Cardia, Fundus, Corpus, Antrum, **Pylorus** | Speicherung, Durchmischung, **Salzsäure** (Belegzellen; + Intrinsic Factor für Vit. B12), **Pepsinogen** (Hauptzellen), Schleim |
| **Dünndarm** (ca. 3–5 m): **Duodenum** (C-förmig um den Pankreaskopf; Papilla duodeni major: Gallen- und Pankreasgang), **Jejunum**, **Ileum** | | **Hauptort der Verdauung und Resorption**; Oberflächenvergrößerung durch Falten (Kerckring), Zotten, Mikrovilli (ca. 200 m²); Ileum: Vit. B12, Gallensäuren, Peyer-Plaques |
| **Dickdarm** (ca. 1,5 m): Caecum mit **Appendix vermiformis**, Colon ascendens, transversum, descendens, sigmoideum, **Rektum**, Anus | Bauhinsche Klappe (Ileozäkalklappe) | Wasser- und Elektrolytresorption, Eindickung, Bakterienflora, Speicherung/Entleerung |
| **Leber** (Hepar, ca. 1,5 kg) | rechter Oberbauch unter dem Zwerchfell | Stoffwechselzentrale (Glykogen, Proteine, Gerinnungsfaktoren), **Entgiftung**, **Galleproduktion**, Speicher; Pfortaderblut |
| **Gallenblase** | Unterfläche der Leber | Speicherung/Eindickung der Galle → Fettemulgierung |
| **Pankreas** | retroperitoneal hinter dem Magen (Kopf im Duodenalbogen) | **exokrin**: Verdauungsenzyme (Amylase, Lipase, Trypsin), Bikarbonat · **endokrin**: Inselzellen (Insulin, Glukagon) |

## Bauchhöhle und Peritoneum
- **Peritoneum** (Bauchfell): seröse Haut; **Peritoneum parietale** (kleidet Bauchwand aus, schmerzempfindlich) – **Peritoneum viscerale** (überzieht Organe) – **Peritonealhöhle** mit wenig Flüssigkeit (Gleiten)
- **Mesenterium**: Peritonealduplikatur, über die Gefäße, Nerven und Lymphe zu den intraperitonealen Organen ziehen, und die sie beweglich aufhängt (Mesenterium des Dünndarms, Mesocolon transversum/sigmoideum)
- **Omentum majus** (großes Netz, „Schürze“ vor den Darmschlingen, Abwehr/Abkapselung von Entzündungen) und **Omentum minus** (Leber–Magen/Duodenum)

### Lagebeziehungen zum Peritoneum
| Lage | Bedeutung | Organe |
|---|---|---|
| **intraperitoneal** | allseits von Peritoneum überzogen, an einem Mesenterium beweglich | **Magen**, **Jejunum**, **Ileum**, **Colon transversum**, **Colon sigmoideum**, Caecum (meist), Appendix, **Leber**, **Gallenblase**, **Milz**, Pars superior duodeni, Ovar/Tube (Uterus teilweise) |
| **retroperitoneal** | hinter dem Peritoneum an der hinteren Bauchwand | primär: **Nieren**, **Nebennieren**, **Harnleiter**, Aorta, V. cava inferior · sekundär (in der Entwicklung nach hinten verlagert): **Duodenum** (Großteil), **Pankreas**, **Colon ascendens**, **Colon descendens**, oberes Rektum |
| **extraperitoneal** (subperitoneal) | unterhalb des Peritoneums im kleinen Becken | **Harnblase**, unteres **Rektum**, Prostata, Vagina, Cervix uteri |

> **Merkhilfe sekundär retroperitoneal:** „**D**as **P**ankreas **a**scendiert/**d**escendiert“ – Duodenum, Pankreas, Colon ascendens, Colon descendens.

## Bauchregionen (Topografie)
Epigastrium, rechter/linker Hypochondrium, Umbilikalregion, rechte/linke Flanke, Hypogastrium, rechte/linke Leiste; bzw. vier Quadranten. Projektion: Appendix am **McBurney-Punkt** (Mitte zwischen SIAS rechts und Nabel).

> **Physio-Bezug:** Kolonmassage, Atemtherapie nach Bauch-OP (Schmerz, Pneumonieprophylaxe), Mobilisation fördert Darmperistaltik.
`,
  cards: [
    ['Wandschichten des Magen-Darm-Kanals?', 'Mucosa – Submucosa – Muscularis (Ring- und Längsmuskel) – Serosa/Adventitia'],
    ['Abschnitte des Dünndarms?', 'Duodenum, Jejunum, Ileum'],
    ['Hauptort von Verdauung und Resorption?', 'Dünndarm'],
    ['Wie wird die Dünndarmoberfläche vergrößert?', 'Kerckring-Falten, Zotten, Mikrovilli'],
    ['Abschnitte des Dickdarms?', 'Caecum (+ Appendix), Colon ascendens, transversum, descendens, sigmoideum, Rektum'],
    ['Hauptaufgabe des Dickdarms?', 'Wasser- und Elektrolytresorption, Eindickung, Speicherung'],
    ['Aufgaben der Leber?', 'Stoffwechsel, Entgiftung, Galleproduktion, Speicher, Gerinnungsfaktoren'],
    ['Exokrine und endokrine Funktion des Pankreas?', 'exokrin: Verdauungsenzyme + Bikarbonat · endokrin: Insulin, Glukagon (Inselzellen)'],
    ['Was ist ein Mesenterium?', 'Peritonealduplikatur, die intraperitoneale Organe aufhängt und Leitungsbahnen führt'],
    ['Intraperitoneale Organe (Beispiele)?', 'Magen, Jejunum, Ileum, Colon transversum/sigmoideum, Leber, Gallenblase, Milz'],
    ['Primär retroperitoneale Organe?', 'Nieren, Nebennieren, Harnleiter (+ Aorta, V. cava inf.)'],
    ['Sekundär retroperitoneale Organe?', 'Duodenum (größtenteils), Pankreas, Colon ascendens, Colon descendens'],
    ['Extraperitoneale Organe?', 'Harnblase, unteres Rektum, Prostata, Vagina'],
    ['Wo projiziert sich die Appendix?', 'McBurney-Punkt (Mitte zwischen SIAS rechts und Nabel)']
  ],
  quiz: [
    { q: 'Welches Organ liegt sekundär retroperitoneal?', o: ['Magen', 'Pankreas', 'Milz', 'Niere'], a: 1 },
    { q: 'Welches Organ liegt intraperitoneal?', o: ['Colon ascendens', 'Duodenum (Pars descendens)', 'Colon transversum', 'Niere'], a: 2 },
    { q: 'Wo mündet der Gallengang?', o: ['Magen', 'Jejunum', 'Ileum', 'Duodenum'], a: 3 },
    { q: 'Welche Zellen bilden die Magensäure?', o: ['Belegzellen', 'Hauptzellen', 'Nebenzellen', 'Becherzellen'], a: 0 },
    { q: 'Wo wird Vitamin B12 resorbiert?', o: ['Duodenum', 'Ileum', 'Jejunum', 'Colon'], a: 1 },
    { q: 'Welches Organ liegt extraperitoneal?', o: ['Leber', 'Milz', 'Harnblase', 'Jejunum'], a: 2 }
  ],
  oral: [
    { q: 'Erläutern Sie die Bauchfellverhältnisse der Bauchorgane!', a: 'Peritoneum parietale/viscerale, Peritonealhöhle, Mesenterien, Omentum majus/minus · intraperitoneal (beweglich, Beispiele) · primär/sekundär retroperitoneal (Beispiele) · extraperitoneal (Becken) · klinisch: Peritonitis, Schmerzempfindlichkeit des parietalen Blattes.' }
  ],
  sources: 'Lehrplan Sachsen LPE 3 (Verdauungssystem: Organe, Bauchhöhle und Bauchfellbeziehungen).'
});

PHYSIO.topic({
  id: 'ana-io-urogenital',
  subject: 'ana-innere', lpe: 3, section: 'Urogenital- & endokrines System',
  title: 'Urogenitalsystem: Harnorgane und Geschlechtsorgane',
  focus: 'Niere (Lage, Aufbau, Nephron), ableitende Harnwege, Kontinenz; männliche und weibliche Geschlechtsorgane mit Funktion.',
  body: `
## Niere (Ren, Nephros)
- **Lage**: **retroperitoneal** an der hinteren Bauchwand, Höhe **Th12–L3**, rechte Niere (unter der Leber) ca. 1/2 Wirbel tiefer; atemverschieblich; umgeben von Fettkapsel (Capsula adiposa) und Nierenfaszie
- **Aufbau**: **Rinde** (Cortex: Glomeruli) und **Mark** (Medulla: Markpyramiden mit Sammelrohren) → Papillen → Nierenkelche → **Nierenbecken** → Harnleiter; am **Hilum**: A./V. renalis, Ureter
- **Nephron** (ca. 1 Mio. pro Niere) = **Nierenkörperchen** (Glomerulus + Bowman-Kapsel: Filtration von ca. **180 l Primärharn/Tag**) + **Tubulusapparat** (proximaler Tubulus, Henle-Schleife, distaler Tubulus → Sammelrohr: Rückresorption) → ca. **1,5 l Endharn/Tag**
- **Funktionen**: Ausscheidung harnpflichtiger Substanzen (Harnstoff, Kreatinin), Wasser- und Elektrolythaushalt, Säure-Basen-Haushalt, **Blutdruckregulation** (Renin-Angiotensin-Aldosteron), **Erythropoetin** (Blutbildung), **Vitamin-D-Aktivierung** (Calcitriol → Knochen)

## Ableitende Harnwege
- **Ureter** (Harnleiter, ca. 25–30 cm, retroperitoneal; Peristaltik; 3 Engen → Steine)
- **Harnblase** (Vesica urinaria; extraperitoneal hinter der Symphyse; Fassungsvermögen ca. 500 ml, Harndrang ab ca. 250–350 ml; **M. detrusor vesicae** – Parasympathikus S2–S4 → Entleerung)
- **Urethra**: Frau ca. 3–5 cm (→ häufiger Harnwegsinfekte), Mann ca. 20 cm (Pars prostatica, membranacea, spongiosa)
- **Kontinenz**: M. sphincter urethrae internus (glatt, unwillkürlich, sympathisch) + **M. sphincter urethrae externus** (quergestreift, willkürlich, N. pudendus) + **Beckenboden**

## Männliche Geschlechtsorgane
| Organ | Funktion |
|---|---|
| **Hoden** (Testes) im Skrotum | Spermienbildung (Tubuli seminiferi), **Testosteron** (Leydig-Zellen) |
| **Nebenhoden** (Epididymis) | Reifung und Speicherung der Spermien |
| **Samenleiter** (Ductus deferens) | durch den **Leistenkanal** (Samenstrang) ins Becken |
| **Bläschendrüse** (Glandula vesiculosa), **Prostata** (unter der Blase, um die Urethra – Prostatahyperplasie im Alter → Harnverhalt) | Sekrete der Samenflüssigkeit |
| **Penis** (Schwellkörper) | Begattungsorgan, Harnröhre |

## Weibliche Geschlechtsorgane
| Organ | Funktion |
|---|---|
| **Ovarien** (Eierstöcke) | Eizellreifung (Follikel), **Östrogene**, **Progesteron** (Gelbkörper) |
| **Tuba uterina** (Eileiter) | Transport der Eizelle, Ort der Befruchtung |
| **Uterus** (Gebärmutter: Fundus, Corpus, Cervix; Wand: Endometrium – Myometrium – Perimetrium) | Einnistung, Schwangerschaft; Lage normal **Anteversio-Anteflexio**; Halt durch Bänder (Lig. teres uteri durch Leistenkanal, Lig. latum) und **Beckenboden** |
| **Vagina** | Geburtskanal, Begattungsorgan |
| äußere Genitalien (Vulva), **Brustdrüse** (Mamma; Lymphabfluss v. a. axillär) | |

> **Physio-Bezug:** Beckenbodentherapie (Inkontinenz, Senkung von Uterus/Blase nach Geburten), Gynäkologie/Geburtshilfe, Nierenlager (Schonhaltung, Lumbalgie-Differenzialdiagnose).
`,
  cards: [
    ['Lage der Nieren?', 'retroperitoneal, Th12–L3, rechte Niere etwas tiefer'],
    ['Aufbau eines Nephrons?', 'Nierenkörperchen (Glomerulus + Bowman-Kapsel) + Tubulus (proximal, Henle-Schleife, distal) → Sammelrohr'],
    ['Primärharn / Endharn pro Tag?', 'ca. 180 l / ca. 1,5 l'],
    ['Funktionen der Niere außer Harnbildung?', 'Blutdruck (Renin), Erythropoetin, Vitamin-D-Aktivierung, Säure-Basen-, Wasser-, Elektrolythaushalt'],
    ['Lage der Harnblase?', 'extraperitoneal hinter der Symphyse'],
    ['Welcher Muskel entleert die Blase und wie wird er gesteuert?', 'M. detrusor vesicae – Parasympathikus (S2–S4)'],
    ['Willkürlicher Harnröhrenschließmuskel und Innervation?', 'M. sphincter urethrae externus – N. pudendus'],
    ['Warum haben Frauen häufiger Harnwegsinfekte?', 'kurze Urethra (3–5 cm)'],
    ['Wo wird Testosteron gebildet?', 'Leydig-Zellen der Hoden'],
    ['Welche Struktur zieht beim Mann durch den Leistenkanal?', 'Samenstrang mit Ductus deferens'],
    ['Wandschichten des Uterus?', 'Endometrium – Myometrium – Perimetrium'],
    ['Normale Lage des Uterus?', 'Anteversio-Anteflexio']
  ],
  quiz: [
    { q: 'Wo findet die Filtration in der Niere statt?', o: ['Sammelrohr', 'Henle-Schleife', 'Nierenbecken', 'Glomerulus'], a: 3 },
    { q: 'Welches Hormon bildet die Niere?', o: ['Erythropoetin', 'Insulin', 'Cortisol', 'TSH'], a: 0 },
    { q: 'Wo findet in der Regel die Befruchtung statt?', o: ['Uterus', 'Eileiter (Tuba uterina)', 'Ovar', 'Vagina'], a: 1 },
    { q: 'Welches Organ umgibt beim Mann die Harnröhre direkt unterhalb der Blase?', o: ['Bläschendrüse', 'Nebenhoden', 'Prostata', 'Hoden'], a: 2 },
    { q: 'Die Nieren liegen …', o: ['intraperitoneal', 'extraperitoneal im kleinen Becken', 'im Mediastinum', 'retroperitoneal'], a: 3 }
  ],
  oral: [
    { q: 'Beschreiben Sie Aufbau und Funktionen der Harnorgane!', a: 'Niere (Lage, Hüllen, Rinde/Mark, Nephron, Primär-/Endharn, endokrine Funktionen) · Ureter (Engen) · Blase (Detrusor, Fassung) · Urethra Mann/Frau · Kontinenzmechanismus mit Beckenboden.' }
  ],
  sources: 'Lehrplan Sachsen LPE 3 (Urogenitalsystem).'
});

PHYSIO.topic({
  id: 'ana-io-endokrin',
  subject: 'ana-innere', lpe: 3, section: 'Urogenital- & endokrines System',
  title: 'Endokrines System: Drüsen, Hormone und ihre Wirkungen',
  focus: 'Bedeutung des Hormonsystems, Regelkreis Hypothalamus–Hypophyse, Hormondrüsen mit Lage, Hormon und Wirkung.',
  body: `
## Bedeutung
Hormone sind Botenstoffe, die von **endokrinen Drüsen** (ohne Ausführungsgang) **ins Blut** abgegeben werden und an Zielzellen mit passenden **Rezeptoren** wirken. Steuerung von Stoffwechsel, Wachstum, Fortpflanzung, Wasser-/Elektrolythaushalt, Stressreaktion. Langsamer, aber länger wirkend als das Nervensystem.

**Regelkreis (negative Rückkopplung):** **Hypothalamus** (Releasing-/Inhibiting-Hormone) → **Hypophysenvorderlappen** (glandotrope Hormone) → periphere Drüse (Hormon) → hemmt bei hohem Spiegel Hypothalamus und Hypophyse.

## Hormondrüsen
| Drüse | Lage | Hormon(e) | Wirkung |
|---|---|---|---|
| **Hypothalamus** | Zwischenhirn | Releasing-/Inhibiting-Hormone; ADH, Oxytocin (Bildung) | Steuerung der Hypophyse |
| **Hypophysenvorderlappen** (Adenohypophyse) | Sella turcica | **TSH**, **ACTH**, **FSH/LH**, **STH (Wachstumshormon)**, **Prolaktin** | Steuerung von Schilddrüse, NNR, Gonaden; Wachstum; Milchbildung |
| **Hypophysenhinterlappen** (Neurohypophyse) | Sella turcica | **ADH** (Vasopressin), **Oxytocin** (gespeichert) | ADH: Wasserrückresorption Niere · Oxytocin: Wehen, Milchejektion |
| **Schilddrüse** (Glandula thyroidea) | vor der Trachea unterhalb des Kehlkopfs | **T3/T4** (jodhaltig) · **Calcitonin** (C-Zellen) | Grundumsatz, Wärme, Wachstum/Entwicklung · Ca²⁺ im Blut ↓ (Einbau in Knochen) |
| **Nebenschilddrüsen** (4 Epithelkörperchen) | Rückseite der Schilddrüse | **Parathormon (PTH)** | Ca²⁺ im Blut ↑ (Knochenabbau, Rückresorption Niere, Vit.-D-Aktivierung) |
| **Nebennierenrinde** | auf den Nieren, retroperitoneal | **Aldosteron** (Mineralokortikoid), **Cortisol** (Glukokortikoid), Androgene | Na⁺-/Wasser-Retention · Blutzucker ↑, Entzündungshemmung, Stress · Geschlechtshormone |
| **Nebennierenmark** | | **Adrenalin**, Noradrenalin | Stress („fight or flight“): Herzfrequenz ↑, Blutzucker ↑, Bronchodilatation |
| **Pankreas-Inseln** (Langerhans) | Pankreas | **Insulin** (B-Zellen), **Glukagon** (A-Zellen), Somatostatin | Blutzucker ↓ / ↑ |
| **Ovarien** | kleines Becken | **Östrogene**, **Progesteron** | Zyklus, sekundäre Geschlechtsmerkmale, Knochenschutz |
| **Hoden** | Skrotum | **Testosteron** | Spermatogenese, Muskelaufbau, Geschlechtsmerkmale |
| **Zirbeldrüse** (Epiphyse) | Zwischenhirn | **Melatonin** | Tag-Nacht-Rhythmus |
| weitere | Niere (Erythropoetin, Renin), Herz (ANP), Magen-Darm (Gastrin), Fettgewebe (Leptin) | | |

> **Physio-Bezug:** Diabetes mellitus (Hypoglykämie-Gefahr bei Training – Traubenzucker bereithalten, Wundheilung, Neuropathie), Cortison-Langzeittherapie (Osteoporose, Muskelatrophie, Hautatrophie), Schilddrüsenüber-/-unterfunktion (Belastbarkeit), Östrogenmangel nach Menopause → Osteoporose.
`,
  cards: [
    ['Definition Hormon?', 'Botenstoff, von endokrinen Drüsen ins Blut abgegeben, wirkt über Rezeptoren an Zielzellen'],
    ['Prinzip des Hormonregelkreises?', 'Hypothalamus → Hypophyse → periphere Drüse; negative Rückkopplung'],
    ['Hormone des Hypophysenvorderlappens?', 'TSH, ACTH, FSH, LH, STH, Prolaktin'],
    ['Hormone des Hypophysenhinterlappens?', 'ADH und Oxytocin (im Hypothalamus gebildet)'],
    ['Wirkung von ADH?', 'Wasserrückresorption in der Niere → weniger Harn'],
    ['Schilddrüsenhormone und Wirkung?', 'T3/T4: Grundumsatz, Wärme, Wachstum · Calcitonin: Ca²⁺ ↓'],
    ['Parathormon – Bildungsort und Wirkung?', 'Nebenschilddrüsen; Ca²⁺ im Blut ↑'],
    ['Hormone der Nebennierenrinde?', 'Aldosteron, Cortisol, Androgene'],
    ['Hormone des Nebennierenmarks?', 'Adrenalin und Noradrenalin'],
    ['Insulin vs. Glukagon?', 'Insulin (B-Zellen) senkt Blutzucker · Glukagon (A-Zellen) erhöht ihn'],
    ['Melatonin – Bildungsort und Funktion?', 'Zirbeldrüse; Tag-Nacht-Rhythmus'],
    ['Nebenwirkungen einer Cortison-Langzeittherapie (physiorelevant)?', 'Osteoporose, Muskel- und Hautatrophie, Infektanfälligkeit, Wundheilungsstörung']
  ],
  quiz: [
    { q: 'Welches Hormon senkt den Blutzucker?', o: ['Insulin', 'Glukagon', 'Cortisol', 'Adrenalin'], a: 0 },
    { q: 'Welches Hormon erhöht den Calciumspiegel im Blut?', o: ['Calcitonin', 'Parathormon', 'Insulin', 'Thyroxin'], a: 1 },
    { q: 'Wo wird Aldosteron gebildet?', o: ['Nebennierenmark', 'Hypophyse', 'Nebennierenrinde', 'Niere'], a: 2 },
    { q: 'Welches Hormon wird im Hypophysenhinterlappen freigesetzt?', o: ['TSH', 'ACTH', 'Prolaktin', 'Oxytocin'], a: 3 },
    { q: 'Wo liegt die Hypophyse?', o: ['Sella turcica', 'Foramen magnum', 'vor der Trachea', 'auf der Niere'], a: 0 }
  ],
  oral: [
    { q: 'Erläutern Sie Bedeutung und Regulation des endokrinen Systems an Beispielen!', a: 'Definition Hormon, endokrin vs. exokrin · Regelkreis Hypothalamus–Hypophyse–Drüse mit negativer Rückkopplung (z. B. TRH–TSH–T3/T4) · Übersicht Drüsen/Hormone/Wirkungen · Calciumhaushalt (PTH/Calcitonin/Vit. D) · Blutzucker (Insulin/Glukagon) · Physio-Bezüge (Diabetes, Cortison).' }
  ],
  sources: 'Lehrplan Sachsen LPE 3 (Endokrines System: Bedeutung, Hormone und ihre Wirkungen); Folie „Hormonsystem“ (Heft Innere Organe).'
});
