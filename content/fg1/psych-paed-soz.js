/* FG 1 – Psychologie / Pädagogik / Soziologie
 * Quellen: Skript Psychologie, Pädagogik, Soziologie (M. Herberger, R. Siemensmeyer), eigene Klausurnotizen FG 1 */

(PHYSIO.subjects.find(s => s.id === 'psych-paed-soz') || {}).lpe = [
  { nr: 1, title: 'Pädagogik: Lernen, Anleiten, Ziele, Motivation' },
  { nr: 2, title: 'Psychologie: Persönlichkeit, Wahrnehmung, Krankheitserleben' },
  { nr: 3, title: 'Soziologie: Gesundheit und Krankheit' }
];

PHYSIO.topic({
  id: 'pps-lernen',
  subject: 'psych-paed-soz', lpe: 1, section: 'Lernen und Anleiten',
  title: 'Lernen auf drei Ebenen, lernförderliche Bedingungen und Feedback',
  focus: 'Kognitiv – affektiv – psychomotorisch, Rahmenbedingungen für Lernen in der Therapie, Sandwich-Feedback, Burnout/Boreout/Coolout – Klausurschwerpunkt.',
  body: `
## Lernen auf 3 Ebenen
| Ebene | Leitfrage des Patienten | Inhalt |
|---|---|---|
| **kognitiv** | „**Warum** soll ich das tun?“ | Wissen, Tatsachen, Fakten, geistige Verarbeitung; Folgen, Vor- und Nachteile erklären |
| **affektiv** | „**Was habe ich davon?**“ | Gefühle, Einstellungen, Werte, **Motivation**, Identifikation mit dem Lernstoff, Interesse – bezieht das Innere des Patienten ein |
| **psychomotorisch** | „**Wie** soll ich das machen?“ | Erlernen motorischer Fähigkeiten, Ausführung von Bewegungen; Anweisungen, Anleitungen, Instruktionen |

> **Übungsanleitung (Hausaufgabe „Herabschauender Hund → Kobra“):** Gute Anleitungen sprechen alle drei Ebenen an – z. B. „Spüren Sie die Stabilität des Bodens“ (affektiv), „Diese Haltung stärkt die Muskulatur entlang der Wirbelsäule“ (kognitiv), „Hände direkt unter die Schultern“ (psychomotorisch).

## Lernförderliche Bedingungen
| Raum | Therapeut |
|---|---|
| **Ruhe**, Abgeschlossenheit | **persönlich**, zugewandt |
| neutraler/angenehmer **Duft**, **Wärme** | **Selbstsicherheit** |
| ausreichend **Licht** | **Expertise** |
| **ästhetisch**, geordnet, aufgeräumt, **hygienisch** | **Überzeugung** |
| | angemessener **zeitlicher Rahmen** |

## Feedback – Sandwich-Methode
:::flow Aufbau eines Feedbacks
Positiv beginnen :: Etwas Gelungenes benennen.
Sachliche Kritik :: Konstruktiv und sachbezogen – nicht persönlich angreifen, an die Wichtigkeit appellieren (z. B. wenn Hausaufgaben ausgelassen wurden).
Positiv enden :: Mit Ermutigung abschließen.
Verarbeitungszeit :: Dem Gegenüber Zeit lassen, das Feedback aufzunehmen.
:::

## Belastung im Beruf
| | Merkmale |
|---|---|
| **Burnout** | brennen für den Beruf, hoher Anspruch, prestigeträchtig → Erschöpfung |
| **Boreout** | gut gebildet, aber **dauerhaft unterfordert** |
| **Coolout** | sehr motiviert, baut als **Schutz** eine Fassade auf → **abgestumpfter** Umgang mit Patienten |
`,
  cards: [
    ['Die drei Lernebenen?', 'Kognitiv, affektiv, psychomotorisch'],
    ['Kognitive Lernebene – Leitfrage und Inhalt?', '„Warum soll ich das tun?“ – Wissen, Fakten, geistige Verarbeitung, Folgen erklären'],
    ['Affektive Lernebene – Leitfrage und Inhalt?', '„Was habe ich davon?“ – Gefühle, Einstellungen, Werte, Motivation, Identifikation mit dem Lernstoff'],
    ['Psychomotorische Lernebene – Leitfrage und Inhalt?', '„Wie soll ich das machen?“ – Erlernen und Ausführen von Bewegungen, Anleitungen, Instruktionen'],
    ['Lernförderliche Bedingungen des Raumes?', 'Ruhe, Abgeschlossenheit, angenehmer Duft, Wärme, ausreichend Licht, ästhetisch, aufgeräumt, hygienisch'],
    ['Lernförderliche Bedingungen beim Therapeuten?', 'Persönlich, selbstsicher, Expertise, Überzeugung, angemessener zeitlicher Rahmen'],
    ['Aufbau eines Sandwich-Feedbacks?', 'Positiv beginnen – sachliche, konstruktive Kritik – positiv enden – Zeit zur Verarbeitung lassen'],
    ['Burnout, Boreout, Coolout?', 'Burnout: Erschöpfung durch hohen Anspruch. Boreout: dauerhafte Unterforderung. Coolout: Schutzfassade, abgestumpfter Umgang mit Patienten']
  ],
  quiz: [
    { q: 'Die Frage „Was habe ich davon?“ gehört zu welcher Lernebene?', o: ['kognitiv', 'psychomotorisch', 'affektiv', 'sozial'], a: 2 },
    { q: '„Legen Sie die Hände direkt unter die Schultern.“ – welche Ebene?', o: ['psychomotorisch', 'affektiv', 'kognitiv', 'keine'], a: 0 },
    { q: 'Was gehört NICHT zu lernförderlichen Raumbedingungen?', o: ['Ruhe', 'ausreichend Licht', 'Wärme', 'ständiger Durchgangsverkehr'], a: 3 },
    { q: 'Womit endet ein Sandwich-Feedback?', o: ['mit Kritik', 'mit etwas Positivem', 'mit einer Strafe', 'ohne Abschluss'], a: 1 },
    { q: 'Was beschreibt den Coolout?', o: ['dauerhafte Unterforderung', 'Schutzfassade mit abgestumpftem Umgang', 'Erschöpfung durch Überforderung', 'Urlaubsreife'], a: 1 }
  ],
  oral: [
    { q: 'Wie leiten Sie einem Patienten eine Heimübung so an, dass er sie wirklich durchführt?', a: 'Alle **drei Lernebenen** ansprechen: **kognitiv** erklären, warum die Übung wichtig ist (Wirkung, Folgen); **affektiv** den persönlichen Nutzen und Gefühle einbeziehen (Ziel des Patienten, Erfolgserlebnis); **psychomotorisch** genau anleiten, vormachen, korrigieren. Dazu lernförderliche Bedingungen schaffen (ruhiger Raum, genug Zeit, sicheres Auftreten) und mit **Sandwich-Feedback** rückmelden.' }
  ],
  sources: 'Skript Psychologie/Pädagogik/Soziologie (Herberger); eigene Klausurnotizen FG 1.'
});

PHYSIO.topic({
  id: 'pps-ziele-motivation',
  subject: 'psych-paed-soz', lpe: 1, section: 'Behandlungsziele',
  title: 'Behandlungsziele (SMART), Motto-Ziele und Wenn-dann-Pläne',
  focus: 'Funktion von Zielen, SMART-Formel am Fallbeispiel, Zürcher Ressourcen Modell, Erfahrungsgedächtnis, Selbstregulation – Klausurschwerpunkt.',
  body: `
## Wozu Behandlungsziele?
**Transparenz** · zeigt, **was erreichbar** ist · Grundlage für den **Behandlungsplan** · **Effektivitätskontrolle** · **Präzision** · **Motivation** (gemeinsames Ziel von PT und Patient) · **Akzeptanz** · Grundlage für Verbesserung.

## SMART
| Buchstabe | Bedeutung | Beispiel |
|---|---|---|
| **S**pezifisch | Was? Wo? Wie? Warum? | Kräftigung des M. quadriceps femoris links |
| **M**essbar | Zahlen, NRS, Winkel, cm | Extension bis 0°, Umfang −2 cm |
| **A**ttraktiv | Nutzen für den Patienten (Alltag, Schmerz) | schmerzfreier Arbeitsalltag als Erzieherin |
| **R**ealistisch | erreichbar | – |
| **T**erminiert | bis wann | innerhalb von 15 Behandlungen |

**Fallbeispiel vordere Kreuzbandruptur (Erzieherin):** Statt „Reduktion der Schwellung“ (zu allgemein, negativ formuliert) besser positiv und messbar: „Förderung der Resorption, Umfang im Seitenvergleich innerhalb von 6 Behandlungen um 2 cm reduzieren“; statt „Verbesserung der Extension“ → „Extension in die Nullstellung innerhalb von …“.

## Motto-Ziele (Zürcher Ressourcen Modell, Storch & Krause)
- **Verstand** (bewusst, langsam ~900 ms, Sprache, „richtig/falsch“) vs. **emotionales Erfahrungsgedächtnis** (unbewusst, schnell ~200 ms, **somatische Marker**, „gut/schlecht für mich“).
- Vorsätze scheitern oft an **Planüberwucherung** und reiner **Selbstkontrolle** („Wurmwürgung“). Faustregel: **2/3 Selbstregulation, 1/3 Selbstkontrolle**.
- **Bilder** sind die Brücke zwischen Verstand und Unbewusstem → **Motto-Ziele** sind bildhafte **Haltungsziele** im Präsens (z. B. „Ich bin der wilde Adler und spiele in meinem Revier“).

**Kriterien für Motto-Ziele:**
1. **Annäherungsziel** (was ich will, nicht „ich darf nicht …“)
2. **100 % unter eigener Kontrolle**
3. starker **positiver somatischer Marker**

**Zielpyramide:** Motto-Ziel (Haltung) → Absicht (Ergebnis) → Verhaltensziel.

## Wenn-dann-Pläne
„**Wenn** X passiert, **dann** mache ich Y.“ – deutlich wirksamer als vage Vorsätze (Bus-Studie 63 % vs. 37 %; Brustselbstuntersuchung 64 % vs. 14 %). Beispiel: „Wenn ich die Nachrichten anschaue, dann mache ich meine Übungen.“
`,
  cards: [
    ['Wozu dienen Behandlungsziele?', 'Transparenz, Behandlungsplan, Effektivitätskontrolle, Präzision, Motivation, Akzeptanz'],
    ['Wofür steht SMART?', 'Spezifisch, Messbar, Attraktiv, Realistisch, Terminiert'],
    ['Wie formuliert man „Reduktion der Schwellung“ besser?', 'Positiv und messbar, z. B. „Förderung der Resorption, Umfangsreduktion um 2 cm innerhalb von 6 Behandlungen“'],
    ['Verstand vs. emotionales Erfahrungsgedächtnis?', 'Verstand: bewusst, langsam, Sprache, richtig/falsch. Erfahrungsgedächtnis: unbewusst, schnell, somatische Marker, gut/schlecht für mich'],
    ['Was sind Motto-Ziele?', 'Bildhafte Haltungsziele im Präsens (ZRM), die Verstand und Unbewusstes synchronisieren'],
    ['Kriterien für Motto-Ziele?', 'Annäherungsziel, 100 % unter eigener Kontrolle, starker positiver somatischer Marker'],
    ['Faustregel Selbstregulation/Selbstkontrolle?', '2/3 Selbstregulation, 1/3 Selbstkontrolle'],
    ['Was ist ein Wenn-dann-Plan?', 'Verknüpfung einer Situation mit einer Handlung: „Wenn X, dann mache ich Y“ – erhöht die Umsetzung deutlich']
  ],
  quiz: [
    { q: 'Wofür steht das „T“ in SMART?', o: ['Transparent', 'Typisch', 'Terminiert', 'Therapeutisch'], a: 2 },
    { q: 'Welches Ziel ist ein Annäherungsziel?', o: ['„Ich bin ruhig und gelassen.“', '„Ich darf nicht nervös sein.“', '„Ich will nicht mehr hinken.“', '„Keine Schmerzen mehr.“'], a: 0 },
    { q: 'Wie schnell arbeitet das emotionale Erfahrungsgedächtnis etwa?', o: ['900 ms', '5 s', '20 ms', '200 ms'], a: 3 },
    { q: 'Was ist ein Wenn-dann-Plan?', o: ['ein Trainingsplan mit Gewichten', '„Wenn ich nach Hause komme, dann gehe ich laufen“', 'ein Vermeidungsziel', 'eine Prüfungsordnung'], a: 1 }
  ],
  oral: [
    { q: 'Formulieren Sie für eine Patientin nach VKB-Ruptur ein SMART-Ziel.', a: 'Z. B.: „Verbesserung der Stabilität des linken Beines durch funktionelle Kräftigung des M. quadriceps femoris auf Kraftwert X (Seitenvergleich mind. 90 %) innerhalb von 15 Behandlungen, damit die Patientin ihren Arbeitsalltag als Erzieherin schmerzfrei bewältigt.“ – **spezifisch** (Muskel, Seite), **messbar** (Kraftwert), **attraktiv** (Beruf, Schmerzfreiheit), **realistisch**, **terminiert** (15 Behandlungen).' }
  ],
  sources: 'Skript Psychologie/Pädagogik/Soziologie (Herberger): Behandlungsziele, Motivation (Storch/Krause, ZRM).'
});

PHYSIO.topic({
  id: 'pps-persoenlichkeit',
  subject: 'psych-paed-soz', lpe: 2, section: 'Persönlichkeit',
  title: 'Persönlichkeit und Persönlichkeitsmodelle',
  focus: 'Definition, Temperamentenlehre nach Hippokrates, Eysenck (Extraversion/Introversion, Stabilität), Big Five, DISG, Inneres Team – Klausurschwerpunkt.',
  body: `
## Definition
Persönlichkeit ist die **einzigartige Struktur relativ stabiler Merkmale**, die durch **Anlage, Umwelt** und deren Wechselwirkung entsteht und sich weiter verändern kann. Sie ist **nicht direkt beobachtbar**, sondern wird aus dem Verhalten erschlossen: **Reiz (beobachtbar) → Persönlichkeit (nicht beobachtbar) → Reaktion (beobachtbar)** (Hobmair).

**Modellarten:** typologische · faktorenanalytische · Struktur- und Schichtenmodelle.

## Temperamentenlehre nach Hippokrates (um 460–370 v. Chr.)
Vier Körpersäfte; Gleichgewicht = **Eukrasie**, Ungleichgewicht = **Dyskrasie**.
| Saft | Temperament | Merkmal | Reaktion auf 15 min Wartezeit |
|---|---|---|---|
| **Blut** | **Sanguiniker** | heiter, aktiv | „Endlich geht's los!“, kommt ins Gespräch |
| **Gelbe Galle** | **Choleriker** | reizbar, erregt | schimpft, sucht Konflikt, verlässt evtl. die Praxis |
| **Schleim** | **Phlegmatiker** | teilnahmslos, schwerfällig | bleibt sitzen, liest, frisst es in sich hinein |
| **Schwarze Galle** | **Melancholiker** | traurig, grüblerisch | „Haben die mich vergessen? Bin ich so unwichtig?“ |
Kritik: wenige Merkmale, Komplexität menschlichen Verhaltens wird nicht abgebildet.

## Faktorenanalytisches Modell nach Eysenck
Eysenck führt viele Eigenschaften statistisch auf **zwei Dimensionen** zurück und verbindet sie mit den vier Temperamenten:
- **Extraversion** (nach außen orientiert: offen, gesellig, spontan, risikofreudig, optimistisch, schnell ungeduldig) ↔ **Introversion** (nach innen: ruhig, zurückhaltend, plant voraus, vorsichtig, zuverlässig, Gefühle unter Kontrolle)
- **emotional stabil** ↔ **instabil (Neurotizismus)**

| | introvertiert | extravertiert |
|---|---|---|
| **instabil** | Melancholiker | Choleriker |
| **stabil** | Phlegmatiker | Sanguiniker |

> **Anwendung:** Eine extravertierte und eine introvertierte Patientin in einem Zimmer → **Stress für beide**, die Introvertierte fühlt sich überrannt, die Extravertierte kommt mit der Zurückhaltung nicht klar; keine kann ihre Persönlichkeit ausleben – und die **psychische Verfassung beeinflusst den Behandlungserfolg maßgeblich**.

## Big Five (OCEAN)
| | Faktor | hohe Ausprägung |
|---|---|---|
| **O** | Offenheit für Erfahrungen | neugierig, fantasievoll, hinterfragt Normen |
| **C** | Gewissenhaftigkeit | verantwortungsvoll, genau, selbstkontrolliert |
| **E** | Extraversion | gesellig, aktiv |
| **A** | Verträglichkeit | hilfsbereit, kooperativ, harmoniebedürftig |
| **N** | Neurotizismus | leicht aus dem Gleichgewicht, viele Sorgen |

## DISG-Modell
**D**ominant · **I**nitiativ · **S**tetig · **G**ewissenhaft – vier Grundmuster menschlichen Verhaltens.

## Inneres Team (Friedemann Schulz von Thun)
Der Mensch hat **viele Persönlichkeitsanteile**, die wie ein Team innerlich miteinander verhandeln (z. B. innerer Antreiber, kühler Kopf, Selbstzweifler, Vorsichtiger, Bequemer). Wird der innere Konflikt zu stark, wirkt die Kommunikation nach außen widersprüchlich. Ziel: inneren Dialog bewusst machen, Anteile benennen, Lösung finden, mit der alle leben können → **klar und authentisch** auftreten.
`,
  cards: [
    ['Definition Persönlichkeit?', 'Einzigartige Struktur relativ stabiler Merkmale aus Anlage, Umwelt und Wechselwirkung – nur aus dem Verhalten erschließbar'],
    ['Die vier Temperamente nach Hippokrates mit Körpersaft?', 'Sanguiniker (Blut), Choleriker (gelbe Galle), Phlegmatiker (Schleim), Melancholiker (schwarze Galle)'],
    ['Eukrasie vs. Dyskrasie?', 'Gleichgewicht vs. Ungleichgewicht der Körpersäfte'],
    ['Merkmale der vier Temperamente?', 'Sanguiniker heiter/aktiv, Choleriker reizbar/erregt, Phlegmatiker teilnahmslos/schwerfällig, Melancholiker traurig/grüblerisch'],
    ['Zwei Dimensionen nach Eysenck?', 'Extraversion–Introversion und emotionale Stabilität–Instabilität (Neurotizismus)'],
    ['Einordnung der Temperamente bei Eysenck?', 'Instabil-introvertiert: Melancholiker; instabil-extravertiert: Choleriker; stabil-introvertiert: Phlegmatiker; stabil-extravertiert: Sanguiniker'],
    ['Extraversion vs. Introversion?', 'Extraversion: Orientierung nach außen, Offenheit, Neugier, Aktion. Introversion: nach innen, Verschlossenheit, Sicherheit, Ruhe'],
    ['Big Five?', 'Offenheit, Gewissenhaftigkeit, Extraversion, Verträglichkeit, Neurotizismus (OCEAN)'],
    ['DISG-Modell?', 'Dominant, initiativ, stetig, gewissenhaft'],
    ['Was ist das Innere Team?', 'Modell nach Schulz von Thun: viele Persönlichkeitsanteile im inneren Dialog; bewusst machen für klare, authentische Kommunikation']
  ],
  quiz: [
    { q: 'Welcher Körpersaft gehört zum Choleriker?', o: ['Blut', 'Schleim', 'gelbe Galle', 'schwarze Galle'], a: 2 },
    { q: 'Welches Temperament ist bei Eysenck stabil und introvertiert?', o: ['Phlegmatiker', 'Sanguiniker', 'Melancholiker', 'Choleriker'], a: 0 },
    { q: 'Was bedeutet das „N“ in den Big Five?', o: ['Normalität', 'Neugier', 'Nachgiebigkeit', 'Neurotizismus'], a: 3 },
    { q: 'Wer entwickelte das Modell des Inneren Teams?', o: ['Freud', 'Schulz von Thun', 'Eysenck', 'Hippokrates'], a: 1 },
    { q: 'Wie wird Persönlichkeit erfasst?', o: ['direkt beobachtet', 'aus dem Verhalten erschlossen', 'im Blutbild', 'gar nicht'], a: 1 }
  ],
  oral: [
    { q: 'Ein Patient wartet seit 15 Minuten. Wie reagieren die vier Temperamente typischerweise und was bedeutet das für Sie?', a: '**Sanguiniker:** freut sich, dass es losgeht, plaudert. **Choleriker:** schimpft, wird laut, verlässt evtl. die Praxis. **Phlegmatiker:** bleibt teilnahmslos sitzen. **Melancholiker:** fühlt sich vergessen und unwichtig. Für die Therapie: Persönlichkeit erkennen und Kommunikation anpassen – beim Choleriker sachlich entschuldigen, beim Melancholiker Wertschätzung zeigen. Die psychische Verfassung beeinflusst den Behandlungserfolg.' }
  ],
  sources: 'Skript Psychologie (Herberger): Persönlichkeitsmodelle; eigene Klausurnotizen FG 1.'
});

PHYSIO.topic({
  id: 'pps-freud',
  subject: 'psych-paed-soz', lpe: 2, section: 'Persönlichkeit',
  title: 'Instanzenmodell nach Sigmund Freud, Abwehrmechanismen, psychosexuelle Phasen',
  focus: 'Es, Ich, Über-Ich mit ihren Prinzipien, Eisbergmodell, Abwehrmechanismen und Entwicklungsphasen – Klausurschwerpunkt.',
  body: `
## Sigmund Freud (1856–1939) – Instanzenmodell
| Instanz | Entstehung | Prinzip | Merkmale |
|---|---|---|---|
| **Es** | elementarste Schicht, **ab dem 1. Lebenstag** | **Lustprinzip** | Triebe, Wünsche, Bedürfnisse (Libido); **sofortige, totale** Befriedigung; Unbehagen vermeiden; egal ob realistisch oder moralisch – „ohne Moral“ |
| **Ich** | entsteht unter dem Einfluss der **Außenwelt** (z. B. Anforderungen der Eltern) | **Realitätsprinzip** | **Vermittler** zwischen Es, Über-Ich und Außenwelt; **schiebt** Triebbefriedigung **auf** einen günstigen Zeitpunkt; Maximum an Lust mit möglichst wenig negativen Folgen – „erst die Arbeit, dann das Vergnügen“ |
| **Über-Ich** | durch **Erziehung** verinnerlicht (Eltern, Lehrer …) | **Moralitätsprinzip** | Gewissen, Werte und Normen, **Ideal-Ich** (strebt nach **Perfektion**); belohnt mit **Stolz/Anerkennung**, bestraft mit **Scham, Schuld, Gewissensbissen** |

- Die **Dynamik** zwischen den drei Instanzen bestimmt das charakteristische Verhalten.
- **Über-Ich dominiert** → überangepasst; **Es dominiert** → wird als unreif erlebt.
- Nicht zugelassene Wünsche werden **verdrängt** („unbewusst gemacht“).

> **Beispiel „Ich musste mich zum Lernen zwingen“:** Es will raus, Freunde treffen, schlafen. Ich: Lernen ist nötig, um zu bestehen – Vergnügen nach der Prüfung. Über-Ich: schlechtes Gewissen siegt, Aussicht auf Stolz und Anerkennung.

## Eisbergmodell
**Bewusstes** (Spitze, kleinster Teil) · **Vorbewusstes** · **Unbewusstes** (größter Teil, ≈ Es). Abwehr kostet psychische Energie; Durchbrüche z. B. als **„Freud'sche Fehlleistung“** (Versprecher).

## Abwehrmechanismen des Ich
| Mechanismus | Beispiel (Sozialarbeiter wünscht sich einen Sportwagen) |
|---|---|
| **Verdrängung** | Wunsch wird „unter die Wasseroberfläche“ gedrückt |
| **Rationalisierung** | „Ein sparsamer Mittelklassewagen ist vernünftiger.“ |
| **Projektion** | „Alle Sportwagenfahrer sind Snobs.“ – eigene Wünsche werden anderen zugeschrieben |
| **Identifizierung** | identifiziert sich mit den Umweltbewussten |
| **Verschiebung** | Gefühle richten sich auf ein Ersatzobjekt |
| **Sublimierung** | gesellschaftlich missachteter Trieb wird in angesehene Leistung umgewandelt („Veredlung“) |

## Psychosexuelle Entwicklung
| Phase | Alter | Lustgewinn / Thema |
|---|---|---|
| **oral** | 0–1,5 J. | Saugen, Nahrungsaufnahme, Hautkontakt, Geborgenheit |
| **anal** | 1,5–3 J. | Kontrolle der Ausscheidung – wichtig für die Ich-Bildung; Störung → Pedanterie, Zwänge |
| **phallisch** | 3–5 J. | Entdecken der Genitalien (Penisneid/Kastrationsangst – widerlegt) |
| **Latenz** | 6–12 J. | Abgrenzung vom anderen Geschlecht („Mädchen/Jungs sind doof“) |
| **genital** | Pubertät | Annäherung der Geschlechter |
`,
  cards: [
    ['Die drei Instanzen nach Freud mit Prinzip?', 'Es – Lustprinzip; Ich – Realitätsprinzip; Über-Ich – Moralitätsprinzip'],
    ['Merkmale des Es?', 'Ab dem 1. Lebenstag, Triebe/Wünsche (Libido), sofortige totale Befriedigung, ohne Moral'],
    ['Aufgabe des Ich?', 'Vermittler zwischen Es, Über-Ich und Außenwelt; schiebt Triebbefriedigung auf, Realitätsprinzip'],
    ['Wie entsteht das Über-Ich und was enthält es?', 'Durch Erziehung; Gewissen, Werte, Normen, Ideal-Ich (Perfektion); Belohnung durch Stolz, Bestrafung durch Scham/Schuld'],
    ['Folgen wenn Über-Ich bzw. Es dominiert?', 'Über-Ich: Überanpassung. Es: Unreife'],
    ['Eisbergmodell nach Freud?', 'Kleiner bewusster Teil, Vorbewusstes, großer unbewusster Teil (≈ Es)'],
    ['Abwehrmechanismen?', 'Verdrängung, Rationalisierung, Projektion, Identifizierung, Verschiebung, Sublimierung'],
    ['Was ist Sublimierung?', 'Umwandlung eines gesellschaftlich missachteten Triebs in eine angesehene Leistung'],
    ['Was ist Projektion?', 'Eigene, nicht zugelassene Wünsche oder Eigenschaften werden anderen zugeschrieben'],
    ['Psychosexuelle Phasen nach Freud?', 'Oral (0–1,5), anal (1,5–3), phallisch (3–5), Latenz (6–12), genital (Pubertät)']
  ],
  quiz: [
    { q: 'Nach welchem Prinzip handelt das Ich?', o: ['Lustprinzip', 'Realitätsprinzip', 'Moralitätsprinzip', 'Zufallsprinzip'], a: 1 },
    { q: 'Welche Instanz ist bereits ab dem ersten Lebenstag vorhanden?', o: ['das Es', 'das Ich', 'das Über-Ich', 'keine'], a: 0 },
    { q: '„Ein sparsames Auto ist ohnehin vernünftiger“ – welcher Abwehrmechanismus?', o: ['Projektion', 'Sublimierung', 'Verdrängung', 'Rationalisierung'], a: 3 },
    { q: 'In welcher Phase liegt die Kontrolle der Ausscheidung?', o: ['oral', 'phallisch', 'anal', 'genital'], a: 2 },
    { q: 'Welche Gefühle erzeugt das Über-Ich bei Fehlverhalten?', o: ['Scham und Schuld', 'Lust', 'Langeweile', 'Hunger'], a: 0 }
  ],
  oral: [
    { q: 'Erklären Sie das Instanzenmodell an einem Beispiel aus dem Therapiealltag.', a: 'Ein Patient soll täglich Heimübungen machen. **Es** (Lustprinzip): will lieber fernsehen, Anstrengung vermeiden. **Über-Ich** (Moralitätsprinzip): „Ich habe es der Therapeutin versprochen“ – schlechtes Gewissen, Wunsch nach Anerkennung. **Ich** (Realitätsprinzip): vermittelt – macht die Übungen während der Nachrichten und belohnt sich danach. Dominiert das Es, bleiben Übungen aus; dominiert das Über-Ich, übertreibt er evtl. aus Pflichtgefühl.' }
  ],
  sources: 'Skript Psychologie (Herberger): Arbeitsblatt Instanzenmodell nach Freud; eigene Klausurnotizen FG 1.'
});

PHYSIO.topic({
  id: 'pps-wahrnehmung',
  subject: 'psych-paed-soz', lpe: 2, section: 'Wahrnehmung',
  title: 'Wahrnehmung, Wahrnehmungsgesetze und soziale Wahrnehmung',
  focus: 'Merkmale der Wahrnehmung, adäquater Reiz und Schwelle, Einflussfaktoren, Asch-Experiment, Gestaltgesetze, Wahrnehmungsfehler, Johari-Fenster.',
  body: `
## Merkmale der Wahrnehmung
Wahrnehmung ist **subjektiv**, **selektiv** und **individuell**. Je vielfältiger die Reize (Sehen, Hören, Riechen, Schmecken, Fühlen – z. B. am Lagerfeuer), desto vollständiger die Wahrnehmung.
- **adäquater Reiz:** jedes Sinnesorgan hat seinen passenden Reiz (Licht → Netzhaut, Schall → Cochlea, Schwerkraft → Sacculus/Utriculus, Kopfdrehung → Bogengänge, Dehnung → Muskelspindeln …)
- **Schwellenwert:** minimale Reizintensität, die eine Reaktion auslöst
- **Einflüsse:** Persönlichkeit, **Interessen** und Bedürfnisse (junge Mutter sieht Kinderkleidung, Architektin den Baustil), Gefühle, **andere Personen/Gruppen**

## Asch-Experiment (Konformität)
Eine echte Versuchsperson und mehrere eingeweihte Helfer vergleichen Linienlängen. Geben alle Helfer übereinstimmend eine **offensichtlich falsche** Antwort, schließt sich die Versuchsperson häufig der **Gruppenmeinung** an – wider besseres Sehen. Hat sie **einen Verbündeten**, sinkt die Fehlerquote drastisch. (Ergänzend: im Originalversuch etwa ein Drittel konforme Antworten.)

## Wahrnehmungsgesetze (Gestaltgesetze)
| Gesetz | Inhalt |
|---|---|
| **Figur-Grund** | Objekte werden vom Hintergrund getrennt (schwarzer Stift auf weißem Papier) |
| **Gruppierung/Ähnlichkeit** | ähnliche Elemente (Farbe, Form, Größe) gehören zusammen |
| **Geschlossenheit** | unvollständige Figuren werden vollständig gesehen (gedachtes Dreieck) |
| **gute Gestalt** | Reize werden so einfach und geordnet wie möglich wahrgenommen |
Wahrnehmungstäuschungen: **Müller-Lyer**, **Ebbinghaus**, Kippbilder.

## Soziale Wahrnehmung
Psychologische Prozesse, mit denen wir Eigenschaften anderer Menschen wahrnehmen (Zimbardo) – ebenfalls **subjektiv** (Produkt von Erfahrungen, Einstellungen) und **selektiv** → Gefahr von **Vorurteilen** und **Stereotypen**.

### Wahrnehmungsfehler
| Fehler | Inhalt |
|---|---|
| **Halo-Effekt** | ein hervorstechendes Merkmal (z. B. Attraktivität, unordentliches Aussehen) färbt den Gesamteindruck |
| **Kontrastfehler** | Unterschiede zwischen zwei Personen werden überbetont |
| **Projektionsfehler** | eigene Eigenschaften werden in die andere Person hineinprojiziert |
| **Ähnlichkeitsfehler** | ähnliche Personen werden positiver beurteilt (ergänzend) |

## Selbstbild und Fremdbild – Johari-Fenster (Luft & Ingham)
Selbst- und Fremdbild überschneiden sich nur teilweise. Der **blinde Fleck** ist das, was andere sehen, man selbst aber nicht (z. B. Killerphrasen, alles persönlich nehmen). Verkleinern durch **Reflexion und Feedback**.
`,
  cards: [
    ['Drei Merkmale der Wahrnehmung?', 'Subjektiv, selektiv, individuell'],
    ['Was ist ein Schwellenwert?', 'Minimale Reizintensität, die eine Reaktion auslöst'],
    ['Was zeigt das Asch-Experiment?', 'Menschen passen ihr Urteil unter Gruppendruck an eine offensichtlich falsche Mehrheitsmeinung an; ein Verbündeter senkt die Fehlerquote stark'],
    ['Gestaltgesetze der Wahrnehmung?', 'Figur-Grund, Gruppierung/Ähnlichkeit, Geschlossenheit, gute Gestalt'],
    ['Was ist der Halo-Effekt?', 'Ein einzelnes hervorstechendes Merkmal prägt die Beurteilung anderer Eigenschaften'],
    ['Projektionsfehler?', 'Eigene Eigenschaften werden in die beobachtete Person hineinprojiziert'],
    ['Was ist der blinde Fleck im Johari-Fenster?', 'Was andere an mir wahrnehmen, ich selbst aber nicht – verkleinerbar durch Reflexion und Feedback'],
    ['Gefahr der selektiven sozialen Wahrnehmung?', 'Vorurteile und Stereotypisierungen']
  ],
  quiz: [
    { q: 'Unvollständige Figuren werden als vollständig gesehen. Welches Gesetz?', o: ['Figur-Grund', 'Geschlossenheit', 'Ähnlichkeit', 'gute Gestalt'], a: 1 },
    { q: 'Eine attraktive Person wird automatisch auch für kompetent gehalten. Welcher Fehler?', o: ['Halo-Effekt', 'Kontrastfehler', 'Projektionsfehler', 'Müller-Lyer'], a: 0 },
    { q: 'Was senkt im Asch-Experiment die Fehlerquote?', o: ['mehr Helfer', 'kürzere Linien', 'Zeitdruck', 'ein Verbündeter'], a: 3 },
    { q: 'Wer entwickelte das Johari-Fenster?', o: ['Freud und Jung', 'Asch', 'Luft und Ingham', 'Eysenck'], a: 2 }
  ],
  oral: [],
  sources: 'Skript Psychologie (Herberger): Wahrnehmung, soziale Wahrnehmung.'
});

PHYSIO.topic({
  id: 'pps-krankheitserleben',
  subject: 'psych-paed-soz', lpe: 2, section: 'Krankheitserleben',
  title: 'Krankheitserleben, Bewältigung, chronische Krankheit und Schmerzverhalten',
  focus: 'Phasen der Krankheitsbewältigung, Bewältigungstypen, Folgen chronischer Krankheit, Kommunikation von Schmerz und Verhalten des PT bei akuten Schmerzen.',
  body: `
## Akut Erkrankte
Plötzlicher, heftiger Beginn; Schmerz als elementares Erleben. **Körperlich:** Kaltschweißigkeit, Blässe, Zittern. **Psychisch:** Stress, veränderte Mimik/Gestik, Ruhebedürfnis, Frustration.

## Phasen der Krankheitsbewältigung
:::flow Phasen
Anfangsphase :: Vor der Diagnose wechseln Angst und Hoffnung („so schlimm wird es nicht sein“).
Diagnose und Therapiebeginn :: Beschwerdebild und Prognose stehen fest – Krise, Hadern mit dem Schicksal, Lebensplanung bedroht.
Akzeptieren der Krankheit :: Das Beste daraus machen, an Einschränkungen gewöhnen.
Rekonvaleszenz :: Mit verbleibenden Einschränkungen auseinandersetzen und den Lebensstil anpassen.
:::

**Mögliche Verhaltensweisen:** zunehmende **Abhängigkeit** (Krankheitsgewinn), **Hypochondrie**, **Verleugnung** (Gefahr tödlicher Komplikationen, z. B. Diabetes), **„Dennoch-Trotzdem“-Patienten** (jetzt erst recht, sehr aktiv, z. B. Bechterew-Selbsthilfegruppe).

## Folgen chronischer Krankheit (Beispiel Multiple Sklerose)
1. Einschränkung der **Bewegungsfreiheit** · 2. der **Wahrnehmungsfähigkeit** · 3. der geistigen Leistung · 4. lange **Behandlungsdauer** · 5. **Hilfsmittel** nötig · 6. **Abhängigkeit** von fremder Hilfe · 7. beeinträchtigtes **Selbstverständnis** · 8. beeinträchtigte **soziale Rolle** (Arbeit, Familie, Streit, Isolation)

## Schmerz als Kommunikation
| Ebene | Ausdruck |
|---|---|
| **verbal** | Mitteilung über den Schmerz |
| **paraverbal** | Tonfall, Lautstärke |
| **nonverbal** | Geräusche, Mimik, Gestik, schlechte Laune |

**Beobachten:** Welche Reaktionen? Wie beschreibt er den Schmerz? Skala 1–10? Bezug zu den Maßnahmen? Einstellung zum Schmerz?

**Verhalten des PT bei akuten Schmerzen:**
- Patienten **dort abholen, wo er ist**; **Vertrauen** aufbauen (begrüßen, nachfragen)
- **neutral** – weder übervorsichtig noch übertrieben energisch; freundlich, einfühlsam, unvoreingenommen
- gezielt informieren und auf schmerzhafte Momente **vorbereiten** („jetzt wird es etwas wehtun“)
- **Gegenstimulation:** Druckreize, Kälte, Konzentration auf die Atmung oder schmerzfreie Körperteile
`,
  cards: [
    ['Reaktionen akut Erkrankter?', 'Körperlich: Kaltschweißigkeit, Blässe, Zittern. Psychisch: Stress, Ruhebedürfnis, Frustration'],
    ['Phasen der Krankheitsbewältigung?', 'Anfangsphase (Angst/Hoffnung), Diagnose/Therapiebeginn (Krise), Akzeptieren, Rekonvaleszenz'],
    ['Problematische Bewältigungsformen?', 'Abhängigkeit/Krankheitsgewinn, Hypochondrie, Verleugnung; positiv: „Dennoch-Trotzdem“-Patienten'],
    ['Folgen chronischer Krankheit?', 'Eingeschränkte Bewegungsfreiheit, Wahrnehmung, geistige Leistung; lange Behandlung, Hilfsmittel, Abhängigkeit, verändertes Selbstverständnis und soziale Rolle'],
    ['Ebenen der Schmerzkommunikation?', 'Verbal, paraverbal (Tonfall, Lautstärke), nonverbal (Mimik, Gestik, Geräusche)'],
    ['Verhalten des PT bei akutem Schmerz?', 'Patienten abholen, Vertrauen aufbauen, neutral und einfühlsam, informieren und vorbereiten, Gegenstimulation']
  ],
  quiz: [
    { q: 'Welche Ebene beschreibt Tonfall und Lautstärke?', o: ['verbal', 'nonverbal', 'paraverbal', 'kognitiv'], a: 2 },
    { q: 'Welche Bewältigungsform ist besonders gefährlich?', o: ['Verleugnung der Erkrankung', 'Akzeptanz', 'Selbsthilfegruppe', 'Information'], a: 0 },
    { q: 'Was ist eine Gegenstimulation bei Schmerz?', o: ['Behandlung abbrechen', 'Patienten ignorieren', 'stärker drücken', 'Konzentration auf die Atmung'], a: 3 }
  ],
  oral: [],
  sources: 'Skript Psychologie (Herberger); pt-Zeitschrift 8/2014 (Schmerzverhalten).'
});

PHYSIO.topic({
  id: 'pps-soziologie-gesundheit',
  subject: 'psych-paed-soz', lpe: 3, section: 'Gesundheit und Krankheit',
  title: 'Soziologie, Gesundheits- und Krankheitsmodelle, ICF, Salutogenese',
  focus: 'Grundbegriffe der Soziologie, biomedizinisches und biopsychosoziales Modell, Gesundheitsdefinitionen, ICF, Antonovsky.',
  body: `
## Soziologie
„Wissenschaft, welche **soziales Handeln** deutend verstehen und dadurch in seinem Ablauf und seinen Wirkungen ursächlich erklären will“ (**Max Weber**, 1920).
- **Fragen:** Wie wirken Individuum und Gesellschaft aufeinander? Was hält die Gesellschaft zusammen? Welche Machtstrukturen gibt es?
- **Ebenen:** Mikro-, Meso-, Makroebene
- **Forschung:** **induktiv** (vom Einzelnen zum Allgemeinen, Empirie → Theorie) und **deduktiv** (vom Allgemeinen zum Besonderen, Theorie → Empirie)
- **qualitativ** (Interviews, Beobachtung, in die Tiefe) vs. **quantitativ** (Statistik, in die Breite)

## Krankheitsmodelle
| Modell | Inhalt |
|---|---|
| **biomedizinisch** | Ätiologie (Ursache) → Pathogenese (Entstehung) → Manifestation (Symptome) → Behandlung |
| **subjektive Krankheitstheorien** | Laienerklärungen (Stress, Arbeit, Ernährung, Vererbung) – **Kausalitätsbedürfnis**; beeinflussen Mitarbeit |
| **biopsychosozial** | körperliche, **psychische und soziale** Faktoren; **Gesundheits-Krankheits-Kontinuum** statt „gesund oder krank“ |

## Gesundheitsdefinitionen
- **WHO:** „Zustand des vollständigen körperlichen, geistigen und sozialen Wohlbefindens und nicht nur die Abwesenheit von Krankheit und Gebrechen.“
- **Hurrelmann (1990):** Zustand des objektiven und subjektiven Befindens, wenn die Person in physischen, psychischen und sozialen Bereichen im **Einklang mit ihren Möglichkeiten, Zielen und Lebensbedingungen** ist.

## ICF – funktionale Gesundheit
Eine Person ist funktional gesund, wenn – vor dem Hintergrund ihrer **Kontextfaktoren** –
1. **Körperfunktionen und -strukturen** denen eines Gesunden entsprechen,
2. sie alles tut/tun kann, was von einem Menschen ohne Gesundheitsproblem erwartet wird (**Aktivitäten**),
3. sie sich in allen wichtigen Lebensbereichen entfalten kann (**Partizipation/Teilhabe**).
Der Behinderungsbegriff der ICF ist umfassender als der des SGB IX.

## Salutogenese (Aaron Antonovsky, 1923–1994)
- Frage: **Was hält Menschen gesund?** (statt: Was macht krank?)
- Stressoren können bei erfolgreicher Bewältigung sogar **gesundheitsförderlich** sein.
- **Generelle Widerstandsressourcen:** intern (Konstitution, Entspannungsfähigkeit, Introspektion, Ich-Stärke), extern (materielle und soziale Unterstützung, Status, Integration)
- **Kohärenzgefühl:** globales Vertrauen, dass die Welt **verstehbar**, **handhabbar** und **sinnhaft** ist (ergänzend die drei Komponenten)
`,
  cards: [
    ['Soziologie nach Max Weber?', 'Wissenschaft, die soziales Handeln deutend verstehen und in Ablauf und Wirkung ursächlich erklären will'],
    ['Induktiv vs. deduktiv?', 'Induktiv: vom Einzelnen zum Allgemeinen (Empirie → Theorie). Deduktiv: vom Allgemeinen zum Besonderen (Theorie → Empirie)'],
    ['Qualitative vs. quantitative Forschung?', 'Qualitativ: in die Tiefe, Interviews, Beobachtung. Quantitativ: in die Breite, Statistik'],
    ['Biomedizinisches Krankheitsmodell?', 'Ätiologie → Pathogenese → Manifestation → Behandlung'],
    ['Biopsychosoziales Modell?', 'Biologische, psychische und soziale Faktoren; Gesundheits-Krankheits-Kontinuum'],
    ['Gesundheitsdefinition der WHO?', 'Zustand vollständigen körperlichen, geistigen und sozialen Wohlbefindens, nicht nur Abwesenheit von Krankheit'],
    ['Drei Ebenen der funktionalen Gesundheit nach ICF?', 'Körperfunktionen/-strukturen, Aktivitäten, Partizipation – vor dem Hintergrund der Kontextfaktoren'],
    ['Leitfrage der Salutogenese?', 'Was hält Menschen gesund? (Antonovsky)'],
    ['Generelle Widerstandsressourcen?', 'Intern: Konstitution, Entspannung, Introspektion, Ich-Stärke. Extern: materielle/soziale Unterstützung, Status, Integration'],
    ['Was ist das Kohärenzgefühl?', 'Globales Vertrauen, dass die eigene Welt vorhersagbar ist und sich die Dinge vernünftig entwickeln (verstehbar, handhabbar, sinnhaft)']
  ],
  quiz: [
    { q: 'Wer begründete die Salutogenese?', o: ['Max Weber', 'Antonovsky', 'Hurrelmann', 'Freud'], a: 1 },
    { q: 'Welche Ebene gehört NICHT zur ICF?', o: ['Aktivitäten', 'Partizipation', 'Körperfunktionen', 'Einkommen'], a: 3 },
    { q: 'Was beschreibt das biopsychosoziale Modell?', o: ['nur organische Ursachen', 'gesund oder krank als Gegensatz', 'Kontinuum mit körperlichen, psychischen und sozialen Faktoren', 'nur Laientheorien'], a: 2 },
    { q: 'Von der Theorie zur Empirie – welche Forschungslogik?', o: ['deduktiv', 'induktiv', 'qualitativ', 'subjektiv'], a: 0 }
  ],
  oral: [],
  sources: 'Skript Psychologie, Pädagogik, Soziologie (Siemensmeyer, Herberger); WHO; ICF; Antonovsky.'
});
