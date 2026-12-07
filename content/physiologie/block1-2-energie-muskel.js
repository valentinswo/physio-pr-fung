/* Physiologie I – Energie- und Wärmehaushalt, Muskelphysiologie
   Grundlage: Unterrichtsfolien Physiologie (MBFS) und eigene Mitschriften; Inhalte paraphrasiert. */

PHYSIO.topic({
  id: 'phys-energie',
  subject: 'physiologie', lpe: 1, section: 'Energiehaushalt',
  title: 'Energiehaushalt: Nährstoffe, Brennwerte, Grund- und Leistungsumsatz',
  focus: 'Nährstoffverteilung nach DGE, physikalischer vs. physiologischer Brennwert, Grundumsatz mit Messbedingungen, Einflussfaktoren auf den Energieumsatz.',
  body: `
## Stoffwechsel – Grundbegriffe
- **Anabolismus** = Aufbaustoffwechsel: aus kleinen Bausteinen entstehen körpereigene Makromoleküle (Glykogen, Proteine, Fett) – **verbraucht Energie**
- **Katabolismus** = Abbaustoffwechsel: Nährstoffe werden zerlegt, dabei wird Energie frei (als ATP und Wärme)
- **ATP** ist die universelle „Energiewährung“ der Zelle

## Nährstoffe
| Nährstoff | Anteil an der Energiezufuhr (DGE) | Hauptaufgabe |
|---|---|---|
| Kohlenhydrate | 50–60 % | schnelle Energie, Glykogenspeicher |
| Fette (Lipide) | 25–30 % | Energiespeicher, Zellmembranen, fettlösliche Vitamine |
| Proteine | 10–15 % | Baustoff (Muskel, Enzyme, Hormone, Antikörper) |

- dazu **Vitamine** (fettlöslich: **E, D, K, A** · wasserlöslich: B-Gruppe, C), **Mineralstoffe** (Mengenelemente wie Ca, Mg, K, Na – über 50 mg/kg Körpergewicht; Spurenelemente wie Fe, Zn, I), Ballaststoffe und **Wasser**

## Energieeinheiten und Brennwerte
- **1 kcal = 4,18 kJ**
| Nährstoff | physiologischer Brennwert | physikalischer Brennwert |
|---|---|---|
| Lipide | ca. 38,9 kJ/g (9,3 kcal) | ca. 38,9 kJ/g |
| Kohlenhydrate | 17,2 kJ/g (4,1 kcal) | 17,6 kJ/g |
| Proteine | 17,2 kJ/g (4,1 kcal) | 23,2 kJ/g |

*Auf der Unterrichtsfolie steht für Lipide 30,0 / 30,8 kJ/g – Lehrbücher geben ca. 38–39 kJ/g (≈ 9,3 kcal) an; vermutlich ein Tippfehler auf der Folie, im Zweifel bei der Lehrkraft nachfragen.*

- **Warum ist der physiologische Brennwert der Proteine kleiner?** Im Körper werden Proteine nicht vollständig verbrannt – der Stickstoff verlässt den Körper als **Harnstoff**, der noch Energie enthält. Im Kalorimeter (physikalisch) wird dagegen alles verbrannt.

## Grundumsatz (GU)
- Energie, die der Körper in **völliger Ruhe** für die lebenswichtigen Funktionen (Herz, Atmung, Gehirn, Organe, Temperatur) braucht
- **Messbedingungen**: morgens, **12 h nüchtern**, liegend, entspannt, wach, in **thermoneutraler Umgebung (27–32 °C)**
- Faustformel: **Mann ≈ 100 kJ × kg Körpergewicht pro Tag**, **Frau ≈ 90 kJ × kg** (× 0,9)
- **Ruheumsatz (REE)** ist im Alltag ca. **5–10 % höher** als der GU, weil die strengen Bedingungen fehlen
- Einflussfaktoren: **Alter** (sinkt mit dem Alter), **Geschlecht** (Frauen weniger Muskelmasse), **Körpergröße/-oberfläche**, **Muskelmasse**, **Hormone** (Schilddrüse ↑, Adrenalin ↑), Fieber (pro °C deutlich mehr), Schwangerschaft, Klima, Ernährungszustand (Hungern senkt den GU)

## Leistungsumsatz (LU) und Gesamtumsatz
- **Gesamtenergieumsatz = GU + LU**
- **LU** = Mehrverbrauch durch körperliche Arbeit, Verdauung (**spezifisch-dynamische Wirkung**, bei Proteinen am größten), Wärmeregulation, geistige Arbeit; bei leichter Tätigkeit macht er etwa **20–40 %** des Gesamtumsatzes aus, bei Schwerarbeit/Sport deutlich mehr
- **Energiebilanz**: Zufuhr > Verbrauch → Gewichtszunahme; Zufuhr < Verbrauch → Abnahme
- **BMI** = Körpergewicht (kg) : Körpergröße² (m²); Normalgewicht ca. 18,5–24,9 kg/m²
`,
  cards: [
    ['Was versteht man unter Anabolismus und Katabolismus?', 'Anabolismus = Aufbaustoffwechsel (verbraucht Energie, baut Makromoleküle auf). Katabolismus = Abbaustoffwechsel (setzt Energie als ATP und Wärme frei).'],
    ['Wie sollte die Energiezufuhr laut DGE auf die Nährstoffe verteilt sein?', 'Kohlenhydrate 50–60 %, Fette 25–30 %, Proteine 10–15 %.'],
    ['Welche Vitamine sind fettlöslich?', 'E, D, K, A („EDEKA“). Wasserlöslich sind die B-Vitamine und Vitamin C.'],
    ['Umrechnung kcal ↔ kJ?', '1 kcal = 4,18 kJ.'],
    ['Physiologischer Brennwert von Fett, Kohlenhydraten und Proteinen?', 'Fett ca. 38,9 kJ/g (9,3 kcal), Kohlenhydrate 17,2 kJ/g (4,1 kcal), Proteine 17,2 kJ/g (4,1 kcal).'],
    ['Warum ist der physiologische Brennwert der Proteine kleiner als der physikalische?', 'Weil Proteine im Körper nicht vollständig verbrannt werden: Der Stickstoff wird als energiehaltiger Harnstoff ausgeschieden.'],
    ['Definition Grundumsatz?', 'Energiemenge, die der Körper in völliger Ruhe zur Aufrechterhaltung der lebenswichtigen Funktionen pro Tag benötigt.'],
    ['Unter welchen Bedingungen wird der Grundumsatz gemessen?', 'Morgens, 12 h nüchtern, liegend, entspannt und wach, bei thermoneutraler Umgebungstemperatur (27–32 °C).'],
    ['Faustformel Grundumsatz?', 'Mann ca. 100 kJ pro kg Körpergewicht und Tag; Frau ca. 90 kJ/kg (× 0,9).'],
    ['Wie verhält sich der Ruheumsatz zum Grundumsatz?', 'Der Ruheumsatz (REE) liegt ca. 5–10 % über dem Grundumsatz, weil die strengen Messbedingungen fehlen.'],
    ['Nenne Faktoren, die den Grundumsatz beeinflussen.', 'Alter, Geschlecht, Körpergröße/-oberfläche, Muskelmasse, Hormone (Schilddrüse, Adrenalin), Fieber, Schwangerschaft, Klima, Ernährungszustand.'],
    ['Woraus setzt sich der Gesamtenergieumsatz zusammen?', 'Grundumsatz + Leistungsumsatz.'],
    ['Was zählt zum Leistungsumsatz?', 'Muskelarbeit, Verdauung (spezifisch-dynamische Wirkung), Wärmeregulation, geistige Arbeit, Wachstum.'],
    ['Was ist die spezifisch-dynamische Wirkung?', 'Der Energiemehrverbrauch durch Verdauung und Verarbeitung der Nahrung – bei Proteinen am größten.'],
    ['Wie berechnet man den BMI?', 'Körpergewicht in kg geteilt durch Körpergröße in m zum Quadrat; Normalgewicht ca. 18,5–24,9.']
  ],
  quiz: [
    { q: 'Welcher Anteil der Energiezufuhr sollte laut DGE aus Kohlenhydraten stammen?', o: ['50–60 %', '10–15 %', '25–30 %', '70–80 %'], a: 0 },
    { q: 'Welcher Nährstoff hat den höchsten physiologischen Brennwert?', o: ['Fett', 'Kohlenhydrate', 'Proteine', 'Alle gleich'], a: 0, e: 'Fett liefert ca. 38,9 kJ/g, Kohlenhydrate und Proteine je 17,2 kJ/g.' },
    { q: 'Welche Bedingung gehört NICHT zur Messung des Grundumsatzes?', o: ['12 h nüchtern', 'direkt nach dem Frühstück', 'liegend und entspannt', 'Umgebung 27–32 °C'], a: 1 },
    { q: 'Der Grundumsatz eines 70 kg schweren Mannes beträgt etwa …', o: ['700 kJ/Tag', '70 000 kJ/Tag', '7000 kJ/Tag', '1700 kJ/Tag'], a: 2, e: '100 kJ × 70 kg = 7000 kJ (≈ 1675 kcal).' },
    { q: 'Warum ist der physiologische Brennwert von Protein niedriger als der physikalische?', o: ['Protein wird im Darm kaum aufgenommen', 'Protein wird nur anaerob abgebaut', 'Protein wird vollständig zu Glukose', 'Stickstoff wird als energiehaltiger Harnstoff ausgeschieden'], a: 3 },
    { q: 'Was erhöht den Grundumsatz?', o: ['Schilddrüsenüberfunktion', 'Hungerzustand', 'höheres Alter', 'geringe Muskelmasse'], a: 0 },
    { q: 'Welches Vitamin ist wasserlöslich?', o: ['Vitamin D', 'Vitamin C', 'Vitamin K', 'Vitamin E'], a: 1 }
  ],
  oral: [
    { q: 'Definieren Sie den Grundumsatz, nennen Sie die Messbedingungen und die Einflussfaktoren!', a: `- Energiebedarf in völliger Ruhe für die Lebensfunktionen
- Messung: morgens, 12 h nüchtern, liegend, entspannt, wach, 27–32 °C
- Faustformel Mann 100 kJ/kg/d, Frau ca. 90 kJ/kg/d; Ruheumsatz 5–10 % höher
- Einflüsse: Alter, Geschlecht, Größe/Oberfläche, Muskelmasse, Hormone (T3/T4, Adrenalin), Fieber, Schwangerschaft, Klima, Ernährungszustand` },
    { q: 'Erklären Sie den Unterschied zwischen physikalischem und physiologischem Brennwert!', a: `- physikalisch: vollständige Verbrennung im Kalorimeter
- physiologisch: tatsächlich im Körper nutzbare Energie
- bei Fett und KH fast gleich; bei Protein deutlich kleiner (17,2 statt 23,2 kJ/g), weil Harnstoff noch Energie enthält` }
  ],
  sources: 'Unterricht Physiologie I „Energie- und Wärmehaushalt“ (MBFS, 08/2025); DGE-Referenzwerte.'
});

PHYSIO.topic({
  id: 'phys-energiebereitstellung',
  subject: 'physiologie', lpe: 1, section: 'Energiehaushalt',
  title: 'Energiebereitstellung im Muskel: anaerob-alaktazid, anaerob-laktazid, aerob',
  focus: 'Orientierungsfrage: „Erläutern Sie die Energiebereitstellungsprozesse für die Muskeltätigkeit!“ – zeitliche Abfolge, Substrate und ATP-Ausbeute.',
  body: `
## Grundprinzip
Der Muskel kann nur **ATP** direkt nutzen. Der ATP-Vorrat ist winzig, deshalb muss ATP ständig nachgebildet werden. Die Systeme laufen **überlappend**, je nach Dauer und Intensität dominiert eines.

| Weg | Substrat | Dauer (dominierend) | Ausbeute / Merkmal |
|---|---|---|---|
| ATP-Vorrat | ATP | ca. **2–3 s** | sofort verfügbar |
| **anaerob-alaktazid** | **Kreatinphosphat** (KrP) | ca. **20–30 s** (max. Kraft/Sprint) | KrP + ADP → Kreatin + ATP, kein Laktat |
| **anaerob-laktazid** | Glukose/Glykogen (Glykolyse ohne O₂) | bis ca. **1 min** (bis ca. 2 min) | **2 ATP** pro Glukose, **Laktat** entsteht → Übersäuerung, Ermüdung |
| **aerob – Glukose** | Glukose/Glykogen + O₂ | ab ca. 1–2 min | ca. **36 ATP** pro Glukose (Glykolyse, Citratzyklus, Atmungskette) |
| **aerob – Fett** | Fettsäuren (**Beta-Oxidation**) + O₂ | Dauerleistung | z. B. Palmitinsäure ca. **106 ATP**; deckt bei langer Belastung ca. **60 %** der Energie, aber langsam |

## Merke
- **je höher die Intensität, desto mehr anaerob**; je länger die Dauer, desto mehr aerob und mehr Fett
- **Laktat** ist kein „Abfall“: es wird in Herz und Leber weiterverwertet (Glukoneogenese)
- Endprodukte der aeroben Verbrennung: **CO₂ und H₂O**
`,
  cards: [
    ['Wie lange reicht der ATP-Vorrat im Muskel?', 'Ca. 2–3 Sekunden.'],
    ['Was ist die anaerob-alaktazide Energiebereitstellung?', 'ATP-Resynthese aus Kreatinphosphat (KrP + ADP → Kreatin + ATP), ohne O₂ und ohne Laktat; reicht ca. 20–30 s.'],
    ['Was kennzeichnet die anaerob-laktazide Energiebereitstellung?', 'Glykolyse ohne O₂: 2 ATP pro Glukose, es entsteht Laktat; dominiert bis ca. 1 Minute.'],
    ['Wie viel ATP liefert die aerobe Verbrennung eines Glukosemoleküls?', 'Ca. 36 ATP.'],
    ['Was ist die Beta-Oxidation?', 'Der aerobe Abbau von Fettsäuren (in den Mitochondrien) – sehr ergiebig (Palmitinsäure ca. 106 ATP), aber langsam.'],
    ['Welchen Anteil hat die Fettverbrennung an der Energie bei Dauerleistung?', 'Ca. 60 %.'],
    ['Welche Endprodukte entstehen bei der aeroben Verbrennung?', 'CO₂ und H₂O.'],
    ['Welcher Energieweg dominiert bei einem 100-m-Sprint?', 'Anaerob-alaktazid (Kreatinphosphat), ergänzt durch die anaerobe Glykolyse.'],
    ['Welcher Energieweg dominiert bei einem 400-m-Lauf?', 'Anaerob-laktazid (anaerobe Glykolyse) – deshalb starke Laktatbildung.'],
    ['Was passiert mit dem Laktat?', 'Es wird in Herz, Leber und anderen Muskeln weiterverwertet, z. B. zur Glukoneogenese in der Leber.']
  ],
  quiz: [
    { q: 'Welches Substrat nutzt die anaerob-alaktazide Energiebereitstellung?', o: ['Glykogen', 'Fettsäuren', 'Kreatinphosphat', 'Laktat'], a: 2 },
    { q: 'Wie viel ATP liefert die anaerobe Glykolyse pro Glukose?', o: ['36', '106', '12', '2'], a: 3 },
    { q: 'Wie lange reicht das Kreatinphosphat bei maximaler Belastung ungefähr?', o: ['20–30 s', '2–3 s', '2–3 min', '20–30 min'], a: 0 },
    { q: 'Welche Aussage zur Fettverbrennung stimmt?', o: ['Sie läuft ohne Sauerstoff ab', 'Sie ist sehr ergiebig, aber langsam', 'Sie ist die schnellste ATP-Quelle', 'Sie erzeugt Laktat'], a: 1 },
    { q: 'Wodurch entsteht Laktat?', o: ['Beta-Oxidation', 'Spaltung von Kreatinphosphat', 'Glykolyse ohne ausreichend Sauerstoff', 'Citratzyklus'], a: 2 }
  ],
  oral: [
    { q: 'Erläutern Sie die Energiebereitstellungsprozesse für die Muskeltätigkeit!', a: `- ATP-Vorrat: 2–3 s
- anaerob-alaktazid: Kreatinphosphat, 20–30 s, kein Laktat (Sprint, Maximalkraft)
- anaerob-laktazid: Glykolyse ohne O₂, bis ca. 1 min, 2 ATP/Glukose, Laktat → Übersäuerung
- aerob: Glukose (36 ATP) und Fettsäuren (Beta-Oxidation, Palmitinsäure 106 ATP; ca. 60 % bei Dauerleistung), Endprodukte CO₂ + H₂O
- Systeme überlappen; Intensität ↑ → anaerob, Dauer ↑ → aerob/Fett` }
  ],
  sources: 'Unterricht Physiologie I „Energie- und Wärmehaushalt“ / „Muskelphysiologie Teil 1“ (MBFS).'
});

PHYSIO.topic({
  id: 'phys-waerme',
  subject: 'physiologie', lpe: 1, section: 'Wärmehaushalt',
  title: 'Wärmehaushalt: Regelkreis, Fieber, Wärmebildung und Wärmeabgabe',
  focus: 'SOL-Aufgaben: Temperaturregulation als Regelkreis grafisch darstellen und damit Fieber erklären; Wärmeabgabewege therapeutischen Anwendungen (Wickel, Guss) zuordnen; Besonderheiten beim Säugling.',
  body: `
## Körperkern und Körperschale
- **Kern** (Schädel-, Brust-, Bauchhöhle): ca. **37 °C**, eng geregelt (± 0,3 °C; Tagesrhythmus, Hormone, Schwangerschaft, Infekte)
- **Schale** (Haut, Unterhaut, Extremitäten): ca. **32–34 °C**, schwankt stark
- **Kälte → Schale vergrößert sich** (Kern zieht sich zurück) · **Wärme → Schale verkleinert sich**
- **thermoneutrale Zone** (keine aktive Regulation nötig, unbekleidet): **27–32 °C**, beim **Säugling 32–34 °C**

## Temperaturregulation als Regelkreis
| Begriff | Bedeutung bei der Temperatur |
|---|---|
| **Soll-Wert** (Führungsgröße) | Kerntemperatur ca. 37 °C |
| **Ist-Wert** | tatsächlich gemessene Temperatur |
| **Messfühler** | **Thermozeptoren** in Haut (außen) und Körperkern (innen) |
| **Regler** | **Hypothalamus** – vergleicht Soll und Ist |
| **Störgrößen** | Sport, Arbeit, Außentemperatur, Kleidung |
| **Stellgrößen** | nervale Aktivierungssignale |
| **Stellglieder** | Muskelzittern, Gänsehaut, Schweißdrüsen, Hautdurchblutung, braunes Fettgewebe (Säugling) |

Beispiel: Ist-Wert 38 °C nach Sport → Thermozeptoren melden → Hypothalamus → Schweißdrüsen und Hautgefäße → Abkühlung bis zum Soll-Wert.

## Fieber = Sollwertverstellung
- **exogene Pyrogene** (Viren, Bakterien-Endotoxine) → Makrophagen setzen **endogene Pyrogene** (Zytokine) frei → im Hypothalamus **Prostaglandinsynthese** (PGE₂, über cAMP) → **Soll-Wert wird nach oben verstellt**
- der Körper empfindet seine normale Temperatur jetzt als „zu kalt“ → **Fieberanstieg** mit Kältezittern, Vasokonstriktion, Frieren
- Sinn: Erreger werden gehemmt, das Immunsystem arbeitet effektiver
- Fieberabfall (Soll-Wert wieder normal): Schwitzen, Vasodilatation
- Fiebersenker (z. B. ASS, Ibuprofen) **hemmen die Prostaglandinsynthese**
- Abgrenzung: Bei **Hyperthermie** (Hitzschlag) bleibt der Soll-Wert normal, die Wärmeabgabe reicht nicht aus

## Wärmebildung
- jeder Stoffwechselvorgang setzt Wärme frei
- **in Ruhe**: ca. **50 % innere Organe**, **20 % Muskulatur**, **15–20 % Gehirn**
- **bei Belastung** kann die Skelettmuskulatur ihre Wärmeproduktion um das **50- bis 100-Fache** steigern
- Säugling: **zitterfreie Wärmebildung im braunen Fettgewebe**

## Wärmetransport im Körper
- **Konduktion** (Wärmeleitung) durch die Gewebsschichten zur Haut, abhängig vom Temperaturgefälle
- **Konvektion** über das **Blut** vom Kern zu Haut und Lunge
- **Gegenstromprinzip**: Arterien geben Wärme an die benachbarten, zurückfließenden tiefen Venen ab → Wärme bleibt im Kern (Schutz vor Auskühlung)

## Wärmeabgabe an die Umwelt (über Haut und Atemwege)
| Weg | Prinzip | Therapie-Beispiel |
|---|---|---|
| **Konduktion** | Kontakt mit einem **unbewegten** Medium; abhängig von Temperaturgefälle und Kontaktfläche | **Wickel**, Packung |
| **Konvektion** | das umgebende Medium **bewegt sich** am Körper vorbei | **Guss**, Wind, Bewegungsbad |
| **Radiation** (Strahlung) | ohne Kontakt, vom wärmeren zum kälteren Objekt | Rotlicht, Sonne |
| **Evaporation** (Verdunstung) | Schweiß und Atemluft; abhängig von der Wasserdampfdruckdifferenz | Schwitzen – bei **schwüler** Luft erschwert |

## Schutz vor Überhitzung
- Hautgefäße erweitern sich (**Sympathikushemmung**), arteriovenöse Anastomosen öffnen
- venöses Blut fließt über **oberflächliche** statt tiefe Venen zurück → Schale verkleinert sich
- **Schweißsekretion ↑** → Verdunstungskälte
- Verhalten: weniger Aktivität, Schatten, Kleidung ablegen

## Schutz vor Auskühlung
- **Kältezittern** (Säugling: zitterfreie Wärmebildung)
- **periphere Vasokonstriktion** (Sympathikus ↑) → Hautdurchblutung sinkt
- **Gegenstromprinzip** wird aktiviert, **Piloarrektion** (Gänsehaut)
- Verhalten: Kleidung, Bewegung, zusammenkauern

## Besonderheiten beim Säugling
große Körperoberfläche im Verhältnis zur Masse, dünne Fettschicht, kein effektives Kältezittern → **kühlt schnell aus**; höhere thermoneutrale Zone (32–34 °C) → in der Therapie auf warmen Raum, Unterlage und kurze Entkleidungszeiten achten
`,
  cards: [
    ['Wie warm sind Körperkern und Körperschale?', 'Kern ca. 37 °C (eng geregelt), Schale ca. 32–34 °C (stark schwankend).'],
    ['Wie verändert sich die Körperschale bei Kälte bzw. Wärme?', 'Kälte: Schale vergrößert sich. Wärme: Schale verkleinert sich.'],
    ['Thermoneutrale Zone beim Erwachsenen und beim Säugling?', 'Erwachsener 27–32 °C, Säugling 32–34 °C.'],
    ['Wer ist der Regler im Temperatur-Regelkreis?', 'Der Hypothalamus.'],
    ['Wer sind die Messfühler im Temperatur-Regelkreis?', 'Thermozeptoren in der Haut und im Körperkern.'],
    ['Nenne Stellglieder der Temperaturregulation.', 'Muskelzittern, Gänsehaut, Schweißdrüsen, Hautdurchblutung, braunes Fettgewebe (Säugling).'],
    ['Nenne Störgrößen der Temperaturregulation.', 'Sport, körperliche Arbeit, Außentemperatur, Kleidung.'],
    ['Wie entsteht Fieber?', 'Pyrogene → Prostaglandinsynthese im Hypothalamus → der Soll-Wert wird nach oben verstellt; der Körper heizt auf den neuen Soll-Wert.'],
    ['Warum friert man im Fieberanstieg?', 'Weil der Soll-Wert höher liegt als der Ist-Wert – der Körper empfindet die normale Temperatur als zu kalt und aktiviert Wärmebildung und Vasokonstriktion.'],
    ['Unterschied Fieber und Hyperthermie?', 'Fieber: Soll-Wert verstellt. Hyperthermie: Soll-Wert normal, aber die Wärmeabgabe reicht nicht aus (z. B. Hitzschlag).'],
    ['Wie wirken fiebersenkende Mittel wie ASS?', 'Sie hemmen die Prostaglandinsynthese, dadurch sinkt der Soll-Wert.'],
    ['Woher stammt die Wärme in Ruhe?', 'Ca. 50 % innere Organe, 20 % Muskulatur, 15–20 % Gehirn.'],
    ['Um wie viel kann die Muskulatur ihre Wärmeproduktion bei Belastung steigern?', 'Um das 50- bis 100-Fache.'],
    ['Was ist das Gegenstromprinzip beim Wärmehaushalt?', 'Arterien geben Wärme an benachbarte tiefe Venen ab, die Wärme bleibt im Kern – Schutz vor Auskühlung.'],
    ['Welche vier Wege der Wärmeabgabe gibt es?', 'Konduktion, Konvektion, Radiation (Strahlung), Evaporation (Verdunstung).'],
    ['Welchem Wärmeabgabeweg ordnest du einen Wickel zu?', 'Konduktion – Kontakt mit einem unbewegten Medium.'],
    ['Welchem Wärmeabgabeweg ordnest du einen Guss zu?', 'Konvektion – das Medium (Wasser) bewegt sich am Körper vorbei.'],
    ['Warum ist die Wärmeabgabe bei schwülem Wetter erschwert?', 'Weil die Verdunstung von der Wasserdampfdruckdifferenz zwischen Haut und Umgebung abhängt – bei hoher Luftfeuchte verdunstet kaum Schweiß.'],
    ['Wie schützt sich der Körper vor Überhitzung?', 'Vasodilatation der Haut, Öffnung der AV-Anastomosen, Rückfluss über oberflächliche Venen, Schwitzen; Verhalten: Aktivität ↓, Schatten, Kleidung ab.'],
    ['Wie schützt sich der Körper vor Auskühlung?', 'Kältezittern, periphere Vasokonstriktion, Gegenstromprinzip, Gänsehaut; Verhalten: Kleidung, Bewegung.'],
    ['Wie bildet der Säugling Wärme ohne Zittern?', 'Zitterfreie Wärmebildung im braunen Fettgewebe.'],
    ['Warum kühlen Säuglinge schnell aus?', 'Große Oberfläche im Verhältnis zur Masse, dünne Fettschicht, kein effektives Kältezittern.']
  ],
  quiz: [
    { q: 'Welche Struktur ist der Regler der Körpertemperatur?', o: ['Medulla oblongata', 'Hypophyse', 'Schilddrüse', 'Hypothalamus'], a: 3 },
    { q: 'Ein kalter Wickel kühlt vor allem über …', o: ['Konduktion', 'Konvektion', 'Radiation', 'Evaporation'], a: 0 },
    { q: 'Ein Kneipp-Guss wirkt vor allem über …', o: ['Konduktion', 'Konvektion', 'Radiation', 'Evaporation'], a: 1 },
    { q: 'Was passiert beim Fieber?', o: ['Der Ist-Wert steigt bei normalem Soll-Wert', 'Die Thermozeptoren fallen aus', 'Der Soll-Wert wird nach oben verstellt', 'Die Schweißdrüsen versagen'], a: 2 },
    { q: 'Welche Reaktion schützt vor Auskühlung?', o: ['Vasodilatation der Hautgefäße', 'Schweißsekretion', 'Öffnung der AV-Anastomosen', 'periphere Vasokonstriktion'], a: 3 },
    { q: 'Thermoneutrale Zone des Säuglings?', o: ['32–34 °C', '20–24 °C', '27–32 °C', '36–38 °C'], a: 0 },
    { q: 'Welcher Wärmeabgabeweg funktioniert auch noch, wenn die Umgebung wärmer ist als die Haut?', o: ['Konduktion', 'Evaporation', 'Konvektion', 'Radiation'], a: 1, e: 'Nur die Verdunstung kann dann noch Wärme abführen – vorausgesetzt, die Luft ist nicht zu feucht.' },
    { q: 'Woher stammt in Ruhe der größte Teil der Körperwärme?', o: ['Skelettmuskulatur', 'Gehirn', 'innere Organe', 'Haut'], a: 2 }
  ],
  oral: [
    { q: 'Stellen Sie die Temperaturregulation als Regelkreis dar und erklären Sie damit die Entstehung von Fieber!', a: `- Soll-Wert ca. 37 °C, Ist-Wert über Thermozeptoren (Haut, Kern), Regler Hypothalamus, Störgrößen (Sport, Außentemperatur, Kleidung), Stellglieder (Zittern, Gänsehaut, Schweiß, Hautdurchblutung, braunes Fett)
- Fieber: exogene Pyrogene → Makrophagen → endogene Pyrogene → Prostaglandine im Hypothalamus → Soll-Wert ↑
- Anstieg: Frieren, Zittern, Vasokonstriktion · Abfall: Schwitzen, Vasodilatation
- Sinn: Abwehr wird effektiver; Fiebersenker hemmen die Prostaglandinsynthese` },
    { q: 'Erläutern Sie die Mechanismen der Wärmeabgabe und ordnen Sie physiotherapeutische Anwendungen zu!', a: `- Konduktion (unbewegtes Medium, Kontaktfläche, Temperaturgefälle) → Wickel, Packung
- Konvektion (bewegtes Medium) → Guss, Bewegungsbad, Wind
- Radiation (kontaktlos, warm → kalt) → Rotlicht
- Evaporation (Schweiß, Atemluft; abhängig vom Wasserdampfdruck) → bei Schwüle erschwert` },
    { q: 'Welche Besonderheiten sollten im Umgang mit einem Säugling beachtet werden?', a: `- große Oberfläche im Verhältnis zur Masse, wenig Fett, kein effektives Zittern → kühlt schnell aus
- zitterfreie Wärmebildung im braunen Fettgewebe
- thermoneutrale Zone 32–34 °C → warmer Raum, warme Unterlage, kurz entkleiden` }
  ],
  sources: 'Unterricht Physiologie I „Wärmehaushalt – Regelkreissystem / Thermodynamik“ (MBFS, 08/2025) inkl. SOL I und II.'
});

PHYSIO.topic({
  id: 'phys-muskel-kontraktion',
  subject: 'physiologie', lpe: 2, section: 'Skelettmuskulatur',
  title: 'Skelettmuskel: Sarkomer, neuromuskuläre Übertragung, Querbrückenzyklus, Fasertypen',
  focus: 'Orientierungsfragen: neuromuskuläre (elektromechanische) Ankopplung, Phasen des Querbrückenzyklus, Einteilung und Eigenschaften der Skelettmuskelfasern.',
  body: `
## Aufbau
Muskel → Muskelfaserbündel → **Muskelfaser** (vielkernige Riesenzelle) → **Myofibrillen** → **Sarkomere** (zwischen zwei **Z-Scheiben**)
- **Aktin** (dünne Filamente, an der Z-Scheibe verankert) mit **Tropomyosin** und **Troponin**
- **Myosin** (dicke Filamente) mit beweglichen **Köpfchen** (Hals-Schaft- und Hebelarm-Kopf-Region)
- **Titin** hält das Myosin zentriert und sorgt für passive Spannung
- In Ruhe verdeckt **Tropomyosin** die Bindungsstellen am Aktin

## Neuromuskuläre und elektromechanische Ankopplung
1. Aktionspotenzial im **α-Motoneuron** erreicht die **motorische Endplatte**
2. Freisetzung von **Acetylcholin** in den synaptischen Spalt → Na⁺-Einstrom → **Endplattenpotenzial** → Muskel-AP
3. Das AP läuft über die Muskelmembran und in die **T-Tubuli** in die Tiefe
4. Spannungssensor **DHP-Rezeptor** in der T-Tubulus-Membran öffnet mechanisch den **Ryanodin-Rezeptor** des **sarkoplasmatischen Retikulums**
5. **Ca²⁺** strömt ins Zytosol (Konzentration steigt ca. **um das 100-Fache**)
6. Ca²⁺ bindet an **Troponin** → Tropomyosin verschiebt sich → Bindungsstellen am Aktin frei
7. Ende: Ca²⁺-Pumpen (ATP-abhängig) pumpen Ca²⁺ zurück ins SR → Erschlaffung

## Querbrückenzyklus (Gleitfilamenttheorie)
1. **Vorspannung**: ATP wird am Myosinkopf gespalten (ADP + P bleiben gebunden), der Kopf richtet sich von **45° auf 90°** auf
2. **Anheftung**: Bei ausreichend Ca²⁺ bindet der Kopf an das Aktin (Querbrücke)
3. **Kraftschlag**: Abgabe von Phosphat und ADP → Kopf kippt von **90° über 50° auf 45°** → Aktin wird Richtung Sarkomermitte gezogen
4. **Lösung**: Neues **ATP** bindet → Querbrücke löst sich (ATP = „**Weichmacher**“)
- Der Zyklus läuft ca. **10–100-mal pro Sekunde** ab; ein neuer Zyklus braucht wieder ATP **und** genug Ca²⁺
- **ohne ATP** bleibt die Bindung bestehen → **Rigor mortis** (Totenstarre)
- Filamente verkürzen sich nicht – sie **gleiten** aneinander vorbei

## Fasertypen der Skelettmuskulatur
| Eigenschaft | Typ I – rot, „Haltemuskulatur“ | Typ II – weiß, „Bewegungsmuskulatur“ |
|---|---|---|
| Zuckung | langsam (ca. 100 ms) | schnell (ca. 30 ms) |
| Leistung | Dauerleistung | schnelle, kurze, kraftvolle Kontraktion |
| Ermüdung | langsam | schnell |
| Myoglobin | viel | wenig |
| Stoffwechsel | oxidativ (aerob) | überwiegend glykolytisch (anaerob) |
| Kapillarisierung | sehr gut | deutlich geringer |
| Tendenz bei Fehlbelastung | **Verkürzung** | **Atrophie** |
| Beispiele | M. soleus, M. trapezius (descendens) | M. gastrocnemius, M. biceps brachii |

- Typ-I-Fasern gehören zu **kleinen motorischen Einheiten**, die zuerst rekrutiert werden; Typ II zu großen ME *(Standardlehrbuch – auf der Folie ist die Zeile vertauscht; im Zweifel bei der Lehrkraft nachfragen)*

## Exkurs Muskelkrampf (Krampus)
- plötzliche, unwillkürliche, schmerzhafte Kontraktion einzelner Muskeln durch Übererregbarkeit des Motoneurons
- Ursachen: **Magnesiummangel**, Stoffwechselerkrankungen (Diabetes mellitus), Durchblutungsmangel, Medikamente
- **Magnesium** wirkt als natürlicher **Ca²⁺-Kanal-Blocker** und dämpft die Ca²⁺-Freisetzung
`,
  cards: [
    ['Was ist ein Sarkomer?', 'Die kleinste kontraktile Einheit der Myofibrille, begrenzt von zwei Z-Scheiben.'],
    ['Welche Proteine liegen am Aktinfilament?', 'Tropomyosin (verdeckt in Ruhe die Bindungsstellen) und Troponin (bindet Ca²⁺).'],
    ['Welcher Transmitter wirkt an der motorischen Endplatte?', 'Acetylcholin.'],
    ['Welche Aufgabe haben die T-Tubuli?', 'Sie leiten das Aktionspotenzial von der Muskelmembran in die Tiefe der Faser zum sarkoplasmatischen Retikulum.'],
    ['Welche Rezeptoren koppeln Erregung und Ca²⁺-Freisetzung?', 'Der DHP-Rezeptor (Spannungssensor im T-Tubulus) öffnet den Ryanodin-Rezeptor des sarkoplasmatischen Retikulums.'],
    ['Um wie viel steigt die Ca²⁺-Konzentration bei der Muskelerregung?', 'Etwa um das 100-Fache.'],
    ['Was bewirkt Ca²⁺ am Troponin?', 'Tropomyosin verschiebt sich, die Myosin-Bindungsstellen am Aktin werden frei.'],
    ['Was passiert im Querbrückenzyklus bei der Vorspannung?', 'ATP wird am Myosinkopf gespalten, der Kopf richtet sich von 45° auf 90° auf.'],
    ['Was passiert beim Kraftschlag?', 'Nach Abgabe von Phosphat und ADP kippt der Myosinkopf von 90° auf 45° und zieht das Aktin zur Sarkomermitte.'],
    ['Warum wird ATP als „Weichmacher“ bezeichnet?', 'Weil erst die Bindung von neuem ATP die Querbrücke zwischen Myosin und Aktin löst.'],
    ['Wie entsteht der Rigor mortis?', 'Ohne ATP können sich die Myosinköpfe nicht vom Aktin lösen – die Querbrücken bleiben bestehen.'],
    ['Welche zwei Voraussetzungen braucht ein neuer Querbrückenzyklus?', 'Ausreichend ATP und eine ausreichend hohe Ca²⁺-Konzentration.'],
    ['Wie oft läuft ein Querbrückenzyklus pro Sekunde ab?', 'Ca. 10–100-mal.'],
    ['Wie erschlafft der Muskel wieder?', 'Ca²⁺ wird ATP-abhängig ins sarkoplasmatische Retikulum zurückgepumpt, Tropomyosin verdeckt die Bindungsstellen.'],
    ['Eigenschaften der Typ-I-Fasern?', 'Rot, langsam (ca. 100 ms), ausdauernd, viel Myoglobin, oxidativ, gut kapillarisiert, neigen zur Verkürzung.'],
    ['Eigenschaften der Typ-II-Fasern?', 'Weiß, schnell (ca. 30 ms), kraftvoll, schnell ermüdbar, wenig Myoglobin, glykolytisch, neigen zur Atrophie.'],
    ['Beispiele für Muskeln mit überwiegend Typ-I- bzw. Typ-II-Fasern?', 'Typ I: M. soleus, M. trapezius. Typ II: M. gastrocnemius, M. biceps brachii.'],
    ['Was ist ein Krampus?', 'Eine plötzliche, unwillkürliche, schmerzhafte Kontraktion einzelner Muskeln durch Übererregbarkeit des Motoneurons.'],
    ['Warum hilft Magnesium bei Muskelkrämpfen?', 'Mg wirkt als Ca²⁺-Kanal-Blocker und dämpft die Ca²⁺-Freisetzung in der Muskelzelle.']
  ],
  quiz: [
    { q: 'Welches Ion löst die Kontraktion am Troponin aus?', o: ['Na⁺', 'K⁺', 'Mg²⁺', 'Ca²⁺'], a: 3 },
    { q: 'Was löst die Querbrücke zwischen Myosin und Aktin?', o: ['Bindung von neuem ATP', 'Abgabe von ADP', 'Ca²⁺-Bindung', 'Acetylcholin'], a: 0 },
    { q: 'Wo wird Ca²⁺ in der Muskelfaser gespeichert?', o: ['in den Mitochondrien', 'im sarkoplasmatischen Retikulum', 'im Zellkern', 'in den T-Tubuli'], a: 1 },
    { q: 'Welcher Muskel besteht überwiegend aus Typ-I-Fasern?', o: ['M. gastrocnemius', 'M. biceps brachii', 'M. soleus', 'M. triceps brachii'], a: 2 },
    { q: 'Typ-II-Fasern neigen bei Fehlbelastung eher zu …', o: ['Verkürzung', 'Hypertrophie', 'Kontraktur', 'Atrophie'], a: 3 },
    { q: 'Was beschreibt der Kraftschlag?', o: ['Kopf kippt von 90° auf 45°', 'Kopf richtet sich von 45° auf 90° auf', 'ATP wird gebunden', 'Ca²⁺ wird zurückgepumpt'], a: 0 },
    { q: 'Welcher Rezeptor im sarkoplasmatischen Retikulum setzt Ca²⁺ frei?', o: ['DHP-Rezeptor', 'Ryanodin-Rezeptor', 'nikotinischer ACh-Rezeptor', 'β1-Rezeptor'], a: 1 },
    { q: 'Was ist die Ursache der Totenstarre?', o: ['Ca²⁺-Mangel', 'Acetylcholin-Überschuss', 'ATP-Mangel', 'Laktatbildung'], a: 2 }
  ],
  oral: [
    { q: 'Beschreiben Sie die neuromuskuläre Ankopplung!', a: `- AP im α-Motoneuron → motorische Endplatte → Acetylcholin → Endplattenpotenzial → Muskel-AP
- AP über T-Tubuli → DHP-Rezeptor öffnet Ryanodin-Rezeptor → Ca²⁺ aus dem SR (×100)
- Ca²⁺ an Troponin → Tropomyosin gibt Aktin frei → Querbrückenzyklus
- Ende: Ca²⁺-Rückpumpen (ATP) → Erschlaffung` },
    { q: 'Erklären Sie die Phasen des Querbrückenzyklus!', a: `1. Vorspannung: ATP-Spaltung, Kopf 45° → 90°
2. Anheftung an Aktin (Ca²⁺ nötig)
3. Kraftschlag: P und ADP ab, Kopf 90° → 45°, Aktin gleitet zur Mitte
4. Lösung durch neues ATP („Weichmacher“); ohne ATP → Rigor mortis
- 10–100 Zyklen/s, Filamente gleiten, sie verkürzen sich nicht` },
    { q: 'Gehen Sie genauer auf die Einteilung und Eigenschaften der Skelettmuskelfasern ein!', a: `- Typ I (rot, Halte-): langsam, ausdauernd, viel Myoglobin, aerob, gut kapillarisiert, kleine ME, neigt zur Verkürzung – z. B. Soleus, Trapezius
- Typ II (weiß, Bewegungs-): schnell, kraftvoll, schnell ermüdbar, glykolytisch, weniger Kapillaren, große ME, neigt zur Atrophie – z. B. Gastrocnemius, Biceps
- PT-Bezug: tonische Muskeln dehnen, phasische kräftigen` }
  ],
  sources: 'Unterricht Physiologie I „Muskelphysiologie Teil 1“ (MBFS); Brandes/Schmidt/Lang, Physiologie des Menschen.'
});

PHYSIO.topic({
  id: 'phys-muskel-mechanik',
  subject: 'physiologie', lpe: 2, section: 'Skelettmuskulatur',
  title: 'Muskelmechanik: Kontraktionsformen, Kraft-Länge, Kraft-Geschwindigkeit, Kraftabstufung',
  focus: 'Orientierungsfragen: Grund- und Mischformen der Kontraktion mit Alltagsbeispielen, Kraft-Längen-Beziehung, Kraft-Geschwindigkeits-Beziehung, Kraftabstufung (Frequenz und Rekrutierung).',
  body: `
## Kontraktionsformen
**Grundformen** (in vivo fast nie rein):
- **isotonisch**: Spannung bleibt gleich, Länge ändert sich – **konzentrisch** (verkürzend, z. B. Glas zum Mund führen) oder **exzentrisch** (bremsend verlängernd, z. B. Treppe hinabgehen, Hinsetzen)
- **isometrisch**: Länge bleibt gleich, Spannung steigt (z. B. Tasche halten, Haltearbeit)

**Mischformen**:
- **auxotonisch**: Länge **und** Spannung ändern sich gleichzeitig (die häufigste Form im Alltag, z. B. Expander ziehen, Gehen)
- **Unterstützungszuckung**: erst **isometrisch** bis die Last „gehoben“ ist, dann **isotonisch** (z. B. Koffer vom Boden anheben)
- **Anschlagszuckung**: erst **isotonisch**, dann **isometrisch** gegen einen Anschlag (z. B. Kauen – Zähne schlagen aufeinander; Faust schließen)

## Arbeitsdiagramm
- **Arbeit = Kraft × Weg** → ein Muskel verrichtet nur Arbeit, wenn er sich unter Last verkürzt
- **keine (äußere) Arbeit** bei rein isometrischer Kontraktion (kein Weg) und bei Verkürzung ohne Last (keine Kraft)
- die meiste Arbeit wird bei **mittlerer Last und mittlerer Verkürzung** verrichtet
- **passive Kraft**: Ruhedehnungskurve (elastische Strukturen, Titin, Bindegewebe) – steigt mit zunehmender Dehnung
- **aktive Kraft**: durch die Querbrücken; Gesamtkraft = aktiv + passiv

## Kraft-Längen-Beziehung
- maximale aktive Kraft bei **mittlerer Sarkomerlänge** – dann überlappen Aktin und Myosin optimal (die meisten Querbrücken)
- **stark gedehnt**: zu wenig Überlappung → wenig aktive Kraft (aber hohe passive Spannung)
- **stark verkürzt**: Filamente überlappen sich gegenseitig/stoßen an die Z-Scheiben → Kraft sinkt (**aktive Insuffizienz**)
- die meisten Muskeln können sich nur auf **50–70 %** ihrer Ausgangslänge verkürzen

## Kraft-Geschwindigkeits-Beziehung
- **je größer die Last, desto langsamer die Verkürzung**; ohne Last maximale Geschwindigkeit
- Last **<** maximale Kraft → **konzentrisch** (Bewegung)
- Last **=** maximale Kraft → **isometrisch**
- Last **>** maximale Kraft → **exzentrisch** (Muskel wird gedehnt) – exzentrisch ist **mehr Kraft** möglich als konzentrisch
- Verkürzungsgeschwindigkeit hängt ab von der **ATPase-Aktivität** (je schneller ATP gespalten wird, desto schneller), der **Muskellänge** (mehr Sarkomere hintereinander → schneller) und der **Rekrutierung**

## Kraftabstufung
**Motorische Einheit (ME)** = ein α-Motoneuron mit allen Muskelfasern, die es innerviert
- äußere Augenmuskeln **5–10 Fasern pro ME** (sehr feine Abstufung) · Rumpfmuskeln **> 1000**
- **Alles-oder-Nichts-Gesetz**: wird die ME erregt, kontrahieren alle ihre Fasern vollständig

**1. Frequenzierung (AP-Frequenz)**
| Reizfrequenz | Ergebnis |
|---|---|
| ca. 5 Hz | Einzelzuckungen |
| 5–15 Hz | **Superposition** (Zuckungen überlagern sich) |
| 10–20 Hz | **unvollständiger Tetanus** |
| ab ca. 30 Hz | **vollständiger (glatter) Tetanus** |
- Grund: Das Muskel-AP dauert nur **3–5 ms**, die mechanische Zuckung aber **50–500 ms** → neue Erregungen treffen auf einen noch kontrahierten Muskel, Ca²⁺ bleibt hoch
- Kraft im glatten Tetanus ist **2- bis 8-mal** größer als bei der Einzelzuckung; Willkürbewegungen sind superponierte Zuckungen, bei maximaler Anstrengung glatter Tetanus

**2. Rekrutierung**
- schwache Anspannung: wenige ME aktiv (ca. 30 %); starke Anspannung: viele ME (ca. 60 %, Untrainierte schaffen willkürlich nicht alle)
- zuerst kleine (Typ I), dann große ME (Typ II) – bei hohem Krafteinsatz sind Typ I **und** II aktiv
- je kleiner die ME, desto feiner die Kraftdosierung
- **intramuskuläre Koordination** (Synchronisation der ME) → ökonomischere Arbeit – erste Trainingsanpassung beim Krafttraining
`,
  cards: [
    ['Was ist eine isotonische Kontraktion?', 'Die Spannung bleibt gleich, die Länge ändert sich – konzentrisch (verkürzend) oder exzentrisch (verlängernd).'],
    ['Was ist eine isometrische Kontraktion?', 'Die Länge bleibt gleich, die Spannung steigt (Haltearbeit).'],
    ['Was ist eine auxotonische Kontraktion?', 'Länge und Spannung ändern sich gleichzeitig – häufigste Form im Alltag.'],
    ['Was ist eine Unterstützungszuckung? Beispiel?', 'Erst isometrisch, dann isotonisch – z. B. einen Koffer vom Boden anheben.'],
    ['Was ist eine Anschlagszuckung? Beispiel?', 'Erst isotonisch, dann isometrisch gegen einen Anschlag – z. B. Kauen (Zähne schlagen aufeinander).'],
    ['Alltagsbeispiel exzentrische Kontraktion?', 'Treppe hinabgehen, Hinsetzen – der Muskel bremst unter Verlängerung.'],
    ['Wann verrichtet ein Muskel keine äußere Arbeit?', 'Bei rein isometrischer Kontraktion (kein Weg) und bei Verkürzung ohne Last (keine Kraft).'],
    ['Wann verrichtet ein Muskel die meiste Arbeit?', 'Bei mittlerer Last und mittlerer Verkürzung.'],
    ['Bei welcher Muskellänge ist die aktive Kraft maximal? Warum?', 'Bei mittlerer Sarkomerlänge, weil Aktin und Myosin dann optimal überlappen und die meisten Querbrücken möglich sind.'],
    ['Auf wie viel ihrer Ausgangslänge können sich die meisten Muskeln verkürzen?', 'Auf ca. 50–70 %.'],
    ['Wie hängen Last und Verkürzungsgeschwindigkeit zusammen?', 'Je größer die Last, desto langsamer die Verkürzung; ohne Last ist sie maximal.'],
    ['Wann kontrahiert ein Muskel exzentrisch?', 'Wenn die Last größer ist als die maximale aktive Kraft des Muskels.'],
    ['Wovon hängt die Verkürzungsgeschwindigkeit ab?', 'Von der ATPase-Aktivität, der Muskellänge (Zahl der Sarkomere in Reihe) und der Rekrutierung.'],
    ['Was ist eine motorische Einheit?', 'Ein α-Motoneuron mit allen Muskelfasern, die es innerviert.'],
    ['Wie viele Fasern hat eine motorische Einheit in Augen- bzw. Rumpfmuskeln?', 'Augenmuskeln ca. 5–10, Rumpfmuskeln über 1000.'],
    ['Was besagt das Alles-oder-Nichts-Gesetz für die motorische Einheit?', 'Wird die ME erregt, kontrahieren alle ihre Muskelfasern vollständig.'],
    ['Ab welcher Reizfrequenz entsteht ein glatter Tetanus?', 'Ab ca. 30 Hz.'],
    ['Was ist Superposition?', 'Überlagerung von Einzelzuckungen bei Reizfrequenzen von ca. 5–15 Hz – die Kraft summiert sich.'],
    ['Warum können sich Muskelzuckungen überlagern?', 'Das Muskel-AP dauert nur 3–5 ms, die Zuckung aber 50–500 ms – neue Erregungen treffen auf den noch kontrahierten Muskel.'],
    ['Wie viel stärker ist der glatte Tetanus als die Einzelzuckung?', 'Etwa 2- bis 8-mal.'],
    ['Welche zwei Mechanismen der Kraftabstufung gibt es?', 'Frequenzierung (AP-Frequenz) und Rekrutierung (Zahl der aktiven ME).'],
    ['In welcher Reihenfolge werden motorische Einheiten rekrutiert?', 'Erst kleine (Typ I), dann große (Typ II).'],
    ['Was ist intramuskuläre Koordination?', 'Die Synchronisation der Rekrutierung motorischer Einheiten innerhalb eines Muskels – macht die Arbeit ökonomischer.']
  ],
  quiz: [
    { q: 'Einen Koffer vom Boden anheben ist eine …', o: ['Anschlagszuckung', 'rein isometrische Kontraktion', 'rein exzentrische Kontraktion', 'Unterstützungszuckung'], a: 3 },
    { q: 'Kauen ist ein Beispiel für …', o: ['Anschlagszuckung', 'Unterstützungszuckung', 'auxotonische Kontraktion', 'Tetanus'], a: 0 },
    { q: 'Ab welcher Frequenz entsteht ein vollständiger Tetanus?', o: ['5 Hz', 'ca. 30 Hz', '10 Hz', '15 Hz'], a: 1 },
    { q: 'Wann kontrahiert ein Muskel exzentrisch?', o: ['Last kleiner als maximale Kraft', 'Last gleich maximaler Kraft', 'Last größer als maximale Kraft', 'ohne Last'], a: 2 },
    { q: 'Wo ist die aktive Kraft eines Muskels am größten?', o: ['maximal gedehnt', 'maximal verkürzt', 'überall gleich', 'mittlere Länge'], a: 3 },
    { q: 'Welcher Muskel hat die kleinsten motorischen Einheiten?', o: ['äußere Augenmuskeln', 'M. gluteus maximus', 'M. erector spinae', 'M. quadriceps'], a: 0 },
    { q: 'Was verbessert sich zuerst beim Krafttraining?', o: ['Muskelquerschnitt', 'intramuskuläre Koordination', 'Fasertyp-Umwandlung', 'Kapillarisierung'], a: 1 },
    { q: 'Bei welcher Kontraktionsform wird keine äußere Arbeit verrichtet?', o: ['konzentrisch', 'auxotonisch', 'isometrisch', 'Unterstützungszuckung'], a: 2 }
  ],
  oral: [
    { q: 'Erläutern Sie die Grund- und Mischformen der Muskelkontraktion und ordnen Sie Alltagsbeispiele zu!', a: `- isotonisch: konzentrisch (Glas zum Mund), exzentrisch (Treppe hinab)
- isometrisch: Tasche halten
- auxotonisch: Länge und Spannung ändern sich (Expander, Gehen)
- Unterstützungszuckung: isometrisch → isotonisch (Koffer anheben)
- Anschlagszuckung: isotonisch → isometrisch (Kauen, Faustschluss)
- reine Grundformen gibt es in vivo kaum` },
    { q: 'Erläutern Sie die Kraft-Längen-Beziehung des Skelettmuskels!', a: `- aktive Kraft maximal bei mittlerer Sarkomerlänge (optimale Überlappung, meiste Querbrücken)
- gedehnt: wenig Überlappung → aktive Kraft ↓, passive Spannung ↑ (Titin, BG)
- verkürzt: Filamente behindern sich → aktive Insuffizienz
- Verkürzung meist nur auf 50–70 % der Ausgangslänge
- PT: Kräftigung in mittlerer Gelenkstellung am effektivsten` },
    { q: 'Erläutern Sie den Zusammenhang zwischen Kraftentwicklung und Verkürzungsgeschwindigkeit!', a: `- je größer die Last, desto langsamer die Verkürzung
- Last < Fmax → konzentrisch · Last = Fmax → isometrisch · Last > Fmax → exzentrisch (höchste Kraft)
- Geschwindigkeit abhängig von ATPase-Aktivität, Muskellänge, Rekrutierung` },
    { q: 'Stellen Sie die Vorgänge der Kraftabstufung der Skelettmuskulatur vor!', a: `- motorische Einheit, Alles-oder-Nichts-Gesetz; Augenmuskel 5–10, Rumpf > 1000 Fasern
- Frequenzierung: 5 Hz Einzelzuckung, 5–15 Hz Superposition, 10–20 Hz unvollständiger, ab ca. 30 Hz glatter Tetanus (AP 3–5 ms vs. Zuckung 50–500 ms; Kraft ×2–8)
- Rekrutierung: erst kleine Typ-I-, dann große Typ-II-ME; kleine ME = feine Dosierung
- Synchronisation = intramuskuläre Koordination` }
  ],
  sources: 'Unterricht Physiologie I „Muskelphysiologie Teil 2 – Skelettmuskelmechanik“ (MBFS); Schmidt & Lang 2007; Klinke/Pape/Silbernagl 2005.'
});

PHYSIO.topic({
  id: 'phys-glatte-muskulatur',
  subject: 'physiologie', lpe: 2, section: 'Glatte Muskulatur',
  title: 'Glatte Muskulatur: Aufbau, phasisch/tonisch, Single-/Multi-Unit, Vergleich zur Skelettmuskulatur',
  focus: 'Orientierungsfragen: tonisch-glatte vs. phasisch-glatte Muskulatur mit Vorkommen, Single-Unit- vs. Multi-Unit-Typ mit Beispielen, funktionelle Unterschiede Skelett- vs. glatte Muskulatur.',
  body: `
## Aufbau
- kleine **spindelförmige Einzelzellen** mit **einem zentralen Kern**
- Aktin und Myosin **unregelmäßig** angeordnet (keine Querstreifung)
- Anheftung über **„dense bodies“/„dense bands“** statt Z-Scheiben
- geflechtartige Vernetzung → **stärkere Verkürzung** möglich als beim Skelettmuskel
- **kein Troponin** – Ca²⁺ bindet stattdessen an **Calmodulin** (aktiviert die Myosin-Leichtketten-Kinase)

## Phasisch vs. tonisch
| | phasisch-glatt | tonisch-glatt |
|---|---|---|
| Kontraktion | etwas schneller, rhythmisch, nicht dauerhaft | langsam, aber ausdauernd |
| Tonus | steigt und fällt rasch | sehr fein regulierbar |
| Vorkommen | **Peristaltik** im Magen-Darm-Trakt, **Ureteren**, **Harnblase** | **Sphinkteren** im Magen-Darm- und Urogenitaltrakt, **Blutgefäßwände** |

## Single-Unit vs. Multi-Unit
| | Single-Unit-Typ | Multi-Unit-Typ |
|---|---|---|
| Kopplung | Zellen über **Gap Junctions** elektrisch verbunden – kontrahieren als Einheit | Zellen einzeln innerviert |
| Aktivierung | **Spontanaktivität** durch Schrittmacherzellen → **myogener Tonus** | kaum Spontanaktivität, Steuerung durch das **VNS** → **neurogener Tonus** |
| Dehnung | **Dehnung steigert den Tonus** | Dehnung steigert den Tonus nicht |
| Abstufung | – | Kraft sehr fein abstufbar |
| Beispiele | **Uterus** (Wehen), Darm, Gallen- und Harnblase, große Blutgefäße | **Atemwege**, **M. arrector pili**, **innere Augenmuskeln** |

## Aktivierung
Glatte Muskulatur „zuckt“ nicht, sie wird über ihren **Tonus** definiert, gesteuert durch:
- **Nerven** (VNS): Acetylcholin, Noradrenalin; im Darm das enterische Nervensystem
- **spontan**: Schrittmacherpotenziale
- **mechanisch**: Dehnung
- **Hormone**: Adrenalin, Oxytocin, Histamin
- **metabolisch**: CO₂, O₂, pH (z. B. Gefäßweitstellung bei CO₂ ↑)

## Skelett- vs. glatte Muskulatur
| | Skelettmuskulatur (SM) | glatte Muskulatur (GM) |
|---|---|---|
| Querbrückenzyklus | schnell | **100- bis 1000-mal langsamer**, dafür kaum ermüdbar |
| Energieverbrauch | hoch | **100- bis 500-mal geringer** |
| Kraft | bis ca. **40 N/cm²** | bis ca. **60 N/cm²** |
| Dehnbarkeit | begrenzt | Kontraktion auch nach Dehnung um das 4- bis 5-Fache möglich |
| Kraftsteigerung | über die **AP-Frequenz** | über die **Transmitterkonzentration** |
| Ca²⁺-Sensor | Troponin | Calmodulin |
| Steuerung | willkürlich (somatisch) | unwillkürlich (VNS, Hormone, myogen) |
`,
  cards: [
    ['Wie ist eine glatte Muskelzelle aufgebaut?', 'Spindelförmig, ein zentraler Kern, unregelmäßig angeordnete Aktin- und Myosinfilamente, dense bodies statt Z-Scheiben.'],
    ['Was ersetzt in der glatten Muskulatur die Z-Scheiben?', 'Dense bodies bzw. dense bands.'],
    ['Woran bindet Ca²⁺ in der glatten Muskulatur?', 'An Calmodulin (kein Troponin vorhanden).'],
    ['Eigenschaften und Vorkommen der phasisch-glatten Muskulatur?', 'Rhythmische, etwas schnellere Kontraktionen mit raschem Tonuswechsel – Peristaltik im Magen-Darm-Trakt, Ureteren, Harnblase.'],
    ['Eigenschaften und Vorkommen der tonisch-glatten Muskulatur?', 'Langsame, ausdauernde, fein regulierbare Kontraktion – Sphinkteren und Blutgefäßwände.'],
    ['Was kennzeichnet den Single-Unit-Typ?', 'Kopplung über Gap Junctions, Spontanaktivität durch Schrittmacherzellen (myogener Tonus), Dehnung steigert den Tonus.'],
    ['Beispiele für den Single-Unit-Typ?', 'Uterus (Wehen), Darm, Gallen- und Harnblase, große Blutgefäße.'],
    ['Was kennzeichnet den Multi-Unit-Typ?', 'Kaum Spontanaktivität, Steuerung über das VNS (neurogener Tonus), sehr fein abstufbar, Dehnung steigert den Tonus nicht.'],
    ['Beispiele für den Multi-Unit-Typ?', 'Atemwege, M. arrector pili, innere Augenmuskeln.'],
    ['Wodurch wird die glatte Muskulatur aktiviert?', 'Nerven (ACh, Noradrenalin), Schrittmacherpotenziale, Dehnung, Hormone (Adrenalin, Oxytocin, Histamin), metabolische Faktoren (CO₂, O₂, pH).'],
    ['Wie viel langsamer ist der Querbrückenzyklus der glatten Muskulatur?', '100- bis 1000-mal langsamer – dafür kaum ermüdbar.'],
    ['Wie groß ist der Energieverbrauch der glatten Muskulatur im Vergleich?', '100- bis 500-mal geringer als bei der Skelettmuskulatur.'],
    ['Kraftentwicklung glatte vs. Skelettmuskulatur?', 'Glatte Muskulatur bis ca. 60 N/cm², Skelettmuskulatur bis ca. 40 N/cm².'],
    ['Wie wird die Kontraktion bei glatter bzw. Skelettmuskulatur gesteigert?', 'Glatt: über die Transmitterkonzentration. Skelett: über die AP-Frequenz.']
  ],
  quiz: [
    { q: 'Welches Protein bindet Ca²⁺ in der glatten Muskulatur?', o: ['Troponin', 'Tropomyosin', 'Titin', 'Calmodulin'], a: 3 },
    { q: 'Welches Organ gehört zum Single-Unit-Typ?', o: ['Uterus', 'M. arrector pili', 'innere Augenmuskeln', 'Bronchialmuskulatur'], a: 0 },
    { q: 'Wo findet man tonisch-glatte Muskulatur?', o: ['Ureter', 'Blutgefäßwand', 'Darmperistaltik', 'Harnblase'], a: 1 },
    { q: 'Wie verhält sich der Energieverbrauch der glatten Muskulatur?', o: ['10-mal höher', 'gleich', '100- bis 500-mal geringer', 'doppelt so hoch'], a: 2 },
    { q: 'Was verbindet Single-Unit-Zellen elektrisch?', o: ['Desmosomen', 'Tight Junctions', 'T-Tubuli', 'Gap Junctions'], a: 3 },
    { q: 'Welche Aussage gilt für den Multi-Unit-Typ?', o: ['Steuerung vor allem über das VNS', 'Dehnung steigert den Tonus', 'myogener Tonus durch Schrittmacher', 'Kopplung über Gap Junctions'], a: 0 }
  ],
  oral: [
    { q: 'Unterscheiden Sie tonisch-glatte und phasisch-glatte Muskulatur und ordnen Sie Beispiele zu!', a: `- phasisch: rhythmisch, rascher Tonuswechsel → Peristaltik MDT, Ureteren, Harnblase
- tonisch: langsam, ausdauernd, fein regulierbar → Sphinkteren, Blutgefäße` },
    { q: 'Charakterisieren Sie Single-Unit- und Multi-Unit-Typ und nennen Sie Beispiele!', a: `- Single-Unit: Gap Junctions, Schrittmacher, myogener Tonus, Dehnung → Tonus ↑ · Uterus, Darm, Blase, große Gefäße
- Multi-Unit: einzeln innerviert, VNS, neurogener Tonus, fein abstufbar, Dehnung ohne Tonusanstieg · Atemwege, M. arrector pili, innere Augenmuskeln` },
    { q: 'Verdeutlichen Sie die funktionellen Unterschiede zwischen Skelett- und glatter Muskulatur!', a: `- GM: Querbrückenzyklus 100–1000× langsamer, kaum ermüdbar, 100–500× weniger Energie, bis 60 N/cm² (SM 40)
- GM nach Dehnung um das 4–5-Fache noch kontraktionsfähig
- Kraftsteigerung GM über Transmitterkonzentration, SM über AP-Frequenz
- Calmodulin statt Troponin, dense bodies statt Z-Scheiben, unwillkürlich` }
  ],
  sources: 'Unterricht Physiologie I „Muskelphysiologie Teil 2 – Glatte Muskulatur“ (MBFS); Brandes et al., Physiologie des Menschen.'
});
