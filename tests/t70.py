import json
from playwright.sync_api import sync_playwright
W='/home/claude/work/';D=open(W+'bk1203/raw.json',encoding='utf-8').read();Q=json.load(open(W+'f1203/final41.json',encoding='utf-8'))
S='/tmp/claude-0/-home-claude/7db5e8a6-d495-596a-8941-a726d2c69b08/scratchpad/'
def out(k,v):print(k,'=>',v)
with sync_playwright() as pw:
 b=pw.chromium.launch();pg=b.new_page(viewport={'width':360,'height':800});E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.on('dialog',lambda x:x.accept())
 pg.goto('file://'+W+'new41.html');pg.evaluate("d=>{localStorage.clear();localStorage.setItem('ads',d)}",D);pg.reload();pg.wait_for_timeout(4000)
 R=lambda j,a=None:pg.evaluate(j,a) if a is not None else pg.evaluate(j)
 out('ver',R("VER"))
 R("q=>{phImpGo(q,'final41.json')}",Q);pg.wait_for_timeout(3000)
 ids={p['no']:R(f"DB.ph.find(p=>p.no=='{p['no']}'&&p.mo=='2026-12').id") for p in Q['ph']}
 out('ids',ids)
 for no,i in ids.items():
  g=f"DB.ph.find(p=>p.id=={i})"
  out(no+' alerts',R(f"alerts({g})"))
  out(no+' att',R(f"Object.keys({g}.att||{{}})"))
 out('plan2 blob 249',R(f"attGet(DB.ph.find(p=>p.id=={ids['249']}),'plan2').then(b=>b?b.size+' '+b.type:null)"))
 out('plan blob 249 kept',R(f"attGet(DB.ph.find(p=>p.id=={ids['249']}),'plan').then(b=>b?b.size:null)"))
 out('alLh',R("[29,30,36,42,46,50,60].map(alLh33)"));out('hoW',R("[99,120,205,60].map(hoW33)"))
 out('ec41 682',R(f"ec41Sug(DB.ph.find(p=>p.id=={ids['682']})).map(x=>x.nm)"))
 out('ec41 249',R(f"ec41Sug(DB.ph.find(p=>p.id=={ids['249']})).map(x=>x.nm)"))
 # pharmacy screen 682
 R(f"goV({{v:'ph',p:{ids['682']},op:{{ec:1,al:1}},dr:{{}},q:V.q}})");pg.wait_for_timeout(600)
 out('ec41 box',R("(document.querySelector('.ec41')||{}).innerText"))
 pg.evaluate("document.querySelector('[data-hd41]').click()");pg.wait_for_timeout(400)
 out('ec41 on',R("(document.querySelector('.ec41')||{}).innerText"));out('width',R("document.documentElement.scrollWidth"))
 pg.screenshot(path=S+'t70-ec.png',full_page=False)
 # letters box on 249
 R(f"goV({{v:'ph',p:{ids['249']},op:{{al:1}},dr:{{}},q:V.q}})");pg.wait_for_timeout(600)
 out('nl41 249',R("(document.querySelector('.nl41')||{}).innerText"))
 n0=R(f"alMissing33(DB.ph.find(p=>p.id=={ids['249']})).length")
 if R("!!document.querySelector('[data-nl41]')"):
  pg.evaluate("document.querySelector('[data-nl41]').click()");pg.wait_for_timeout(400)
  out('missing before/after',[n0,R(f"alMissing33(DB.ph.find(p=>p.id=={ids['249']})).length")]);out('nl41 after',R("(document.querySelector('.nl41')||{}).innerText"))
 out('width',R("document.documentElement.scrollWidth"))
 # tools check
 R(f"tlOpen({ids['832']},null)");pg.wait_for_timeout(300);out('q41',R("(document.querySelector('.q41')||{}).innerText"))
 c4n=R(f"DB.ph.find(p=>p.id=={ids['832']}).rows.c4.length")
 pg.evaluate("document.querySelector('[data-q41=\"c4:chg\"]').click()");pg.wait_for_timeout(300)
 out('c4 after chg (had rows)',[c4n,R(f"DB.ph.find(p=>p.id=={ids['832']}).rows.c4.length"),R(f"DB.ph.find(p=>p.id=={ids['832']}).q41")])
 out('width',R("document.documentElement.scrollWidth"));pg.screenshot(path=S+'t70-tl.png');R("cShClose()")
 # prep
 R("goV({v:'prep',op:{},dr:{},q:V.q,pm:'2026-12'})");pg.wait_for_timeout(600);out('kit',R("(document.querySelector('.kit41 summary')||{}).innerText"));out('width',R("document.documentElement.scrollWidth"))
 # mizan label
 R(f"goV({{v:'ph',p:{ids['249']},op:{{}},dr:{{al:{{sec:'Mizan'}}}},q:V.q}})");out('tw label',R("T.find(x=>x.id=='al').f.find(y=>y.k=='tw').l"))
 out('errors',E[:5]);b.close()
