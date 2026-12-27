"""Vector PDF assets (v0.7.9): HarfBuzz (MIT, harfbuzzjs 1.6.4) shapes Arabic/Latin text; Cairo 400/700 (OFL, fontsource split files) are embedded in the PDF.
The full build gets them; the AI-lite file keeps the placeholder, so PDFs there fall back to the picture renderer."""
import base64, json, os
from fontTools.ttLib import TTFont
def _ranges(cps):
    cps = sorted(cps); out = []
    for c in cps:
        if out and c == out[-1][1] + 1: out[-1][1] = c
        else: out.append([c, c])
    return out
def pdfv_js(d):
    b = lambda n: base64.b64encode(open(os.path.join(d, n), 'rb').read()).decode()
    lat = set(TTFont(os.path.join(d, 'cairo-latin-400-normal.ttf')).getBestCmap())
    ara = set(TTFont(os.path.join(d, 'cairo-arabic-400-normal.ttf')).getBestCmap()) - lat
    F = {}
    for w in (400, 700):
        F['l%d' % w] = {'w': w, 'b': b('cairo-latin-%d-normal.ttf' % w), 'r': _ranges(lat)}
        F['a%d' % w] = {'w': w, 'b': b('cairo-arabic-%d-normal.ttf' % w), 'r': _ranges(ara)}
    hb = open(os.path.join(d, 'harfbuzz.iife.js'), encoding='utf-8').read().replace('</script', '<\\/script')
    return '/* harfbuzzjs 1.6.4 (MIT) + Cairo (SIL OFL 1.1) for vector PDFs */\n' + hb + '\nvar PDFV=' + json.dumps({'wasm': b('harfbuzz.wasm'), 'f': F}, separators=(',', ':')) + ';'
