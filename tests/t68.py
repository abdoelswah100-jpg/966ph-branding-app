# 3.9 test on the 02-12 backup + the 4-pharmacy file
import json
from playwright.sync_api import sync_playwright
W='/home/claude/work/';D=open(W+'bk1202b/raw.json',encoding='utf-8').read();Q=json.load(open(W+'b3/four.json',encoding='utf-8'))
def out(k,v):print(k,'=>',v)
with sync_playwright() as pw:
 b=pw.chromium.launch();pg=b.new_page(viewport={'width':360,'height':800});E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.on('dialog',lambda x:x.accept())
 pg.goto('file://'+W+'new40.html');pg.evaluate("d=>{localStorage.clear();localStorage.setItem('ads',d)}",D);pg.reload();pg.wait_for_timeout(4000)
 R=lambda j,a=None:pg.evaluate(j,a) if a is not None else pg.evaluate(j)
 out('ver',R("VER"))
 R("q=>{phImpGo(q,'four.json')}",Q);pg.wait_for_timeout(1500)
 ids={p['no']:p['id'] for p in Q['ph']}
 out('d39 miss',{n:R(f"d39Miss(DB.ph.find(p=>p.id=={i}))") for n,i in ids.items()})
 # side mapping: Premium Deo regular Turkish side
 out('PD side 295',R(f"(p=>whParts(T.find(t=>t.id=='eg'),p.rows.eg.find(r=>/Premium/.test(r.nm)),p.sh).map(y=>y.ty+'|'+y.nm+'|'+y.size+'|'+whQty(y)))(DB.ph.find(p=>p.id=={ids['295']}))"))
 out('Baby big side map',R("whParts(T.find(t=>t.id=='eg'),{nm:'Baby (Big) · Body care · نهتم بطفلك',sz:'كبير',q:1},0).map(y=>y.ty+'|'+y.nm+'|'+y.size)"))
 out('old design side kept',R("whParts(T.find(t=>t.id=='eg'),{nm:'Personal · Premium Deo · مزيلات عرق طبية',sz:'صغير',q:1,od:'قديم'},0).map(y=>y.nm)"))
 out('832 headers',R(f"(p=>p.rows.eg.map(r=>whParts(T.find(t=>t.id=='eg'),r,p.sh).filter(y=>y.ep=='h').map(y=>y.nm.slice(0,20)+' qty '+whQty(y))[0]))(DB.ph.find(p=>p.id=={ids['832']}))"))
 out('832 sides',R(f"(p=>p.rows.eg.map(r=>whParts(T.find(t=>t.id=='eg'),r,p.sh).filter(y=>y.ep=='s').map(y=>y.nm+' qty '+whQty(y))[0]))(DB.ph.find(p=>p.id=={ids['832']}))"))
 # pharmacy screen bars
 R(f"goV({{v:'ph',p:{ids['682']},op:{{}},dr:{{}},q:V.q}})");pg.wait_for_timeout(500)
 out('682 d39 bar',R("(document.querySelector('.d39')||{}).innerText"));out('md39',R("!!document.querySelector('.md39')"))
 pg.click('[data-d39go]');pg.wait_for_timeout(400);out('682 after add',R(f"(p=>({{miss:d39Miss(p),fh:p.rows.fh.map(r=>r.nm),eg:p.rows.eg.filter(r=>/Premium/.test(r.nm)).length,dc:p.rows.dc.map(r=>r.sec+':'+r.q),c4:p.rows.c4.length}}))(DB.ph.find(p=>p.id=={ids['682']}))"))
 out('md details exists',R("!!document.querySelector('details[data-id=\"md\"]')"))
 if R("!!document.querySelector('[data-md39=\"8\"]')"):
  pg.evaluate("document.querySelector('details[data-id=md]').open=true");pg.evaluate("document.querySelector('[data-md39=\"8\"]').click()");pg.wait_for_timeout(300);out('682 md',R(f"DB.ph.find(p=>p.id=={ids['682']}).rows.md.map(r=>r.nm)"))
  pg.evaluate("document.querySelector('details[data-id=md]').open=true");pg.evaluate("document.querySelector('[data-md39=\"8\"]').click()");pg.wait_for_timeout(300);out('again',R(f"DB.ph.find(p=>p.id=={ids['682']}).rows.md.length"))
 out('width 682',R("document.documentElement.scrollWidth"));pg.screenshot(path=W+'t68-682.png')
 R(f"goV({{v:'ph',p:{ids['295']},op:{{}},dr:{{}},q:V.q}})");pg.wait_for_timeout(500);out('295 bar',R("!!document.querySelector('.d39')"))
 # Roland suggestion
 R("rl37Open()");pg.wait_for_timeout(300);out('rl39',R("(document.querySelector('.rl39')||{}).innerText"));out('width rl',R("document.documentElement.scrollWidth"));pg.screenshot(path=W+'t68-rl.png');R("cShClose()")
 # transfer line by line: fake received > executed on a completed-like pharmacy
 pid=ids['832'];R(f"(p=>{{p.rows.ec.forEach(r=>{{r.r=(+r.q||0)+1;r.x=+r.q||0}});sv()}})(DB.ph.find(p=>p.id=={pid}))")
 R(f"goV({{v:'ph',p:{pid},op:{{}},dr:{{}},q:V.q}})");R("whOffer(curP())");pg.wait_for_timeout(500)
 n=R("document.querySelectorAll('input.wt39').length");out('wt39 boxes',n);out('plan',R("whPlan(curP()).length"));out('width wht',R("document.documentElement.scrollWidth"));pg.screenshot(path=W+'t68-wht.png')
 if n>1:
  st0=R("WU().reduce((a,x)=>a+(+x.qty||0),0)")
  pg.evaluate("document.querySelectorAll('input.wt39')[0].checked=false");R("whApply()");pg.wait_for_timeout(400)
  out('stock added',R("WU().reduce((a,x)=>a+(+x.qty||0),0)")-st0);out('still pending',R(f"whPlan(DB.ph.find(p=>p.id=={pid})).length"))
 out('errors',E[:5]);b.close()
