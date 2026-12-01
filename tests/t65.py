# 3.6: Health Room / Thank you never «تخطيط»
import json,base64
from playwright.sync_api import sync_playwright
W='/home/claude/work/';D=json.load(open(W+'bk1129/raw.json',encoding='utf-8'));Q=json.load(open('/mnt/user-data/outputs/966-249-295-832-682-حروف-وغرفة-الصحة-واللوحات-30-11.json',encoding='utf-8'))
def run(f):
 with sync_playwright() as pw:
  b=pw.chromium.launch();pg=b.new_page(viewport={'width':360,'height':800});E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.on('dialog',lambda x:x.accept())
  pg.goto('file://'+W+f);pg.evaluate("d=>{localStorage.clear();localStorage.setItem('ads',d)}",json.dumps(D,ensure_ascii=False));pg.reload();pg.wait_for_timeout(3500)
  pg.evaluate("q=>phImpGo(q,'t.json')",Q);pg.wait_for_timeout(1500);pg.evaluate("render()");pg.wait_for_timeout(2000)
  R=lambda j,a=None:pg.evaluate(j,a) if a is not None else pg.evaluate(j)
  o={}
  o['ws kinds HR/TY']=R("DB.ph.filter(p=>p.mo=='2026-12').map(p=>p.no+': '+(p.rows.ws||[]).filter(r=>['Health Room','Thank you - نشكركم'].includes(r.sec)).map(r=>r.sec.slice(0,6)+' '+r.kd+' '+r.h+'×'+r.w).join(' | '))")
  o['rolls']=R("JSON.stringify(mRolls33('2026-12').map(x=>[x.s,x.need,x.rolls]))")
  o['print rows']=R("(()=>{const P=DB.ph.filter(p=>p.mo=='2026-12').sort(pSort);return ex33El('p',P,'2026-12').rows.map(x=>x.no+' '+x.sec+' · '+x.kd+' '+x.net)})()")
  o['kd options HR']=R("T.find(t=>t.id=='ws').f.find(f=>f.k=='kd').o({sec:'Health Room'})");o['kd options Beauty']=R("T.find(t=>t.id=='ws').f.find(f=>f.k=='kd').o({sec:'Beauty'})")
  o['errors']=E[:3];b.close();return o
for f in ['new35.html','new36.html']:
 print('==',f)
 for k,v in run(f).items():print(k,'=>',v)
