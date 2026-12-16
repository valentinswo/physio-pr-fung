/* Faecher – Fächer und Lehrplaneinheiten (LPE) nach dem Lehrplan für die Berufsfachschule
 * Physiotherapeut/Physiotherapeutin des Freistaates Sachsen (2005/2020, freigegeben ab 1.8.2020).
 * Prüfung nach PhysTh-APrV (Stand: zuletzt geändert 7.6.2023):
 *  schriftlich (§ 12): FG1 BGS + Psych/Päd/Soz · FG2 Physik/Biomechanik, Trainingslehre, Bewegungslehre ·
 *                      FG3 Prävention & Reha + Methodische Anwendung · FG4 Spezielle Krankheitslehre
 *  mündlich (§ 13):    Anatomie (≤30 min), Physiologie (≤15 min), Spezielle Krankheitslehre (≤30 min)
 *  praktisch (§ 14):   KG-Techniken/Bewegungserziehung · Massage/Elektro/Hydro · Methodische Anwendung am Patienten
 */

/* Anatomie: an der MBFS als vier getrennte Fächer unterrichtet (je ein Heft).
 * Gemeinsam bilden sie das mündliche Prüfungsfach Anatomie (§ 13 PhysTh-APrV, max. 30 Minuten). */
const ANA_PRUEFUNG = 'Teil des mündlichen Prüfungsfachs Anatomie (§ 13 PhysTh-APrV, max. 30 Minuten, zwei Fachprüfer). ';
PHYSIO.subject({
  id: 'ana-allgemein', group: 'anatomie',
  title: 'Allgemeine Anatomie',
  icon: '🔬',
  hours: 30,
  exam: ['mündlich'],
  info: ANA_PRUEFUNG + 'Bauplan und Nomenklatur, Zelle, Gewebe sowie die allgemeine Knochen-, Gelenk- und Muskellehre.',
  lpe: [{ nr: 1, title: 'Grundlagen der Anatomie', hours: 30 }]
});
PHYSIO.subject({
  id: 'ana-bewegung', group: 'anatomie',
  title: 'Anatomie – Bewegungssystem',
  icon: '🦴',
  hours: 80,
  exam: ['mündlich'],
  info: ANA_PRUEFUNG + 'In der Prüfung wird am Skelett/Muskelmann demonstriert: funktioneller Aufbau eines Gelenks nach Schema A–D und die bewegende Muskulatur mit Ursprung, Ansatz, Innervation, Funktion.',
  lpe: [{ nr: 2, title: 'Funktionelle Anatomie des Bewegungsapparates', hours: 80 }]
});
PHYSIO.subject({
  id: 'ana-innere', group: 'anatomie',
  title: 'Innere Anatomie',
  icon: '🫁',
  hours: 30,
  exam: ['mündlich'],
  info: ANA_PRUEFUNG + 'Herz-Kreislauf, Lymphsystem, Blut, Atmung, Verdauung, Urogenital- und Hormonsystem.',
  lpe: [{ nr: 3, title: 'Anatomie der inneren Organe', hours: 30 }]
});
PHYSIO.subject({
  id: 'ana-neuro', group: 'anatomie',
  title: 'Neuroanatomie',
  icon: '🧠',
  hours: 50,
  exam: ['mündlich'],
  info: ANA_PRUEFUNG + 'Zentrales, peripheres und vegetatives Nervensystem sowie Sinnesorgane und Haut.',
  lpe: [
    { nr: 4, title: 'Anatomie des Nervensystems', hours: 40 },
    { nr: 5, title: 'Anatomie der Sinnesorgane und der Haut', hours: 10 }
  ]
});

PHYSIO.subject({
  id: 'physiologie',
  title: 'Physiologie',
  icon: '🫀',
  hours: 140,
  exam: ['mündlich'],
  info: 'Mündliche Prüfung: bis zu 15 Minuten, in der Regel zwei Aufgaben aus verschiedenen Themenblöcken, zwei Fachprüfer. Die Gliederung folgt den Unterrichtsblöcken Physiologie I (Energie- und Wärmehaushalt, Muskulatur, Bindegewebe, Niere, Blut, Hormonsystem). Vegetatives Nervensystem und Verdauung folgen mit dem nächsten Lernordner. Die Orientierungsfragen aus dem Unterricht stehen bei jedem Thema unter „Mündliche Prüfung“.',
  lpe: [
    { nr: 1, title: 'Energie- und Wärmehaushalt' },
    { nr: 2, title: 'Muskelphysiologie' },
    { nr: 3, title: 'Bindegewebe und Wundheilung' },
    { nr: 4, title: 'Niere, Wasser-, Elektrolyt- und Säure-Basen-Haushalt' },
    { nr: 5, title: 'Blut und Immunabwehr' },
    { nr: 6, title: 'Hormonsystem (Endokrinologie)' }
  ]
});

PHYSIO.subject({
  id: 'methodische-anwendungen',
  title: 'Methodische Anwendung in den med. Fachgebieten',
  icon: '🏥',
  hours: 700,
  exam: ['schriftlich', 'praktisch'],
  info: 'Schriftlich als Teil der Fächergruppe 3 (zusammen mit Prävention und Rehabilitation), praktisch als Befund und Behandlung am Patienten. Gliederung nach den medizinischen Fachgebieten. Die Orientierungsfragen zum Hemiparese-Testat stehen in der Neurologie unter „Mündliche Prüfung“.',
  lpe: [
    { nr: 1, title: 'Chirurgie/Traumatologie' },
    { nr: 2, title: 'Orthopädie' },
    { nr: 3, title: 'Innere Medizin (Herz-Kreislauf, Atmung)' },
    { nr: 4, title: 'Neurologie' },
    { nr: 5, title: 'Gynäkologie' },
    { nr: 6, title: 'Pädiatrie' },
    { nr: 7, title: 'Geriatrie' }
  ]
});

/* Weitere Prüfungsfächer – Inhalte folgen mit den nächsten Lernordnern */
[
  ['spez-krankheitslehre', 'Spezielle Krankheitslehre', '🩺', 360, ['schriftlich', 'mündlich']],
  ['allg-krankheitslehre', 'Allgemeine Krankheitslehre', '🧫', 30, []],
  ['bgs', 'Berufs-, Gesetzes- und Staatskunde', '⚖️', 40, ['schriftlich']],
  ['praevention-reha', 'Prävention und Rehabilitation', '♻️', 20, ['schriftlich']],
  ['hygiene', 'Hygiene', '🧼', 30, []],
  ['physik-biomechanik', 'Angewandte Physik und Biomechanik', '📐', 40, ['schriftlich']],
  ['trainingslehre', 'Trainingslehre', '🏋️', 40, ['schriftlich']],
  ['psych-paed-soz', 'Psychologie / Pädagogik / Soziologie', '🧠', 60, ['schriftlich']],
  ['bewegungslehre', 'Bewegungslehre', '🚶', 60, ['schriftlich']],
  ['bewegungserziehung', 'Bewegungserziehung', '⛹️', 120, ['praktisch']],
  ['befund', 'Befund- und Untersuchungstechniken', '📋', 100, []],
  ['kg-techniken', 'Krankengymnastische Behandlungstechniken', '🤸', 500, ['praktisch']],
  ['massage', 'Massagetherapie', '💆', 150, ['praktisch']],
  ['elektro', 'Elektro-, Licht-, Strahlentherapie', '⚡', 60, ['praktisch']],
  ['hydro', 'Hydro-, Balneo-, Thermo- und Inhalationstherapie', '💧', 60, ['praktisch']]
].forEach(([id, title, icon, hours, exam]) => PHYSIO.subject({ id, title, icon, hours, exam, lpe: [] }));

/* Prüfungsbereiche für die Startseite (Reiter) – Ordnung nach PhysTh-APrV §§ 12–14.
 * rows: eine Zeile pro Fach; mehrere subjects in einer Zeile = Sammelseite (#/bereich/<row-id>). */
PHYSIO.areas = [
  { id: 'fg1', tab: 'FG 1', title: 'Fächergruppe 1',
    exams: [{ art: 'schriftlich', text: 'Aufsichtsarbeit · 45 min', ref: '§ 12' }],
    rows: [{ id: 'bgs', subjects: ['bgs'] }, { id: 'psych-paed-soz', subjects: ['psych-paed-soz'] }] },
  { id: 'fg2', tab: 'FG 2', title: 'Fächergruppe 2',
    exams: [{ art: 'schriftlich', text: 'Aufsichtsarbeit · 90 min', ref: '§ 12' }],
    rows: [{ id: 'physik-biomechanik', subjects: ['physik-biomechanik'] }, { id: 'trainingslehre', subjects: ['trainingslehre'] }, { id: 'bewegungslehre', subjects: ['bewegungslehre'] }] },
  { id: 'fg3', tab: 'FG 3', title: 'Fächergruppe 3',
    exams: [{ art: 'schriftlich', text: 'Aufsichtsarbeit · 180 min', ref: '§ 12' }, { art: 'praktisch', text: 'Methodische Anwendung am Patienten', ref: '§ 14' }],
    rows: [{ id: 'praevention-reha', subjects: ['praevention-reha'] }, { id: 'methodische-anwendungen', subjects: ['methodische-anwendungen'] }] },
  { id: 'fg4', tab: 'FG 4', title: 'Fächergruppe 4',
    exams: [{ art: 'schriftlich', text: 'Aufsichtsarbeit · 90 min', ref: '§ 12' }, { art: 'mündlich', text: 'Prüfungsgespräch · bis 30 min', ref: '§ 13' }],
    rows: [{ id: 'spez-krankheitslehre', subjects: ['spez-krankheitslehre'] }] },
  { id: 'praktisch', tab: 'Praktisch', title: 'Praktische Prüfung',
    exams: [{ art: 'praktisch', text: 'Am Probanden bzw. Patienten', ref: '§ 14' }],
    rows: [
      { id: 'kg-techniken', subjects: ['kg-techniken'] },
      { id: 'hydro', subjects: ['hydro'], title: 'Hydrotherapie', sub: 'Hydro-, Balneo-, Thermo- und Inhalationstherapie' },
      { id: 'training-bewegung', subjects: ['bewegungserziehung'], title: 'Trainings- und Bewegungslehre', sub: 'Bewegungserziehung, Gruppenbehandlung' },
      { id: 'elektro', subjects: ['elektro'], title: 'Elektrotherapie', sub: 'Elektro-, Licht- und Strahlentherapie' },
      { id: 'massage', subjects: ['massage'] }
    ] },
  { id: 'anaphy', tab: 'Anatomie · Physiologie', title: 'Anatomie und Physiologie',
    exams: [{ art: 'mündlich', text: 'Anatomie bis 30 min · Physiologie bis 15 min', ref: '§ 13' }],
    rows: [
      { id: 'anatomie', subjects: ['ana-allgemein', 'ana-bewegung', 'ana-innere', 'ana-neuro'], title: 'Anatomie', sub: 'Allgemeine Anatomie · Bewegungssystem · Innere Organe · Neuroanatomie · mündlich bis 30 min', group: 'anatomie' },
      { id: 'physiologie', subjects: ['physiologie'], sub: 'mündlich bis 15 min' }
    ] }
];

/* Spezielle Krankheitslehre: Lernbereiche (weitere folgen mit den Skripten) */
(PHYSIO.subjects.find(s => s.id === 'spez-krankheitslehre') || {}).lpe = [
  { nr: 1, title: 'Innere Medizin' }
];
(PHYSIO.subjects.find(s => s.id === 'spez-krankheitslehre') || {}).lpe.push({ nr: 2, title: 'Chirurgie' });
(PHYSIO.subjects.find(s => s.id === 'spez-krankheitslehre') || {}).lpe.push({ nr: 3, title: 'Neurologie' });
