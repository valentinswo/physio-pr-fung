import json, re, sys
d = json.load(open(sys.argv[1]))
NAME_SUFFIX = re.compile(r'^(longus|brevis|superficialis|profundus|abdominis|posterior major|posterior minor|longus .*|brevis .*)$')
DROP = re.compile(r'^(ventrale Oberschenkel|kurze Muskeln|ventrale Unterarm|ventrale Oberarm|M\. sternocleidomastoideus - siehe|M\. omohyoideus - siehe|M\. rectus capitis lateralis nicht|M\. sphincter|M\. ischiocavernosus)')
TYPO = [('tibialias', 'tibialis'), ('glutaeus', 'gluteus'), ('minimius', 'minimus'), ('inetermedius', 'intermedius'), ('massseter', 'masseter'), ('Menbrana', 'Membrana'), ('anteroir', 'anterior'), ('Pahalanx', 'Phalanx'), ('ilicostalis', 'iliocostalis'), ('1.-4-Lw.', '1.–4. Lw.'), ('3.-5- Rippe', '3.–5. Rippe'), ('Latalflexion', 'Lateralflexion'), ('Stabiliserung', 'Stabilisierung'), ('Anhaben', 'Anheben'), ('ZUngenbein', 'Zungenbein'), ('Bildet den Zungenbein', 'Bildet den Mundboden'), ('Palmarflächer', 'Palmarfläche'), ('anconaeus', 'anconeus'), ('brachieradialis', 'brachioradialis'), ('autochtone', 'autochthone'), ('Twarogscher', 'Twarog-'), ('HirnnervXI', 'Hirnnerv XI'), ('Gelenkschluss-Sicherung', 'Gelenkschlusssicherung'), ('mamillares', 'mammillares'), ('Ang. inf.', 'Angulus inferior'), ('Ang. sup.', 'Angulus superior'), ('Ang. superior', 'Angulus superior')]
def fix(s):
    for a, b in TYPO: s = s.replace(a, b)
    s = re.sub(r'\s+', ' ', s).strip()
    s = s.replace(' )', ')').replace('( ', '(')
    return s
# Ergänzungen/Korrekturen (Funktionen fehlten in der Tabelle oder waren fehlerhaft)
FUNC = {
 'M. adductor minimus': 'Hg: Add, AR',
 'M. flexor digitorum longus (Fuß)': None,
 'M. opponens digiti minimi (Fuß)': 'zieht Os metatarsale V nach plantar/medial (unterstützt laterales Längsgewölbe)',
 'M. quadratus plantae': 'korrigiert die Zugrichtung des M. flexor digitorum longus; Flex Zehen 2–5',
 'Mm. interossei plantares (3) (Fuß)': 'MTP (3–5): Add (zur 2. Zehe), Flex; PIP/DIP: Ext',
 'Mm. interossei dorsales (4) (Fuß)': 'MTP (2–4): Abd (von der 2. Zehe weg), Flex; PIP/DIP: Ext',
 'M. flexor digitorum brevis': 'PIP (2–4): Flex; MTP: Flex; verspannt das Längsgewölbe',
 'M. adductor hallucis': 'MTP (1): Add, Flex d. Großzehe; Caput transversum verspannt das Quergewölbe',
 'M. flexor hallucis brevis': 'MTP (1): Flex',
 # Hand (Tabelle ohne Funktionsspalte)
 'M. pronator teres': 'EG: Pronation, Flexion',
 'M. flexor digitorum superficialis': 'PIP + MCP (2–5): Flex; HG: Palmarflexion',
 'M. flexor carpi radialis': 'HG: Palmarflexion, Radialabduktion; EG: Pronation (schwach)',
 'M. palmaris longus': 'HG: Palmarflexion; spannt Palmaraponeurose',
 'M. flexor carpi ulnaris': 'HG: Palmarflexion, Ulnarabduktion',
 'M. pronator quadratus': 'Pronation (Hauptpronator)',
 'M. flexor digitorum profundus': 'DIP + PIP + MCP (2–5): Flex; HG: Palmarflexion',
 'M. flexor pollicis longus': 'IP + MCP (1): Flex; HG: Palmarflexion',
 'M. brachioradialis': 'EG: Flexion (v. a. in Mittelstellung), bringt Unterarm in Mittelstellung zwischen Pro- und Supination',
 'M. extensor carpi radialis longus': 'HG: Dorsalextension, Radialabduktion; EG: Flexion (schwach)',
 'M. extensor carpi radialis brevis': 'HG: Dorsalextension, Radialabduktion',
 'M. extensor digitorum': 'MCP/PIP/DIP (2–5): Ext; HG: Dorsalextension',
 'M. extensor digiti minimi': 'Ext 5. Finger; HG: Dorsalextension, Ulnarabduktion',
 'M. extensor carpi ulnaris': 'HG: Dorsalextension, Ulnarabduktion',
 'M. supinator': 'Supination',
 'M. abductor pollicis longus': 'CMC (1): Abd (Radialabduktion); HG: Radialabduktion',
 'M. extensor pollicis brevis': 'MCP (1): Ext; CMC (1): Abd/Ext',
 'M. extensor pollicis longus': 'IP + MCP (1): Ext; CMC (1): Reposition/Add; HG: Dorsalextension',
 'M. extensor indicis': 'Ext Zeigefinger (unabhängig)',
 'Mm. interossei palmares (3) (Hand)': 'MCP: Add (zum Mittelfinger), Flex; PIP/DIP: Ext',
 'Mm. interossei dorsales (4) (Hand)': 'MCP: Abd (vom Mittelfinger weg), Flex; PIP/DIP: Ext',
 'Mm. lumbricales (4) (Hand)': 'MCP (2–5): Flex; PIP/DIP: Ext',
 'M. abductor pollicis brevis': 'CMC (1): Palmarabduktion; Opposition (Teil)',
 'M. flexor pollicis brevis': 'MCP (1): Flex; Opposition (Teil)',
 'M. adductor pollicis': 'CMC (1): Add (Daumen an Zeigefinger), MCP (1): Flex; Schlüssel-/Spitzgriff',
 'M. opponens pollicis': 'CMC (1): Opposition',
 'M. abductor digiti minimi (Hand)': 'MCP (5): Abd',
 'M. flexor digiti minimi brevis': 'MCP (5): Flex',
 'M. opponens digiti minimi (Hand)': 'Opposition des Kleinfingers (zieht MC V nach palmar)',
 'M. sternothyroideus': 'zieht den Kehlkopf nach unten; bds. Flex obere HWS',
 'M. omohyoideus': 'senkt/fixiert das Zungenbein, spannt die Halsfaszie (offenes Lumen der V. jugularis interna)',
 'M. pubococcygeus': 'Teil des Levator ani: trägt Beckenorgane, Kontinenz',
 'M. iliococcygeus': 'Teil des Levator ani: trägt Beckenorgane',
 'M. coccygeus': 'trägt Beckenorgane, stabilisiert Os coccygis',
 'M. transversus perinei profundus': 'Verschluss des Hiatus urogenitalis, Kontinenz (M. sphincter urethrae)',
 'M. transversus perinei superficialis': 'stabilisiert das Perineum (Centrum tendineum perinei)',
}
FIXES = {  # (Name, Feld): neuer Wert  – Korrekturen offensichtlicher Fehler
 ('M. flexor digitorum longus (Fuß)', 'f'): 'OSG: PF; USG: Inv; Lisf/Chop: Supi; MTP/PIP/DIP (2–5): Flex d. 2.–5. Zehe',
 ('M. abductor digiti minimi (Fuß)', 'f'): 'MTP (5): Abd, Flex',
 ('M. extensor digitorum brevis', 'f'): 'MTP/PIP (2–4): Ext d. 2.–4. Zehe',
 ('M. extensor digitorum (Hand)', 'f'): 'HaG: DE, UAbd; MCP/PIP/DIP (2–5): Ext',
 ('M. extensor digiti minimi', 'f'): 'HaG: UAbd; MCP/PIP/DIP 5: Ext',
 ('M. extensor indicis', 'f'): 'MCP/PIP/DIP 2: Ext',
 ('M. sternohyoideus', 'inn'): 'Ansa cervicalis (Plexus cervicalis)',
}

GM_F = 'Hg: Abd (wichtigster Abduktor, hält das Becken im Einbeinstand); ventrale Fasern: Flex, IR; dorsale Fasern: Ext, AR'
OVR = {
 'M.gracilis': {'name': 'M. gracilis'},
 'M. iliacus': {'u': 'Fossa iliaca, Spina iliaca anterior inferior', 'a': 'unter dem Lig. inguinale (Lacuna musculorum) zum Trochanter minor', 'f': 'Hg: Flex, Add, AR; neigt zur Verkürzung'},
 'M. psoas major': {'a': 'unter dem Lig. inguinale (Lacuna musculorum, Hypomochlion) zum Trochanter minor'},
 'M. gluteus maximus – distaler (caudaler) Anteil': {'a': 'Tuberositas glutea'},
 'M. gluteus medius': {'inn': 'N. gluteus superior (Plexus sacralis)', 'u': 'Außenfläche Os ilium zwischen Crista iliaca, Linea glutea anterior und posterior', 'f': GM_F},
 'M. gluteus minimus': {'inn': 'N. gluteus superior (Plexus sacralis)', 'u': 'Außenfläche Os ilium zwischen Linea glutea anterior und inferior (unter dem Ursprung des M. gluteus medius)', 'f': 'wie M. gluteus medius: ' + GM_F},
 'M. obturatorius externus': {'note': '', 'f': 'Hg: AR, Ext, Add'},
 'M. gastrocnemius': {'u': 'Caput mediale: proximal des Condylus medialis femoris (Epicondylus); Caput laterale: proximal des Condylus lateralis femoris', 'a': 'über die Achillessehne zum Tuber calcanei', 'f': 'OSG: PF; USG: Inv; Kg: Flex'},
 'M. soleus': {'a': 'über die Achillessehne zum Tuber calcanei'},
 'M. plantaris': {'a': 'über die Achillessehne zum Tuber calcanei'},
 'M. flexor hallucis brevis': {'inn': 'N. plantaris medialis (Caput mediale) und lateralis (Caput laterale)'},
 'Mm. rhomboidei': {'inn': 'N. dorsalis scapulae (Plexus brachialis)', 'u': 'DF HW 6/7 (minor) und BW 1–4 (major)', 'a': 'Margo medialis scapulae von der Spina scapulae bis zum Angulus inferior'},
 'M. trapezius – Pars descendens': {'inn': 'N. accessorius (Hirnnerv XI) und Rr. ventrales aus dem Plexus cervicalis'},
 'M. trapezius – Pars transversa': {'inn': 'N. accessorius (Hirnnerv XI) und Rr. ventrales aus dem Plexus cervicalis'},
 'M. trapezius – Pars ascendens': {'inn': 'N. accessorius (Hirnnerv XI) und Rr. ventrales aus dem Plexus cervicalis'},
 'M. pronator teres – Caput humerale': {'name': 'M. pronator teres', 'u': 'Caput humerale: Epicondylus medialis humeri; Caput ulnare: Processus coronoideus ulnae', 'a': 'Mitte des Corpus radii (radiale Seite)', 'f': 'EG: Flexion; prox. + dist. Radioulnargelenk: Pronation'},
 'Caput humerale': {}, 
 'M. flexor carpi ulnaris – Caput humerale': {'name': 'M. flexor carpi ulnaris', 'u': 'Caput humerale: Epicondylus medialis humeri; Caput ulnare: Olecranon, oberes Drittel der Margo posterior ulnae', 'a': 'Os pisiforme (→ Os hamatum), Basis des Os metacarpale V'},
 'M. flexor pollicis brevis – Caput superficiale': {'a': 'radiales Sesambein, Basis der Grundphalanx I, Dorsalaponeurose'},
 'M. flexor pollicis brevis – Caput profundum': {'a': 'radiales Sesambein, Basis der Grundphalanx I, Dorsalaponeurose'},
 'M. adductor pollicis – Caput transversum': {'a': 'ulnares Sesambein des Daumengrundgelenks, Basis der Grundphalanx I, Dorsalaponeurose'},
 'M. adductor pollicis – Caput obliquum': {'a': 'ulnares Sesambein des Daumengrundgelenks, Basis der Grundphalanx I, Dorsalaponeurose'},
 'M. iliocostalis cervicis': {'inn': 'Rr. dorsales der Spinalnerven'},
 'M. rectus capitis lateralis': {'note': 'gehört nicht zur autochthonen Rückenmuskulatur'},
 'M. scalenus posterior': {'note': ''},
 'M. transversus abdominis': {'note': ''},
 'M. transversus thoracis': {'f': 'Exspiration (Senken der Rippen)'},
 'Zwerchfell (Diaphragma) – Pars lumbalis': {'inn': 'N. phrenicus', 'note': 'linke Zwerchfellkuppel steht tiefer, rechts liegt die Leber darunter', 'a': 'Centrum tendineum', 'f': 'Inspiration (Hauptatemmuskel), Bauchpresse; Sogwirkung unterstützt venösen Rückstrom und Verdauung'},
 'M. sternocleidomastoideus': {'note': ''},
 'M. levator ani': {'u': 'Os pubis, Sehnenbogen (Arcus tendineus) der Obturatoriusfaszie, Spina ischiadica', 'f': 'Kontrolle der Schließ- und Öffnungsmuskulatur, trägt Becken- und Bauchorgane, Exspiration, Stabilisierung der LWS'},
 'M. puborectalis': {'u': 'Os pubis', 'a': 'Schlinge hinter dem Rectum', 'f': 'Kontinenz (Rektumschlinge), trägt Beckenorgane'},
 'M. puboperinealis': {'u': 'Os pubis', 'f': 'stabilisiert den Damm (trennt Urogenital- und Analtrakt)'},
 'M. pubococcygeus': {'u': 'Os pubis', 'f': 'Teil des Levator ani: trägt Beckenorgane, Kontinenz'},
 'M. iliococcygeus': {'u': 'Sehnenbogen der Obturatoriusfaszie (M. obturatorius internus)', 'f': 'Teil des Levator ani: trägt Beckenorgane'},
}
DROPN = {'M. gluteus medius – Ventrale Fasern', 'M. gluteus medius – Dorsale Fasern', 'M. gluteus minimus – Ventrale Fasern', 'M. gluteus minimus – Dorsale Fasern', 'M. triceps surae – Caput mediale', 'M. triceps surae – Caput laterale', 'M. rhomboideus minor/major', 'M. pronator teres – Caput ulnare', 'M. flexor carpi ulnaris – Caput ulnare', 'M. multifidus', 'M. semispinalis', 'M. flexor digitorum superficialis – Caput humerale', 'M. flexor digitorum superficialis – Caput ulnare', 'M. flexor digitorum superficialis – Caput radiale'}
SHEETS = [
 ('ana-mt-hueft-knie', 'Muskeltabelle Hüfte und Knie', ['Untere Extremität_Hg_Kg'], 'Kennzeichne für dich die Funktionsgruppen: Flexoren, Extensoren, Abduktoren, Adduktoren, Außenrotatoren (pelvitrochantere Gruppe) – topographisch: ventrale/dorsale (ischiocrurale) Oberschenkelmuskulatur.', 'Fuß'),
 ('ana-mt-fuss', 'Muskeltabelle Unterschenkel und Fuß', ['Untere Extremität_Fuß_Zehen'], 'Gruppen: Streckergruppe, Fibularisgruppe (Peronaeusgruppe), Flexorengruppe (oberflächlich/tief), kurze Muskeln des Fußrückens und der Fußsohle (Großzehenballen, Fußmitte, Kleinzehenballen).', 'Fuß'),
 ('ana-mt-schulter', 'Muskeltabelle Schulter und Oberarm', ['Obere Extremität_Schulter', 'Obere Extremität_Oberarm'], 'Antagonistische Muskelschlingen: Elevation – Depression, VR – DR, Protraktion – Retraktion; Rotatorenmanschette; ventrale/dorsale Oberarmmuskeln.', 'Hand'),
 ('ana-mt-hand', 'Muskeltabelle Unterarm und Hand', ['Obere Extremität_Hand_Finger'], 'Gruppen: ventrale Unterarmmuskeln (oberflächlich/tief), radiale und dorsale Unterarmmuskeln (oberflächlich/tief), kurze Handmuskeln (Thenar, Handmitte, Hypothenar). Funktionen aus deiner überarbeiteten Tabelle.', 'Hand'),
 ('ana-mt-ruecken', 'Muskeltabelle Rücken (autochthone Rückenmuskulatur)', ['Truncus:ruecken'], 'Lateraler Trakt (sakrospinales Gerad- und spinotransversales Schrägsystem) und medialer Trakt (intertransversales/spinales Gerad- und transversospinales Schrägsystem), suboccipitale und spinokostale Muskeln. Innervation der autochthonen Rückenmuskeln: Rr. dorsales der Spinalnerven.', 'Rumpf'),
 ('ana-mt-rumpf', 'Muskeltabelle Bauch, Thorax, Beckenboden, Hals', ['Truncus:rest'], 'Vordere und hintere Bauchmuskeln, Thoraxmuskeln (Diaphragma, Intercostales, Scaleni), Beckenboden (Diaphragma pelvis/urogenitale), Halsmuskeln (SCM, prävertebrale Muskeln).', 'Rumpf'),
 ('ana-mt-kopf', 'Muskeltabelle Zungenbein- und Kaumuskeln', ['Hals und Schädel'], 'Obere und untere Zungenbeinmuskeln, Kaumuskulatur (alle N. mandibularis V3).', 'Kopf'),
]
def entries_for(key):
    if key.startswith('Truncus'):
        all_ = d['Truncus']
        idx = next(i for i, e in enumerate(all_) if e['name'].startswith('M. rectus abdominis'))
        return all_[:idx] if key.endswith('ruecken') else all_[idx:]
    return d[key]
def clean(list_, tag):
    out = []; parents = {}
    for e in list_:
        e = dict(e)
        e['name'] = fix(e['name']); e['extra'] = fix(e['extra'])
        if DROP.match(e['name']): continue
        ex = e['extra']
        m = re.match(r'^(longus|brevis|superficialis|profundus|abdominis|posterior major|posterior minor|internus|externus)\b(.*)$', ex)
        e['orig'] = e['name']
        if m:
            e['name'] += ' ' + m.group(1); ex = m.group(2).strip()
        e['note'] = ex.replace('->', '→').strip(' ,')
        for k in ('inn', 'u', 'a', 'f'): e[k] = fix(e[k]).replace('->', '→').strip(' ,')
        if e['name'] in ('M. rectus capitis',): continue
        out.append(e)
    # parents
    byname = {}
    res = []
    for e in out:
        if e.get('parent'):
            p = byname.get(fix(e['parent']))
            if p:
                p['hasChild'] = True
                for k in ('inn', 'u', 'a'):
                    if not e[k] and p[k]: e[k] = p[k]
                if e['inn'].startswith('(') and p['inn'] and not p['inn'].startswith('('): e['inn'] = p['inn'] + ' ' + e['inn']
                if not e['f'] and p['f']: e['f'] = p['f']
                if not e['f']:
                    for cand in (p['name'] + ' (' + tag + ')', p['name']):
                        if FUNC.get(cand): e['f'] = FUNC[cand]; break
                child = e['name']
                if re.match(r'^(Pars|Caput|Ventrale|Dorsale|kurze|lange|proximaler|distaler)', child, re.I):
                    e['name'] = p['name'] + ' – ' + child
        else:
            byname[e['name']] = e
            byname[e.get('orig', e['name'])] = e
        res.append(e)
    final = []; seenN = set()
    for e in res:
        if e['name'] == 'M. flexor digitorum superficialis':
            e.update({'inn': 'N. medianus (Plexus brachialis)', 'u': 'Caput humeroulnare: Epicondylus medialis humeri, Processus coronoideus; Caput radiale: distal der Tuberositas radii', 'f': 'EG: Flexion; HaG: PF; MCP/PIP (2–5): Flex'})
            e['hasChild'] = False
        if e.get('hasChild') and not e['u']: continue
        # dedupe names across hand/foot
        key = e['name']
        for cand in (key + ' (' + tag + ')', key):
            if cand in FUNC and FUNC[cand] and not e['f']: e['f'] = FUNC[cand]
            for fld in ('f', 'inn'):
                if (cand, fld) in FIXES: e[fld] = FIXES[(cand, fld)]
        if key in DROPN or key.startswith('M. psoas minor'): continue
        if key in OVR: e.update(OVR[key])
        if not (e['inn'] or e['u'] or e['a'] or e['f']): continue
        if e['name'] in seenN: continue
        seenN.add(e['name'])
        if e['name'] in ('Caput humerale', 'Caput ulnare', 'Caput radiale'): continue
        final.append(e)
    return final

ABBR = [(r'\bFlex\b', 'Flexion'), (r'\bExt\b', 'Extension'), (r'\bEXT\b', 'Extension'), (r'\bAbd\b', 'Abduktion'), (r'\bAdd\b', 'Adduktion'),
 (r'\bAR\b', 'Außenrotation'), (r'\bIR\b', 'Innenrotation'), (r'\bROT\b', 'Rotation'), (r'\bPF\b', 'Plantarflexion'), (r'\bDE\b', 'Dorsalextension'),
 (r'\bInv\b', 'Inversion'), (r'\bEvers?\b', 'Eversion'), (r'\bSupi\b', 'Supination'), (r'\bPron\b', 'Pronation'),
 (r'\bLatflex\b', 'Lateralflexion'), (r'\bVR\b', 'Ventralrotation'), (r'\bDR\b', 'Dorsalrotation'), (r'\bRAbd\b', 'Radialabduktion'), (r'\bUAbd\b', 'Ulnarabduktion'),
 (r'\bbds\.', 'beidseitig'), (r'\b1s\b:?', 'einseitig:'), (r'\bipsilat\.', 'ipsilateral'), (r'\bkontralat\.', 'kontralateral'),
 (r'\bQF\b', 'Querfortsatz'), (r'\bDF\b', 'Dornfortsatz'), (r'\bHw\.', 'HW'), (r'\bBw\.', 'BW'), (r'\bLw\.', 'LW'), (r'\bd\. ', 'der ')]
JOINTS = {'Hg': 'Hüftgelenk', 'Kg': 'Kniegelenk', 'OSG': 'oberen Sprunggelenk', 'USG': 'unteren Sprunggelenk', 'EG': 'Ellenbogengelenk', 'GHG': 'Schultergelenk (GHG)',
 'HG': 'Handgelenk', 'HaG': 'Handgelenk', 'MCP': 'Fingergrundgelenk (MCP)', 'MTP': 'Zehengrundgelenk (MTP)', 'PIP': 'Mittelgelenk (PIP)', 'DIP': 'Endgelenk (DIP)',
 'CMC': 'Daumensattelgelenk (CMC)', 'DSG': 'Daumensattelgelenk', 'DGG': 'Daumengrundgelenk', 'IP': 'Daumenendgelenk (IP)', 'Lisf/Chop': 'Lisfranc-/Chopart-Gelenk',
 'HWS': 'Bereich der HWS', 'BWS': 'Bereich der BWS', 'LWS': 'Bereich der LWS', 'obere HWS': 'Bereich der oberen HWS', 'untere HWS': 'Bereich der unteren HWS', 'Untere HWS': 'Bereich der unteren HWS', 'Scapula': 'Schultergürtel (Scapula)',
 'prox. + dist. Radioulnargelenk': 'Radioulnargelenk', 'Rad.Ul.G': 'Radioulnargelenk', 'Kiefergelenk': 'Kiefergelenk'}
def expand(s):
    for a, b in ABBR: s = re.sub(a, b, s)
    return s
JBASE = {'Hg': 'Hüftgelenk', 'Kg': 'Kniegelenk', 'OSG': 'OSG', 'USG': 'USG', 'EG': 'Ellenbogengelenk', 'GHG': 'Schultergelenk (GHG)',
 'HG': 'Handgelenk', 'HaG': 'Handgelenk', 'MCP': 'MCP', 'MTP': 'MTP', 'PIP': 'PIP', 'DIP': 'DIP', 'IP': 'IP', 'IP(DEG)': 'Daumenendgelenk',
 'CMC': 'Daumensattelgelenk', 'DSG': 'Daumensattelgelenk', 'DGG': 'Daumengrundgelenk', 'Lisf/Chop': 'Lisfranc-/Chopart-Gelenk',
 'HWS': 'HWS', 'BWS': 'BWS', 'LWS': 'LWS', 'Obere HWS': 'oberen HWS', 'Untere HWS': 'unteren HWS', 'obere HWS': 'oberen HWS', 'untere HWS': 'unteren HWS',
 'Prox+dist Rad.Ul.G': 'Radioulnargelenk', 'prox. + dist. Radioulnargelenk': 'Radioulnargelenk', 'Kiefergelenk': 'Kiefergelenk', 'Kg (Umkehr)': 'Kniegelenk'}
JRE = re.compile(r'(?<![(\w])(Lisf/Chop|Prox\+dist Rad\.Ul\.G|prox\. \+ dist\. Radioulnargelenk|[Oo]bere HWS|[Uu]ntere HWS|(?:(?:MCP|MTP|PIP|DIP|IP\(DEG\)|IP|DSG|DGG|CMC)/?)+|Hg|Kg|OSG|USG|EG|GHG|HaG|HG|HWS|BWS|LWS|Kiefergelenk)\s*(\([^)]*\))?\s*(?:eins\.|beidseitig)?\s*:')
def jlabel(tok, paren):
    tok = tok.strip('/')
    if tok in JBASE: base = JBASE[tok]
    elif '/' in tok and tok != 'Lisf/Chop': base = '/'.join(JBASE.get(p, p) for p in tok.split('/'))
    else: base = tok
    lab = base + (' ' + paren.replace(' ', '') if paren else '')
    if lab in ('HWS', 'BWS', 'LWS', 'oberen HWS', 'unteren HWS'): return 'Bereich der ' + lab
    return lab
def joint_parts(f):
    ms = list(JRE.finditer(f))
    if not ms: return []
    if f[:ms[0].start()].strip(' ;,.'): return []
    res = {}
    for i, m in enumerate(ms):
        end = ms[i + 1].start() if i + 1 < len(ms) else len(f)
        txt = f[m.end():end].strip(' ;,.')
        lab = jlabel(m.group(1), m.group(2))
        res[lab] = (res[lab] + '; ' if lab in res else '') + txt
    return list(res.items())
def js(s): return "'" + s.replace('\\', '\\\\').replace("'", "\\'").replace('\n', '\\n') + "'"
def mdcell(s): return s.replace('|', '/').strip() or '–'
out = ['/* Muskeltabellen aus deiner Numbers-Datei "Vollständig alles" (Bewegungssystem).',
       ' * Automatisch erzeugt mit tools/gen_muskeltabellen.py; fehlende Funktionen ergänzt, offensichtliche Fehler korrigiert. */', '']
total = 0
for tid, title, keys, intro, tag in SHEETS:
    rows = []
    for k in keys: rows += clean(entries_for(k), tag)
    total += len(rows)
    body = ['', '## So lernst du mit der Tabelle', intro, '', 'Präge dir je Muskel **U**rsprung, **A**nsatz, **I**nnervation und **F**unktion ein (Abkürzungen: Hg = Hüftgelenk, Kg = Kniegelenk, EG = Ellenbogengelenk, GHG = Glenohumeralgelenk, HG = Handgelenk, PF/DE = Plantarflexion/Dorsalextension, Inv/Evers = Inversion/Eversion, Supi/Pron = Supination/Pronation, VR/DR = Ventral-/Dorsalrotation der Scapula, QF/DF = Quer-/Dornfortsatz, HaG = Handgelenk, RAbd/UAbd = Radial-/Ulnarabduktion, Rad.Ul.G = Radioulnargelenk, DSG = Daumensattelgelenk, DGG = Daumengrundgelenk, IP (DEG) = Daumenendgelenk).', '']
    sec = None
    for e in rows:
        if e['section'] != sec and e['section']:
            sec = e['section']; body += ['', '### ' + sec, '']
            body += ['| Muskel | Innervation | Ursprung | Ansatz | Funktion |', '|---|---|---|---|---|']
        elif sec is None:
            sec = ''; body += ['| Muskel | Innervation | Ursprung | Ansatz | Funktion |', '|---|---|---|---|---|']
        nm = '**' + e['name'] + '**' + (' · *' + e['note'] + '*' if e['note'] else '')
        body.append('| ' + ' | '.join([mdcell(nm), mdcell(e['inn']), mdcell(e['u']), mdcell(e['a']), mdcell(e['f'])]) + ' |')
    cards = []
    def back(e):
        L = []
        if e['inn']: L.append('- **Innervation:** ' + e['inn'])
        if e['u']: L.append('- **Ursprung:** ' + expand(e['u']))
        if e['a']: L.append('- **Ansatz:** ' + expand(e['a']))
        if e['f']:
            parts = joint_parts(e['f'])
            if len(parts) > 1:
                L += ['- **Funktion ' + j + ':** ' + expand(t) for j, t in parts]
            else:
                L.append('- **Funktion:** ' + expand(e['f']))
        if e.get('note'): L.append('- *' + e['note'] + '*')
        return '\n'.join(L)
    # Muskelgruppen (Abschnitte der Tabelle) und Muskeln mit Anteilen
    groups = {}
    for e in rows:
        if e['section']: groups.setdefault(e['section'], []).append(e['name'])
    for g, names in groups.items():
        cards.append([g, '\n'.join('- ' + n for n in names)])
    kids = {}
    for e in rows:
        if e.get('parent'): kids.setdefault(fix(e['parent']), []).append(e['name'].split(' – ', 1)[-1])
    rown = {e['name'] for e in rows}
    for pn, ks in kids.items():
        if pn not in rown: cards.append([pn, '- **Anteile:** ' + ', '.join(ks) + '\n- Details: siehe die einzelnen Anteile'])
    for e in rows:
        n = e['name']
        b_ = back(e)
        if n in kids:
            b_ = (b_ + '\n' if b_ else '') + '- **Anteile:** ' + ', '.join(kids[n])
        if b_: cards.append([n, b_])
    seen = set(); cards = [c for c in cards if not (c[0] in seen or seen.add(c[0]))]
    import random
    rnd = random.Random(tid)
    def short(inn):
        m = re.search(r'(Nn?\. [a-zäöü]+(?: (?!und\b)[a-zäöü]+)?|Rr?\. (?:dorsales?|ventrales?)[^,;(]*|Ramus (?:dorsalis|ventralis) C\d|Ansa cervicalis|Plexus cervicalis(?: und brachialis)?|Ast des N\. mandibularis|kaudale Intercostalnerven|Zweige des N\. pudendus|Ast aus Plexus sacralis|direkte Fasern aus dem Plexus sacralis|direkte Fasern aus Plexus lumbalis)', inn)
        return m.group(1).strip() if m else ''
    def norm(s): return re.sub(r'[^a-z0-9]', '', s.lower())
    quiz = []
    prof = lambda e: e['name'] + ' – I: ' + (e['inn'] or '–') + ' · U: ' + (expand(e['u']) or '–') + ' · A: ' + (expand(e['a']) or '–') + ' · F: ' + (expand(e['f']) or '–')
    def mc(e, field, qtext, getter):
        corr = getter(e)
        if not corr: return
        others = []
        for x in rows:
            v = getter(x)
            if not v or norm(v) == norm(corr) or x is e: continue
            if norm(v) in [norm(o) for o in others]: continue
            if field == 'inn' and v.split()[-1] == corr.split()[-1]: continue
            if field != 'inn' and (norm(v) in norm(corr) or norm(corr) in norm(v)): continue
            if field == 'f':
                ta = set(re.findall(r'\w+', v.lower())); tb = set(re.findall(r'\w+', corr.lower()))
                if len(ta & tb) / max(1, len(ta | tb)) > 0.45: continue
            others.append(v)
        if len(others) < 3: return
        opts = rnd.sample(others, 3) + [corr]
        rnd.shuffle(opts)
        quiz.append({'q': qtext, 'o': opts, 'a': opts.index(corr), 'e': prof(e)})
    for e in rows:
        n = e['name']
        mc(e, 'inn', 'Welcher Nerv innerviert ' + n + '?', lambda x: short(x['inn']))
        mc(e, 'u', 'Wo entspringt ' + n + '?', lambda x: expand(x['u']) if len(x['u']) < 140 else '')
        mc(e, 'a', 'Wo setzt ' + n + ' an?', lambda x: expand(x['a']) if len(x['a']) < 140 else '')
        mc(e, 'f', 'Welche Funktion hat ' + n + '?', lambda x: expand(x['f']) if len(x['f']) < 160 else '')
    # Umkehrfragen: welcher Muskel?
    for e in rows:
        if e['a'] and len(e['a']) < 120:
            same = [x for x in rows if x is not e and norm(x['a']) != norm(e['a']) and x['name'].split(' – ')[0] != e['name'].split(' – ')[0]]
            if len(same) >= 3:
                opts = [x['name'] for x in rnd.sample(same, 3)] + [e['name']]
                if len(set(opts)) == 4:
                    rnd.shuffle(opts)
                    quiz.append({'q': 'Welcher Muskel setzt hier an: ' + expand(e['a']) + '?', 'o': opts, 'a': opts.index(e['name']), 'e': prof(e)})
    out.append('PHYSIO.topic({')
    out.append("  id: '%s'," % tid)
    out.append("  subject: 'ana-bewegung', lpe: 2, section: 'Muskeltabellen (U · A · I · F)',")
    out.append('  title: %s,' % js(title))
    out.append("  focus: 'Ursprung, Ansatz, Innervation und Funktion jedes Muskels – in der mündlichen Prüfung am Muskelmann zeigen und benennen.',")
    out.append('  body: `' + '\n'.join(body).replace('`', "'").replace('${', '$ {') + '\n`,')
    out.append('  cards: [')
    out.append(',\n'.join('    [%s, %s]' % (js(q), js(a)) for q, a in cards))
    out.append('  ],')
    out.append('  quiz: [')
    out.append(',\n'.join('    { q: %s, o: [%s], a: %d, e: %s }' % (js(x['q']), ', '.join(js(o) for o in x['o']), x['a'], js(x['e'])) for x in quiz))
    out.append('  ],')
    out.append("  sources: 'Numbers-Datei „Vollständig alles“ (Muskeltabellen).'")
    out.append('});\n')
open(sys.argv[2], 'w').write('\n'.join(out))
print('muscles', total)
