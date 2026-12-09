/* Physiologie: Fließschemata mit aufeinander aufbauenden Erläuterungen.
 * Abbildungen aus deinen Physiologie-Unterlagen (img/phy/, nur für den eigenen Gebrauch).
 * Syntax: „:::flow Titel“, je Zeile „Schritt :: Erläuterung“, Ende „:::“ – in der App Schritt für Schritt aufdeckbar. */

PHYSIO.extend('phys-muskel-kontraktion', { body: `
## Fließschema: Von der Erregung zur Kontraktion
![Neuromuskuläre Übertragung an der motorischen Endplatte (aus deinen Unterlagen)](img/phy/motorische-endplatte.jpg)

:::flow Elektromechanische Kopplung – Schritt für Schritt
Aktionspotenzial am α-Motoneuron :: Das AP läuft das Axon entlang bis zur präsynaptischen Endigung der motorischen Endplatte.
Ca²⁺-Einstrom in die Präsynapse :: Spannungsgesteuerte Ca²⁺-Kanäle öffnen sich – Ca²⁺ löst die Fusion der Vesikel mit der Membran aus.
Acetylcholin in den synaptischen Spalt :: ACh diffundiert zur subsynaptischen Membran und bindet an nikotinerge ACh-Rezeptoren (Ionenkanäle).
Endplattenpotenzial :: Na⁺ strömt ein → lokale Depolarisation; sie ist immer überschwellig (1:1-Übertragung).
Muskel-Aktionspotenzial :: Breitet sich über das Sarkolemm aus und dringt über die T-Tubuli tief in die Faser ein.
Ca²⁺-Freisetzung aus dem sarkoplasmatischen Retikulum :: Spannungssensor (DHP-Rezeptor) im T-Tubulus öffnet mechanisch den Ryanodin-Rezeptor des SR.
Ca²⁺ bindet an Troponin C :: Tropomyosin verschiebt sich und gibt die Myosin-Bindungsstellen am Aktin frei.
Querbrückenzyklus :: Myosinkopf (mit ADP + Pᵢ) bindet → Kraftschlag (Pᵢ/ADP werden frei) → ATP löst den Kopf → ATP-Spaltung spannt ihn neu. Solange Ca²⁺ und ATP da sind, wiederholt sich das.
Erschlaffung :: Acetylcholinesterase baut ACh ab, die Ca²⁺-ATPase (SERCA) pumpt Ca²⁺ unter ATP-Verbrauch ins SR zurück → Tropomyosin deckt die Bindungsstellen wieder ab.
:::

![T-Tubulus-System und sarkoplasmatisches Retikulum](img/phy/t-tubulus-sr.jpg)
![Querbrückenzyklus](img/phy/querbrueckenzyklus.jpg)

> **Darauf baut es auf:** Ohne ATP löst sich der Myosinkopf nicht mehr vom Aktin – **Totenstarre (Rigor mortis)**. ATP wird also nicht für den Kraftschlag selbst, sondern für das **Lösen** und **Spannen** des Kopfes und für das **Zurückpumpen** von Ca²⁺ gebraucht.

## Fließschema: Aufbau vom Muskel zum Sarkomer
![Vom Muskel zur Myofibrille und zum Sarkomer](img/phy/sarkomer.jpg)

:::flow Hierarchie des Skelettmuskels
Muskel :: von Epimysium (Faszie) umhüllt, über Sehnen am Knochen befestigt.
Muskelfaserbündel :: vom Perimysium umgeben – sichtbar als „Fleischfaser“.
Muskelfaser (Muskelzelle) :: vielkernige Riesenzelle, vom Endomysium umgeben, Zellmembran = Sarkolemm.
Myofibrille :: Längsbündel aus hintereinander geschalteten Sarkomeren.
Sarkomer :: kleinste kontraktile Einheit von Z-Scheibe zu Z-Scheibe (ca. 2–2,2 µm in Ruhe): A-Bande (Myosin), I-Bande (nur Aktin), H-Zone (nur Myosin), M-Linie.
Myofilamente :: dicke Myosin- und dünne Aktinfilamente (mit Troponin, Tropomyosin) gleiten aneinander vorbei – die Filamente selbst verkürzen sich nicht (Gleitfilamenttheorie).
:::
` });

PHYSIO.extend('phys-muskel-mechanik', { body: `
## Fließschema: Wie der Körper die Muskelkraft abstuft
:::flow Kraftabstufung
Kraftbedarf steigt :: Das ZNS muss mehr Kraft erzeugen, z. B. beim Heben einer schwereren Last.
Rekrutierung (räumliche Summation) :: Es werden zusätzliche motorische Einheiten zugeschaltet – nach dem **Größenprinzip (Henneman)** erst kleine (Typ I), dann große (Typ II).
Frequenzierung (zeitliche Summation) :: Die Entladungsfrequenz der Motoneurone steigt.
Einzelzuckung → Superposition :: Trifft ein neuer Reiz, bevor der Muskel erschlafft ist, addieren sich die Zuckungen.
Unvollständiger Tetanus :: Bei mittleren Frequenzen „zittert“ die Kraftkurve auf hohem Niveau.
Vollständiger (glatter) Tetanus :: Bei hoher Frequenz verschmelzen die Zuckungen – maximale Kraft der Einheit.
:::
![Einzelzuckung, Superposition und Tetanus](img/phy/summation-tetanus.jpg)

## Fließschema: Kraft-Längen-Beziehung
![Kraft-Längen-Diagramm](img/phy/kraft-laenge.jpg)

:::flow Warum die Ausgangslänge die Kraft bestimmt
Mittlere Sarkomerlänge (ca. 2,0–2,2 µm) :: Optimale Überlappung von Aktin und Myosin → maximal viele Querbrücken → maximale aktive Kraft.
Stark verkürzter Muskel :: Aktinfilamente überlappen sich gegenseitig, Myosin stößt an die Z-Scheiben → weniger Kraft (aktive Insuffizienz).
Stark gedehnter Muskel :: Kaum noch Überlappung → wenige Querbrücken → aktive Kraft sinkt, dafür steigt die passive Spannung (Titin, Bindegewebe).
Bedeutung für die Therapie :: Kräftigung in mittlerer Gelenkstellung ist am effektivsten; Dehnstellung belastet passive Strukturen.
:::
` });

PHYSIO.extend('phys-glatte-muskulatur', { body: `
## Fließschema: Kontraktion der glatten Muskulatur
![Glatte Muskulatur – Typen und Regulation](img/phy/glatte-muskulatur.jpg)

:::flow Ca²⁺-Calmodulin-Weg
Reiz :: Dehnung, Hormone (z. B. Oxytocin), Transmitter des vegetativen Nervensystems oder Schrittmacherzellen.
Ca²⁺-Anstieg im Zytosol :: Ca²⁺ strömt v. a. von außen ein (wenig SR, keine T-Tubuli).
Ca²⁺ bindet an Calmodulin :: (statt an Troponin wie beim Skelettmuskel).
Aktivierung der Myosin-Leichtketten-Kinase (MLCK) :: Sie phosphoryliert die leichten Ketten des Myosins.
Querbrückenzyklus :: langsam, aber sehr ökonomisch – „Latch-Zustand“ erlaubt lange Dauerkontraktion mit wenig ATP (z. B. Gefäßtonus).
Erschlaffung :: Ca²⁺ sinkt, Myosin-Phosphatase entfernt das Phosphat.
:::
![Vergleich Skelett-, glatte und Herzmuskulatur](img/phy/vergleich-muskeltypen.jpg)
` });

PHYSIO.extend('phys-energiebereitstellung', { body: `
## Fließschema: Energiebereitstellung im zeitlichen Ablauf
![Anteil der Energiebereitstellungswege über die Belastungsdauer](img/phy/energiebereitstellung-zeit.jpg)

:::flow Von der ersten Sekunde bis zur Ausdauerleistung
ATP-Speicher :: reicht nur für ca. 2–3 Sekunden maximaler Arbeit.
Kreatinphosphat (anaerob-alaktazid) :: Kreatinkinase regeneriert ATP blitzschnell – bis ca. 6–10 s (Sprint, Sprung, Wurf).
Anaerobe Glykolyse (anaerob-laktazid) :: Glukose → Pyruvat → Laktat; schnell, aber nur 2 ATP pro Glukose; dominiert bis ca. 60–90 s (400-m-Lauf). Laktat/H⁺ häufen sich an → Ermüdung.
Aerobe Glykolyse :: Pyruvat → Acetyl-CoA → Citratzyklus → Atmungskette in den Mitochondrien: ca. 32 ATP pro Glukose; braucht Sauerstoff, Anlaufzeit ca. 1–2 min.
Aerobe Fettverbrennung (β-Oxidation) :: liefert die meiste Energie pro Molekül, ist aber am langsamsten – dominiert bei langer, moderater Belastung.
Laktat wird wieder verwertet :: im Herzmuskel oder in der Leber (Cori-Zyklus) zu Glukose aufgebaut.
:::
![Zusammenspiel von Glykolyse, β-Oxidation, Citratzyklus und Atmungskette](img/phy/citratzyklus.jpg)

> **Prüfungstipp:** Die Systeme laufen nicht nacheinander „an und aus“, sondern **überlappend** – es ändert sich nur, welches den größten Anteil hat.
` });

PHYSIO.extend('phys-waerme', { body: `
## Fließschema: Thermoregulation als Regelkreis
![Regelkreis am Beispiel der Raumtemperatur](img/phy/regelkreis-temperatur.jpg)

:::flow Was passiert bei Kälte?
Störgröße :: kalte Umgebung → Wärmeverlust, die Kerntemperatur droht zu sinken.
Fühler (Messglied) :: Kälterezeptoren der Haut und Thermorezeptoren im Körperkern melden den Istwert.
Regler :: Hypothalamus vergleicht Istwert mit dem Sollwert (ca. 37 °C).
Stellglieder – Wärme sparen :: Vasokonstriktion der Hautgefäße, Gegenstromprinzip in den Extremitäten, Gänsehaut, Verhalten (Kleidung).
Stellglieder – Wärme bilden :: Muskeltonus ↑, Kältezittern, zitterfreie Thermogenese (braunes Fett), Schilddrüsenhormone.
Regelgröße wieder im Sollbereich :: negative Rückkopplung – die Gegenregulation wird zurückgefahren.
:::

:::flow Was passiert bei Hitze bzw. Belastung?
Kerntemperatur steigt :: z. B. durch Muskelarbeit (ca. 75 % der Energie werden zu Wärme).
Hypothalamus registriert Abweichung :: Sollwert bleibt bei ca. 37 °C.
Vasodilatation der Haut :: mehr Blut fließt an die Oberfläche → Wärmeabgabe durch Strahlung, Konvektion, Leitung.
Schwitzen :: Verdunstung ist der wirksamste Weg, wenn die Umgebung wärmer als die Haut ist.
Grenze :: Bei hoher Luftfeuchtigkeit verdunstet Schweiß schlecht → Gefahr der Hitzeerschöpfung.
:::
![Gegenstrom-Wärmeaustausch in den Extremitäten](img/phy/waermeaustausch-gegenstrom.jpg)

:::flow Fieber – der Sollwert wird verstellt
Pyrogene :: Bakterienbestandteile und Zytokine (IL-1, IL-6, TNF) aus Immunzellen.
Prostaglandin E₂ im Hypothalamus :: verstellt den Sollwert nach oben (z. B. auf 39 °C).
Fieberanstieg :: Körper „friert“ trotz normaler Temperatur → Schüttelfrost, Vasokonstriktion.
Fieberplateau :: Ist- und Sollwert stimmen überein.
Fieberabfall :: Sollwert sinkt → Schwitzen, Vasodilatation. In der Physiotherapie: keine Belastung bei Fieber.
:::
` });

PHYSIO.extend('phys-niere', { body: `
## Fließschema: Vom Blut zum Urin
![Nephron schematisch](img/phy/nephron.jpg)

:::flow Harnbildung entlang des Nephrons
Nierendurchblutung :: ca. 20 % des Herzzeitvolumens (ca. 1,2 l Blut/min) fließen über das Vas afferens zum Glomerulus.
Glomeruläre Filtration :: effektiver Filtrationsdruck ca. 10 mmHg (hydrostatischer Druck minus onkotischer Druck minus Kapseldruck) → GFR ca. 120 ml/min ≈ 180 l Primärharn pro Tag. Zellen und große Eiweiße bleiben im Blut.
Proximaler Tubulus :: holt ca. 65 % von Wasser und Na⁺ zurück, Glukose und Aminosäuren vollständig; sezerniert H⁺.
Henle-Schleife :: Gegenstromprinzip: absteigender Teil wasserdurchlässig, aufsteigender Teil pumpt NaCl aktiv heraus → hohe Osmolalität im Mark.
Distaler Tubulus :: Feinregulation von Na⁺, K⁺, Ca²⁺ – Angriffsort von Aldosteron (Na⁺-Rückresorption, K⁺-Ausscheidung) und Parathormon.
Sammelrohr :: ADH baut Aquaporine ein → Wasser folgt dem osmotischen Gradienten ins Mark → konzentrierter Harn.
Endharn :: ca. 1,5 l pro Tag (≈ 1 % des Primärharns) über Nierenbecken, Harnleiter in die Blase.
:::
![Glomeruläre Filtration – Druckverhältnisse](img/phy/glomerulaere-filtration.jpg)
![Transportprozesse entlang des Nephrons](img/phy/transport-nephron.jpg)

> **Darauf baut es auf:** Die **Autoregulation** (Bayliss-Effekt, tubuloglomeruläre Rückkopplung) hält die GFR zwischen ca. 80 und 180 mmHg Blutdruck konstant. Fällt der Druck darunter (Schock), sinkt die Filtration – Gefahr des Nierenversagens.
` });

PHYSIO.extend('phys-wasser-elektrolyt', { body: `
## Fließschema: Renin-Angiotensin-Aldosteron-System (RAAS)
![RAAS – Übersicht](img/phy/raas.jpg)

:::flow Was passiert, wenn Blutdruck oder Volumen fallen?
Auslöser :: Blutdruck ↓, Volumen ↓ oder Na⁺ ↓ im distalen Tubulus (Macula densa); Sympathikus aktiviert zusätzlich.
Renin :: wird aus den granulierten Zellen des juxtaglomerulären Apparats freigesetzt.
Angiotensinogen → Angiotensin I :: Renin spaltet das in der Leber gebildete Angiotensinogen.
Angiotensin I → Angiotensin II :: durch ACE (Angiotensin-Converting-Enzym), v. a. in der Lunge.
Wirkungen von Angiotensin II :: starke Vasokonstriktion, Aldosteron-Ausschüttung aus der Nebennierenrinde, ADH-Freisetzung, Durst.
Aldosteron :: Na⁺- (und damit Wasser-)Rückresorption im distalen Tubulus/Sammelrohr, K⁺-Ausscheidung.
Ergebnis :: Volumen und Blutdruck steigen → Renin wird gehemmt (negative Rückkopplung). ACE-Hemmer setzen hier an.
:::

## Fließschema: ADH (Adiuretin) und Durst
![ADH-Regulation](img/phy/adh.jpg)

:::flow Was passiert bei Wassermangel?
Plasmaosmolalität ↑ :: z. B. durch Schwitzen oder zu wenig Trinken.
Osmorezeptoren im Hypothalamus :: registrieren schon ca. 1–2 % Anstieg; zusätzlich melden Barorezeptoren ein Volumendefizit.
ADH aus dem Hypophysenhinterlappen :: gebildet im Hypothalamus, gespeichert im HHL.
Aquaporine im Sammelrohr :: werden eingebaut → mehr Wasser wird zurückgeholt.
Durst :: Trinkverhalten ergänzt die Regulation.
Ergebnis :: konzentrierter Urin, Osmolalität sinkt wieder. Gegenspieler bei Volumenüberschuss: ANP aus dem Herzvorhof (Natriurese).
:::
![Regulation von Volumen und Osmolalität im Zusammenspiel](img/phy/regulation-volumen-osmolalitaet.jpg)
![Wasserrückresorption und -ausscheidung](img/phy/wasserresorption.jpg)
` });

PHYSIO.extend('phys-saeure-basen', { body: `
## Fließschema: Kompensation einer metabolischen Azidose
![Bildung, Pufferung und Ausscheidung von Säuren](img/phy/saeure-basen.jpg)

:::flow Von der Säurebelastung zur Kompensation
Säurebelastung :: z. B. Laktat bei intensiver Belastung, Ketonkörper beim entgleisten Diabetes, Niereninsuffizienz.
Sofort: Puffer :: Bicarbonat fängt H⁺ ab: H⁺ + HCO₃⁻ → H₂CO₃ → CO₂ + H₂O; außerdem Hämoglobin-, Protein- und Phosphatpuffer.
Atemzentrum wird gereizt :: H⁺ und CO₂ stimulieren die Chemorezeptoren.
Respiratorische Kompensation (Minuten) :: vertiefte, beschleunigte Atmung (Kussmaul-Atmung) → mehr CO₂ wird abgeatmet → pH steigt Richtung 7,4.
Renale Kompensation (Stunden bis Tage) :: Niere scheidet vermehrt H⁺ (als NH₄⁺ und H₂PO₄⁻) aus und bildet neues HCO₃⁻.
Ergebnis :: pH wieder im Normbereich 7,35–7,45, Pufferbasen aufgefüllt.
:::

> **Umgekehrt:** Bei einer **respiratorischen** Störung (z. B. COPD → CO₂-Retention → respiratorische Azidose) kompensiert die **Niere** über HCO₃⁻-Rückhalt.
` });

PHYSIO.extend('phys-wundheilung', { body: `
## Fließschema: Phasen der Wundheilung und was die Physiotherapie daraus macht
![Phasen der Wundheilung](img/phy/wundheilung-phasen.jpg)

:::flow Wundheilung von der Verletzung bis zur belastbaren Narbe
Verletzung :: Gefäße und Gewebe werden zerstört.
Blutstillung (Minuten) :: Vasokonstriktion, Thrombozytenpfropf, Gerinnung → Fibrinnetz als provisorische Matrix.
Entzündungs-/Exsudationsphase (ca. Tag 0–5) :: Rötung, Schwellung, Wärme, Schmerz; Granulozyten und Makrophagen räumen auf und setzen Wachstumsfaktoren frei. Physio: schützen, Entzündung nicht verstärken, Ödem reduzieren.
Proliferationsphase (ca. Tag 5–21) :: Fibroblasten bilden Kollagen Typ III, Granulationsgewebe, Angiogenese, Wundkontraktion. Gewebe ist noch wenig belastbar. Physio: dosierte Bewegung im schmerzfreien Bereich, um die Fasern auszurichten.
Remodellierungsphase (ab ca. Tag 21 bis über 1 Jahr) :: Kollagen III wird zu stabilem Kollagen I umgebaut und entlang der Zugrichtung ausgerichtet. Physio: zunehmend belasten – die Belastung bestimmt die Faserausrichtung.
Belastbare Narbe :: erreicht nur ca. 70–80 % der ursprünglichen Festigkeit.
:::
![Wundheilung als Ablauf mit Inhalten der Phasen](img/phy/wundheilung-schema.jpg)
` });

PHYSIO.extend('phys-knorpel', { body: `
## Fließschema: Wie sich Gelenkknorpel ernährt
![Aufbau des Gelenkknorpels (Zonen)](img/phy/gelenkknorpel.jpg)

:::flow Der Knorpel als Schwamm
Knorpel hat keine Gefäße :: Chondrozyten werden nur durch Diffusion aus der Synovia versorgt.
Belastung (Kompression) :: Wasser wird aus der Matrix (Proteoglykane) herausgepresst – mit Stoffwechselprodukten.
Entlastung :: Proteoglykane ziehen Wasser mit Nährstoffen wieder an.
Wechsel von Be- und Entlastung :: ist der „Motor“ der Ernährung – darum Bewegung statt Ruhigstellung.
Immobilisation oder Dauerdruck :: Ernährung bricht ein → Proteoglykanverlust, Knorpel wird weicher, Arthroserisiko steigt.
:::
` });

PHYSIO.extend('phys-blut', { body: `
## Fließschema: Erythropoese und Abbau
![Zusammensetzung des Blutes](img/phy/blut-zusammensetzung.jpg)

:::flow Vom Sauerstoffmangel zum neuen Erythrozyten
O₂-Mangel im Gewebe :: z. B. Höhenaufenthalt, Blutverlust, Anämie.
Niere bildet Erythropoetin (EPO) :: Fühler für den O₂-Gehalt sitzen in der Niere.
Rotes Knochenmark :: Stammzellen werden zur Erythropoese angeregt (braucht Eisen, Vitamin B₁₂, Folsäure).
Retikulozyten im Blut :: junge Erythrozyten – ihr Anstieg zeigt eine gesteigerte Blutbildung.
Erythrozyten (ca. 120 Tage) :: transportieren O₂ mit Hämoglobin.
Abbau in Milz und Leber :: Hämoglobin → Eisen (wird recycelt) und Bilirubin (über die Galle ausgeschieden).
:::
` });

PHYSIO.extend('phys-haemostase-blutgruppen', { body: `
## Fließschema: Blutstillung und Gerinnung
![Gerinnungskaskade](img/phy/gerinnung.jpg)

:::flow Von der Gefäßverletzung zum stabilen Thrombus
Gefäßverletzung :: Kollagen der Gefäßwand liegt frei, Gewebsfaktor (Tissue Factor) wird frei.
Vasokonstriktion :: reflektorisch und durch Serotonin/Thromboxan der Thrombozyten.
Thrombozytenadhäsion :: über den von-Willebrand-Faktor an Kollagen.
Thrombozytenaggregation :: weißer Thrombus – primäre Hämostase (Blutungszeit ca. 2–4 min).
Gerinnungskaskade :: extrinsisch (Tissue Factor + Faktor VII, schnell) und intrinsisch (Faktor XII) münden in die Aktivierung von Faktor X.
Thrombin :: Faktor Xa spaltet Prothrombin zu Thrombin (braucht Ca²⁺).
Fibrin :: Thrombin wandelt Fibrinogen in Fibrin um; Faktor XIII vernetzt es → roter, stabiler Thrombus (sekundäre Hämostase).
Fibrinolyse :: Plasmin löst das Gerinnsel nach der Wundheilung wieder auf.
:::
![AB0-Blutgruppensystem](img/phy/blutgruppen.jpg)
` });

PHYSIO.extend('phys-immunabwehr', { body: `
## Fließschema: Ablauf einer Immunantwort
:::flow Vom Eindringen des Erregers bis zum Gedächtnis
Erreger überwindet Haut/Schleimhaut :: erste Barriere durchbrochen.
Angeborene (unspezifische) Abwehr :: Granulozyten und Makrophagen phagozytieren, Komplement wird aktiviert, Entzündung lockt weitere Zellen an.
Antigenpräsentation :: Makrophagen/dendritische Zellen präsentieren Bruchstücke des Erregers (MHC II) den T-Helferzellen in den Lymphknoten.
T-Helferzellen werden aktiviert :: Sie koordinieren die erworbene Abwehr über Zytokine.
Humorale Abwehr :: B-Lymphozyten werden zu Plasmazellen und bilden spezifische Antikörper, die Erreger markieren und neutralisieren.
Zelluläre Abwehr :: zytotoxische T-Zellen töten virusinfizierte oder entartete Körperzellen.
Gedächtniszellen :: bleiben zurück – beim nächsten Kontakt ist die Antwort schneller und stärker (Prinzip der Impfung).
:::
` });

PHYSIO.extend('phys-hormone-grundlagen', { body: `
## Fließschema: Hypothalamus-Hypophysen-Achse
![Hypothalamus und Hypophyse](img/phy/hypothalamus-hypophyse.jpg)

:::flow Hormonelle Regelkaskade
Reiz/Bedarf :: z. B. Stress, Kälte, Tageszeit, Hormonmangel im Blut.
Hypothalamus :: bildet Releasing-Hormone (Liberine) bzw. Inhibiting-Hormone (Statine).
Pfortaderkreislauf :: transportiert sie zum Hypophysenvorderlappen.
Hypophysenvorderlappen :: schüttet glandotrope Hormone aus (TSH, ACTH, FSH, LH) oder direkt wirkende (STH, Prolaktin).
Periphere Hormondrüse :: Schilddrüse, Nebennierenrinde, Keimdrüsen bilden das effektorische Hormon.
Wirkung an den Zielzellen :: über Rezeptoren an der Membran (Peptidhormone) oder im Zellkern (Steroid- und Schilddrüsenhormone).
Negative Rückkopplung :: das effektorische Hormon hemmt Hypothalamus und Hypophyse → Spiegel bleibt konstant.
:::
![Hormoneller Regelkreis](img/phy/hormon-regelkreis.jpg)
![Regelkreis am Beispiel der Schilddrüse](img/phy/schilddruese-regelkreis.jpg)
` });

PHYSIO.extend('phys-hormone-systeme', { body: `
## Fließschema: Blutzuckerregulation
![Regulation des Blutzuckers durch Insulin und Glukagon](img/phy/blutzucker.jpg)

:::flow Blutzucker steigt (nach dem Essen)
Glukose im Blut ↑ :: Kohlenhydrate werden resorbiert.
B-Zellen der Langerhans-Inseln :: schütten Insulin aus.
Insulin wirkt :: Glukoseaufnahme in Muskel- und Fettzellen (GLUT4), Glykogenaufbau in Leber und Muskel, Fettaufbau.
Blutzucker sinkt :: Insulinausschüttung geht zurück.
:::

:::flow Blutzucker fällt (Fasten, Belastung)
Glukose im Blut ↓ :: z. B. lange Ausdauerbelastung.
A-Zellen :: schütten Glukagon aus; zusätzlich Adrenalin, Kortisol, STH.
Glukagon wirkt :: Glykogenabbau (Glykogenolyse) und Glukoseneubildung (Glukoneogenese) in der Leber.
Blutzucker steigt :: Gegenregulation endet.
Bedeutung :: Muskelarbeit nimmt Glukose auch ohne Insulin auf → Diabetiker vor/bei Training auf Hypoglykämie achten.
:::

## Fließschema: Stressachse und Kortisol
![Stressreaktion und Kortisol-Regelkreis](img/phy/stressachse.jpg)

:::flow Akuter und anhaltender Stress
Stressor :: körperlich (Verletzung, Schmerz) oder psychisch.
Schnelle Achse :: Sympathikus → Nebennierenmark → Adrenalin/Noradrenalin: Puls, Blutdruck, Blutzucker ↑ (Sekunden).
Langsame Achse :: Hypothalamus (CRH) → Hypophysenvorderlappen (ACTH) → Nebennierenrinde → Kortisol (Minuten bis Stunden).
Kortisolwirkung :: Glukoneogenese, Eiweißabbau, Entzündungs- und Immunhemmung.
Rückkopplung :: Kortisol hemmt CRH und ACTH.
Dauerhaft hohes Kortisol :: Muskelabbau, Osteoporose, Wundheilungsstörung, Infektanfälligkeit – auch bei Kortisontherapie.
:::
` });
