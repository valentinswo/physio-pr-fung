"""Extrahiert Bildkarten (Bild auf einer Seite, Beschriftung auf der anderen) aus den Goodnotes-Karteikarten.
Aufruf: python3 tools/gen_bildkarten.py <Zusammenfassungen-Ordner> <img/kk> <bildkarten.json>"""
import sys, os, re, json, zipfile, io, hashlib
sys.path.insert(0, os.path.dirname(__file__))
from goodnotes_karteikarten import fields, varint, get
from PIL import Image

def side(msg):
    text, imgs = None, []
    for c in get(msg, 1):
        for f, t, v in fields(c):
            if t != 2: continue
            d = {ff: vv for ff, tt, vv in fields(v) if tt == 2}
            mime = d.get(1, b'').decode('utf8', 'ignore')
            if mime == 'text/plain': text = d.get(2, b'').decode('utf8', 'ignore')
            elif mime.startswith('image') and 2 in d: imgs.append(d[2].decode())
    return text, imgs

def parse(path):
    z = zipfile.ZipFile(path); d = z.read('index.events.pb')
    i = 0; cards = {}; order = []; last = None
    while i < len(d):
        l, j = varint(d, i); msg = d[j:j + l]; i = j + l
        for f, t, v in fields(msg):
            if f not in (151, 152) or t != 2: continue
            sub = {ff: vv for ff, tt, vv in fields(v) if tt == 2}
            cid = None
            key = 3 if f == 152 else 4
            if key in sub:
                try:
                    fl = fields(sub[key])
                    if fl and fl[0][1] == 2 and len(fl[0][2]) < 12: cid = fl[0][2].decode()
                except Exception: pass
            cid = cid or last
            if cid is None: continue
            last = cid
            if cid not in cards: cards[cid] = {'f': ('', []), 'b': ('', [])}; order.append(cid)
            fk, bk = (4, 5) if f == 152 else (5, 6)
            if fk in sub: t1, im = side(sub[fk]); cards[cid]['f'] = (t1 or '', im)
            if bk in sub: t1, im = side(sub[bk]); cards[cid]['b'] = (t1 or '', im)
    return z, [cards[k] for k in order]

root, outdir, outjson = sys.argv[1:4]
res = {}
for dp, dn, fn in os.walk(root):
    for f in sorted(fn):
        if not f.endswith('.goodnotes'): continue
        p = os.path.join(dp, f); key = os.path.relpath(p, root)[:-10]
        z, cs = parse(p)
        names = set(z.namelist()); lst = []
        for c in cs:
            for img_side, txt_side in (('f', 'b'), ('b', 'f')):
                ims = c[img_side][1]; txt = c[txt_side][0].strip()
                if ims and txt and not c[txt_side][1]:
                    a = 'attachments/' + ims[0]
                    if a not in names: continue
                    raw = z.read(a)
                    try: im = Image.open(io.BytesIO(raw)).convert('RGB')
                    except Exception: continue
                    im.thumbnail((900, 900))
                    hid = hashlib.md5(raw).hexdigest()[:10]
                    fname = hid + '.jpg'
                    fp = os.path.join(outdir, fname)
                    if not os.path.exists(fp): im.save(fp, 'JPEG', quality=72, optimize=True)
                    extra = c[img_side][0].strip()
                    lst.append({'img': 'img/kk/' + fname, 'label': txt, 'hint': extra})
                    break
        if lst: res[key] = lst
json.dump(res, open(outjson, 'w'), ensure_ascii=False, indent=0)
print(sum(len(v) for v in res.values()), 'Bildkarten in', len(res), 'Decks;', len(os.listdir(outdir)), 'Bilder')
