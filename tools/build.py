"""Build 966Ph Branding from src/ (since 1.1 the source is split in folders, see src/README.md).
  python3 tools/build.py
    -> dist/966Ph Branding vX.html          (laptop, full)
    -> dist/966Ph Branding vX - AI-lite.html (light: logo / pictures / jsQR as placeholders, for AI tools)
    -> www/index.html                        (APK and the web link)
"""
import os, re, subprocess, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
from assemble import assemble
D = os.path.join(R, 'src', 'data')
s = assemble()
logo = open(os.path.join(D, 'logo.txt'), encoding='utf-8').read().strip()
bimg = open(os.path.join(D, 'bimg.json'), encoding='utf-8').read().strip()
cdocs = open(os.path.join(D, 'cdocs.json'), encoding='utf-8').read().strip() if os.path.exists(os.path.join(D, 'cdocs.json')) else '{}'
for k, n in (('__LOGO_DATA_URI__', None), ('/*__BIMG__*/{}', 1), ('/*__FONT_FACE__*/', 1)):
    if n and s.count(k) != n: sys.exit('placeholder count wrong: ' + k)
jq = open(os.path.join(R, 'src/vendor/jsQR.js'), encoding='utf-8').read().replace('</script', '<\\/script')
full = s.replace('__LOGO_DATA_URI__', logo).replace('/*__CDOCS__*/{}', '/*__CDOCS__*/' + cdocs).replace('/*__BIMG__*/{}', '/*__BIMG__*/' + bimg).replace('<script>/*__JSQR__*/</script>', '<script>/* jsQR 1.4.0 (Apache-2.0) https://github.com/cozmo/jsQR */\n' + jq + '</script>', 1)
from pdfv_data import pdfv_js
full = full.replace('<script>/*__PDFV__*/</script>', '<script>' + pdfv_js(os.path.join(R, 'src/vendor/pdfv')) + '</script>', 1)
pl = re.sub(r'//# sourceMappingURL.*', '', open(os.path.join(R, 'src/vendor/pdf-lib.min.js'), encoding='utf-8').read()).replace('</script', '<\\/script')
if full.count('<script>/*__PDFLIB__*/</script>') != 1: sys.exit('placeholder count wrong: PDFLIB')
full = full.replace('<script>/*__PDFLIB__*/</script>', '<script>/* pdf-lib 1.17.1 (MIT) https://github.com/Hopding/pdf-lib */\n' + pl + '</script>', 1)
ver = re.search(r"VER='(v[\d.]+)'", s).group(1)
s = s.replace('966Ph Branding __VER__', '966Ph Branding ' + ver)
full = full.replace('966Ph Branding __VER__', '966Ph Branding ' + ver)
os.makedirs(os.path.join(R, 'dist'), exist_ok=True)
out = os.path.join(R, 'dist', '966Ph Branding ' + ver + '.html')
open(out, 'w', encoding='utf-8').write(full)
open(os.path.join(R, 'dist', '966Ph Branding ' + ver + ' - AI-lite.html'), 'w', encoding='utf-8').write(s)
ff = '@font-face{font-family:"Cairo";src:url("fonts/Cairo.ttf") format("truetype");font-weight:200 1000;font-display:swap}'
open(os.path.join(R, 'www/index.html'), 'w', encoding='utf-8').write(full.replace('/*__FONT_FACE__*/', ff))
# syntax check of the app script
i = s.rfind('<script>'); j = s.rfind('</script>')
js = os.path.join(R, 'dist', '_check.js'); open(js, 'w', encoding='utf-8').write(s[i + 8:j])
r = subprocess.run(['node', '--check', js]); os.remove(js)
if r.returncode: sys.exit('JS syntax error')
print('built', ver, '->', out, ', AI-lite and www/index.html')
