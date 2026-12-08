"""Liest Karteikarten (Vorder-/Rückseite) aus einer Goodnotes-Datei (index.events.pb).
Aufruf: python3 tools/goodnotes_karteikarten.py Datei.goodnotes [Anzahl]"""
import sys,zipfile,json,os
def varint(b,i):
    r=s=0
    while True:
        c=b[i];i+=1;r|=(c&0x7f)<<s;s+=7
        if c<0x80:return r,i
def fields(b):
    i=0;out=[]
    while i<len(b):
        k,i=varint(b,i);f,t=k>>3,k&7
        if t==0: v,i=varint(b,i)
        elif t==1: v=b[i:i+8];i+=8
        elif t==5: v=b[i:i+4];i+=4
        elif t==2:
            l,i=varint(b,i);v=b[i:i+l];i+=l
        else: raise ValueError(t)
        out.append((f,t,v))
    return out
def get(b,*path):
    cur=[b]
    for p in path:
        nxt=[]
        for c in cur:
            try:
                for f,t,v in fields(c):
                    if f==p and t==2: nxt.append(v)
            except Exception: pass
        cur=nxt
    return cur
def side(msg):
    # msg = field 4 or 5 content: 1 -> {1:{1:mime,2:text}} or {2:{1:mime,2:att?}}
    res={'text':None,'img':[]}
    for c in get(msg,1):
        for f,t,v in fields(c):
            if t!=2: continue
            sub=fields(v)
            d={ff:vv for ff,tt,vv in sub if tt==2}
            mime=d.get(1,b'').decode('utf8','ignore')
            if mime=='text/plain' and 2 in d: res['text']=d[2].decode('utf8','ignore')
            elif mime.startswith('image'):
                res['img'].append({k:(vv.decode('utf8','ignore') if len(vv)<80 else len(vv)) for k,vv in d.items()})
    return res
def parse(path):
    z=zipfile.ZipFile(path); d=z.read('index.events.pb')
    i=0; cards={}; order=[]
    while i<len(d):
        l,j=varint(d,i); msg=d[j:j+l]; i=j+l
        for f,t,v in fields(msg):
            if f in (151,152) and t==2:
                ids=[x for x in get(v,3 if f==152 else 4,1)] if False else None
                sub={ff:vv for ff,tt,vv in fields(v) if tt==2}
                cid=None
                for key in (3,4):
                    if key in sub:
                        try:
                            fl=fields(sub[key]); 
                            if fl and fl[0][2] and len(fl[0][2])<12: cid=fl[0][2].decode(); break
                        except Exception: pass
                if f==151 and 4 in sub:
                    try: cid=fields(sub[4])[0][2].decode()
                    except Exception: pass
                if cid is None: cid=order[-1] if order else 'x'
                if cid not in cards: cards[cid]={'front':None,'back':None,'fimg':[],'bimg':[]}; order.append(cid)
                fk,bk=(4,5) if f==152 else (5,6)
                if fk in sub:
                    s=side(sub[fk]); 
                    if s['text'] is not None: cards[cid]['front']=s['text']
                    if s['img']: cards[cid]['fimg']=s['img']
                if bk in sub:
                    s=side(sub[bk]);
                    if s['text'] is not None: cards[cid]['back']=s['text']
                    if s['img']: cards[cid]['bimg']=s['img']
    return [dict(id=k,**cards[k]) for k in order]
if __name__=='__main__':
    for c in parse(sys.argv[1])[:int(sys.argv[2]) if len(sys.argv)>2 else 999]:
        print(json.dumps(c,ensure_ascii=False)[:300])
