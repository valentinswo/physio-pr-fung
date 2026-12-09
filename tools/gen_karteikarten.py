"""Importiert die Goodnotes-Karteikarten (Vorder-/Rückseite) aus karteikarten.json
und erzeugt content/anatomie/karteikarten.js.

Aufruf: python3 tools/gen_karteikarten.py karteikarten.json bildlabels.json content/anatomie/karteikarten.js
karteikarten.json: {deckpfad: [{f, b}]}, bildlabels.json: {deckpfad: [label]} (Bildkarten, nur Beschriftung).
"""
import json, re, sys, random

cards = json.load(open(sys.argv[1]))
labels = json.load(open(sys.argv[2]))
bild = json.load(open(sys.argv[4])) if len(sys.argv) > 4 else {}
E, T = 'Karteikarten-Einsteigsthemen/', 'Karteikarten-Themen/'

TOPICS = [
 ('ana-kk-gelenke', 'ana-allgemein', 1, 'Karteikarten: Gelenke & Gelenktypen', [E + 'Gelenke', E + 'Gelenktypen'],
  'Allgemeine Gelenklehre aus deinen Einstiegs-Karteikarten: Synarthrosen und Diarthrosen, Gelenkaufbau, Gelenkformen und Freiheitsgrade.'),
 ('ana-kk-knochen', 'ana-allgemein', 1, 'Karteikarten: Knochen (allgemein)', [E + 'Knochen'],
  'Allgemeine Knochenlehre aus deinen Einstiegs-Karteikarten: Knochenformen, Aufbau, Wachstum, Knochenpunkte.'),
 ('ana-kk-orientierung', 'ana-allgemein', 1, 'Karteikarten: Lage- und Richtungsbezeichnungen', [E + 'Lage - Richtungsbezeichnungen'],
  'Lage-, Richtungs- und Bewegungsbezeichnungen, Ebenen und Achsen aus deinen Einstiegs-Karteikarten.'),
 ('ana-kk-muskeln-allg', 'ana-allgemein', 1, 'Karteikarten: Muskeln (allgemein)', [E + 'Muskeln'],
  'Allgemeine Muskellehre aus deinen Einstiegs-Karteikarten: Muskelformen, Hilfseinrichtungen, Arbeitsweisen.'),
 ('ana-kk-oe-knochen', 'ana-bewegung', 2, 'Karteikarten: Knochenpunkte obere Extremität', [T + 'Testat-OE/Knochen/' + x for x in ('Clavicula', 'Scapula', 'Humerus', 'Ulna, Radius', 'Hand', 'Sternum')],
  'Deine Bildkarten zu Clavicula, Scapula, Humerus, Ulna/Radius, Handwurzel und Sternum: Hier stehen die Strukturen, die du auf den Abbildungen zeigen können musst. Zum Üben: Knochen aus dem Skelettmodell nehmen und jede Struktur tasten und benennen.'),
 ('ana-kk-oe-schulter', 'ana-bewegung', 2, 'Karteikarten: Schultergürtel & Schultergelenk', [T + 'Testat-OE/Schulter/' + x for x in ('Gelenke-Schultergürtel', 'Bewegungsabläufe', 'Muskeln')],
  'Testat OE – Schulter: Gelenke des Schultergürtels (SCG, ACG, GHG, subacromiales Nebengelenk, scapulothorakale Gleitschicht), Bewegungsabläufe (scapulohumeraler Rhythmus) und alle Schultermuskeln mit I · U · A · F.'),
 ('ana-kk-oe-ellenbogen', 'ana-bewegung', 2, 'Karteikarten: Ellenbogengelenk & Oberarmmuskeln', [T + 'Testat-OE/Oberarm/' + x for x in ('Ellenbogengelenk', 'Muskeln-Oberarm')],
  'Testat OE – Oberarm: Art. cubiti (Teilgelenke, Bänder, Bewegungen) und die Muskeln des Oberarms.'),
 ('ana-kk-oe-hand', 'ana-bewegung', 2, 'Karteikarten: Hand, Finger & Unterarmmuskeln', [T + 'Testat-OE/Hand-Finger/' + x for x in ('Gelenke', 'Muskeln-UA, Hand, Finger')],
  'Testat OE – Hand: Handgelenke, Fingergelenke, Daumensattelgelenk und die Muskeln von Unterarm, Hand und Fingern.'),
 ('ana-kk-rumpf-gelenke', 'ana-bewegung', 2, 'Karteikarten: Wirbelsäule, Thorax & Becken – Knochen und Gelenke',
  [T + 'Testat-Truncus/Knochen/' + x for x in ('Wirbelkörper', 'Thorax', 'Pelvis', 'Schädel')] + [T + 'Testat-Truncus/Gelenke/' + x for x in ('Gelenke-Wirbelsäule', 'Thorax-Gelenke', 'Becken')],
  'Testat Truncus: Wirbel, Rippen, Becken und Schädel sowie die Gelenke und Bänder der Wirbelsäule, des Thorax und des Beckens.'),
 ('ana-kk-rumpf-muskeln', 'ana-bewegung', 2, 'Karteikarten: Muskeln des Truncus (Gesamtdeck)', [T + 'Testat-Truncus/Muskeln/Muskeln-Truncus'],
  'Dein großes Truncus-Muskeldeck: autochthone Rückenmuskulatur (lateraler und medialer Trakt), suboccipitale Muskeln, prävertebrale Muskeln, Bauchmuskeln.'),
 ('ana-kk-rumpf-funktionsgruppen', 'ana-bewegung', 2, 'Karteikarten: Funktionsgruppen der Wirbelsäule (BWS · LWS)',
  [T + 'Testat-Truncus/Muskeln/' + x for x in ('BWS-Extension und Flexion', 'BWS-Latflex', 'BWS-ROT', 'LWS-Ext-Flex', 'LWS-Latflex', 'LWS-ROT', 'LWS-Stabilisation')],
  'Deine Karteikarten nach Bewegungen sortiert: Welche Muskeln extendieren, flektieren, lateralflektieren und rotieren BWS und LWS?'),
 ('ana-kk-hws-kopf', 'ana-bewegung', 2, 'Karteikarten: HWS, Kopf, Hals & mimische Muskulatur',
  [T + 'Testat-Truncus/Muskeln/' + x for x in ('Muskeln-Obere HWS', 'Untere HWS - Extension', 'Untere HWS - Latflex', 'Untere HWS-Flexion', 'Hals und Schädel', 'Mimische Muskulatur')],
  'Muskeln der oberen und unteren HWS nach Bewegungen, Hals- und Zungenbeinmuskeln, Kaumuskeln und mimische Muskulatur.'),
 ('ana-kk-atmung', 'ana-bewegung', 2, 'Karteikarten: Inspiration & Exspiration (Atemmuskeln, Beckenboden)', [T + 'Testat-Truncus/Muskeln/' + x for x in ('Inspiration', 'Exspiration')],
  'Atemmuskulatur: Inspiratoren (Diaphragma, Mm. intercostales externi, Scaleni, Atemhilfsmuskeln) und Exspiratoren (Mm. intercostales interni, Bauchmuskeln, Beckenboden).'),
 ('ana-kk-huefte', 'ana-bewegung', 2, 'Karteikarten: Hüftgelenk', [T + 'Testat-UE/Hüftgelenk/' + x for x in ('Funktioneller Bau - Hg', 'Stabilisation-Hg', 'Muskeln-Hüftgelenk', 'Copy of Muskeln-Hüftgelenk')],
  'Testat UE – Hüfte: funktioneller Bau (Pfanne, Kopf, Bänder, CCD- und Antetorsionswinkel), Stabilisation und alle Hüftmuskeln.'),
 ('ana-kk-knie', 'ana-bewegung', 2, 'Karteikarten: Kniegelenk', [T + 'Testat-UE/Kniegelenk/' + x for x in ('Funktioneller Bau - Kg', 'Stabilisation-Kg', 'Muskeln-Knie')],
  'Testat UE – Knie: funktioneller Bau (Menisken, Kreuz- und Seitenbänder, Schlussrotation), Stabilisation und die Kniemuskeln.'),
 ('ana-kk-fuss', 'ana-bewegung', 2, 'Karteikarten: Unterschenkel & Fuß', [T + 'Testat-UE/Fuß/' + x for x in ('Gelenke von US und Fuß', 'Gelenke für Pro- und Supination', 'Funktioneller Bau d. Fußes', 'Gewölbekonstruktion d. Fußes', 'Muskeln-Fuß')],
  'Testat UE – Fuß: OSG, USG, Chopart- und Lisfranc-Gelenk, Pro-/Supination, Fußgewölbe und die Muskeln von Unterschenkel und Fuß.'),
]

def clean(s):
    s = s.replace('\u2028', '\n').replace('\r', '')
    s = re.sub(r'[ \t]+', ' ', s)
    s = re.sub(r'\n\s*\n+', '\n', s)
    return s.strip()

def deckname(p): return p.split('/')[-1].replace('Copy of ', '')

def is_muscle_back(b): return bool(re.search(r'(^|\n)\s*U\s*:', b)) and bool(re.search(r'(^|\n)\s*A\s*:', b))

def oneline(s): return re.sub(r'\s*\n\s*', ' · ', s)

def fmt(b):
    lines = [l.strip() for l in b.split('\n') if l.strip()]
    if len(lines) < 2: return b
    res = []
    for l in lines:
        l = re.sub(r'^[-–•]\s*', '', l)
        res.append('- ' + l)
    return '\n'.join(res)

def js(s): return "'" + s.replace('\\', '\\\\').replace("'", "\\'").replace('\n', '\\n') + "'"

def mdsafe(s): return s.replace('`', "'").replace('${', '$ {')

out = ['/* Deine Goodnotes-Karteikarten (Anatomie – Einstiegsthemen und Testate OE · UE · Truncus),',
       ' * Vorder- und Rückseite 1:1 übernommen. Automatisch erzeugt mit tools/gen_karteikarten.py. */', '']
total_c = total_q = 0
for tid, subj, lpe, title, decks, intro in TOPICS:
    rnd = random.Random(tid)
    body = ['## Worum geht es?', intro, '']
    tcards = []   # (front, back, deck)
    for dk in decks:
        lst = cards.get(dk, [])
        labs = labels.get(dk, [])
        if not lst and not labs: continue
        body += ['## ' + deckname(dk), '']
        for c in lst:
            f, b = clean(c['f']), clean(c['b'])
            if not f or not b: continue
            tcards.append((f, b, dk))
            body.append('- **' + oneline(f) + '** – ' + oneline(b))
        if labs:
            labs2 = [clean(l) for l in labs if clean(l)]
            if labs2:
                body += ['', '**Auf deinen Bildkarten beschriftet:** ' + ' · '.join(oneline(l) for l in labs2), '']
        body.append('')
    # Duplikate zusammenführen (gleiche Vorderseite)
    merged = {}
    order = []
    for f, b, dk in tcards:
        k = f.lower().strip(' ?:')
        if k in merged:
            if b.lower() != merged[k][1].lower() and b.lower() not in merged[k][1].lower():
                if merged[k][1].lower() in b.lower(): merged[k] = (merged[k][0], b, dk)
                else: merged[k] = (merged[k][0], merged[k][1] + '\n— ' + b, dk)
        else:
            merged[k] = (f, b, dk); order.append(k)
    cl = [merged[k] for k in order]
    # Bildkarten: Bild vorne, Beschriftung hinten (aus deinen Goodnotes-Karten)
    extra = []
    for dk in decks:
        for x in bild.get(dk, []):
            lab = clean(x['label'])
            if not lab: continue
            frage = 'Welche Struktur ist markiert?' if '/Knochen/' in dk or '/Gelenke/' in dk or 'Lage' in dk else 'Welcher Muskel ist markiert?'
            hint = clean(x.get('hint', ''))
            extra.append(('![' + frage + '](' + x['img'] + ')' + ('\n\n' + hint if hint else ''), lab, dk))
    fronts = set()
    final = []
    for f, b, dk in cl + extra:
        q = f if len(f) > 2 else f + ' (Karteikarte)'
        if q in fronts: q = q + ' (' + deckname(dk) + ')'
        if q in fronts: continue
        fronts.add(q); final.append((q, b, dk))
    # Quiz: Multiple Choice aus den eigenen Karten
    quiz = []
    for q, b, dk in final:
        if q.startswith('!['): continue
        if is_muscle_back(b): continue
        corr = oneline(b)
        if len(corr) > 170 or len(corr) < 2: continue
        pool = [oneline(x[1]) for x in final if x[2] == dk and x[1] != b and not is_muscle_back(x[1]) and not x[0].startswith('![')]
        if len(pool) < 3: pool = [oneline(x[1]) for x in final if x[1] != b and not is_muscle_back(x[1]) and not x[0].startswith('![')]
        frontsl = {x[0].lower().strip(' ?') for x in final}
        def ok(v):
            if v.lower() == corr.lower() or v.lower().strip(' ?') in frontsl and q.lower().strip(' ?') in {oneline(y[1]).lower() for y in final if y[0].lower().strip(' ?') == v.lower().strip(' ?')}: return False
            if len(v) > 170: return False
            if v.lower() in corr.lower() or corr.lower() in v.lower(): return False
            # ähnliche Länge bevorzugen
            return 0.33 < (len(v) + 5) / (len(corr) + 5) < 3
        cand = list(dict.fromkeys(v for v in pool if ok(v)))
        if len(cand) < 3: continue
        opts = rnd.sample(cand, 3) + [corr]
        rnd.shuffle(opts)
        qq = oneline(q)
        if not qq.endswith('?'): qq = '„' + qq + '“ – was gehört dazu?'
        quiz.append({'q': qq, 'o': opts, 'a': opts.index(corr)})
    # Bild-MC: welcher Muskel / welche Struktur?
    imgc = [(q, b, dk) for q, b, dk in final if q.startswith('![')]
    for q, b, dk in imgc:
        corr = b.split('\n')[0].strip(' -')
        if len(corr) > 70: continue
        pool = list(dict.fromkeys(x[1].split('\n')[0].strip(' -') for x in imgc if x[2] == dk and x[1].split('\n')[0].strip(' -').lower() != corr.lower()))
        pool = [p for p in pool if len(p) <= 70]
        if len(pool) < 3: continue
        opts = rnd.sample(pool, 3) + [corr]; rnd.shuffle(opts)
        quiz.append({'q': q, 'o': opts, 'a': opts.index(corr), 'e': oneline(b)})
    # Muskel-Karten (I · U · A · F auf der Rückseite) als MC: welcher Muskel?
    mus = [(q, b) for q, b, dk in final if is_muscle_back(b)]
    for q, b in mus:
        m = re.search(r'(^|\n)\s*A\s*:\s*([^\n]+)', b)
        if not m: continue
        ans = m.group(2).strip()
        others = [x[0] for x in mus if x[0] != q and ans.lower() not in x[1].lower() and x[0].split(' pars')[0].split(' Pars')[0] != q.split(' pars')[0].split(' Pars')[0]]
        others = list(dict.fromkeys(others))
        if len(others) < 3 or len(ans) > 150: continue
        opts = rnd.sample(others, 3) + [q]
        rnd.shuffle(opts)
        quiz.append({'q': 'Zu welchem Muskel gehört der Ansatz „' + ans + '“?', 'o': opts, 'a': opts.index(q), 'e': q + ': ' + oneline(b)})
    total_c += len(final); total_q += len(quiz)
    out.append('PHYSIO.topic({')
    out.append("  id: '%s'," % tid)
    out.append("  subject: '%s', lpe: %d, section: 'Deine Karteikarten'," % (subj, lpe))
    out.append('  title: %s,' % js(title))
    out.append("  focus: 'Alle deine eigenen Karteikarten zu diesem Thema – Vorder- und Rückseite wie in Goodnotes.',")
    out.append('  body: `' + mdsafe('\n'.join(body)) + '\n`,')
    out.append('  cards: [')
    out.append(',\n'.join('    [%s, %s]' % (js(q), js(fmt(b))) for q, b, dk in final))
    out.append('  ],')
    out.append('  quiz: [')
    out.append(',\n'.join('    { q: %s, o: [%s], a: %d%s }' % (js(x['q']), ', '.join(js(o) for o in x['o']), x['a'], (', e: ' + js(x['e'])) if x.get('e') else '') for x in quiz))
    out.append('  ],')
    out.append("  sources: 'Deine Goodnotes-Karteikarten (Anatomie Bewegungssystem, Zusammenfassungen).'")
    out.append('});\n')
open(sys.argv[3], 'w').write('\n'.join(out))
print('cards', total_c, 'quiz', total_q)
