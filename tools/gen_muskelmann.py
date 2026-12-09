"""Muskelmann: eigene schematische Zeichnungen (Vorder-/Rückansicht + Detailansichten).

Erzeugt
  js/muskelmann-data.js            – Ansichten mit allen antippbaren Muskeln (für #/muskelmann)
  img/mm/<ansicht>-<muskel>.svg    – je Muskel ein Bild mit markiertem Muskel (für Bildkarten)
  content/anatomie/muskelmann-karten.js – Bildkarten + Bild-Quiz „Welcher Muskel ist markiert?“

Die Formen sind Punktlisten (linke Bildhälfte); sie werden mit Catmull-Rom-Splines geglättet und
für die rechte Körperhälfte gespiegelt (mirror=True). Schematisch, nicht maßstabsgetreu.
"""
import json, os, re, random, html

ROOT = os.path.join(os.path.dirname(__file__), '..')

def smooth(pts, closed=True, t=0.5):
    n = len(pts)
    if n < 3: return 'M' + ' L'.join('%g %g' % p for p in pts) + 'Z'
    d = 'M%.1f %.1f' % pts[0]
    rng = range(n) if closed else range(n - 1)
    for i in rng:
        p0 = pts[(i - 1) % n] if closed or i > 0 else pts[i]
        p1 = pts[i]; p2 = pts[(i + 1) % n]
        p3 = pts[(i + 2) % n] if closed or i + 2 < n else p2
        c1 = (p1[0] + (p2[0] - p0[0]) * t / 3, p1[1] + (p2[1] - p0[1]) * t / 3)
        c2 = (p2[0] - (p3[0] - p1[0]) * t / 3, p2[1] - (p3[1] - p1[1]) * t / 3)
        d += ' C%.1f %.1f %.1f %.1f %.1f %.1f' % (c1 + c2 + p2)
    return d + ('Z' if closed else '')

def mirror(pts, w): return [(w - x, y) for x, y in pts]

def ellipse_ring(cx, cy, rx, ry, w):
    def e(rx, ry, sweep):
        return 'M%g %g A%g %g 0 1 %d %g %g A%g %g 0 1 %d %g %g Z' % (cx - rx, cy, rx, ry, sweep, cx + rx, cy, rx, ry, sweep, cx - rx, cy)
    return e(rx, ry, 1) + ' ' + e(rx - w, ry - w, 0)

# ------------------------------------------------------------------ Silhouetten
BODY_FRONT = [(200, 22), (180, 26), (166, 44), (162, 70), (166, 96), (178, 114), (180, 140), (160, 150), (128, 158), (108, 168),
  (96, 186), (91, 215), (89, 250), (87, 292), (84, 332), (79, 375), (75, 420), (72, 462), (64, 482), (58, 508), (58, 532), (66, 552),
  (78, 552), (86, 532), (88, 505), (94, 470), (101, 420), (107, 372), (112, 334), (118, 288), (126, 246), (132, 228), (136, 260),
  (140, 305), (141, 352), (137, 400), (133, 440), (135, 485), (139, 540), (145, 600), (149, 650), (148, 700), (154, 760), (163, 835),
  (160, 875), (148, 900), (172, 910), (192, 902), (192, 862), (189, 790), (192, 730), (190, 680), (192, 646), (196, 590), (198, 530), (200, 492)]

def body_outline(pts):
    full = pts + [(400 - x, y) for x, y in reversed(pts[1:-1])]
    return smooth(full, t=0.35)

# ------------------------------------------------------------------ Ansichten
V = []

# Vorderansicht -------------------------------------------------------------
front = [
  ('M. sternocleidomastoideus', [(174, 98), (183, 101), (197, 148), (192, 155), (185, 150)]),
  ('M. trapezius', [(181, 120), (183, 140), (165, 150), (128, 158), (142, 149), (166, 136)]),
  ('M. deltoideus', [(110, 167), (129, 158), (141, 166), (138, 188), (130, 213), (121, 240), (112, 248), (101, 229), (96, 200), (100, 179)]),
  ('M. pectoralis major', [(141, 166), (196, 161), (198, 200), (196, 238), (180, 250), (158, 248), (139, 236), (128, 220), (133, 200), (139, 183)]),
  ('M. serratus anterior', [(134, 240), (150, 252), (157, 276), (151, 302), (141, 302), (137, 270)]),
  ('M. rectus abdominis', [(198, 252), (198, 440), (185, 440), (177, 400), (173, 330), (175, 262)]),
  ('M. obliquus externus abdominis', [(174, 264), (172, 330), (176, 400), (184, 442), (160, 446), (140, 430), (142, 362), (144, 304), (157, 280)]),
  ('M. biceps brachii', [(121, 234), (130, 246), (129, 280), (122, 315), (112, 330), (104, 322), (102, 292), (108, 256)]),
  ('M. brachialis', [(97, 284), (103, 292), (104, 321), (98, 337), (89, 331), (90, 302)]),
  ('M. coracobrachialis', [(126, 222), (134, 230), (129, 262), (123, 256)]),
  ('M. brachioradialis', [(88, 332), (98, 337), (100, 362), (94, 400), (84, 432), (78, 423), (80, 382)]),
  ('M. pronator teres', [(111, 331), (118, 339), (104, 377), (98, 373), (100, 352)]),
  ('M. flexor carpi radialis', [(109, 347), (115, 352), (100, 442), (92, 451), (95, 421)]),
  ('M. palmaris longus', [(114, 356), (118, 362), (106, 446), (100, 449), (106, 402)]),
  ('M. flexor carpi ulnaris', [(118, 342), (120, 351), (109, 420), (99, 462), (95, 452), (106, 400)]),
  ('M. flexor digitorum superficialis', [(100, 380), (104, 391), (96, 456), (88, 459), (90, 420)]),
  ('M. abductor pollicis brevis', [(70, 477), (78, 480), (80, 500), (70, 511), (64, 500)]),
  ('M. abductor digiti minimi', [(86, 482), (91, 491), (88, 516), (82, 516), (82, 496)]),
  ('M. tensor fasciae latae', [(136, 452), (148, 450), (150, 490), (142, 522), (138, 500)]),
  ('M. iliopsoas', [(161, 445), (176, 450), (174, 478), (166, 481), (160, 462)]),
  ('M. pectineus', [(178, 465), (190, 470), (186, 490), (176, 486)]),
  ('M. adductor longus', [(188, 478), (196, 486), (186, 542), (178, 542), (180, 506)]),
  ('M. gracilis', [(196, 489), (199, 520), (194, 620), (189, 641), (186, 600), (192, 541)]),
  ('M. sartorius', [(148, 452), (156, 450), (170, 510), (186, 600), (189, 650), (182, 653), (178, 611), (164, 521)]),
  ('M. rectus femoris', [(158, 491), (170, 500), (176, 560), (174, 610), (166, 626), (158, 616), (154, 560)]),
  ('M. vastus lateralis', [(142, 522), (156, 501), (154, 560), (158, 616), (162, 631), (152, 641), (146, 600), (140, 560)]),
  ('M. vastus medialis', [(176, 562), (183, 610), (186, 641), (176, 649), (166, 631), (174, 611)]),
  ('M. tibialis anterior', [(156, 660), (166, 660), (170, 720), (172, 800), (176, 845), (170, 848), (162, 790), (156, 720)]),
  ('M. extensor digitorum longus', [(150, 665), (155, 663), (155, 720), (161, 790), (165, 850), (159, 851), (152, 780), (148, 720)]),
  ('M. fibularis longus', [(146, 666), (150, 668), (148, 720), (150, 790), (146, 791), (144, 720)]),
  ('M. gastrocnemius', [(186, 665), (192, 672), (192, 730), (186, 760), (180, 741), (182, 700)]),
  ('M. soleus', [(180, 746), (186, 762), (188, 800), (184, 821), (178, 800)]),
]
V.append(dict(id='vorne', title='Gesamt · vorne', group='Gesamt', w=400, h=920, outline=[body_outline(BODY_FRONT)],
  head=True, muscles=front, mirror=True, region=None))

# Rückansicht ---------------------------------------------------------------
back = [
  ('M. trapezius', [(200, 104), (200, 332), (187, 302), (171, 252), (150, 202), (120, 166), (140, 152), (170, 140), (182, 118)]),
  ('M. deltoideus', [(108, 168), (122, 162), (137, 176), (129, 215), (118, 246), (108, 241), (98, 211), (98, 186)]),
  ('M. infraspinatus', [(150, 206), (172, 246), (170, 268), (150, 263), (132, 236), (136, 213)]),
  ('M. teres minor', [(131, 239), (150, 263), (146, 271), (129, 253)]),
  ('M. teres major', [(129, 255), (146, 273), (148, 285), (136, 283), (123, 268)]),
  ('M. latissimus dorsi', [(148, 287), (171, 270), (187, 302), (199, 336), (199, 421), (170, 411), (146, 381), (140, 331), (136, 292), (127, 274)]),
  ('M. triceps brachii', [(96, 241), (122, 250), (118, 300), (112, 326), (102, 322), (93, 296), (91, 268)]),
  ('M. anconeus', [(100, 335), (109, 340), (105, 352), (98, 347)]),
  ('M. brachioradialis', [(86, 333), (94, 335), (92, 371), (84, 401), (80, 391), (82, 361)]),
  ('M. extensor carpi radialis longus', [(94, 336), (100, 340), (96, 381), (89, 401), (86, 393), (90, 366)]),
  ('M. extensor digitorum', [(100, 351), (108, 356), (100, 441), (92, 451), (94, 411)]),
  ('M. extensor carpi ulnaris', [(108, 346), (116, 351), (106, 441), (100, 446), (102, 401)]),
  ('M. abductor pollicis longus', [(86, 415), (92, 420), (84, 456), (78, 453)]),
  ('M. gluteus medius', [(136, 430), (160, 425), (171, 440), (150, 456), (136, 461)]),
  ('M. gluteus maximus', [(140, 456), (171, 441), (197, 461), (199, 501), (180, 521), (150, 521), (140, 496)]),
  ('M. biceps femoris', [(142, 522), (156, 524), (162, 600), (158, 651), (150, 656), (146, 600)]),
  ('M. semitendinosus', [(160, 523), (172, 526), (176, 600), (172, 651), (164, 649), (162, 600)]),
  ('M. semimembranosus', [(176, 541), (188, 546), (188, 641), (178, 653), (176, 600)]),
  ('M. adductor magnus', [(188, 521), (198, 516), (196, 600), (190, 611), (186, 561)]),
  ('M. gastrocnemius', [(150, 666), (170, 669), (172, 701), (166, 751), (156, 756), (150, 721)]),
  ('M. gastrocnemius', [(172, 669), (190, 669), (192, 721), (184, 761), (174, 756), (172, 701)]),
  ('M. soleus', [(150, 726), (157, 757), (167, 791), (160, 801), (148, 771)]),
  ('M. soleus', [(184, 761), (190, 771), (186, 801), (176, 801)]),
  ('M. fibularis longus', [(146, 701), (150, 726), (148, 781), (144, 771)]),
]
V.append(dict(id='hinten', title='Gesamt · hinten', group='Gesamt', w=400, h=920, outline=[body_outline(BODY_FRONT)],
  head=False, muscles=back, mirror=True, region=None))

# Gesicht -------------------------------------------------------------------
face = [
  ('M. occipitofrontalis', [(198, 62), (150, 70), (104, 104), (94, 140), (130, 150), (170, 147), (196, 140)]),
  ('M. temporalis', [(62, 122), (96, 110), (110, 152), (97, 200), (71, 210), (57, 170)]),
  ('M. procerus', [(192, 150), (198, 150), (198, 186), (192, 186)]),
  ('M. corrugator supercilii', [(150, 152), (190, 151), (186, 161), (150, 159)]),
  ('M. nasalis', [(182, 216), (196, 212), (196, 250), (186, 255)]),
  ('M. levator labii superioris', [(150, 229), (166, 231), (180, 268), (172, 273)]),
  ('M. zygomaticus minor', [(122, 233), (133, 237), (168, 272), (162, 277)]),
  ('M. zygomaticus major', [(100, 241), (112, 237), (160, 290), (154, 297)]),
  ('M. masseter', [(70, 252), (102, 252), (110, 330), (92, 346), (70, 322)]),
  ('M. buccinator', [(110, 281), (148, 291), (150, 313), (112, 319)]),
  ('M. risorius', [(100, 310), (148, 304), (148, 310), (100, 319)]),
  ('M. depressor anguli oris', [(150, 322), (160, 324), (150, 371), (130, 373)]),
  ('M. depressor labii inferioris', [(166, 332), (188, 337), (186, 361), (166, 363)]),
  ('M. mentalis', [(190, 346), (198, 346), (198, 381), (188, 379)]),
]
face_rings = [('M. orbicularis oculi', ellipse_ring(145, 196, 46, 32, 16), True), ('M. orbicularis oculi', ellipse_ring(255, 196, 46, 32, 16), True), ('M. orbicularis oris', ellipse_ring(200, 306, 54, 30, 14), False)]
V.append(dict(id='gesicht', title='Gesicht (mimische Muskulatur)', group='Details', w=400, h=460,
  outline=['M200 40 C300 40 340 120 340 220 C340 330 290 400 200 400 C110 400 60 330 60 220 C60 120 100 40 200 40Z'],
  head=False, muscles=face, rings=face_rings, mirror=True, region='ana-mt-kopf'))

# Hand (palmar) -------------------------------------------------------------
HAND = 'M130 470 C120 420 112 380 104 352 C90 320 60 270 44 214 C40 196 58 190 66 204 C80 236 98 270 120 292 L124 200 C124 60 122 34 140 32 C158 32 158 60 160 190 L166 190 C166 40 166 14 186 14 C206 14 206 40 206 190 L212 190 C214 50 214 30 232 30 C250 30 250 56 248 196 L254 206 C258 90 260 70 274 70 C290 70 290 96 288 220 C288 300 282 380 270 470 Z'
hand = [
  ('M. abductor pollicis brevis', [(92, 300), (122, 302), (146, 380), (138, 420), (108, 382)]),
  ('M. opponens pollicis', [(80, 282), (92, 300), (110, 380), (100, 386), (76, 300)]),
  ('M. flexor pollicis brevis', [(124, 304), (150, 322), (168, 392), (150, 404), (140, 372)]),
  ('M. adductor pollicis', [(132, 292), (198, 300), (192, 332), (150, 340)]),
  ('M. abductor digiti minimi', [(266, 250), (284, 252), (280, 412), (262, 410)]),
  ('M. flexor digiti minimi brevis', [(248, 256), (264, 256), (260, 402), (244, 398)]),
  ('M. opponens digiti minimi', [(234, 282), (247, 282), (242, 382), (230, 376)]),
  ('Mm. lumbricales (4)', [(142, 206), (152, 206), (152, 262), (142, 262)]),
  ('Mm. lumbricales (4)', [(182, 206), (192, 206), (190, 262), (182, 262)]),
  ('Mm. lumbricales (4)', [(222, 210), (232, 210), (228, 262), (220, 262)]),
  ('Mm. lumbricales (4)', [(256, 222), (265, 222), (261, 268), (254, 268)]),
  ('Mm. interossei palmares (3)', [(162, 268), (172, 268), (172, 300), (162, 300)]),
  ('Mm. interossei palmares (3)', [(206, 268), (214, 268), (214, 300), (206, 300)]),
]
V.append(dict(id='hand', title='Hand · palmar', group='Details', w=330, h=500, outline=[HAND], head=False, muscles=hand, mirror=False, region='ana-mt-hand'))

# Fuß (plantar) -------------------------------------------------------------
FOOT = 'M120 470 C90 470 86 420 90 360 C94 290 80 230 84 170 C88 110 100 70 120 50 C130 30 150 26 160 40 C170 26 186 30 190 46 C200 36 214 40 214 58 C226 52 238 58 236 76 C248 76 256 86 252 104 C262 110 264 126 254 150 C240 230 226 300 220 380 C216 440 190 476 160 476 Z'
foot = [
  ('M. abductor hallucis', [(92, 190), (110, 180), (114, 300), (110, 420), (96, 430), (90, 330)]),
  ('M. flexor digitorum brevis', [(124, 170), (200, 160), (188, 250), (160, 330), (132, 330), (122, 250)]),
  ('M. abductor digiti minimi', [(220, 160), (250, 150), (232, 260), (218, 400), (200, 420), (206, 300)]),
  ('M. quadratus plantae', [(134, 340), (190, 330), (196, 400), (140, 410)]),
  ('M. flexor hallucis brevis', [(110, 120), (130, 110), (128, 170), (112, 178)]),
  ('M. adductor hallucis', [(132, 104), (220, 110), (214, 140), (134, 150)]),
  ('M. flexor digiti minimi brevis', [(226, 112), (246, 118), (236, 150), (222, 148)]),
]
V.append(dict(id='fuss', title='Fuß · plantar', group='Details', w=330, h=500, outline=[FOOT], head=False, muscles=foot, mirror=False, region='ana-mt-fuss'))

# Fuß (dorsal) --------------------------------------------------------------
foot_d = [
  ('M. extensor digitorum brevis', [(150, 300), (220, 290), (230, 230), (196, 170), (160, 190), (140, 250)]),
  ('M. extensor hallucis brevis', [(130, 290), (146, 290), (136, 220), (122, 170), (112, 176), (124, 240)]),
  ('Mm. interossei dorsales (4)', [(160, 150), (170, 150), (170, 190), (160, 190)]),
  ('Mm. interossei dorsales (4)', [(190, 150), (200, 150), (198, 188), (190, 188)]),
  ('Mm. interossei dorsales (4)', [(214, 156), (223, 156), (222, 194), (214, 194)]),
]
V.append(dict(id='fussdorsal', title='Fuß · dorsal', group='Details', w=330, h=500, outline=[FOOT], head=False, muscles=foot_d, mirror=False, region='ana-mt-fuss'))

# Rücken tiefe Schicht ------------------------------------------------------
TORSO_B = 'M200 10 C176 10 172 30 174 60 L170 100 C140 108 110 112 92 130 C84 170 92 240 112 300 C120 360 118 420 112 490 L288 490 C282 420 280 360 288 300 C308 240 316 170 308 130 C290 112 260 108 230 100 L226 60 C228 30 224 10 200 10Z'
deep = [
  ('M. semispinalis capitis', [(198, 24), (189, 26), (186, 44), (194, 100), (198, 100)]),
  ('M. splenius capitis', [(186, 42), (176, 44), (152, 74), (160, 92), (194, 102)]),
  ('M. levator scapulae', [(170, 52), (180, 56), (160, 132), (150, 126)]),
  ('Mm. rhomboidei', [(196, 112), (198, 220), (174, 252), (170, 142), (172, 128)]),
  ('M. supraspinatus', [(170, 132), (112, 120), (102, 134), (168, 146)]),
  ('M. infraspinatus', [(168, 150), (106, 140), (110, 200), (140, 244), (166, 250)]),
  ('M. teres minor', [(108, 202), (138, 246), (130, 253), (100, 214)]),
  ('M. teres major', [(100, 217), (132, 256), (140, 266), (110, 263), (92, 236)]),
  ('M. serratus post. inferior', [(128, 302), (156, 292), (156, 320), (126, 336)]),
  ('M. spinalis thoracis', [(198, 262), (198, 420), (191, 420), (191, 262)]),
  ('M. longissimus thoracis', [(190, 262), (190, 470), (172, 470), (174, 262)]),
  ('M. iliocostalis lumborum', [(173, 340), (171, 470), (154, 460), (158, 340)]),
  ('M. iliocostalis thoracis', [(174, 262), (173, 338), (158, 338), (156, 262)]),
  ('M. quadratus lumborum', [(130, 400), (152, 405), (150, 466), (125, 468)]),
]
V.append(dict(id='ruecken', title='Rücken · tiefe Schicht', group='Details', w=400, h=500, outline=[TORSO_B], head=False, muscles=deep, mirror=True, region=None))

# ------------------------------------------------------------------ Muskelinfos
def norm(n): return re.sub(r'[^a-z]', '', n.lower().replace('mm.', '').replace('m.', ''))
tables = open(os.path.join(ROOT, 'content/anatomie/muskeltabellen.js')).read()
INFO = {}
for tid, block in re.findall(r"id: '(ana-mt-[a-z-]+)'(.*?)\n\}\);", tables, re.S):
    for q, a in re.findall(r"^    \['((?:M|Mm)\.[^']*)', '((?:[^'\\]|\\.)*)'\]", block, re.M):
        a = a.replace("\\n", "\n").replace("\\'", "'")
        INFO.setdefault(norm(q), {})[tid] = a
FACIALIS = '- **Innervation:** N. facialis (VII)\n'
EXTRA = {
  'M. occipitofrontalis': FACIALIS + '- **Ursprung:** Venter frontalis: Galea aponeurotica\n- **Ansatz:** Haut der Augenbrauen und Stirn\n- **Funktion:** Stirn runzeln (Querfalten), Augenbrauen heben',
  'M. procerus': FACIALIS + '- **Ursprung:** Nasenrücken (Os nasale)\n- **Ansatz:** Haut zwischen den Augenbrauen\n- **Funktion:** Querfalte an der Nasenwurzel („Drohfalte“)',
  'M. corrugator supercilii': FACIALIS + '- **Ursprung:** Pars nasalis des Os frontale\n- **Ansatz:** Haut über der Augenbraue\n- **Funktion:** Augenbrauen nach medial-unten ziehen, senkrechte Stirnfalten („Denkerfalte“)',
  'M. nasalis': FACIALIS + '- **Ursprung:** Maxilla über den Eckzähnen\n- **Ansatz:** Nasenflügel, Nasenrücken\n- **Funktion:** Nasenloch verengen bzw. erweitern',
  'M. levator labii superioris': FACIALIS + '- **Ursprung:** Margo infraorbitalis der Maxilla\n- **Ansatz:** Haut der Oberlippe\n- **Funktion:** Oberlippe heben',
  'M. zygomaticus minor': FACIALIS + '- **Ursprung:** Os zygomaticum\n- **Ansatz:** Oberlippe\n- **Funktion:** Oberlippe nach oben-lateral ziehen',
  'M. zygomaticus major': FACIALIS + '- **Ursprung:** Os zygomaticum\n- **Ansatz:** Mundwinkel (Modiolus)\n- **Funktion:** Mundwinkel nach oben-lateral ziehen („Lachmuskel“)',
  'M. buccinator': FACIALIS + '- **Ursprung:** Maxilla und Mandibula (Alveolarfortsätze), Raphe pterygomandibularis\n- **Ansatz:** Mundwinkel, M. orbicularis oris\n- **Funktion:** Wangen an die Zähne pressen (Kauen, Blasen, Pfeifen)',
  'M. risorius': FACIALIS + '- **Ursprung:** Fascia masseterica\n- **Ansatz:** Mundwinkel\n- **Funktion:** Mundwinkel nach lateral ziehen („Grübchen“)',
  'M. depressor anguli oris': FACIALIS + '- **Ursprung:** Unterrand der Mandibula\n- **Ansatz:** Mundwinkel\n- **Funktion:** Mundwinkel nach unten ziehen (Trauer)',
  'M. depressor labii inferioris': FACIALIS + '- **Ursprung:** Mandibula unterhalb des Foramen mentale\n- **Ansatz:** Unterlippe\n- **Funktion:** Unterlippe nach unten-lateral ziehen',
  'M. mentalis': FACIALIS + '- **Ursprung:** Mandibula (Juga alveolaria der unteren Schneidezähne)\n- **Ansatz:** Haut des Kinns\n- **Funktion:** Kinnhaut runzeln, Unterlippe vorschieben („Schmollmund“)',
  'Platysma': FACIALIS + '- **Ursprung:** Haut über dem M. pectoralis major (Fascia pectoralis)\n- **Ansatz:** Unterkieferrand, Haut von Wange und Mundwinkel\n- **Funktion:** Halshaut spannen, Mundwinkel nach unten ziehen',
  'M. orbicularis oculi': FACIALIS + '- **Ursprung:** Margo medialis der Orbita, Lig. palpebrale mediale\n- **Ansatz:** ringförmig um die Lidspalte (Pars orbitalis, palpebralis, lacrimalis)\n- **Funktion:** Lidschluss (Blinzeln, Zukneifen), Tränenfluss fördern',
  'M. orbicularis oris': FACIALIS + '- **Ursprung:** Modiolus, Haut und Schleimhaut der Lippen\n- **Ansatz:** ringförmig um die Mundöffnung\n- **Funktion:** Mund schließen, Lippen spitzen (Pfeifen, Küssen)',
}
REGION_PREF = {'vorne': None, 'hinten': None}

def info_for(name, region):
    if name in EXTRA: return EXTRA[name]
    d = INFO.get(norm(name))
    if not d:
        base = norm(re.sub(r'\s*\(.*?\)', '', name))
        d = INFO.get(base)
    if not d: return None
    if region and region in d: return d[region]
    for pref in ('ana-mt-hueft-knie', 'ana-mt-schulter', 'ana-mt-rumpf', 'ana-mt-ruecken', 'ana-mt-hand', 'ana-mt-fuss', 'ana-mt-kopf'):
        if pref in d: return d[pref]
    return next(iter(d.values()))

# ------------------------------------------------------------------ Ausgabe
SKIN, SKIN_S, MUS, MUS_S, HI = '#ead6c4', '#9c7f6a', '#c25b4f', '#7a2c24', '#3fbf62'

def view_shapes(v):
    shapes = []  # (name, d)
    for n, pts in v['muscles']:
        shapes.append((n, smooth(pts)))
        if v['mirror']: shapes.append((n, smooth(mirror(pts, v['w']))))
    for n, d, mir in v.get('rings', []):
        shapes.append((n, d))
        if False:
            d2 = re.sub(r'(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?) A', lambda m: '%g %s A' % (v['w'] - float(m.group(1)), m.group(2)), d)
            d2 = re.sub(r'(A\S+ \S+ 0 1 [01]) (-?\d+(?:\.\d+)?) ', lambda m: '%s %g ' % (m.group(1), v['w'] - float(m.group(2))), d2)
            shapes.append((n, d2))
    return shapes

def head_svg(v):
    if not v.get('head'): return ''
    return ('<ellipse cx="160" cy="62" rx="0" ry="0"/>')

def svg_static(v, shapes, hl):
    o = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d">' % (v['w'], v['h']),
         '<rect width="%d" height="%d" fill="#ffffff"/>' % (v['w'], v['h'])]
    for d in v['outline']: o.append('<path d="%s" fill="%s" stroke="%s" stroke-width="1.5"/>' % (d, SKIN, SKIN_S))
    for n, d in shapes:
        on = n == hl
        o.append('<path d="%s" fill="%s" stroke="%s" stroke-width="%s" fill-rule="evenodd" opacity="%s"/>' % (d, HI if on else MUS, '#1f7a3a' if on else MUS_S, 1.6 if on else 0.8, 1 if on else 0.55))
    o.append('</svg>')
    return '\n'.join(o)

def slug(s): return re.sub(r'[^a-z0-9]+', '-', s.lower().replace('ä', 'ae').replace('ö', 'oe').replace('ü', 'ue')).strip('-')

os.makedirs(os.path.join(ROOT, 'img/mm'), exist_ok=True)
data = {'views': [], 'info': {}, 'card': {}}
cards, quiz, missing = [], [], set()
rnd = random.Random(11)
for v in V:
    shapes = view_shapes(v)
    names = list(dict.fromkeys(n for n, _ in shapes))
    data['views'].append({'id': v['id'], 'title': v['title'], 'group': v['group'], 'w': v['w'], 'h': v['h'],
                          'outline': v['outline'], 'shapes': [[n, d] for n, d in shapes]})
    for n in names:
        inf = info_for(n, v['region'])
        key = v['id'] + '|' + n
        if inf: data['info'][key] = inf
        else: missing.add(n)
        fn = 'img/mm/%s-%s.svg' % (v['id'], slug(n))
        open(os.path.join(ROOT, fn), 'w').write(svg_static(v, shapes, n))
        q = '![Welcher Muskel ist markiert? (%s)](%s)' % (v['title'], fn)
        data['card'][key] = q
        cards.append([q, '**' + n + '**' + ('\n' + inf if inf else '')])
        others = [x for x in names if x != n]
        if len(others) >= 3:
            opts = rnd.sample(others, 3) + [n]; rnd.shuffle(opts)
            quiz.append({'q': q, 'o': opts, 'a': opts.index(n), 'e': n})

open(os.path.join(ROOT, 'js/muskelmann-data.js'), 'w').write('/* automatisch erzeugt: tools/gen_muskelmann.py */\nwindow.MUSKELMANN = ' + json.dumps(data, ensure_ascii=False) + ';\n')

def js(s): return "'" + s.replace('\\', '\\\\').replace("'", "\\'").replace('\n', '\\n') + "'"
body = ['## So lernst du hier', 'Jede Karte zeigt einen markierten Muskel auf deinem Muskelmann. Nenne den Muskel – und dann Innervation, Ursprung, Ansatz und Funktion. Auf der Rückseite steht alles aus deiner Muskeltabelle.', '',
        'Interaktiv geht es im [Muskelmann](#/muskelmann): Muskeln antippen, suchen lassen oder benennen.', '']
out = ['/* Bildkarten zum Muskelmann – automatisch erzeugt mit tools/gen_muskelmann.py */', 'PHYSIO.topic({',
  "  id: 'ana-mm-bildkarten', subject: 'ana-bewegung', lpe: 2, section: 'Muskeltabellen (U · A · I · F)',",
  "  title: 'Muskelmann: Muskeln am Bild erkennen',",
  "  focus: 'Markierten Muskel benennen und Innervation, Ursprung, Ansatz und Funktion aufsagen.',",
  '  body: `' + '\n'.join(body) + '\n`,', '  cards: [',
  ',\n'.join('    [%s, %s]' % (js(q), js(a)) for q, a in cards), '  ],', '  quiz: [',
  ',\n'.join('    { q: %s, o: [%s], a: %d, e: %s }' % (js(x['q']), ', '.join(js(o) for o in x['o']), x['a'], js(x['e'])) for x in quiz), '  ],',
  "  sources: 'Eigene schematische Zeichnungen; Daten aus deiner Muskeltabelle; mimische Muskeln nach Schünke et al., Prometheus.'", '});', '']
open(os.path.join(ROOT, 'content/anatomie/muskelmann-karten.js'), 'w').write('\n'.join(out))
print(len(data['views']), 'Ansichten,', len(cards), 'Bildkarten,', len(quiz), 'Fragen; ohne Info:', sorted(missing))
