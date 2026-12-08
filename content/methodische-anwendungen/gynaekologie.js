/* Methodische Anwendung – Gynäkologie und Geburtshilfe
   Grundlage: Unterricht PT-Gynäkologie (M. Herberger, MBFS): Wochenbett, Beckenboden, Komplikationen, Befund in der Gynäkologie;
   SOL „Befunderhebung in der gynäkologischen Onkologie“ (S. Döring). Inhalte paraphrasiert. */

PHYSIO.topic({
  id: 'ma-gyn-beckenboden',
  subject: 'methodische-anwendungen', lpe: 5, section: 'Grundlagen',
  title: 'Beckenboden, Bauchmuskeln und Atmung: abdominopelvine Einheit, Beckenbodenwahrnehmung, Kontrolle',
  focus: 'Zusammenspiel Zwerchfell–Bauchmuskeln–Beckenboden bei Ruhe-, Sprech- und Pressatmung, schließende und öffnende Funktion des Beckenbodens, Vorstellungsbilder, Bridging als Kontrolltest, Innervation.',
  body: `
## Die abdominopelvine Einheit
Zwerchfell (oben), **Bauchmuskeln** (vorn/seitlich: M. transversus, obliquus internus/externus, rectus abdominis), **Mm. multifidi** (hinten) und **Beckenboden** (unten) bilden eine Druckkammer. **M. transversus abdominis und Beckenboden kontrahieren synergistisch** (Beckenbodenspannung aktiviert automatisch den Transversus).
- **Ruheatmung**: Einatmung – Zwerchfell senkt sich, Bauch wölbt sich, **Beckenboden gibt nach/sinkt** · Ausatmung – Zwerchfell steigt, Bauchmuskeln aktiv, **Beckenboden hebt sich**
- **Sprechatmung**: verlangsamter Ausatemstrom, exzentrische Bauchmuskelarbeit, Beckenboden hebt sich langsam
- **Pressatmung**: Glottis geschlossen, Bauchraumdruck sehr hoch → **Beckenboden wird nach unten gedrückt** (Belastung!)
- **Eutonus**: Der Beckenboden muss zwei gegensätzliche Aufgaben lösen: **schließen/halten** (Kontinenz, Sicherheitstonus) und **öffnen/hergeben** (Miktion, Defäkation, Geburt – „Hergebetonus“, z. B. auf „Jaaa“ ausatmen)
- **Innervation**: **N. pudendus** (S2–S4) aus dem Plexus sacralis; bei Querschnitt oberhalb S2–S4 ist die Entleerung nicht steuerbar (Problem v. a. mangelnde Entleerung → Harnwegsinfekte)

## Beckenbodenwahrnehmung und -training
- zuerst **Aufklärung** über Bau und Funktion (Schaubilder)
- **Spürübungen** in entlastender ASTE (angelehnter Sitz, Kopfteil hoch – Kontakt zur Unterlage), anfangs nur **ca. 20 % Spannung** (Wundheilung!), „blinzeln“ mit dem Beckenboden, Steißbein winkt zum Schambein
- **Vorstellungsbilder**: Seerose/Blüte schließt sich beim Ausatmen · Schwamm ausdrücken · Seidentuch hebt sich · Aufzug/Lift (Stockwerke) · Strohhalm/„Trinken“ · Haselnuss/Aprikose einsaugen
- Schließfunktion: Körperöffnungen nacheinander schließen (1-2-3), liegende Acht spannt zum Damm, **Sitzbeinhöcker zueinander**, Steißbein nach innen-oben
- schnelle An-/Entspannungswechsel, Kraftausdauer, Spannung in Alltagsbelastung (Heben, Husten, Niesen) – **in der Ausatmung anspannen**
- **Synergisten** (Adduktoren, Glutaeen) dürfen anfangs helfen, das ist aber keine isolierte Beckenbodenspannung
- **Kein Unterbrechen des Harnstrahls als Übung** (stört die Miktionsregulation – Harnverhalt, „Stotterharn“); höchstens einmalig zum Lokalisieren

**Kontrolltest Bridging**: erst normales Bridging (große Bewegung, langer Bauch), dann Bridging **mit Beckenbodenspannung** → durch die synergistische Transversus-Spannung ist der Bauch kurz, das Becken richtet sich auf, die Bewegung wird kleiner und schwerer. Sieht beides gleich aus, wird wahrscheinlich nicht der Beckenboden angespannt.
`,
  cards: [
    ['Welche Strukturen bilden die abdominopelvine Einheit?', 'Zwerchfell, Bauchmuskeln (v. a. Transversus), Mm. multifidi und Beckenboden.'],
    ['Wie verhält sich der Beckenboden bei der Ein- und Ausatmung?', 'Einatmung: Zwerchfell senkt sich, Beckenboden gibt nach. Ausatmung: Zwerchfell steigt, Beckenboden hebt sich.'],
    ['Was passiert mit dem Beckenboden bei Pressatmung?', 'Glottis geschlossen, Bauchraumdruck hoch – der Beckenboden wird nach unten gedrückt.'],
    ['Welcher Muskel kontrahiert synergistisch mit dem Beckenboden?', 'Der M. transversus abdominis.'],
    ['Welche zwei gegensätzlichen Aufgaben hat der Beckenboden?', 'Schließen/Halten (Kontinenz) und Öffnen/Hergeben (Miktion, Defäkation, Geburt).'],
    ['Welcher Nerv innerviert den Beckenboden?', 'Der N. pudendus (S2–S4) aus dem Plexus sacralis.'],
    ['Mit wie viel Spannung beginnt man im Frühwochenbett?', 'Mit ca. 20 % der möglichen Spannung – die Gewebe sind noch in der Entzündungsphase.'],
    ['Nenne Vorstellungsbilder für die Beckenbodenspannung.', 'Seerose/Blüte schließt sich, Schwamm ausdrücken, Seidentuch hebt sich, Aufzug, Strohhalm, Sitzbeinhöcker zueinander, Steißbein winkt zum Schambein.'],
    ['In welcher Atemphase wird der Beckenboden angespannt?', 'In der Ausatmung.'],
    ['Warum soll das Unterbrechen des Harnstrahls keine Übung sein?', 'Es stört die fein abgestimmte Miktionsregulation (Harnverhalt, Stotterharn).'],
    ['Wie kontrolliert man mit Bridging, ob der Beckenboden angespannt wird?', 'Mit Beckenbodenspannung wird der Bauch kurz und das Becken richtet sich auf – das Bridging wird kleiner und schwerer als ohne Spannung.']
  ],
  quiz: [
    { q: 'Was macht der Beckenboden bei der Einatmung?', o: ['er gibt nach/sinkt', 'er hebt sich', 'er kontrahiert maximal', 'nichts'], a: 0 },
    { q: 'Welcher Muskel spannt synergistisch mit dem Beckenboden?', o: ['M. rectus abdominis', 'M. transversus abdominis', 'M. erector spinae', 'M. iliopsoas'], a: 1 },
    { q: 'Welche Übung ist ungeeignet als regelmäßiges Beckenbodentraining?', o: ['Seerosen-Vorstellung', 'Spannung in der Ausatmung beim Heben', 'Harnstrahl unterbrechen', 'Sitzbeinhöcker zueinander'], a: 2 },
    { q: 'Welcher Nerv versorgt den Beckenboden?', o: ['N. femoralis', 'N. obturatorius', 'N. ilioinguinalis', 'N. pudendus'], a: 3 },
    { q: 'Was zeigt ein Bridging mit korrekter Beckenbodenspannung?', o: ['kleinere Bewegung, kurzer Bauch', 'größere Bewegung, langer Bauch', 'keinen Unterschied', 'Hohlkreuz'], a: 0 }
  ],
  oral: [
    { q: 'Erklären Sie das Zusammenspiel von Zwerchfell, Bauchmuskeln und Beckenboden und leiten Sie Konsequenzen für das Beckenbodentraining ab!', a: `- Druckkammer: Zwerchfell, Transversus/Bauchmuskeln, Multifidi, Beckenboden
- Einatmung: BB gibt nach; Ausatmung: BB hebt sich; Pressatmung: BB wird belastet
- Konsequenz: BB in der Ausatmung spannen, nicht pressen, Spannung vor Belastung (Heben, Husten)
- Aufbau: Aufklärung → Wahrnehmung (20 %, Bilder) → Kraft/Ausdauer/Schnellkraft → Alltag
- Kontrolle über Bridging; nicht Harnstrahl unterbrechen` }
  ],
  sources: 'Unterricht PT-Gynäkologie (M. Herberger, MBFS); Heller 1998 (abdominopelvine Leibeshöhle).'
});

PHYSIO.topic({
  id: 'ma-gyn-wochenbett',
  subject: 'methodische-anwendungen', lpe: 5, section: 'Wochenbett',
  title: 'Wochenbett: Phasen, 9 Behandlungsziele, Thromboseprophylaxe, Rektusdiastase, therapeutische Bauchlage',
  focus: 'Früh- und Spätwochenbett, die neun speziellen Ziele mit Maßnahmen, Virchow-Trias im Wochenbett, Wadenpumpe und abdominothorakale Zweiphasenpumpe, Atemlenkung costoabdominal, Feldenkrais-Uhr, synergistische Bauchmuskelspannung, Rektusdiastase (Befund, Therapie), therapeutische Bauchlage, Still-, Miktions- und Defäkationshaltung.',
  body: `
## Phasen
- **Wochenbett** = Zeit von der Geburt (Abgabe der Plazenta) bis zur vollständigen Rückbildung
- **Frühwochenbett**: frühe Wundheilung, ca. **5–10 Tage** (bei ambulanter Geburt Entlassung nach ca. 6 h)
- **Spätwochenbett**: bis zur Wiederaufnahme der Ovarialfunktion, ca. **8 Wochen post partum** (ohne Stillen); **Prolaktin** beim Stillen hemmt die Ovarialfunktion
- „Neun Monate kommt es – neun Monate geht es“

## Allgemeine und 9 spezielle Ziele
Rückbildung fördern, Wohlbefinden steigern
1. **Thrombose- und Embolieprophylaxe**
2. **Entstauung und Ödemresorption**
3. **Atemlenkung nach costoabdominal**
4. **Schulung der Beckenbeweglichkeit**
5. **Schulung der synergistischen Bauchmuskelspannung**
6. **Schulung der isolierten Beckenbodenspannung**
7. **Förderung der Rückverlagerung des Uterus und des Lochienflusses**
8. **Normalisierung der Haltung**
9. **Gang- und ADL-Training**

## 1./2. Thromboseprophylaxe und Entstauung
**Virchow-Trias im Wochenbett** – alle drei Faktoren sind erfüllt:
- **Blutfaktor**: Wunden (Plazentahaftstelle, Geburtsverletzungen) → Thrombozyten und Fibrinogen ↑ → erhöhte Gerinnungsneigung
- **Wandfaktor**: Hämatome, OP, Geburtsverletzungen, Varizen
- **Kreislauffaktor**: Progesteron hat die Venen weitgestellt, Blutvolumen sinkt (Blutverlust, Stillen, Schwitzen), Immobilität → langsamer Fluss
- zusätzlich Emboliegefahr (Fruchtwasser, Plazentareste)

Maßnahmen: **Wadenmuskelpumpe** (Muskel-Venen-Geflecht in Gastrocnemius/Soleus; dynamisch Füße beugen/strecken im Sekundentakt, ca. 30×; isometrisch ganze Beinmuskulatur ca. 10 s), **vertiefte Atmung** (**abdominothorakale Zweiphasenpumpe**: Einatmung → Unterdruck im Thorax, Druck im Bauch → Sog Richtung Herz), Abrollen beim Gehen
Entstauung: gleiche Übungen **langsamer, in Hochlagerung**, mit intensiver Bauchatmung, Ausstreichungen zentripetal
Salutogenetisch aufklären: die positive Wirkung der Aktivität betonen statt Angst zu machen

## 3. Atemlenkung costoabdominal
In der Schwangerschaft Zwerchfellhochstand und costosternale Atmung → Zwerchfell kräftigen, Bauchatmung zurückgewinnen; erreicht den Beckenboden (Wundheilungsreiz) und unterstützt die Rückbildung
Übungen: **Kontaktatmung** (Hände auf dem Unterbauch, „riechend“ einatmen, auf „fff“ aus), Vorstellungsbilder **Schwamm**/**Luftballon**, Bauchlage mit Kissen als Atemwiderstand, **aphonische Ausatmung** („fff“, „pff“) – stärker als die Lippenbremse, später klingende Laute und **Explosivlaute** (P, T, K) als Stimulus für Rumpf und Beckenboden

## 4. Beckenbeweglichkeit
**Feldenkrais-Uhr**: RL, Beine aufgestellt, Ziffernblatt am Kreuzbein (12 = LWS, 6 = Steißbein, 3/9 seitlich) – sanfter Druck auf die Ziffern, dann Kreise, mit fließendem Atem; eher **Wahrnehmungs**- als Mobilisationsübung

## 5. Synergistische Bauchmuskelspannung
Körperabschnitte erst in die Längsachse einordnen („Klötzchenturm“)
- **„Der Unterbauch wird kurz“**: Abstand Symphyse–Nabel verkleinern ohne LWS-Flexion (Transversus, Nabel zur WS)
- **„Der Oberbauch wird schmal“**: epigastrischer Winkel verkleinert sich, Abstand Xiphoid–Nabel bleibt (schräge Bauchmuskeln senken die Rippen)
- kombiniert immer **in der Ausatmung**; RL, SL, BL ab Tag 1, ab Tag 3/4 Vierfüßlerstand, Kniestand, Stand

## Rektusdiastase
- Auseinanderweichen der geraden Bauchmuskeln an der Linea alba (Überdehnung, **Relaxin**, schwache Bauchwand), v. a. im letzten Schwangerschaftsdrittel
- **Befund**: RL, Kopf anheben lassen → mit Fingern ober- und unterhalb des Nabels Lücke tasten; Angabe in **Querfingern**; **> 2 Querfinger** = relevante Diastase; Wulst beim Aufrichten/Husten
- Folgen: fehlende Stabilisation der LWS (Kreuzschmerz), veränderte Statik und Atmung, Belastung von Beckenboden und Organen
- **Therapie**: **reponierender Griff** (Rektusbäuche manuell zur Mitte führen und halten), dabei leichter Widerstand an einer Schulter (Steigerung Schulter + diagonale SIAS) → isometrische, dann konzentrische Spannung Richtung Nabel; Tupler-Technik, Kinesiotape
- **Vermeiden**: geradliniges Aufrollen/Sit-ups, starke Pressatmung, schweres Heben, forcierte tiefe Bauchatmung mit Druck auf die Linea alba

## 6. Beckenboden (siehe Thema „Beckenboden“)

## 7. Therapeutische Bauchlage
BL mit Kissen unter dem Unterbauch (bzw. unter den SIAS), ab dem 1. Tag, mehrmals täglich ca. 30 min
- **Rückverlagerung des Uterus** in die Anteversion, Kissendruck regt **Nachwehen** an → **Lochienfluss** und Rückbildung
- entlastet LWS-Facetten und Bänder, stützt die Bauchdecke, Atemwiderstand, regt die Verdauung an

## 8. Haltung
- **Stillhaltung**: bequem, Rücken angelehnt, Kind auf Stillkissen, **Kind zur Brust bringen**, nicht die Brust zum Kind (kein Rundrücken)
- **Miktion**: mittig auf der WC-Brille, Füße am Boden, Beckenkippung bringt die Blase über die Harnröhre; danach mit aphonischer Ausatmung „zurückschnüren“
- **Defäkation**: Beckenaufrichtung, runder Rücken, Füße auf einen **Hocker** („Po ins Klo“); vorher Beckenbewegung mit der Atmung

## 9. Gang und ADL
Beckenbodenspannung in der Ausatmung vor jeder Anstrengung (Baby heben, Autositz, Wäschekorb), Elemente der Rückenschule; Abrollen beim Gehen; Armpendel am Kinderwagen
`,
  cards: [
    ['Wie lange dauert das Frühwochenbett?', 'Ca. 5–10 Tage (frühe Wundheilung).'],
    ['Wann endet das Spätwochenbett?', 'Mit Wiederaufnahme der Ovarialfunktion, ca. 8 Wochen post partum (ohne Stillen).'],
    ['Warum setzt die Ovarialfunktion beim Stillen später ein?', 'Das beim Stillen gebildete Prolaktin hemmt die Ovarialfunktion.'],
    ['Nenne die 9 speziellen Ziele im Wochenbett.', 'Thromboseprophylaxe, Entstauung, costoabdominale Atemlenkung, Beckenbeweglichkeit, synergistische Bauchmuskelspannung, isolierte Beckenbodenspannung, Uterusrückverlagerung/Lochienfluss, Haltung, Gang/ADL.'],
    ['Warum ist die Wöchnerin thrombosegefährdet?', 'Alle drei Faktoren der Virchow-Trias: Gerinnung ↑ (Wunden), Wandschäden (Geburtsverletzungen, Varizen), verlangsamter Fluss (weite Venen durch Progesteron, Volumenverlust, Immobilität).'],
    ['Wie wirkt die Wadenmuskelpumpe?', 'Kontraktion von Gastrocnemius/Soleus presst die Venen zusammen; die Venenklappen erlauben nur den Fluss Richtung Herz.'],
    ['Was ist die abdominothorakale Zweiphasenpumpe?', 'Bei der Einatmung sinkt der Druck im Thorax und steigt im Bauch – es entsteht ein Sog des venösen Blutes Richtung Herz.'],
    ['Wie unterscheidet sich Entstauung von Thromboseprophylaxe?', 'Gleiche Übungen, aber langsamer, in Hochlagerung, mit intensiver Bauchatmung und zentripetalen Ausstreichungen.'],
    ['Warum muss im Wochenbett die costoabdominale Atmung geschult werden?', 'In der Schwangerschaft bestanden Zwerchfellhochstand und costosternale Atmung; Bauchatmung kräftigt das Zwerchfell, erreicht den Beckenboden und fördert die Rückbildung.'],
    ['Was ist aphonische Ausatmung?', 'Ausatmung gegen die Lippen mit stimmlosen Lauten wie „fff“ oder „pff“ – verlängert die Ausatmung stärker als die Lippenbremse und aktiviert Rumpf und Beckenboden.'],
    ['Was ist die Feldenkrais-Uhr?', 'Wahrnehmungsübung in RL: Kreuzbein auf einem gedachten Ziffernblatt (12 LWS, 6 Steißbein) bewegen, erst einzelne Ziffern, dann Kreise.'],
    ['Instruktion der synergistischen Bauchmuskelspannung?', '„Der Unterbauch wird kurz“ (Symphyse–Nabel) und „der Oberbauch wird schmal“ (epigastrischer Winkel kleiner) – in der Ausatmung.'],
    ['Was ist eine Rektusdiastase?', 'Ein Auseinanderweichen der geraden Bauchmuskeln an der Linea alba.'],
    ['Wie testet man eine Rektusdiastase?', 'RL, Kopf anheben lassen, Finger ober- und unterhalb des Nabels in die Lücke legen; mehr als 2 Querfinger gelten als relevant.'],
    ['Wie behandelt man eine Rektusdiastase?', 'Reponierender Griff (Rektusbäuche zur Mitte halten) plus leichter Widerstand an Schulter bzw. Schulter und diagonaler SIAS – erst isometrisch, dann konzentrisch; Tupler-Technik, Tape.'],
    ['Was ist bei Rektusdiastase zu vermeiden?', 'Sit-ups/geradliniges Aufrollen, Pressatmung, schweres Heben, forcierte Bauchatmung mit Druck auf die Linea alba.'],
    ['Wirkungen der therapeutischen Bauchlage?', 'Rückverlagerung des Uterus, Anregung der Nachwehen und des Lochienflusses, LWS- und Bandentlastung, Bauchdeckenstütze, Atemwiderstand, Verdauung.'],
    ['Wie sieht eine gute Stillhaltung aus?', 'Bequem angelehnt, Kind auf Stillkissen, das Kind wird zur Brust gebracht – nicht die Brust zum Kind.'],
    ['Wie sitzt die Wöchnerin bei der Defäkation?', 'Beckenaufrichtung, runder Rücken, Füße auf einem Hocker („Po ins Klo“).']
  ],
  quiz: [
    { q: 'Wann endet das Spätwochenbett bei nicht stillenden Frauen etwa?', o: ['nach 1 Woche', 'nach 8 Wochen', 'nach 6 Monaten', 'nach 1 Jahr'], a: 1 },
    { q: 'Welches Hormon weitet in der Schwangerschaft die Venen?', o: ['Oxytocin', 'Prolaktin', 'Progesteron', 'Insulin'], a: 2 },
    { q: 'Ab wie vielen Querfingern gilt eine Rektusdiastase als relevant?', o: ['> 0,5', '> 5', '> 10', '> 2'], a: 3 },
    { q: 'Welche Übung ist bei Rektusdiastase zu vermeiden?', o: ['reponierender Griff', 'Sit-ups', 'Kontaktatmung', 'Beckenbodenwahrnehmung'], a: 1 },
    { q: 'Was fördert die therapeutische Bauchlage?', o: ['Lochienfluss und Uterusrückbildung', 'Retroversion des Uterus', 'Milcheinschuss', 'Ödembildung'], a: 0 },
    { q: 'Wie lautet die Instruktion für die Unterbauchspannung?', o: ['Der Unterbauch wird lang', 'Der Unterbauch wird kurz', 'Der Bauch wird rund', 'Der Oberbauch wird breit'], a: 1 },
    { q: 'Welche Atmung herrschte in der Schwangerschaft vor?', o: ['costoabdominal', 'Bauchatmung', 'costosternal', 'Pressatmung'], a: 2 }
  ],
  oral: [
    { q: 'Nennen Sie die Ziele der Wochenbettbehandlung und ordnen Sie Maßnahmen zu!', a: `1. Thromboseprophylaxe: Wadenpumpe (30× Sekundentakt), Isometrie, tiefe Atmung
2. Entstauung: dasselbe langsam in Hochlagerung, Ausstreichungen
3. Atemlenkung: Kontaktatmung, Schwamm/Ballon, aphonische Ausatmung
4. Becken: Feldenkrais-Uhr
5. Bauchmuskeln: Unterbauch kurz, Oberbauch schmal
6. Beckenboden: Wahrnehmung 20 %, Vorstellungsbilder
7. Uterus/Lochien: therapeutische Bauchlage
8. Haltung: Still-, Miktions-, Defäkationshaltung
9. Gang/ADL: BB-Spannung vor Belastung, Rückenschule` },
    { q: 'Begründen Sie die Thrombosegefährdung der Wöchnerin mit der Virchow-Trias und demonstrieren Sie eine aktive Prophylaxe!', a: `- Blut: Gerinnung ↑ durch Wundheilung
- Wand: Geburtsverletzungen, Hämatome, Varizen
- Kreislauf: weite Venen (Progesteron), Volumenverlust, Immobilität
- aktiv: Füße beugen/strecken 30× im Sekundentakt, bei 5./10. Wdh. halten, Beine 10 s anspannen, 5 tiefe Bauchatemzüge (Teddy auf dem Bauch), Abrollen beim Gehen
- salutogenetisch aufklären` },
    { q: 'Wie befunden und behandeln Sie eine Rektusdiastase?', a: `- Befund: RL, Kopf heben, Querfinger ober-/unterhalb Nabel, Wulst
- Folgen: LWS-Instabilität, Statik, Atmung, Beckenboden
- Therapie: reponierender Griff + Widerstand Schulter/diagonale SIAS, synergistische Spannung, Tupler, Tape
- vermeiden: Sit-ups, Pressen, schweres Heben` }
  ],
  sources: 'Unterricht PT-Gynäkologie „Wochenbett“ (M. Herberger, MBFS); Feldenkrais; Franklin-Methode.'
});

PHYSIO.topic({
  id: 'ma-gyn-komplikationen',
  subject: 'methodische-anwendungen', lpe: 5, section: 'Wochenbett',
  title: 'Geburtsverletzungen und Sectio: Dammriss, Episiotomie, Kaiserschnitt, Symphysenreizung, Befund in der Gynäkologie',
  focus: 'Dammriss I–IV mit PT-Konsequenzen, Episiotomie (Formen, Vor-/Nachteile, Behandlung), Sectio caesarea (Misgav-Ladach) mit modifizierten Zielen, Transfer en bloc, abgelegter Stand, Stemmführung nach Brunkow; Aufbau des gynäkologischen Befundes.',
  body: `
## Dammriss
- **Grad I**: Haut der hinteren Kommissur · **Grad II**: zusätzlich Dammmuskulatur (bis zum M. sphincter ani externus) · **Grad III**: M. sphincter ani externus (teilweise/ganz) gerissen · **Grad IV**: zusätzlich Rektumschleimhaut
- Reißen selbst meist schmerzlos (Gewebe blutleer, natürliche Anästhesie des N. pudendus)
- **PT**: Grad I/II normale Wochenbettbehandlung; **Grad III/IV**: Vorsicht bei abdominaler Atmung und Bauchmuskelspannung (Druck auf den Beckenboden → Schmerz, Wundheilungsstörung), **Hüftabduktion kontraindiziert**, Defäkationsverhalten schulen

## Episiotomie (Dammschnitt)
- Formen: **median**, **lateral**, **mediolateral** (größter Raumgewinn)
- Vorteile: Entlastung des Dammes, Schutz des Beckenbodens, Entlastung des Kindes; Nachteile: Verlust funktionsfähiger Muskulatur, starke Traumatisierung, mehr Beschwerden postpartal; Heilung ca. **6 Wochen**
- PT: **Kühlung** (gekühlte Kirschkernsäckchen) gegen Schmerz ca. 12 h p. p., Sitzring (Handtuch) im Wechsel mit härterer Sitzfläche, Seitlage zur Entlastung, Nahtgebiet trocken halten, dosierte Atemreize als Wundheilungsreiz

## Sectio caesarea (Kaiserschnitt)
- **Misgav-Ladach-Methode**: querer Hautschnitt an der Schamhaargrenze, Bauchschichten **stumpf gedehnt** statt geschnitten, Uterus im unteren Segment quer eröffnet; kürzere OP, weniger Nahtmaterial, unkomplizierterer Verlauf; meist PDA, Notsectio in Vollnarkose
- trotzdem **große Bauch-OP**: höhere Thrombose-/Emboliegefahr, verzögerte Nachwehen, schwierige Transfers, Schonhaltung
- **PT nach Sectio**:
  - Prophylaxen (Thrombose, Pneumonie), Atemtherapie zur gleichmäßigen Belüftung
  - **Beckenboden** kann sofort einbezogen werden (keine Geburtsverletzung)
  - **Transfer**: Drehen **en bloc**, Aufstehen über die Seitlage mit hochgestelltem Kopfteil, **Narbenschutz mit der Hand**, in der Ausatmung
  - **Uterusrückbildung nicht in Bauchlage**, sondern im **abgelegten Stand** (vor dem Bett in Beckenhöhe Oberkörper ablegen, Kissen unter dem Unterbauch, ca. 1 min) oder in Seitlage mit Kissen
  - Bauchmuskelspannung **nicht direkt**, sondern über **distale Spannungseinleitung** – z. B. **Stemmführung nach Brunkow**: RL, Fersen fußwärts stemmen, Handflächen Richtung Knie gegen imaginären Widerstand, ca. 10 s in der Ausatmung halten; diagonal für die schrägen Bauchmuskeln

| Ziel (normales Wochenbett) | Modifikation nach Sectio | Begründung |
|---|---|---|
| Uterusrückverlagerung in therapeutischer BL | abgelegter Stand oder SL mit Kissen | Druck auf die frische Bauchnaht |
| direkte synergistische Bauchmuskelspannung | distale Spannungseinleitung (Brunkow) | Bauchmuskeln/Faszie operativ gedehnt, Wundschmerz |
| Beckenboden nur sanft (Geburtsverletzung) | Beckenboden früh einbeziehen | keine vaginale Geburtsverletzung |

## Symphysenreizung
entbindungsbedingte Lockerung/Reizung der Symphyse: Schmerz bei Gehen, Treppe, Beine spreizen/einseitige Belastung; PT: Symphysengurt/Tuchkompression, schmerzfreie Spannung der schrägen Bauchmuskeln und Adduktoren, symmetrische Bewegungen, Beine beim Drehen geschlossen halten

## Befund in der Gynäkologie (Aufbau)
1. **Kopfdaten**: Diagnose mit Datum der Geburt/OP, Verordnung, Komplikationen/Risikofaktoren
2. **Anamnese**: jetzige Beschwerden (5 W), Inkontinenzform, **Miktion/Defäkation**, psychische Belastungen; bei Schwangerschaft/Geburt: Verlauf, Geburtsmodus, Gebärstellung, Eingriffe, **Beckenbodenverletzungen**, Kind, Stillen, Nachwehen, **Lochialfluss**, Wochenbettdepression; Eigenanamnese (Menarche, Zyklus, Schwangerschaften/Geburten/Aborte), Nebenerkrankungen, soziale Situation
3. **Inspektion**: Lagewechsel, Haltung/Statik, Haut (Narben, Striae, Hyperpigmentierung, Linea fusca), Ödeme, Bauchform, **Atmung**, Brust, Hilfsmittel
4. **Funktion**: Vitalwerte, Beckenbeweglichkeit (Feldenkrais-Uhr), Bauchmuskelkontraktion („kurzer Bauch“, Rektusdiastase), Beckenbodenfunktion (erfragen, Bridging-Test), Thoraxexkursion, **Symphysenprüfung**, Umfänge bei Ödemen
5. **Palpation**: Haut/Bindegewebe, **Rektusdiastase**, Druckschmerz ISG/Symphyse/Steißbein, Sensibilität, Pulsqualität, **Fundusstand** des Uterus zum Nabel
6. **Auswertung**: ICF-Synopsis mit Förderfaktoren und Barrieren, Befundsynthese, SMARTe Ziele, Maßnahmen, Prä-/Posttest, Verlaufsprotokoll
`,
  cards: [
    ['Unterschied Dammriss Grad I–IV?', 'I Haut, II zusätzlich Dammmuskulatur, III M. sphincter ani externus, IV zusätzlich Rektumschleimhaut.'],
    ['Was ist bei Dammriss III/IV zu beachten?', 'Vorsicht mit abdominaler Atmung und Bauchmuskelspannung (Druck auf den Beckenboden), Hüftabduktion kontraindiziert.'],
    ['Welche Episiotomie-Form bringt den meisten Raumgewinn?', 'Die mediolaterale.'],
    ['Nenne Vor- und Nachteile der Episiotomie.', 'Vorteile: Damm- und Beckenbodenschutz, Entlastung des Kindes. Nachteile: Verlust funktionsfähiger Muskulatur, starke Traumatisierung, mehr postpartale Beschwerden.'],
    ['PT nach Episiotomie?', 'Kühlung (Kirschkernsäckchen), Sitzring im Wechsel mit härterer Sitzfläche, entlastende ASTE (SL), Nahtgebiet trocken halten, dosierte Atemreize.'],
    ['Was kennzeichnet die Misgav-Ladach-Sectio?', 'Querer Schnitt an der Schamhaargrenze, Bauchschichten stumpf gedehnt statt geschnitten, Uterusquerschnitt im unteren Segment – kürzere OP, weniger Naht.'],
    ['Wie erfolgt der Transfer nach Sectio?', 'Drehen en bloc, Aufstehen über die Seitlage mit hochgestelltem Kopfteil, Narbe mit der Hand schützen, in der Ausatmung.'],
    ['Wie fördert man die Uterusrückbildung nach Sectio?', 'Im abgelegten Stand (Oberkörper auf dem Bett in Beckenhöhe, Kissen unter dem Unterbauch) oder in Seitlage mit Kissen – nicht in Bauchlage.'],
    ['Wie baut man nach Sectio Bauchmuskelspannung auf?', 'Über distale Spannungseinleitung, z. B. Stemmführung nach Brunkow (Fersen und Handflächen gegen imaginären Widerstand stemmen).'],
    ['Warum kann der Beckenboden nach Sectio früh trainiert werden?', 'Weil keine vaginalen Geburtsverletzungen vorliegen.'],
    ['Was ist die Stemmführung nach Brunkow?', 'Ein Bahnungssystem: Durch Stemmen von Fersen und Händen gegen imaginären Widerstand entsteht Ko-Kontraktion, die sich als Ganzkörperspannung in den Rumpf fortsetzt.'],
    ['Behandlung bei Symphysenreizung?', 'Symphysengurt/Tuchkompression, schmerzfreie Spannung schräger Bauchmuskeln und Adduktoren, symmetrische Bewegungen, Beine beim Drehen geschlossen.'],
    ['Was wird beim gynäkologischen Befund palpiert?', 'Haut/Bindegewebe, Rektusdiastase, Druckschmerz an ISG/Symphyse/Steißbein, Sensibilität, Puls, Fundusstand des Uterus.'],
    ['Was erfragt man in der Anamnese nach einer Geburt?', 'Geburtsmodus, Gebärstellung, Eingriffe, Beckenbodenverletzungen, Kind, Stillen, Nachwehen, Lochialfluss, Miktion/Defäkation, Stimmung.']
  ],
  quiz: [
    { q: 'Welche Struktur ist beim Dammriss Grad III betroffen?', o: ['nur die Haut', 'nur die Vagina', 'die Symphyse', 'M. sphincter ani externus'], a: 3 },
    { q: 'Welche Bewegung ist bei Dammriss III/IV kontraindiziert?', o: ['Hüftabduktion', 'Fußkreisen', 'Kontaktatmung in SL', 'Gehen'], a: 0 },
    { q: 'Wie wird nach Sectio die Uterusrückbildung gefördert?', o: ['therapeutische Bauchlage', 'abgelegter Stand', 'Sit-ups', 'Kopftieflage'], a: 1 },
    { q: 'Welches Konzept eignet sich für die distale Spannungseinleitung nach Sectio?', o: ['Feldenkrais-Uhr', 'Lymphdrainage', 'Stemmführung nach Brunkow', 'Autogene Drainage'], a: 2 },
    { q: 'Wie lange dauert die Heilung einer Episiotomie etwa?', o: ['3 Tage', '2 Wochen', '6 Monate', '6 Wochen'], a: 3 }
  ],
  oral: [
    { q: 'Stellen Sie zwei Ziele des normalen Wochenbetts gegenüber, die nach Sectio modifiziert werden müssen, und begründen Sie!', a: `- Uterusrückbildung: statt BL abgelegter Stand/SL mit Kissen → kein Druck auf die Naht
- Bauchmuskelspannung: statt direkt über distale Stemmführung (Brunkow) → Bauchdecke operativ gedehnt, Schmerz
- zusätzlich: Transfer en bloc mit Narbenschutz; Beckenboden früh möglich; verstärkte Thromboseprophylaxe` },
    { q: 'Erläutern Sie die Behandlung bei Dammriss und Episiotomie!', a: `- Dammriss I/II normale Wochenbett-PT; III/IV: keine Hüft-ABD, vorsichtige Bauchatmung/-spannung, Defäkationsschulung
- Episiotomie: Kühlung, Sitzring im Wechsel, SL, trocken halten, dosierte Atemreize, sanfte BB-Wahrnehmung` }
  ],
  sources: 'Unterricht PT-Gynäkologie „Wochenbett – Komplikationen“ und Befundvorlage Gynäkologie (M. Herberger, MBFS).'
});

PHYSIO.topic({
  id: 'ma-gyn-mamma-ca',
  subject: 'methodische-anwendungen', lpe: 5, section: 'Onkologie',
  title: 'Mammakarzinom: Befund nach Mastektomie mit Lymphknotendissektion, Sicherheit, Lymphödem, Physiotherapie',
  focus: 'SOL-Fall Frau M. (46 J., 8. postoperativer Tag nach Mastektomie mit axillärer Lymphknotendissektion): Anamnese, Red Flags und Vorsichtsmaßnahmen, Hypothesen (Schulter, Lymphe, Fatigue, Bewegungsangst, Sensibilität), Untersuchungsmethoden, Ausgangswerte, Behandlungsprinzipien.',
  body: `
## Grundlagen
- Tumorerkrankung: Zellen verlieren die Kontrolle über Wachstum, Teilung und Zelltod; Diagnostik über Bildgebung, **Biopsie** (Histologie), **Staging** (TNM: Tumor, Nodus, Metastasen) und **Grading**
- Therapie: OP (brusterhaltend oder **Mastektomie**, Sentinel- bzw. **axilläre Lymphknotendissektion**), **Bestrahlung**, Chemo-, Hormon-, Antikörpertherapie
- Bedeutung für die PT: Bewegungseinschränkung der Schulter (Narbe, Schmerz, Schonhaltung, **Axillary Web Syndrome**/Strangbildung), **Lymphödemrisiko**, Sensibilitätsstörung (N. intercostobrachialis), **Fatigue**, Körperbild, Angst, Polyneuropathie nach Chemo

## Anamnese (Beispielfragen)
Hauptproblem und Anliegen · OP-Verfahren und ärztliche Vorgaben (Bewegungsgrenzen, geplante Bestrahlung, Wiederaufbau?) · Schmerz (Ruhe, Bewegung, Nacht) · Allgemeinzustand, Fatigue, Belastbarkeit · Lymphödemzeichen („Fühlt sich der Arm dicker/schwerer an? Sitzt Schmuck enger?“) · Alltag, Beruf, Hobbys, Unterstützung zu Hause · Körperbild, Angst, Bewegungsvermeidung · Wissen/Informationsbedarf

## Sicherheit: Warnzeichen und Vorsichtsmaßnahmen
- **Warnzeichen**: Rötung, Überwärmung, Schwellung, Fieber (**Infektion/Erysipel**), plötzliche Armschwellung (Lymphödem, **Thrombose**), starke neue Schmerzen, Atemnot, ausgeprägte Erschöpfung/Kreislaufreaktion
- **Vorsicht/Kontraindikationen**: im Bestrahlungsgebiet **keine Wärme, keine Kälte, keine Massage/Hyperämie**; Haut schonen; keine einschnürende Kleidung/Schmuck, keine Blutdruckmessung/Injektion am betroffenen Arm; Verletzungen (Gartenarbeit, Sonnenbrand, Insektenstiche) vermeiden; schweres Heben anfangs vermeiden (Vorgabe beachten, z. B. 5–10 kg); Infektionsschutz bei geschwächtem Immunsystem
- **Abbruch-/Anpassungskriterien** im Befund: Borg > 13, Kreislaufreaktion → Belastungstest weglassen; Schmerzzunahme > 2 NRS-Punkte → nur aktiv und schmerzfrei prüfen

## Hypothesen und Untersuchung
| Hypothese | Untersuchung |
|---|---|
| **Schulter/Thorax**: Bewegungseinschränkung durch Schmerz, Narbe, Spannung, Schonhaltung | aktiv/passiv nach Neutral-Null (Flexion, Abduktion, Außenrotation) + NRS, **Hand-behind-Neck/-Back**, Narbeninspektion/-palpation, Thoraxexkursion, Atembefund |
| **Lymphsystem**: Ödemrisiko durch entfernte Lymphknoten | Inspektion, Palpation (Dellen, Hautfalte), **Umfangsmessung** an festen Punkten (Handgelenk, 10 cm unter/15 cm über dem Epicondylus); **> 2 cm Seitendifferenz** auffällig |
| **Belastbarkeit/Fatigue** | Vitalparameter vor/nach, **3-min-Gehtest** mit Borg, Fatigue-Skala |
| **Verhalten/Bewegungsangst**: Arm wird im Alltag geschont | Beobachtung von Transfer und Anziehen, Fragebogen |
| **Sensibilität**: Reizung des N. intercostobrachialis (Axilla, Innenseite Oberarm) | Berührung, spitz/stumpf im Seitenvergleich, Areal einzeichnen |

**Ausgangswerte** (für Verlaufskontrolle): Schulter-ROM in Grad + NRS, Armumfänge, NRS in Ruhe/Bewegung/Nacht, Gehstrecke + Borg + Vitalwerte, Hand-behind-Neck/-Back, Sensibilitätsareal

## Behandlungsprinzipien
- Edukation (was sie selbst tun kann, Hautpflege, Verhaltensregeln), Angst nehmen
- frühe, schmerzadaptierte **aktive Schulterbewegung** im erlaubten Bereich (anfangs oft bis 90°, nach Drainagenentfernung steigern), Skapulamobilität, Haltungsschulung (gegen Schonhaltung/Protraktion)
- **Muskelpumpe** (Faustschluss), Hochlagern, Atemtherapie (Lymphabfluss über den Ductus thoracicus)
- Narbenbehandlung nach Wundheilung (nicht im Bestrahlungsfeld während der Bestrahlung)
- **Manuelle Lymphdrainage** und Kompression bei Lymphödem (Komplexe physikalische Entstauungstherapie)
- Ausdauer- und Krafttraining dosiert (wirksam gegen **Fatigue**), Eigenübungsprogramm, Rehasport/Selbsthilfegruppe
`,
  cards: [
    ['Welche Folgen hat eine axilläre Lymphknotendissektion für die PT?', 'Lymphödemrisiko, Bewegungseinschränkung der Schulter, Sensibilitätsstörung (N. intercostobrachialis), Strangbildung in der Axilla.'],
    ['Welcher Nerv wird bei axillärer Dissektion oft gereizt?', 'Der N. intercostobrachialis – Taubheit/Brennen in Axilla und Oberarminnenseite.'],
    ['Was ist im Bestrahlungsgebiet zu vermeiden?', 'Wärme, Kälte, Massage/hyperämisierende Maßnahmen, Reibung.'],
    ['Nenne Verhaltensregeln zur Lymphödemprophylaxe.', 'Keine einschnürende Kleidung/Schmuck, keine RR-Messung oder Injektion am betroffenen Arm, Verletzungen/Sonnenbrand vermeiden, Hochlagern, Muskelpumpe, schweres Heben anfangs vermeiden.'],
    ['Warnzeichen nach Brustkrebs-OP?', 'Rötung, Überwärmung, Fieber (Infektion/Erysipel), plötzliche Schwellung (Lymphödem/Thrombose), starke neue Schmerzen, Atemnot, starke Erschöpfung.'],
    ['Wie misst man ein beginnendes Lymphödem?', 'Umfangsmessung an festen Punkten (z. B. Handgelenk, 10 cm unter und 15 cm über dem Epicondylus) im Seitenvergleich; > 2 cm gilt als auffällig.'],
    ['Welche Tests prüfen die Schulterfunktion nach Mastektomie?', 'ROM nach Neutral-Null (Flexion, Abduktion, Außenrotation) mit NRS, Hand-behind-Neck und Hand-behind-Back im Seitenvergleich.'],
    ['Wie prüft man die Belastbarkeit bei Fatigue?', 'Vitalwerte vorher/nachher, 3- oder 6-min-Gehtest mit Borg-Skala, Fatigue-Skala.'],
    ['Wann wird der Belastungstest im Befund ausgelassen?', 'Bei Erschöpfung, Borg > 13 oder auffälliger Kreislaufreaktion.'],
    ['Was hilft nachweislich gegen krebsbedingte Fatigue?', 'Dosiertes Ausdauer- und Krafttraining.'],
    ['Was ist die Therapie bei manifestem Lymphödem?', 'Komplexe physikalische Entstauungstherapie: manuelle Lymphdrainage, Kompression, Bewegungstherapie, Hautpflege.']
  ],
  quiz: [
    { q: 'Welche Maßnahme ist im Bestrahlungsfeld kontraindiziert?', o: ['Wärmeanwendung', 'aktive Bewegung', 'Atemtherapie', 'Edukation'], a: 0 },
    { q: 'Ab welcher Seitendifferenz im Armumfang ist ein Lymphödem verdächtig?', o: ['0,5 cm', '> 2 cm', '> 10 cm', 'nie'], a: 1 },
    { q: 'Welcher Nerv verursacht Taubheit an der Oberarminnenseite nach Axilladissektion?', o: ['N. medianus', 'N. intercostobrachialis', 'N. radialis', 'N. axillaris'], a: 1 },
    { q: 'Was ist am betroffenen Arm nach Lymphknotenentfernung zu vermeiden?', o: ['Faustschluss', 'Hochlagern', 'Blutdruckmessung', 'aktive Bewegung'], a: 2 },
    { q: 'Was wirkt gegen Fatigue?', o: ['strikte Schonung', 'Bettruhe', 'Wärme im Bestrahlungsfeld', 'dosiertes Ausdauer-/Krafttraining'], a: 3 }
  ],
  oral: [
    { q: 'Planen Sie den Befund für Frau M. (46 J., 8. Tag nach Mastektomie rechts mit axillärer Lymphknotendissektion, Bestrahlung geplant)!', a: `- Anamnese: Anliegen, OP/Vorgaben, Schmerz, Fatigue, Lymphödemzeichen, Alltag, Körperbild/Angst
- Sicherheit: Infektion, Lymphödem/Thrombose, Kreislauf; keine Wärme/Kälte/Massage im Bestrahlungsfeld, kein RR am Arm
- Hypothesen: Schulter (Narbe/Schmerz), Lymphe, Fatigue, Bewegungsangst, Sensibilität (N. intercostobrachialis)
- Untersuchung: Vitalwerte, Narbe, ROM + HbN/HbB, Atmung, Umfänge, Sensibilität, 3-min-Gehtest mit Borg, NRS
- Ausgangswerte: ROM, Umfänge, NRS, Gehstrecke/Borg, HbN/HbB, Sensibilitätsareal` },
    { q: 'Welche Bedeutung haben Mamma-Ca, Mastektomie und axilläre Lymphknotendissektion für die Physiotherapie?', a: `- psychisch: Angst, Körperbild, Bewegungsvermeidung → Edukation, Vertrauen
- Schulter: Narbe, Schmerz, Schonhaltung → frühe aktive Bewegung, Haltung
- Lymphe: Ödemrisiko → Prophylaxe, Umfang messen, MLD/Kompression bei Bedarf
- Sensibilität, Fatigue, Polyneuropathie → Schutz, dosiertes Training
- Vorsicht im Bestrahlungsfeld` }
  ],
  sources: 'SOL „Physiotherapeutische Befunderhebung in der gynäkologischen Onkologie“ (S. Döring, MBFS) inkl. Gruppenausarbeitung; Unterricht PT-Gynäkologie „Mamma-Karzinom“.'
});
