"""Erzeugt content/anatomie/muskelgruppen.js: Karten „Gelenk – Bewegung“ → alle beteiligten Muskeln (Daten aus gen_funktionsgruppen_svg.G)."""
import os, sys, random
sys.path.insert(0, os.path.dirname(__file__))
from gen_funktionsgruppen_svg import G
def js(s): return "'" + s.replace('\\', '\\\\').replace("'", "\\'").replace('\n', '\\n') + "'"
cards, quiz, body = [], [], ['## So lernst du hier', 'Vorne steht ein Gelenk mit einer Bewegung, hinten stehen **alle** Muskeln, die sie ausführen – Hauptmuskeln zuerst, (Klammer) = Hilfsmuskel. Die Tafeln zeigen immer die Antagonisten nebeneinander.', '']
rnd = random.Random(7)
for k, (title, rows) in G.items():
    body += ['## ' + title, '', '![' + title + ' – Antagonisten-Tafel](img/fg-' + k + '.svg)', '']
    for m1, l1, m2, l2 in rows:
        for mv, lst in ((m1, l1), (m2, l2)):
            cards.append([title + ' – ' + mv, '\n'.join('- ' + x for x in lst)])
    allm = [(mv, x) for m1, l1, m2, l2 in rows for mv, lst in ((m1, l1), (m2, l2)) for x in lst if not x.startswith('(')]
    for m1, l1, m2, l2 in rows:
        for mv, lst, other in ((m1, l1, l2), (m2, l2, l1)):
            main = [x for x in lst if not x.startswith('(')]
            wrong = [x for x in other if not x.startswith('(') and x not in lst]
            if not main or len(wrong) < 3: continue
            corr = rnd.choice(main); opts = rnd.sample(wrong, 3) + [corr]; rnd.shuffle(opts)
            quiz.append({'q': title + ': Welcher Muskel bewirkt ' + mv + '?', 'o': opts, 'a': opts.index(corr), 'e': mv + ': ' + ', '.join(lst)})
out = ['/* Muskelgruppen nach Bewegung – automatisch erzeugt mit tools/gen_muskelgruppen.py */', 'PHYSIO.topic({',
  "  id: 'ana-mt-bewegungen', subject: 'ana-bewegung', lpe: 2, section: 'Muskeltabellen (U · A · I · F)',",
  "  title: 'Muskelgruppen nach Bewegung (alle Gelenke)',",
  "  focus: 'Zu jeder Bewegung in Schultergürtel, Schulter, Ellenbogen, Handgelenk, Hüfte, Knie und Sprunggelenken alle beteiligten Muskeln nennen.',",
  '  body: `' + '\n'.join(body) + '\n`,', '  cards: [',
  ',\n'.join('    [%s, %s]' % (js(q), js(a)) for q, a in cards), '  ],', '  quiz: [',
  ',\n'.join('    { q: %s, o: [%s], a: %d, e: %s }' % (js(x['q']), ', '.join(js(o) for o in x['o']), x['a'], js(x['e'])) for x in quiz), '  ],',
  "  sources: 'Deine Muskeltabelle; Schünke et al., Prometheus LernAtlas.'", '});', '']
open(os.path.join(os.path.dirname(__file__), '..', 'content', 'anatomie', 'muskelgruppen.js'), 'w').write('\n'.join(out))
print(len(cards), 'Karten', len(quiz), 'Fragen')
