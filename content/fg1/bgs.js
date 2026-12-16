/* FG 1 – Berufs-, Gesetzes- und Staatskunde
 * Quellen: Klausurnotizen FG1 (eigene Mitschrift), Gesetzeskunde / PP-Patientenrechte (U. Pietsch 2024) */

(PHYSIO.subjects.find(s => s.id === 'bgs') || {}).lpe = [
  { nr: 1, title: 'Berufskunde: MPhG, PhysTh-APrV, Berufsverbände' },
  { nr: 2, title: 'Gesetzeskunde: Patientenrechte, Haftung, Strafrecht' },
  { nr: 3, title: 'Arbeitsrecht' }
];

PHYSIO.topic({
  id: 'bgs-mphg',
  subject: 'bgs', lpe: 1, section: 'Berufsgesetz',
  title: 'Gesetz über die Berufe in der Physiotherapie (MPhG)',
  focus: 'Berufsbezeichnung, Erteilung der Erlaubnis, Ausbildungsziel, Dauer und Zugangsvoraussetzungen – Klausurschwerpunkt FG 1.',
  body: `
> **Klausurschwerpunkte FG 1 (eigene Notizen):** MPhG · PhysTh-APrV · Berufsverbände · Schweigepflicht · Behandlungsvertrag, Einwilligung, Einwilligungsfähigkeit/Vertretung und Folgen · Patientenrechte, Grundrechte, Patientenakte.

## § 1 Führen der Berufsbezeichnung
- Die Berufsbezeichnung **„Physiotherapeut/-in“** darf nur mit **behördlicher Erlaubnis** geführt werden (geschützte Berufsbezeichnung).
- Ausnahme: **EU-/EWR-Staatsangehörige** dürfen sie auch ohne deutsche Erlaubnis führen, wenn sie den Beruf nach EU-Recht vorübergehend ausüben.

## § 2 Erteilung der Erlaubnis
:::flow Voraussetzungen der Erlaubnis
Ausbildung und Prüfung :: Die vorgeschriebene Ausbildung wurde absolviert und die staatliche Prüfung bestanden.
Zuverlässigkeit :: Keine Unzuverlässigkeit für die Berufsausübung (z. B. nichts Einschlägiges im Führungszeugnis).
Gesundheitliche Eignung :: Der Bewerber ist gesundheitlich zur Ausübung des Berufs geeignet.
Deutschkenntnisse :: Die für die Berufsausübung erforderlichen Kenntnisse der deutschen Sprache sind vorhanden.
:::
- **Ausländische Ausbildungen** werden anerkannt; bei **wesentlichen Unterschieden** sind **Anpassungsmaßnahmen** (Lehrgang oder Prüfung) nötig.
- **§ 2a Informationspflicht der Behörden:** Berufsverbote und Widerrufe der Erlaubnis werden zwischen den Behörden mitgeteilt.

## Ausbildungsziel (§ 8)
Befähigung zur physiotherapeutischen Tätigkeit in **Prävention, kurativer Medizin, Rehabilitation und im Kurwesen**:
- **Förderung, Erhalt und Wiederherstellung** körperlicher und psychischer Funktionen
- **Schulung von Ersatzfunktionen**, wenn Funktionen nicht wiederherstellbar sind

## § 9 Dauer und Aufbau der Ausbildung
- **3 Jahre** (Vollzeit), theoretischer und praktischer Unterricht sowie **praktische Ausbildung** in Krankenhäusern oder anderen geeigneten medizinischen Einrichtungen
- Abschluss durch die **staatliche Prüfung**

## § 10 Zugangsvoraussetzungen
1. **Gesundheitliche Eignung**
2. **Schulabschluss:** Realschulabschluss (mittlerer Abschluss) **oder** Hauptschulabschluss **mit abgeschlossener, mindestens 2-jähriger Berufsausbildung**

> **Ausblick (ergänzend, Stand Ende 2026):** Eine Reform der Physiotherapieberufe (Physiotherapieberufereformgesetz) ist im Gesetzgebungsverfahren. Für eure Prüfung gilt das aktuell gültige MPhG mit der PhysTh-APrV.
`,
  cards: [
    ['Wer darf sich „Physiotherapeut/-in“ nennen?', 'Nur wer die behördliche Erlaubnis nach § 1 MPhG hat; EU-/EWR-Angehörige bei vorübergehender Berufsausübung auch ohne'],
    ['Voraussetzungen für die Erlaubnis nach § 2 MPhG?', 'Ausbildung und staatliche Prüfung bestanden, Zuverlässigkeit, gesundheitliche Eignung, ausreichende Deutschkenntnisse'],
    ['Was gilt bei ausländischen Ausbildungen?', 'Anerkennung; bei wesentlichen Unterschieden Anpassungsmaßnahmen'],
    ['Ausbildungsziel nach MPhG?', 'Befähigung zur Tätigkeit in Prävention, kurativer Medizin, Rehabilitation und Kurwesen: Förderung, Erhalt, Wiederherstellung körperlicher/psychischer Funktionen, Schulung von Ersatzfunktionen'],
    ['Dauer und Aufbau der Ausbildung (§ 9)?', '3 Jahre; theoretischer und praktischer Unterricht plus praktische Ausbildung; Abschluss staatliche Prüfung'],
    ['Zugangsvoraussetzungen (§ 10)?', 'Gesundheitliche Eignung und Realschulabschluss oder Hauptschulabschluss mit mind. 2-jähriger abgeschlossener Berufsausbildung'],
    ['Was regelt § 2a MPhG?', 'Informationspflicht der Behörden über Berufsverbote und Widerruf der Erlaubnis']
  ],
  quiz: [
    { q: 'Was ist im MPhG geschützt?', o: ['die Tätigkeit Massage', 'die Berufsbezeichnung', 'die Heilpraktikererlaubnis', 'die Kassenzulassung'], a: 1 },
    { q: 'Was gehört NICHT zu den Voraussetzungen der Erlaubnis nach § 2 MPhG?', o: ['gesundheitliche Eignung', 'Zuverlässigkeit', 'Mitgliedschaft in einem Berufsverband', 'Deutschkenntnisse'], a: 2 },
    { q: 'Wie lange dauert die Ausbildung in Vollzeit?', o: ['3 Jahre', '2 Jahre', '4 Jahre', '18 Monate'], a: 0 },
    { q: 'Welcher Schulabschluss reicht zusammen mit einer 2-jährigen Berufsausbildung?', o: ['kein Abschluss', 'Abitur', 'Realschulabschluss allein', 'Hauptschulabschluss'], a: 3 },
    { q: 'In welchen Bereichen soll die Ausbildung zur Tätigkeit befähigen?', o: ['nur Rehabilitation', 'Prävention, kurative Medizin, Rehabilitation, Kurwesen', 'nur Krankenhaus', 'Sport und Wellness'], a: 1 }
  ],
  oral: [
    { q: 'Unter welchen Voraussetzungen erhalten Sie nach dem Examen die Erlaubnis, die Berufsbezeichnung zu führen?', a: 'Nach § 2 MPhG: Ausbildung absolviert und staatliche Prüfung bestanden, persönliche Zuverlässigkeit (z. B. Führungszeugnis), gesundheitliche Eignung und ausreichende Deutschkenntnisse. Die Bezeichnung ist nach § 1 geschützt; Führen ohne Erlaubnis ist unzulässig.' }
  ],
  sources: 'Eigene Klausurnotizen FG 1; MPhG.'
});

PHYSIO.topic({
  id: 'bgs-aprv',
  subject: 'bgs', lpe: 1, section: 'Ausbildungs- und Prüfungsverordnung',
  title: 'Ausbildungs- und Prüfungsverordnung (PhysTh-APrV)',
  focus: 'Stundenzahlen, Prüfungsteile, Prüfungsausschuss, Zulassung, Noten, Bestehen, Wiederholung, Rücktritt, Versäumnis, Täuschung.',
  body: `
## § 1 Ausbildung
- **3 Jahre** in Vollzeit
- **2900 Stunden** theoretischer und praktischer Unterricht
- **1600 Stunden** praktische Ausbildung am Patienten

## § 2 Staatliche Prüfung
- **schriftlicher, mündlicher und praktischer Teil**
- findet an der Schule statt (bei besonderen Gründen auch woanders; muss vorher mitgeteilt werden)

## § 3 Prüfungsausschuss
- fachlich geeigneter **Vertreter der zuständigen Behörde** (oder eine von ihr beauftragte Person) – **Vorsitz**
- ggf. **Beauftragter der Schulverwaltung**
- **Fachprüfer:** ein **Arzt**, mindestens ein an der Schule unterrichtender **Physiotherapeut/Krankengymnast**, Diplom-Medizinpädagogen, weitere Unterrichtskräfte
- jedes Mitglied hat Stellvertreter; Sachverständige dürfen teilnehmen

## § 4 Zulassung zur Prüfung
- Entscheidung durch den **Vorsitzenden** auf Antrag
- Prüfungsbeginn **frühestens 2 Monate** vor Ausbildungsende
- Nachweise: Personalausweis/Reisepass (amtlich beglaubigte Kopie), Bescheinigung über die **regelmäßige und erfolgreiche Teilnahme**
- Zulassung und Termine **spätestens 2 Wochen** vor Prüfungsbeginn **schriftlich** mitteilen
- **Nachteilsausgleich** für Menschen mit Beeinträchtigungen

> **Hinweis:** In deinen Notizen steht „nicht mehr als 60 Fehltage“. Die Fehlzeitenregel zur Anrechnung von Unterbrechungen steht im MPhG (§ 11) – prüfe die genaue Grenze mit eurem Skript bzw. dem Gesetzestext.

## § 5 Niederschrift
Gegenstand, Ablauf, Ergebnisse und Unregelmäßigkeiten der Prüfung werden dokumentiert.

## § 6 Benotung
| Note | Bedeutung |
|---|---|
| sehr gut (1) | entspricht den Anforderungen in besonderem Maße |
| gut (2) | entspricht den Anforderungen voll |
| befriedigend (3) | entspricht im Allgemeinen den Anforderungen |
| ausreichend (4) | weist zwar Mängel auf, entspricht im Ganzen aber noch den Anforderungen |
| mangelhaft (5) | entspricht nicht den Anforderungen, Grundkenntnisse vorhanden, Mängel in absehbarer Zeit behebbar |
| ungenügend (6) | entspricht nicht den Anforderungen, Grundkenntnisse lückenhaft, Mängel in absehbarer Zeit nicht behebbar |

(Wortlaut der Noten 2–5 ergänzend nach der Verordnung.)

## § 7 Bestehen und Wiederholung
- **bestanden**, wenn **jeder Prüfungsteil** bestanden ist → Zeugnis; bei Nichtbestehen schriftliche Mitteilung mit Noten
- **jede Aufsichtsarbeit** (schriftlich), **jedes Fach** (mündlich) und **jede Fächergruppe** (praktisch) darf **einmal wiederholt** werden
- Bei Nichtbestehen einer Fächergruppe oder der gesamten praktischen Prüfung: zuerst **weitere Ausbildung** (Dauer und Inhalt bestimmt der Vorsitzende, **max. 1 Jahr**)
- Wiederholungsprüfung **spätestens 12 Monate** nach der letzten Prüfung

## § 8 Rücktritt
Gründe **unverzüglich schriftlich** mitteilen. Gründe genehmigt → gilt als **nicht unternommen**; nicht genehmigt → gilt als **nicht bestanden**.

## § 9 Versäumnisfolgen
Termin versäumt, Aufsichtsarbeit nicht/zu spät abgegeben oder Prüfung unterbrochen → **nicht bestanden**, außer bei **wichtigem Grund** (Entscheidung des Vorsitzenden).

## § 10 Ordnungsverstöße und Täuschungsversuche
Erhebliche Störung oder Täuschung → der Vorsitzende kann den betreffenden Teil für **nicht bestanden** erklären; bei Täuschung nur innerhalb von **3 Jahren** nach Prüfungsende.

## Prüfungsteile und Ausgleich (eigene Notizen)
| Teil | Regel |
|---|---|
| **schriftlich** | 4 Aufsichtsarbeiten (= Fächergruppen); **keine** darf schlechter als „ausreichend“ sein; Note = arithmetisches Mittel |
| **mündlich** | jedes Fach mindestens „ausreichend“ |
| **praktisch** | Fächergruppen mit mehreren Fächern; kein Fach „ungenügend“; „mangelhaft“ kann innerhalb der Fächergruppe ausgeglichen werden |
`,
  cards: [
    ['Stundenumfang der Ausbildung nach APrV?', '2900 h theoretischer und praktischer Unterricht + 1600 h praktische Ausbildung'],
    ['Teile der staatlichen Prüfung?', 'Schriftlich, mündlich, praktisch'],
    ['Wer gehört zum Prüfungsausschuss?', 'Vertreter der zuständigen Behörde (Vorsitz), ggf. Beauftragter der Schulverwaltung, Fachprüfer: Arzt, unterrichtende Physiotherapeuten, Diplom-Medizinpädagogen, weitere Lehrkräfte'],
    ['Wann darf die Prüfung frühestens beginnen?', 'Nicht früher als 2 Monate vor dem Ende der Ausbildung'],
    ['Wie früh müssen Zulassung und Termine mitgeteilt werden?', 'Spätestens 2 Wochen vor Prüfungsbeginn, schriftlich'],
    ['Was bedeutet die Note „ungenügend“?', 'Anforderungen nicht erfüllt, Grundkenntnisse lückenhaft, Mängel in absehbarer Zeit nicht behebbar'],
    ['Wie oft darf ein Prüfungsteil wiederholt werden?', 'Jede Aufsichtsarbeit, jedes mündliche Fach und jede praktische Fächergruppe einmal'],
    ['Was gilt nach Nichtbestehen der praktischen Prüfung?', 'Erst weitere Ausbildung (max. 1 Jahr, Inhalt/Dauer bestimmt der Vorsitzende); Wiederholung spätestens 12 Monate nach der letzten Prüfung'],
    ['Folgen eines Rücktritts von der Prüfung?', 'Gründe unverzüglich schriftlich mitteilen; genehmigt → nicht unternommen; nicht genehmigt → nicht bestanden'],
    ['Folgen bei Versäumnis eines Termins?', 'Prüfung gilt als nicht bestanden, außer bei wichtigem Grund (Entscheidung des Vorsitzenden)'],
    ['Folgen eines Täuschungsversuchs?', 'Vorsitzender kann den Teil für nicht bestanden erklären; bei Täuschung nur innerhalb von 3 Jahren'],
    ['Bestehensregeln schriftlich/mündlich/praktisch?', 'Schriftlich: keine Fächergruppe schlechter als ausreichend; mündlich: jedes Fach mind. ausreichend; praktisch: kein Fach ungenügend, mangelhaft innerhalb der Fächergruppe ausgleichbar']
  ],
  quiz: [
    { q: 'Wie viele Stunden praktische Ausbildung schreibt die APrV vor?', o: ['2900', '1000', '1600', '4500'], a: 2 },
    { q: 'Wer entscheidet über die Zulassung zur Prüfung?', o: ['der Schulleiter', 'der Vorsitzende des Prüfungsausschusses', 'die Krankenkasse', 'der Berufsverband'], a: 1 },
    { q: 'Wie oft darf eine nicht bestandene Aufsichtsarbeit wiederholt werden?', o: ['einmal', 'gar nicht', 'zweimal', 'beliebig oft'], a: 0 },
    { q: 'Ein Prüfling tritt ohne genehmigten Grund zurück. Was gilt?', o: ['nicht unternommen', 'automatisch verschoben', 'bestanden mit 4', 'nicht bestanden'], a: 3 },
    { q: 'Welche Note darf in der praktischen Prüfung durch andere Fächer der Fächergruppe ausgeglichen werden?', o: ['ungenügend', 'mangelhaft', 'jede Note', 'keine'], a: 1 },
    { q: 'Wie lange nach Prüfungsende kann eine Täuschung noch geahndet werden?', o: ['3 Jahre', '6 Monate', '10 Jahre', 'gar nicht'], a: 0 }
  ],
  oral: [],
  sources: 'Eigene Klausurnotizen FG 1; PhysTh-APrV.'
});

PHYSIO.topic({
  id: 'bgs-berufsverbaende',
  subject: 'bgs', lpe: 1, section: 'Berufsstand',
  title: 'Berufsverbände und Berufsordnung',
  focus: 'Die großen Physiotherapie-Verbände, ihr Dachverband und die wichtigsten Paragrafen der Berufsordnung.',
  body: `
## Berufsverbände (ergänzend, Stand 2026)
Die vier großen Verbände der Physiotherapie in Deutschland verhandeln gemeinsam mit dem GKV-Spitzenverband den **Vertrag nach § 125 SGB V** (Versorgung und Vergütung):

| Verband | Kurz |
|---|---|
| **Physio Deutschland** – Deutscher Verband für Physiotherapie (früher ZVK), Köln | größter Verband |
| **IFK** – Bundesverband selbstständiger Physiotherapeuten, Bochum | Selbstständige/Praxisinhaber |
| **VPT** – Verband für Physiotherapie, Hamburg | alle Berufe der Physiotherapie |
| **VDB-Physiotherapieverband**, Berlin | Selbstständige |

- **SHV** – Spitzenverband der Heilmittelverbände: Dachverband der Heilmittel-Berufsverbände (u. a. Physio Deutschland, IFK, VPT).
- International: **World Physiotherapy** (früher WCPT).
- Aufgaben: Interessenvertretung gegenüber Politik und Krankenkassen, Fortbildung, Beratung, Berufsordnung.

## Berufsordnung (Physio Deutschland) – wichtige Paragrafen
| § | Inhalt |
|---|---|
| **§ 1** | Recht auf Physiotherapie **ohne Diskriminierung** (Alter, Geschlecht, Herkunft, Religion, Behinderung …); Achtung von **Würde und Integrität**, auch bei bewusstlosen, psychisch kranken oder sterbenden Menschen; Dokumentation |
| **§ 2** | **Interdisziplinäre Zusammenarbeit** mit dem verordnenden Arzt (Rücksprache bei Unklarheiten, Therapiebericht) |
| **§ 3** | **Fort- und Weiterbildungspflicht** |
| **§ 4** | **Schweigepflicht** |
| **§ 5** | **Aufklärung** über Risiken der Therapie |
| **§ 6** | **Information über Kosten**, die die Kasse nicht übernimmt (in Textform, vor Beginn) |
`,
  cards: [
    ['Die vier großen Physiotherapie-Berufsverbände?', 'Physio Deutschland (ZVK), IFK, VPT, VDB-Physiotherapieverband'],
    ['Was ist der SHV?', 'Spitzenverband der Heilmittelverbände – Dachverband der Heilmittel-Berufsverbände'],
    ['Wofür steht IFK?', 'Bundesverband selbstständiger Physiotherapeuten'],
    ['Was regelt § 1 der Berufsordnung?', 'Diskriminierungsfreies Recht auf Physiotherapie, Achtung von Würde und Integrität der Patienten'],
    ['Welche Pflichten nennen §§ 2–6 der Berufsordnung?', '§ 2 Zusammenarbeit mit dem Arzt, § 3 Fortbildung, § 4 Schweigepflicht, § 5 Aufklärung, § 6 Kosteninformation'],
    ['Internationaler Dachverband der Physiotherapie?', 'World Physiotherapy (früher WCPT)']
  ],
  quiz: [
    { q: 'Welcher Verband hieß früher ZVK?', o: ['IFK', 'Physio Deutschland', 'VPT', 'VDB'], a: 1 },
    { q: 'Welcher Paragraf der Berufsordnung regelt die Fortbildungspflicht?', o: ['§ 1', '§ 4', '§ 6', '§ 3'], a: 3 },
    { q: 'Wer verhandelt den Vertrag nach § 125 SGB V für die Physiotherapie?', o: ['die Berufsverbände mit dem GKV-Spitzenverband', 'die Ärztekammer', 'die Schulen', 'das Gesundheitsamt'], a: 0 }
  ],
  oral: [],
  sources: 'Berufsordnung (Physio Deutschland) nach Unterrichtsfolien Pietsch 2024; Lobbyregister des Bundestages und Vertrag nach § 125 SGB V (2026).'
});

PHYSIO.topic({
  id: 'bgs-behandlungsvertrag',
  subject: 'bgs', lpe: 2, section: 'Patientenrechte',
  title: 'Rechtsgrundlagen, Behandlungsvertrag, Einwilligung und Aufklärung',
  focus: 'Rechtsgebiete, Grundrechte im Umgang mit Patienten, Behandlungsvertrag (§§ 630a ff. BGB), Geschäfts- und Einwilligungsfähigkeit, Vertretung, Aufklärung.',
  body: `
## Rechtsgebiete
| Öffentliches Recht | Privatrecht / Zivilrecht |
|---|---|
| Verhältnis **Staat ↔ Bürger** (Über-/Unterordnung) | Verhältnis **Personen untereinander** (Gleichordnung) |
| Verfassungs-, Verwaltungs-, Sozialrecht, Polizei-/Ordnungsrecht, **Strafrecht**, Ordnungswidrigkeiten | **Vertragsrecht**, Arbeitsrecht, Gesellschaftsrecht |

**Rechtsquellen:** Gesetze (GG, BGB, MPhG, ArbZG …), berufsständische Regelungen (Berufsordnung), Verträge (Behandlungsvertrag), Richterrecht.

## Grundrechte im Umgang mit Patienten
- **Art. 1 Abs. 1 GG – Menschenwürde** (z. B. keine Gehübungen im offenen Krankenhaushemd auf dem Flur)
- **Art. 3 Abs. 3 GG – Gleichbehandlung** unabhängig von Herkunft, Religion, Geschlecht …
- **Art. 2 Abs. 2 GG – Leben und körperliche Unversehrtheit**
- **Art. 2 Abs. 1 i. V. m. Art. 1 GG – informationelle Selbstbestimmung** (Datenschutz)

## Der Behandlungsvertrag (§§ 630a ff. BGB)
- Vertragspartner: Patient ↔ **verordnender Arzt** (PT als **Erfüllungsgehilfe**) **oder** Patient ↔ **Physiotherapeut** (z. B. mit **sektoraler Heilpraktikererlaubnis** – Behandlung ohne Verordnung, dann evtl. keine Kassenleistung)
- Geschuldet ist das **Bemühen** um den Heilungserfolg nach **anerkanntem fachlichem Standard** – **nicht der Erfolg** selbst
- **Behandlungspflicht?** Ablehnung aus sachlichen Gründen zulässig (Auslastung, gestörtes Vertrauensverhältnis, fehlendes Wissen/Ausstattung – aber Fortbildungspflicht!)
- **Nebenpflichten:** Information über Kosten, die die Kasse nicht trägt (Textform, vorab); Information über erkennbare Behandlungsfehler auf Nachfrage oder zur Gefahrenabwehr

## Geschäftsfähigkeit
| Alter | Status |
|---|---|
| 0–6 | **geschäftsunfähig** (rechtsfähig ab Geburt) |
| 7–17 | **beschränkt geschäftsfähig** (Strafmündigkeit ab 14, Testierfähigkeit ab 16) |
| ab 18 | **voll geschäftsfähig** (volljährig, ehemündig) |
Geschäftsunfähig auch bei dauerhafter krankhafter Störung der Geistestätigkeit (z. B. fortgeschrittene Demenz); Geschäfte des täglichen Lebens können wirksam sein (§ 105a BGB). Vertretung durch **Eltern** oder **gerichtlich bestellten Betreuer**.

## Einwilligung
- Behandlung **ohne Einwilligung = strafbare Körperverletzung** (§ 223 StGB; gerechtfertigt durch Einwilligung, § 228 StGB)
- vor Beginn, **mündlich, schriftlich oder durch schlüssiges Verhalten**; **jederzeit widerrufbar**
- **Notfall:** **mutmaßliche Einwilligung** (Lebenserhalt) – außer eine Patientenverfügung sagt anderes

### Einwilligungsfähigkeit ≠ Geschäftsfähigkeit
Entscheidend ist, ob der Patient **Tragweite und Risiken verstehen und abwägen** kann (informierte Entscheidung) – abhängig von Alter, Reife und kognitiven Fähigkeiten (Demenz, Psychose …).
:::flow Wer willigt ein?
Einwilligungsfähiger Erwachsener :: Er selbst.
Minderjährige :: Abhängig von Reife; bei fehlender Einsichtsfähigkeit die Sorgeberechtigten (Eltern).
Betreuter mit Aufgabenkreis Gesundheitssorge :: Fehlt die Einsichtsfähigkeit, entscheidet der Betreuer bzw. Vorsorgebevollmächtigte; ist sie vorhanden, zählt die Einwilligung des Patienten.
:::

## Aufklärung
- **Wer?** Bei ärztlicher Verordnung grundsätzlich der **Arzt**; bei eigenständiger Behandlung (Heilpraktiker) der **PT**. Der PT bleibt verpflichtet, über **Risiken seiner Therapie** aufzuklären, besonders bei Wahl zwischen Methoden (§ 5 Berufsordnung).
- **Wie?** **Rechtzeitig vor** der Behandlung, im **persönlichen Gespräch**, in **laienverständlicher** Sprache; schriftliche Bögen nur ergänzend; unterschriebene Unterlagen in **Kopie aushändigen**.
`,
  cards: [
    ['Öffentliches Recht vs. Privatrecht?', 'Öffentlich: Staat ↔ Bürger (z. B. Straf-, Sozialrecht). Privat: Personen untereinander (z. B. Vertrags-, Arbeitsrecht)'],
    ['Welche Grundrechte sind im Umgang mit Patienten wichtig?', 'Art. 1 Menschenwürde, Art. 3 Gleichbehandlung, Art. 2 Abs. 2 körperliche Unversehrtheit, Art. 2 Abs. 1 i. V. m. Art. 1 informationelle Selbstbestimmung'],
    ['Rechtsgrundlage des Behandlungsvertrags?', '§§ 630a ff. BGB'],
    ['Was schuldet der Physiotherapeut aus dem Behandlungsvertrag?', 'Bemühen um den Heilungserfolg nach anerkanntem fachlichem Standard – nicht den Erfolg'],
    ['Wann darf ein PT eine Behandlung ablehnen?', 'Aus sachlichen Gründen: Auslastung, gestörtes Vertrauensverhältnis, fehlendes Wissen oder Ausstattung'],
    ['Stufen der Geschäftsfähigkeit?', '0–6 geschäftsunfähig, 7–17 beschränkt geschäftsfähig, ab 18 voll geschäftsfähig'],
    ['Warum ist die Einwilligung nötig?', 'Ohne Einwilligung ist die Behandlung eine strafbare Körperverletzung (§ 223 StGB); Einwilligung rechtfertigt (§ 228 StGB)'],
    ['Formen der Einwilligung?', 'Mündlich, schriftlich, durch schlüssiges Verhalten; vor Beginn; jederzeit widerrufbar'],
    ['Was ist die mutmaßliche Einwilligung?', 'Im Notfall darf man annehmen, dass der Patient leben will – außer eine Patientenverfügung sagt anderes'],
    ['Einwilligungsfähigkeit – Kriterium?', 'Kann der Patient Risiken und Tragweite verstehen und abwägen (informierte Entscheidung)?'],
    ['Wer entscheidet bei einem einwilligungsunfähigen Betreuten?', 'Der Betreuer mit Aufgabenkreis Gesundheitssorge bzw. der Vorsorgebevollmächtigte'],
    ['Wer klärt bei Behandlung auf ärztliche Verordnung auf?', 'Grundsätzlich der Arzt; der PT klärt über Risiken seiner Maßnahmen auf'],
    ['Anforderungen an die Aufklärung?', 'Rechtzeitig vor Beginn, persönliches Gespräch, laienverständlich, Bögen nur ergänzend, Kopien aushändigen']
  ],
  quiz: [
    { q: 'Zu welchem Rechtsgebiet gehört das Strafrecht?', o: ['Privatrecht', 'Vertragsrecht', 'öffentliches Recht', 'Gesellschaftsrecht'], a: 2 },
    { q: 'Was schuldet ein Physiotherapeut aus dem Behandlungsvertrag?', o: ['die vollständige Heilung', 'eine Behandlung nach fachlichem Standard', 'eine Erfolgsgarantie', 'nur die Dokumentation'], a: 1 },
    { q: 'Ab welchem Alter ist man beschränkt geschäftsfähig?', o: ['7 Jahre', '14 Jahre', '16 Jahre', '18 Jahre'], a: 0 },
    { q: 'Welche Aussage zur Einwilligung ist richtig?', o: ['Sie muss immer schriftlich sein', 'Sie gilt für alle zukünftigen Behandlungen unwiderruflich', 'Sie kann nur der Arzt einholen', 'Sie kann jederzeit widerrufen werden'], a: 3 },
    { q: 'Ein bewusstloser Patient muss reanimiert werden. Worauf stützt sich die Behandlung?', o: ['mutmaßliche Einwilligung', 'Einwilligung der Krankenkasse', 'Einwilligung des Nachbarn', 'gar nicht – Behandlung verboten'], a: 0 },
    { q: 'Wie soll die Aufklärung erfolgen?', o: ['nur per Aushang', 'nach der Behandlung', 'im persönlichen Gespräch, verständlich und rechtzeitig', 'nur in Fachsprache'], a: 2 }
  ],
  oral: [
    { q: 'Eine 89-jährige Patientin mit fortgeschrittener Demenz soll mobilisiert werden. Wer muss einwilligen?', a: 'Entscheidend ist die **Einwilligungsfähigkeit** (kann sie Tragweite und Risiken verstehen?). Fehlt sie und hat sie einen **gerichtlich bestellten Betreuer** mit Aufgabenkreis Gesundheitssorge oder einen **Vorsorgebevollmächtigten**, willigt dieser ein. Angehörige ohne Vollmacht/Betreuung dürfen nicht stellvertretend einwilligen. Im Notfall gilt die mutmaßliche Einwilligung. Alles dokumentieren.' }
  ],
  sources: 'Unterrichtsfolien Pietsch (2024): Rechtliche Rahmenbedingungen der physiotherapeutischen Behandlung.'
});

PHYSIO.topic({
  id: 'bgs-doku-schweigepflicht',
  subject: 'bgs', lpe: 2, section: 'Patientenrechte',
  title: 'Dokumentation, Patientenakte, Einsichtsrecht und Schweigepflicht',
  focus: '§ 630f/g BGB, Aufbewahrung, DSGVO, § 203 StGB: Umfang der Schweigepflicht, zulässige Offenbarung, Folgen bei Verletzung.',
  body: `
## Dokumentation (§ 630f BGB)
- Papierakte gut lesbar, mit **Datum, Zeit, Handzeichen**; digital **nachverfolgbar**, wer eingetragen hat
- **zeitnah** zur Behandlung
- **Änderungen nur**, wenn **ursprünglicher Inhalt und Zeitpunkt der Änderung erkennbar** bleiben (sonst Verlust der Beweiskraft; nicht gekennzeichnete Änderungen → ggf. **Urkundenfälschung**)
- **Inhalt:** Anamnese, Diagnosen, Untersuchungen und Ergebnisse, Befunde, Behandlungsplan/-verlauf/-ergebnisse, **Einwilligungen und Aufklärungen**, Arztbriefe
- **Aufbewahrung 10 Jahre**; DSGVO/BDSG beachten (kein Zugriff Unbefugter)
- Zweck u. a. **Beweissicherung**: Was nicht dokumentiert ist, gilt als **nicht erfolgt**

## Einsichtsrecht (§ 630g BGB)
- **jederzeit** (zu üblichen Zeiten) in die **vollständige Akte**; Kopien gegen angemessene Kostenerstattung
- **kein Zurückbehaltungsrecht** bei offenen Rechnungen
- nach dem Tod: **Erben** (vermögensrechtliche Interessen) und nächste Angehörige (immaterielle Interessen) – außer der Patient wollte das ausdrücklich nicht

## Schweigepflicht
**Grundlagen:** informationelle Selbstbestimmung (GG), DSGVO/BDSG, **§ 203 StGB**, § 4 Berufsordnung.
- gilt gegenüber **allen**, die nicht an der Behandlung beteiligt sind – auch Angehörigen und Kollegen außerhalb des Teams
- gilt **über den Tod hinaus**
- betrifft **alle Informationen**, egal wie erlangt
- gilt auch für **Auszubildende und Hilfspersonen**
- § 203 ist ein **Antragsdelikt** (Strafantrag des Geschädigten nötig)

### Offenbarung ist zulässig bei
:::flow Rechtfertigungsgründe für die Weitergabe
Schweigepflichtentbindung :: Einwilligung des Patienten.
Gesetzliche Pflicht :: z. B. Meldepflicht nach Infektionsschutzgesetz, Abrechnung.
Eigenschutz :: z. B. Einklagen des Honorars.
Schutz höherrangiger Interessen :: z. B. Kindeswohlgefährdung, geplante schwere Straftaten (§ 138 StGB Anzeigepflicht), akute Suizidalität.
:::

### Folgen einer Verletzung
| Bereich | Folge |
|---|---|
| Strafrecht | § 203 StGB: Geldstrafe oder Freiheitsstrafe bis 1 Jahr |
| Berufsrecht | ggf. Widerruf der Erlaubnis |
| Arbeitsrecht | Abmahnung, Kündigung |
| Zivilrecht | Schadensersatz |
`,
  cards: [
    ['Rechtsgrundlage der Dokumentationspflicht?', '§ 630f BGB'],
    ['Wie dürfen Einträge in der Patientenakte geändert werden?', 'Nur so, dass der ursprüngliche Inhalt und der Zeitpunkt der Änderung erkennbar bleiben'],
    ['Was gehört in die Dokumentation?', 'Anamnese, Diagnosen, Untersuchungen/Befunde, Behandlungsplan, -verlauf, -ergebnisse, Einwilligungen, Aufklärungen, Arztbriefe'],
    ['Aufbewahrungsfrist der Patientenakte?', '10 Jahre'],
    ['Folge fehlender Dokumentation im Haftungsfall?', 'Nicht dokumentierte Maßnahmen gelten als nicht erfolgt (Beweiserleichterung für den Patienten)'],
    ['Einsichtsrecht des Patienten?', '§ 630g BGB: jederzeit in die vollständige Akte, Kopien gegen Kosten, kein Zurückbehaltungsrecht'],
    ['Wer darf nach dem Tod Einsicht nehmen?', 'Erben (vermögensrechtliche Interessen) und nächste Angehörige'],
    ['Strafrechtliche Grundlage der Schweigepflicht?', '§ 203 StGB – Verletzung von Privatgeheimnissen (Antragsdelikt)'],
    ['Für wen gilt die Schweigepflicht?', 'Für PT, Auszubildende und Hilfspersonen – gegenüber allen Unbeteiligten, auch nach dem Tod des Patienten'],
    ['Wann darf die Schweigepflicht gebrochen werden?', 'Schweigepflichtentbindung, gesetzliche Pflicht (IfSG), Eigenschutz, Schutz höherrangiger Interessen (Kindeswohl, Suizidgefahr, § 138 StGB)'],
    ['Folgen einer Schweigepflichtverletzung?', 'Strafe (§ 203), Widerruf der Erlaubnis, Abmahnung/Kündigung, Schadensersatz']
  ],
  quiz: [
    { q: 'Wie lange muss die Behandlungsdokumentation aufbewahrt werden?', o: ['2 Jahre', '5 Jahre', '10 Jahre', '30 Jahre'], a: 2 },
    { q: 'Ein Patient hat seine Rechnung nicht bezahlt. Darf ihm die Akteneinsicht verweigert werden?', o: ['Nein, es gibt kein Zurückbehaltungsrecht', 'Ja, bis zur Zahlung', 'Ja, immer', 'Nur der Arzt entscheidet'], a: 0 },
    { q: 'Gilt die Schweigepflicht auch für Auszubildende?', o: ['nur im 3. Jahr', 'nein', 'nur mit Vertrag', 'ja'], a: 3 },
    { q: 'Wann darf ein PT ohne Entbindung Informationen weitergeben?', o: ['bei Neugier der Angehörigen', 'bei Kindeswohlgefährdung', 'beim Kollegenstammtisch', 'nie'], a: 1 },
    { q: 'Was ist § 203 StGB?', o: ['Offizialdelikt', 'Ordnungswidrigkeit', 'Antragsdelikt', 'Zivilrecht'], a: 2 }
  ],
  oral: [
    { q: 'Eine Auszubildende sieht, dass ein Patient auf Station heimlich Likör trinkt. Er bittet sie, nichts zu sagen. Wie verhält sie sich?', a: 'Grundsätzlich gilt die **Schweigepflicht** auch für Auszubildende – aber innerhalb des **Behandlungsteams** dürfen behandlungsrelevante Informationen weitergegeben werden. Hier liegt eine **Selbstgefährdung** vor (Wechselwirkung mit Medikamenten, Sturzgefahr, Heilungsverzögerung; Hausordnung). Sie sollte die **Stationsleitung/Pflege** informieren und das dem Patienten erklären.' },
    { q: 'Die Tochter einer verstorbenen Patientin vermutet einen Behandlungsfehler und will die Akte sehen. Hat sie ein Recht darauf?', a: 'Nach **§ 630g BGB** hat der Patient ein Einsichtsrecht. Nach dem Tod geht es auf die **Erben** über (vermögensrechtliche Interessen, z. B. Schadensersatz) sowie auf nächste Angehörige (immaterielle Interessen) – außer es widerspricht dem ausdrücklichen oder mutmaßlichen Willen der Verstorbenen. Ist die Tochter Erbin, darf sie Einsicht nehmen.' }
  ],
  sources: 'Unterrichtsfolien Pietsch (2024); Arbeitsauftrag Patientenrechte T24 mit eigenen Lösungen.'
});

PHYSIO.topic({
  id: 'bgs-zivilhaftung',
  subject: 'bgs', lpe: 2, section: 'Haftung',
  title: 'Haftungsrecht: Sanktionen, zivilrechtliche Haftung und Beweislast',
  focus: 'Vier Sanktionsebenen, Haftungsvoraussetzungen aus Vertrag, Verschulden, Rechtfertigung, Verjährung, Schadensersatz und Schmerzensgeld, Beweislastumkehr.',
  body: `
## Vier Ebenen der Sanktion – Beispiel Hot-Stone-Verbrennung
Ein PT legt abgelenkt zu heiße Steine auf → Verbrennung 1. Grades, 2 Tage Schmerzmittel, 3 Tage arbeitsunfähig.

| Ebene | Anlass | Folge |
|---|---|---|
| **Strafrechtlich** | Verstoß gegen Strafgesetz (fahrlässige Körperverletzung) | Geld-/Freiheitsstrafe |
| **Zivilrechtlich** | Schaden verursacht | Schadensersatz, Schmerzensgeld |
| **Berufsrechtlich** | Fehlverhalten in der Berufsausübung | ggf. Entzug der Erlaubnis |
| **Arbeitsrechtlich** | Fehlverhalten im Arbeitsverhältnis | Abmahnung, Kündigung |

## Wer haftet?
- **Arzt:** Fehler in Diagnose, Verordnung, Akte
- **PT:** Fehler bei der Behandlung, Überschreiten der Kompetenzen, fehlende Zusatzqualifikation
- **Praxisinhaber:** eigenes Fehlverhalten und das seiner **Erfüllungsgehilfen** (Angestellte) „als hätte er es selbst begangen“

## Haftung aus Vertrag – Prüfschema
:::flow Voraussetzungen
1. Behandlungsvertrag :: Zwischen PT bzw. Klinik und Patient.
2. Pflichtverletzung :: z. B. unsachgemäße Technik, fehlende Überwachung sturzgefährdeter Patienten, fehlende Geräteeinweisung, unzureichende Aufklärung.
3. Schaden :: Körper-/Gesundheitsschaden, psychischer Schaden, Behandlungskosten.
4. Kausalität :: Der Schaden beruht auf der Pflichtverletzung (z. B. fehlende Händedesinfektion → Norovirus).
5. Verschulden :: Vorsatz (bewusst und gewollt) oder Fahrlässigkeit (Verletzung der verkehrsüblichen Sorgfalt – Maßstab: gewissenhafter, erfahrener PT).
6. Rechtswidrigkeit :: Entfällt bei Notwehr, Nothilfe, rechtfertigender Pflichtenkollision, Einwilligung.
7. Keine Verjährung :: 3 Jahre ab Kenntnis, spätestens 30 Jahre ab Pflichtverletzung.
:::

**Rechtsfolge:** **Schadensersatz** (Behandlungs- und Folgekosten: Verdienstausfall, Haushaltshilfe, Umbau …) und **Schmerzensgeld** (Ausgleich nicht messbarer Einbußen: Schmerzen, Narben, Lähmung).

## Beweislast
- **Grundsatz:** Wer einen Anspruch behauptet, muss ihn **beweisen** (Beweismittel: Augenschein, Urkunden, Zeugen, Sachverständige, Parteivernehmung).
- Wichtigstes Beweismittel: die **Dokumentation** (Urkunde). Lücken → **Beweiserleichterung** für den Patienten; Gegenbeweis möglich.
- **Beweislastumkehr** – der PT muss beweisen, dass kein Fehler vorlag: **Hygiene**, **Lagerungsschäden**, **Sturz bei Bewegungs-/Transportvorgang**, **defekte Geräte**, **unzureichend qualifiziertes Personal**, Suizid mangels Schutz, **grober Behandlungsfehler** (Fehler, der „schlechterdings nicht unterlaufen darf“).
`,
  cards: [
    ['Vier Sanktionsebenen bei Fehlverhalten?', 'Strafrechtlich, zivilrechtlich, berufsrechtlich, arbeitsrechtlich'],
    ['Wofür haftet der Praxisinhaber?', 'Für eigenes Verschulden und das seiner Erfüllungsgehilfen (Angestellten) wie für eigenes'],
    ['Voraussetzungen der Haftung aus Vertrag?', 'Vertrag, Pflichtverletzung, Schaden, Kausalität, Verschulden, Rechtswidrigkeit, keine Verjährung'],
    ['Vorsatz vs. Fahrlässigkeit?', 'Vorsatz: bewusstes und gewolltes Handeln. Fahrlässigkeit: Verletzung der verkehrsüblichen Sorgfalt'],
    ['Rechtfertigungsgründe?', 'Notwehr, Nothilfe, rechtfertigende Pflichtenkollision, Einwilligung'],
    ['Verjährung von Ansprüchen aus Pflichtverletzung?', '3 Jahre ab Kenntnis, unabhängig davon 30 Jahre ab Pflichtverletzung'],
    ['Schadensersatz vs. Schmerzensgeld?', 'Schadensersatz: Ersatz messbarer Kosten (Behandlung, Verdienstausfall …). Schmerzensgeld: Ausgleich nicht messbarer Einbußen (Schmerzen, Narben)'],
    ['Fallgruppen der Beweislastumkehr?', 'Hygiene, Lagerungsschäden, Sturz bei Bewegung/Transport, defekte Geräte, unqualifiziertes Personal, Suizid ohne Schutz, grober Behandlungsfehler'],
    ['Was ist ein grober Behandlungsfehler?', 'Eindeutiger Verstoß gegen bewährte Regeln – ein Fehler, der aus objektiver Sicht schlechterdings nicht unterlaufen darf']
  ],
  quiz: [
    { q: 'Welche Sanktion gehört zum Zivilrecht?', o: ['Freiheitsstrafe', 'Abmahnung', 'Schmerzensgeld', 'Entzug der Erlaubnis'], a: 2 },
    { q: 'Wann verjähren Ansprüche aus Pflichtverletzung regulär?', o: ['3 Jahre ab Kenntnis', '6 Monate', '10 Jahre ab Behandlung', 'nie'], a: 0 },
    { q: 'In welchem Fall gilt eine Beweislastumkehr zulasten des PT?', o: ['Patient klagt über Muskelkater', 'Patient vergisst den Termin', 'Patient zahlt nicht', 'Sturz des Patienten während einer Gehübung'], a: 3 },
    { q: 'Was ist Maßstab für Fahrlässigkeit?', o: ['der Durchschnittsbürger', 'ein gewissenhafter, erfahrener PT', 'der Patient', 'der Arzt'], a: 1 }
  ],
  oral: [
    { q: 'Ein Gymnastikball platzt während der Therapie, der Patient stürzt und bricht sich das Handgelenk. Wer haftet?', a: 'Prüfung der Haftung aus Vertrag: Vertrag, Pflichtverletzung (defektes Gerät, fehlende Kontrolle), Schaden, Kausalität, Verschulden. Bei **defekten Geräten** gilt **Beweislastumkehr** – Klinik/Praxis müssen nachweisen, dass sie ordnungsgemäß gehandelt haben. Laut Unterricht trifft die Verantwortung hier die **Einrichtung** (hätte berstsichere Bälle anschaffen müssen), nicht automatisch den PT; der Patient hat zivilrechtliche Ansprüche (Schadensersatz, Schmerzensgeld) gegen den Träger.' }
  ],
  sources: 'Unterrichtsfolien Pietsch (2024): Haftungsrecht.'
});

PHYSIO.topic({
  id: 'bgs-strafrecht',
  subject: 'bgs', lpe: 2, section: 'Haftung',
  title: 'Strafrechtliche Haftung und wichtige Straftatbestände',
  focus: 'Prüfschema der Strafbarkeit, Rechtsfolgen, Körperverletzung, Schutzbefohlene, Tötung/Sterbehilfe, Freiheitsberaubung, Abrechnungsbetrug, unterlassene Hilfeleistung, Urkundenfälschung, Ehrdelikte.',
  body: `
## Grundsätze
- Der **Staat** verfolgt (Polizei, Staatsanwaltschaft, Gerichte).
- **Keine Strafe ohne Gesetz** (Art. 103 GG).
- Grundlagen: StGB, Nebengesetze (BtMG, Transplantationsgesetz …), StPO.

:::flow Prüfung der Strafbarkeit
1. Objektiver Tatbestand :: Aktives Tun oder Unterlassen, das gegen ein Strafgesetz verstößt.
2. Subjektiver Tatbestand :: Vorsatz oder (wo strafbar) Fahrlässigkeit.
3. Rechtswidrigkeit :: Entfällt bei Einwilligung, Notwehr, Nothilfe, rechtfertigender Pflichtenkollision.
4. Schuld :: Entfällt u. a. bei Kindern unter 14, krankhafter seelischer Störung, tiefgreifender Bewusstseinsstörung, Notwehrexzess.
5. Rechtsfolge :: Geldstrafe (5–360 Tagessätze), Freiheitsstrafe (1 Monat bis 15 Jahre/lebenslang), Maßregeln (z. B. Berufsverbot bis 5 Jahre), Nebenstrafen.
:::

## Wichtige Straftatbestände
| Paragraf | Inhalt | Beispiel / Merke |
|---|---|---|
| **§ 223** vorsätzliche Körperverletzung | körperlich misshandeln oder an der Gesundheit schädigen; bis 5 Jahre | Schlag mit Gehhilfe |
| **§ 229** fahrlässige Körperverletzung | bis 3 Jahre | arterielle Kanüle beim ruckartigen Mobilisieren herausgerissen |
| **§ 228** Einwilligung | rechtfertigt, außer sittenwidrig | Behandlung mit Einwilligung |
| **§ 225** Misshandlung Schutzbefohlener | Quälen, rohes Misshandeln, böswillige Vernachlässigung von Minderjährigen oder wehrlosen Personen; 6 Monate–10 Jahre | Verwahrlosung |
| **§§ 211–222** Tötung | Mord, Totschlag, Tötung auf Verlangen (§ 216), fahrlässige Tötung (§ 222) | – |
| **§ 239** Freiheitsberaubung | Einsperren, Fixieren, Bettgitter, Therapietisch, Gurte, **Gehhilfe wegnehmen**, Sedierung | nur mit Einwilligung des einsichtsfähigen Patienten bzw. Betreuer/Eltern; dauerhaft: Genehmigung Betreuungs-/Familiengericht; Notwehr nur mildestes Mittel, solange der Angriff dauert |
| **§ 263** (Abrechnungs-)Betrug | nicht erbrachte Leistungen oder Leistungen ohne Qualifikation abrechnen | Heilmittelrichtlinie beachten |
| **§ 323c** unterlassene Hilfeleistung | bei Unglücksfällen nicht helfen, obwohl zumutbar; bis 1 Jahr | Sturz, Verbrennung, akute Erkrankung |
| **§ 267** Urkundenfälschung | nachträgliche, nicht gekennzeichnete Änderungen der Doku; Dokumentation nicht erfolgter Maßnahmen | – |
| **§§ 185–187** Ehrdelikte | Beleidigung, üble Nachrede (nicht erweislich wahr), Verleumdung (bewusst unwahr) | Mobbing ist kein eigener Straftatbestand |

## Hilfeleistungspflicht
- **Jeder** muss nach seinen Fähigkeiten helfen, soweit **zumutbar** (keine erhebliche Eigengefährdung – Selbstschutz vor Fremdschutz).
- **Garanten** (z. B. **PT im Dienst**, Ärzte, Pflege, Bademeister) sind **immer** zur Hilfe verpflichtet und müssen mehr leisten.
- Ersthelfer haften nicht für Kollateralschäden (z. B. Rippenbruch bei Reanimation) und sind gesetzlich unfallversichert.
- Lehnt ein **einsichtsfähiger, aufgeklärter** Patient Hilfe ab, entfällt die Pflicht (dokumentieren!).

## Sterbehilfe / Behandlungsabbruch (zulässig)
- Schmerzlinderung mit möglicher lebensverkürzender Nebenwirkung
- Verzicht auf / Abbruch lebenserhaltender Maßnahmen bei **dokumentiertem Willen**, gültiger **Patientenverfügung** oder Zustimmung des Betreuers/Bevollmächtigten mit Genehmigung des Gerichts
- BVerfG 2020: Recht auf selbstbestimmtes Sterben; niemand muss Suizidhilfe leisten.
`,
  cards: [
    ['Prüfschema der Strafbarkeit?', 'Objektiver Tatbestand, subjektiver Tatbestand (Vorsatz/Fahrlässigkeit), Rechtswidrigkeit, Schuld, Rechtsfolge'],
    ['Wann fehlt die Schuld?', 'Unter 14 Jahren, krankhafte seelische Störung, tiefgreifende Bewusstseinsstörung, Schuldausschließungsgründe (Notwehrexzess)'],
    ['Strafrahmen § 223 und § 229 StGB?', 'Vorsätzliche KV bis 5 Jahre; fahrlässige KV bis 3 Jahre (oder Geldstrafe)'],
    ['Was ist § 225 StGB?', 'Misshandlung von Schutzbefohlenen (Minderjährige, wehrlose Personen): Quälen, roh misshandeln, böswillige Vernachlässigung'],
    ['Beispiele für Freiheitsberaubung im Klinikalltag?', 'Einschließen, Fixieren, Bettgitter, Therapietisch, Gurte, Gehhilfe wegnehmen, Sedierung'],
    ['Wann sind freiheitsentziehende Maßnahmen erlaubt?', 'Mit Einwilligung des einsichtsfähigen Patienten bzw. Betreuer/Eltern; dauerhaft mit Genehmigung des Gerichts; bei Notwehr nur mildestes Mittel'],
    ['Was ist Abrechnungsbetrug?', 'Abrechnung nicht erbrachter Leistungen oder von Leistungen ohne die nötige Qualifikation (§ 263 StGB)'],
    ['Wer ist Garant bei der Hilfeleistung?', 'Personen mit besonderer Schutzpflicht, z. B. PT, Ärzte, Pflege im Dienst – immer zur Hilfe verpflichtet'],
    ['Wann entfällt die Hilfeleistungspflicht?', 'Bei Unzumutbarkeit (erhebliche Eigengefahr) oder wenn ein einsichtsfähiger, aufgeklärter Patient ablehnt'],
    ['Wann liegt Urkundenfälschung in der Doku vor?', 'Nicht gekennzeichnete nachträgliche Änderungen oder Dokumentation nicht erfolgter Maßnahmen'],
    ['Üble Nachrede vs. Verleumdung?', 'Üble Nachrede: ehrenrührige Tatsache, nicht erweislich wahr. Verleumdung: bewusst unwahre Tatsache'],
    ['Zulässige Formen der Sterbehilfe?', 'Schmerzlinderung mit möglicher Lebensverkürzung; Abbruch lebenserhaltender Maßnahmen nach Patientenwillen/-verfügung']
  ],
  quiz: [
    { q: 'Ab welchem Alter ist man strafmündig?', o: ['7', '18', '16', '14'], a: 3 },
    { q: 'Welche Maßnahme kann eine Freiheitsberaubung sein?', o: ['Gangschulung mit Rollator', 'Wegnehmen des Rollators', 'Lagerung im Bett mit Einwilligung', 'Hilfe beim Aufstehen'], a: 1 },
    { q: 'Was regelt § 323c StGB?', o: ['unterlassene Hilfeleistung', 'Betrug', 'Beleidigung', 'Schweigepflicht'], a: 0 },
    { q: 'Ein PT trägt eine nie durchgeführte Aufklärung in die Akte ein. Was kann vorliegen?', o: ['Beleidigung', 'Notwehr', 'Urkundenfälschung', 'Freiheitsberaubung'], a: 2 },
    { q: 'Was gilt bei Notwehr gegen einen verwirrten, schlagenden Patienten?', o: ['beliebige Mittel', 'Fixierung immer erlaubt', 'keine Abwehr erlaubt', 'mildestes Mittel, nur solange der Angriff dauert'], a: 3 }
  ],
  oral: [
    { q: 'Ein 89-jähriger Patient will von der „jungen“ Physiotherapeutin nicht behandelt werden. Wie verhält sie sich?', a: 'Die Behandlung braucht die **Einwilligung** des einsichtsfähigen Patienten – gegen seinen Willen wäre sie eine **Körperverletzung**. Sie respektiert die Ablehnung, klärt ggf. über Folgen auf, **dokumentiert** die Verweigerung und informiert den Praxisinhaber bzw. Arzt; evtl. später erneut anbieten oder Kollegen einplanen.' }
  ],
  sources: 'Unterrichtsfolien Pietsch (2024): Strafrechtliche Haftung.'
});

PHYSIO.topic({
  id: 'bgs-arbeitsrecht',
  subject: 'bgs', lpe: 3, section: 'Individualarbeitsrecht',
  title: 'Arbeitsrecht: Vertrag, Pflichten, Arbeitszeit, Schutzgesetze, Kündigung, Zeugnis',
  focus: 'Arbeitsvertrag, Bewerbung/AGG, Befristung und Teilzeit, Haupt- und Nebenpflichten, Direktionsrecht, Krankheit, Arbeitnehmerhaftung, ArbZG, JArbSchG, MuSchG, Kündigung, Arbeitszeugnis.',
  body: `
## Arbeitsvertrag
- regelt die Beziehung **Arbeitnehmer ↔ Arbeitgeber**; mündlich oder schriftlich möglich
- **schriftlich** zwingend: **Ausbildungsvertrag** (§ 10 BBiG), **Befristung** (§ 14 TzBfG)
- **Bewerbung:** keine Offenbarungspflicht, außer bei Eigenschaften, die die Arbeit unmöglich machen (z. B. Bandscheibenvorfall ohne Hebefähigkeit); Fragen nur mit Arbeitsplatzbezug; **AGG** verbietet Benachteiligung wegen Rasse, ethnischer Herkunft, Geschlecht, Religion, Behinderung, Alter, sexueller Identität

## Befristung und Teilzeit (TzBfG)
| | Regel |
|---|---|
| **ohne Sachgrund** | max. **2 Jahre**, bis zu **3 Verlängerungen** (Neugründung 4 J., ab 52 J. 5 J.) |
| **mit Sachgrund** | z. B. Vertretung (Elternzeit), Erprobung, nach Ausbildung, vorübergehender Bedarf, Saison |
| **Form** | nur **schriftlich** wirksam – sonst **unbefristet**; Probezeit max. 6 Monate |
| **Teilzeitanspruch** | nach > 6 Monaten bei > 15 AN; **Brückenteilzeit** (1–5 Jahre) bei > 45 AN |
| **Arbeit auf Abruf** | ohne Regel 20 h/Woche, mind. 3 h am Stück; Ankündigung **4 Tage** vorher |

## Pflichten
- **Hauptpflichten** (§ 611 BGB): AN **Arbeitsleistung** (höchstpersönlich), AG **Vergütung**
- **Nebenpflichten AN:** Treue, Verschwiegenheit, keine Rufschädigung, unverzügliche Krankmeldung, keine ungenehmigte Nebentätigkeit/Wettbewerb, keine Geldgeschenke annehmen, ordentliches Auftreten, **Überlastungsanzeige**
- **Nebenpflichten AG:** **Fürsorge**, Gesundheitsschutz, Arbeitssicherheit, Schutz von Eigentum, Persönlichkeitsrechte, Einsicht in Personalakte, Zeugnis, Gleichbehandlung
- **Direktionsrecht** (§ 106 GewO): Inhalt, Ort, Zeit nach **billigem Ermessen**; Grenzen durch Vertrag, Gesetze (MuSchG, ArbZG …), Tarifvertrag; **kein** einseitiges Anordnen von Überstunden (außer Notfall); Dienstplan nur einvernehmlich änderbar
- **Bereitschaftsdienst = Arbeitszeit**; **Rufbereitschaft** grundsätzlich nicht (außer extrem kurze Reaktionszeit, EuGH 2018)

## Krankheit (EFZG)
- **unverzüglich** melden; bei > 3 Tagen ärztlich feststellen lassen (eAU – AG ruft Daten bei der Kasse ab)
- keine Aktivitäten, die die Genesung gefährden

## Arbeitnehmerhaftung
| Verschulden | Haftung gegenüber AG |
|---|---|
| Vorsatz / grobe Fahrlässigkeit | **voll** |
| mittlere Fahrlässigkeit | **anteilig** (quotale Teilung) |
- Personenschäden von Kollegen trägt die **gesetzliche Unfallversicherung** (außer Vorsatz/Arbeitsweg)
- gegenüber Dritten (Patienten) haften AG und AN **gesamtschuldnerisch**

## Arbeitszeit- und Schutzgesetze
| Gesetz | Wichtigste Regeln |
|---|---|
| **ArbZG** | werktäglich **8 h**, bis **10 h**, wenn im Schnitt von 6 Monaten/24 Wochen 8 h; Pause **30 min** bei > 6–9 h, **45 min** bei > 9 h; spätestens nach 6 h; Teilpausen ≥ 15 min |
| **JArbSchG** | Pause spätestens nach **4,5 h**; 30 min bei > 4,5–6 h, **60 min** bei > 6 h; keine Nachtarbeit (20–6 Uhr); mind. 2 freie Sonntage/Monat |
| **MuSchG** | **6 Wochen vor** Entbindung nur auf Wunsch; **8 Wochen nach** Entbindung Verbot (12 bei Früh-/Mehrlingsgeburt, Behinderung); keine Lasten > 5 kg regelmäßig; nach dem 5. Monat nicht > 4 h stehen; keine Nacht-/Mehrarbeit; Kündigungsschutz |

## Beendigung
- **Aufhebungsvertrag:** einvernehmlich, keine Fristen – Achtung **Sperrzeit** beim Arbeitslosengeld
- **Abmahnung** bei Pflichtverletzung (Voraussetzung für verhaltensbedingte Kündigung)
- **ordentliche Kündigung:** personen-, verhaltens- (nach schriftlicher Abmahnung) oder betriebsbedingt (KSchG ab > 10 AN, Sozialauswahl)
- **Fristen:** **4 Wochen zum 15. oder Monatsende**; Probezeit **2 Wochen**; für AG verlängert mit Betriebszugehörigkeit (2 J. → 1 Monat, 5 J. → 2 Monate …)
- **außerordentliche (fristlose) Kündigung:** wichtiger Grund (Diebstahl, Verletzung der Schweigepflicht, Patientenmisshandlung), **binnen 2 Wochen** ab Kenntnis
- **Kündigungsverbote:** Betriebs-/Personalrat, Schwangerschaft, Elternzeit, Schwerbehinderung ohne Integrationsamt

## Arbeitszeugnis – Zufriedenheitsformel
| Formulierung | Note |
|---|---|
| „stets zu unserer **vollsten** Zufriedenheit“ | sehr gut |
| „stets zu unserer **vollen** Zufriedenheit“ | gut |
| „zu unserer **vollen** Zufriedenheit“ | befriedigend |
| „hat sich **bemüht** …“ | ungenügend |
Versteckte Kritik: Selbstverständlichkeiten loben, Aussagen weglassen, Passiv („wurde eingesetzt“).
`,
  cards: [
    ['Welche Arbeitsverträge müssen schriftlich sein?', 'Ausbildungsvertrag (§ 10 BBiG) und Befristungsabrede (§ 14 TzBfG)'],
    ['Folge einer nicht schriftlich vereinbarten Befristung?', 'Das Arbeitsverhältnis gilt als unbefristet'],
    ['Befristung ohne Sachgrund – Grenzen?', 'Max. 2 Jahre, bis zu 3 Verlängerungen (Neugründung 4, ab 52 Jahren 5 Jahre)'],
    ['Was verbietet das AGG?', 'Benachteiligung wegen Rasse, ethnischer Herkunft, Geschlecht, Religion/Weltanschauung, Behinderung, Alter, sexueller Identität'],
    ['Hauptpflichten im Arbeitsverhältnis?', 'AN: Arbeitsleistung; AG: Vergütung (§ 611 BGB)'],
    ['Nebenpflichten des Arbeitgebers?', 'Fürsorge, Gesundheits- und Arbeitsschutz, Eigentumsschutz, Persönlichkeitsrechte, Einsicht Personalakte, Zeugnis, Gleichbehandlung'],
    ['Was ist das Direktionsrecht?', '§ 106 GewO: AG bestimmt Inhalt, Ort, Zeit der Arbeit nach billigem Ermessen – begrenzt durch Vertrag, Gesetz, Tarif'],
    ['Bereitschaftsdienst vs. Rufbereitschaft?', 'Bereitschaftsdienst (im Betrieb) ist Arbeitszeit; Rufbereitschaft (Ort frei wählbar) grundsätzlich nicht'],
    ['Haftung des AN gegenüber dem AG?', 'Vorsatz und grobe Fahrlässigkeit voll, mittlere Fahrlässigkeit anteilig'],
    ['Pausen nach ArbZG?', '30 min bei > 6 bis 9 h, 45 min bei > 9 h; spätestens nach 6 h; Teilpausen mind. 15 min'],
    ['Höchstarbeitszeit nach ArbZG?', '8 h werktäglich, bis 10 h, wenn im Schnitt von 6 Monaten/24 Wochen 8 h nicht überschritten werden'],
    ['Pausen nach JArbSchG?', 'Spätestens nach 4,5 h; 30 min bei > 4,5–6 h, 60 min bei > 6 h'],
    ['Mutterschutzfristen?', '6 Wochen vor der Entbindung (nur freiwillige Arbeit), 8 Wochen danach Beschäftigungsverbot (12 bei Früh-/Mehrlingsgeburt, Behinderung des Kindes)'],
    ['Ordentliche Kündigungsfrist in den ersten 2 Jahren?', '4 Wochen zum 15. oder zum Monatsende; in der Probezeit 2 Wochen'],
    ['Frist für die fristlose Kündigung?', 'Binnen 2 Wochen ab Kenntnis des wichtigen Grundes'],
    ['Voraussetzung der verhaltensbedingten Kündigung?', 'Vorherige schriftliche Abmahnung wegen gleichartiger Pflichtverletzung'],
    ['Zeugnisformel „stets zu unserer vollen Zufriedenheit“?', 'Note gut']
  ],
  quiz: [
    { q: 'Wie lange darf ohne Sachgrund höchstens befristet werden (Regelfall)?', o: ['6 Monate', '2 Jahre', '5 Jahre', 'unbegrenzt'], a: 1 },
    { q: 'Wie lang ist die Pause bei 7 Stunden Arbeitszeit (Erwachsene)?', o: ['15 min', '45 min', '30 min', '60 min'], a: 2 },
    { q: 'Wie lange gilt das Beschäftigungsverbot nach der Entbindung in der Regel?', o: ['8 Wochen', '2 Wochen', '6 Monate', '1 Jahr'], a: 0 },
    { q: 'Ein AN beschädigt grob fahrlässig ein Gerät. Wie haftet er gegenüber dem AG?', o: ['gar nicht', 'zur Hälfte', 'nur bis 100 €', 'voll'], a: 3 },
    { q: 'Was ist ein wichtiger Grund für eine fristlose Kündigung?', o: ['einmal 5 Minuten zu spät', 'Verletzung der Schweigepflicht', 'Krankheit', 'Urlaubsantrag'], a: 1 },
    { q: 'Welche Zeugnisformulierung entspricht „sehr gut“?', o: ['„stets zu unserer vollsten Zufriedenheit“', '„zu unserer Zufriedenheit“', '„hat sich bemüht“', '„zu unserer vollen Zufriedenheit“'], a: 0 }
  ],
  oral: [
    { q: 'Ihr Chef ruft Sie an Ihrem freien Tag an und verlangt, dass Sie sofort kommen. Müssen Sie?', a: 'Im **Frei** befindet sich der AN in der Ruhezeit; das **Direktionsrecht** umfasst kein einseitiges Anordnen von Mehrarbeit. Der AG muss Ausfälle organisatorisch abfangen (Personalpool, Rufbereitschaft). Ausnahme: echter **Notfall** (unvorhersehbar, nicht anders abwendbar, z. B. Katastrophe, mehrere Kollegen erkranken im Dienst). Sonst keine Pflicht.' }
  ],
  sources: 'Unterrichtsfolien Pietsch (2024): Arbeitsrechtliche Grundlagen.'
});
