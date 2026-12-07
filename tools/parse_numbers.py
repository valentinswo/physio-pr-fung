import json, re, sys
from numbers_parser import Document
d = Document(sys.argv[1])
out = {}
START = re.compile(r'^(M\.|Mm\.|Pars|Caput|Ventrale|Dorsale|kurze|lange|proximaler|distaler|Zwerchfell|M\s)', re.I)
SKIP = re.compile(r'^(Kennzeichnen|Muskel$|Flexoren|Antagonistische|Rotatorenmanschette|ventrale (Ober|Unter)|Streckergruppe|kurze Muskeln$|radiale|des Fußrückens|\(siehe|Weitere mehr)', re.I)
for s in d.sheets:
    for t in s.tables:
        rows = [['' if v is None else str(v).strip() for v in r] for r in t.rows(values_only=True)]
        ncol = max(len(r) for r in rows)
        # pick columns that carry content for header row
        hdr = next(r for r in rows if r and r[0] == 'Muskel')
        cols = [i for i, v in enumerate(hdr) if v][:5]
        entries = []; section = ''; parent = None; cur = None
        for r in rows:
            r = r + [''] * (ncol - len(r))
            c = [r[i] if i < len(r) else '' for i in cols]
            c += [''] * (5 - len(c))
            if not any(c): continue
            if c[0] == 'Muskel': continue
            if c[0] and SKIP.match(c[0]) and not any(c[1:]): continue
            if c[0] and START.match(c[0]):
                name = c[0]
                GROUPS = {'M. iliopsoas': ['psoas', 'iliacus'], 'M. quadriceps femoris': ['rectus femoris', 'vastus'], 'M. triceps surae': ['soleus', 'gastrocnemius', 'plantaris'], 'Mm. interossei': ['interossei'], 'Mm. scaleni': ['scalenus'], 'M. levator ani': ['puborectalis', 'puboperinealis', 'pubococcygeus', 'iliococcygeus'], 'Mm. suboccipitales': ['rectus capitis', 'obliquus capitis'], 'M. rhomboidei': [], 'M. biceps femoris': []}
                isChild = bool(re.match(r'^(Pars|Caput|Ventrale|Dorsale|kurze|lange|proximaler|distaler)', name, re.I))
                if not isChild and parent and name != parent['name']:
                    pw = parent['name'].split()
                    if len(pw) >= 2 and name.startswith(pw[0] + ' ' + pw[1] + ' ') and len(pw) == 2: isChild = True
                    for key, kids in GROUPS.items():
                        if parent['name'].startswith(key) and any(k in name for k in kids): isChild = True
                cur = {'section': section, 'name': name, 'inn': c[1], 'u': c[2], 'a': c[3], 'f': c[4], 'extra': ''}
                if isChild and parent:
                    cur['parent'] = parent['name']
                    parent['hasChild'] = True
                else:
                    parent = cur
                entries.append(cur)
            elif c[0] and not any(c[1:]) and not c[0].startswith('(') and not c[0].startswith('->') :
                # section header or note
                if cur and (c[0][0].islower() or c[0].startswith('Zehen') or 'Muskel' in c[0] and cur and not c[0].endswith('muskeln') and not c[0].endswith('muskulatur')):
                    cur['extra'] += ' ' + c[0]
                else:
                    section = c[0]; parent = None
            else:
                if cur is None: continue
                for k, i in (('name', 0), ('inn', 1), ('u', 2), ('a', 3), ('f', 4)):
                    if c[i]:
                        if k == 'name': cur['extra'] += ' ' + c[i]
                        else: cur[k] = (cur[k] + ' ' + c[i]).strip()
        out[s.name] = entries
json.dump(out, open(sys.argv[2], 'w'), ensure_ascii=False, indent=1)
for k, v in out.items(): print(k, len(v))
