"""Erzeugt die Antagonisten-Tafeln (img/fg-*.svg): je Gelenk Bewegungspaare mit den beteiligten Muskeln."""
import html, os
G = {
 'schulterguertel': ('Schultergürtel (Scapula)', [
   ('Elevation', ['M. trapezius pars descendens', 'M. levator scapulae', 'Mm. rhomboidei'],
    'Depression', ['M. trapezius pars ascendens', 'M. pectoralis minor', 'M. subclavius', 'M. serratus ant. pars inferior']),
   ('Protraktion (Scapula-Abd)', ['M. serratus anterior', 'M. pectoralis minor', '(M. pectoralis major, indirekt)'],
    'Retraktion (Scapula-Add)', ['M. trapezius pars transversa', 'Mm. rhomboidei', 'M. trapezius desc./asc.', 'M. levator scapulae']),
   ('Ventralrotation (Pfanne nach kranial)', ['M. serratus anterior (pars inferior)', 'M. trapezius pars descendens', 'M. trapezius pars ascendens'],
    'Dorsalrotation (Pfanne nach kaudal)', ['Mm. rhomboidei', 'M. levator scapulae', 'M. pectoralis minor'])]),
 'schultergelenk': ('Schultergelenk (Art. glenohumeralis)', [
   ('Flexion (Anteversion)', ['M. deltoideus pars clavicularis', 'M. pectoralis major pars clavicularis', 'M. biceps brachii', 'M. coracobrachialis'],
    'Extension (Retroversion)', ['M. latissimus dorsi', 'M. teres major', 'M. deltoideus pars spinalis', 'M. triceps brachii caput longum']),
   ('Abduktion', ['M. deltoideus pars acromialis', 'M. supraspinatus (Starter)', 'M. biceps brachii caput longum'],
    'Adduktion', ['M. pectoralis major', 'M. latissimus dorsi', 'M. teres major', 'M. triceps caput longum', 'M. coracobrachialis']),
   ('Außenrotation', ['M. infraspinatus', 'M. teres minor', 'M. deltoideus pars spinalis'],
    'Innenrotation', ['M. subscapularis', 'M. pectoralis major', 'M. latissimus dorsi', 'M. teres major', 'M. deltoideus pars clavicularis'])]),
 'ellenbogen': ('Ellenbogengelenk und Radioulnargelenke', [
   ('Flexion', ['M. brachialis', 'M. biceps brachii', 'M. brachioradialis', 'M. pronator teres', '(M. extensor carpi radialis longus)'],
    'Extension', ['M. triceps brachii', 'M. anconeus']),
   ('Pronation', ['M. pronator quadratus (Haupt-)', 'M. pronator teres', '(M. flexor carpi radialis)', '(M. brachioradialis aus Supination)'],
    'Supination', ['M. biceps brachii (bei gebeugtem EG)', 'M. supinator', '(M. brachioradialis aus Pronation)', '(M. extensor pollicis longus)'])]),
 'handgelenk': ('Handgelenke (proximales und distales)', [
   ('Palmarflexion', ['M. flexor carpi radialis', 'M. flexor carpi ulnaris', 'M. palmaris longus', 'Mm. flexores digitorum superf./prof.', 'M. flexor pollicis longus'],
    'Dorsalextension', ['Mm. extensores carpi radialis longus + brevis', 'M. extensor carpi ulnaris', 'M. extensor digitorum', 'M. extensor indicis / digiti minimi']),
   ('Radialabduktion', ['M. extensor carpi radialis longus', 'M. flexor carpi radialis', 'M. abductor pollicis longus', 'M. extensor pollicis longus + brevis'],
    'Ulnarabduktion', ['M. extensor carpi ulnaris', 'M. flexor carpi ulnaris'])]),
 'huefte': ('Hüftgelenk (Art. coxae)', [
   ('Flexion', ['M. iliopsoas', 'M. rectus femoris', 'M. tensor fasciae latae', 'M. sartorius', 'M. pectineus, Mm. adductores longus/brevis', 'ventrale Fasern Mm. glutei medius/minimus'],
    'Extension', ['M. gluteus maximus', 'M. semitendinosus, M. semimembranosus', 'M. biceps femoris caput longum', 'M. adductor magnus (dorsaler Teil)', 'dorsale Fasern M. gluteus medius']),
   ('Abduktion', ['M. gluteus medius (wichtigster)', 'M. gluteus minimus', 'M. tensor fasciae latae', 'M. gluteus maximus (kranialer Teil)', 'M. piriformis'],
    'Adduktion', ['M. adductor magnus, longus, brevis, minimus', 'M. pectineus', 'M. gracilis', 'M. gluteus maximus (kaudaler Teil)', 'M. quadratus femoris']),
   ('Außenrotation', ['M. gluteus maximus', 'M. piriformis, Mm. gemelli', 'M. obturatorius internus + externus', 'M. quadratus femoris', 'M. iliopsoas, M. sartorius'],
    'Innenrotation', ['M. gluteus medius + minimus (ventrale Fasern)', 'M. tensor fasciae latae', '(M. adductor magnus, Pars tendinea)'])]),
 'knie': ('Kniegelenk (Art. genus)', [
   ('Flexion', ['M. semitendinosus, M. semimembranosus', 'M. biceps femoris', 'M. gracilis, M. sartorius', 'M. gastrocnemius', 'M. popliteus'],
    'Extension', ['M. quadriceps femoris (einziger Strecker):', 'M. rectus femoris', 'M. vastus medialis, lateralis, intermedius']),
   ('Innenrotation (nur in Beugung)', ['M. semitendinosus', 'M. semimembranosus', 'M. gracilis, M. sartorius (Pes anserinus)', 'M. popliteus'],
    'Außenrotation (nur in Beugung)', ['M. biceps femoris (einziger kräftiger AR)', '(M. tensor fasciae latae über Tractus)'])]),
 'fuss': ('Oberes und unteres Sprunggelenk', [
   ('Dorsalextension (OSG)', ['M. tibialis anterior', 'M. extensor digitorum longus', 'M. extensor hallucis longus', '(M. fibularis tertius)'],
    'Plantarflexion (OSG)', ['M. triceps surae (M. gastrocnemius + M. soleus)', 'M. tibialis posterior', 'M. flexor digitorum longus', 'M. flexor hallucis longus', 'Mm. fibularis longus + brevis']),
   ('Inversion / Supination (USG)', ['M. triceps surae', 'M. tibialis posterior', 'M. tibialis anterior', 'M. flexor digitorum longus', 'M. flexor hallucis longus'],
    'Eversion / Pronation (USG)', ['M. fibularis longus', 'M. fibularis brevis', 'M. extensor digitorum longus', '(M. fibularis tertius)'])]),
}
COL = ('#2f8f5b', '#e3f3ea', '#2f6fb3', '#e3edf8')
def svg(title, rows):
    W = 960; boxw = 420; lh = 19
    heights = [max(len(a[1]), len(a[3])) * lh + 44 for a in rows]
    H = 70 + sum(heights) + 18 * len(rows) + 30
    e = html.escape
    o = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" font-family="Helvetica, Arial, sans-serif" font-size="14">',
         f'<title>{e(title)} – Antagonisten-Tafel</title>', f'<rect width="{W}" height="{H}" fill="#fff"/>',
         f'<text x="20" y="34" font-size="20" font-weight="bold" fill="#1c2321">{e(title)} – wer macht welche Bewegung?</text>']
    y = 58
    for (m1, l1, m2, l2), h in zip(rows, heights):
        for x, m, l, (st, fi) in ((20, m1, l1, COL[:2]), (W - 20 - boxw, m2, l2, COL[2:])):
            o.append(f'<rect x="{x}" y="{y}" width="{boxw}" height="{h}" rx="10" fill="{fi}" stroke="{st}"/>')
            o.append(f'<text x="{x + 14}" y="{y + 24}" font-weight="bold" font-size="15" fill="{st}">{e(m)}</text>')
            for i, mm in enumerate(l):
                o.append(f'<text x="{x + 18}" y="{y + 46 + i * lh}" fill="#1c2321">• {e(mm)}</text>')
        cy = y + h / 2
        o.append(f'<path d="M{20 + boxw + 8} {cy} L{W - 28 - boxw} {cy}" stroke="#8a9590" stroke-width="2.5" marker-start="url(#a)" marker-end="url(#a)"/>')
        o.append(f'<text x="{W / 2}" y="{cy - 8}" text-anchor="middle" font-size="11" fill="#5f6b67">Antagonisten</text>')
        y += h + 18
    o.insert(3, '<defs><marker id="a" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="#8a9590"/></marker></defs>')
    o.append(f'<text x="20" y="{H - 12}" font-size="11.5" fill="#5f6b67">Eigene Übersicht nach deiner Muskeltabelle und Schünke/Prometheus – Hauptmuskeln zuerst, (Klammer) = Hilfsmuskel/abhängig von der Gelenkstellung.</text>')
    o.append('</svg>')
    return '\n'.join(o)
if __name__ == '__main__':
  base = os.path.join(os.path.dirname(__file__), '..', 'img')
  for k, (t, rows) in G.items():
    open(os.path.join(base, 'fg-' + k + '.svg'), 'w').write(svg(t, rows))
  print(len(G))
