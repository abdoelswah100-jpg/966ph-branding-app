# 3.5: acrylic / print shop PDFs as tables (29-11 backup + the 30-11 file of the 4 pharmacies)
import json,base64,sys
from playwright.sync_api import sync_playwright
W='/home/claude/work/';D=json.load(open(W+'bk1129/raw.json',encoding='utf-8'));Q=json.load(open('/mnt/user-data/outputs/966-249-295-832-682-حروف-وغرفة-الصحة-واللوحات-30-11.json',encoding='utf-8'))
O='/tmp/claude-0/x35/'
with sync_playwright() as pw:
 br=pw.chromium.launch();pg=br.new_page(viewport={'width':360,'height':800});E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.on('dialog',lambda x:x.accept())
 pg.goto('file://'+W+'new35.html');pg.evaluate("d=>{localStorage.clear();localStorage.setItem('ads',d)}",json.dumps(D,ensure_ascii=False));pg.reload();pg.wait_for_timeout(3500)
 pg.evaluate("q=>phImpGo(q,'t.json')",Q);pg.wait_for_timeout(1500)
 print('ver',pg.evaluate("VER"))
 for k,sel in (('a',['682']),('a',['682','249','295','832']),('p',['682','249','295','832'])):
  b64=pg.evaluate("""async([k,S])=>{const P=DB.ph.filter(p=>p.mo=='2026-12'&&S.includes(p.no)).sort(pSort);const E=ex33El(k,P,'2026-12');window._n=E.rows.length;const b=await buildPdf(E.el,'t');return await b64of(b)}""",[k,sel])
  fn=O+'%s-%d.pdf'%(k,len(sel));open(fn,'wb').write(base64.b64decode(b64));print(fn,'rows',pg.evaluate('_n'))
 print('errors',E[:5]);br.close()
