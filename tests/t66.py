# 3.7: Roland per pharmacy, import check, print-shop bulk px, letters button on completed
import json
from playwright.sync_api import sync_playwright
W='/home/claude/work/';D=json.load(open(W+'bk1129/raw.json',encoding='utf-8'))
Q=json.load(open('/mnt/user-data/outputs/966-249-295-832-682-حروف-وغرفة-الصحة-واللوحات-30-11.json',encoding='utf-8'))
J=json.load(open('/mnt/user-data/outputs/966-جرد-01-12-خشب-وسايد-وفلور-أطفال.json',encoding='utf-8'))
def out(k,v):print(k,'=>',v)
with sync_playwright() as pw:
 b=pw.chromium.launch();pg=b.new_page(viewport={'width':360,'height':800});E=[];pg.on('pageerror',lambda e:E.append(str(e)));M=[];pg.on('dialog',lambda x:(M.append(x.message[:120]),x.accept()))
 pg.goto('file://'+W+'new37.html');pg.evaluate("d=>{localStorage.clear();localStorage.setItem('ads',d)}",json.dumps(D,ensure_ascii=False));pg.reload();pg.wait_for_timeout(4000)
 R=lambda j,a=None:pg.evaluate(j,a) if a is not None else pg.evaluate(j);wid=lambda:R("document.documentElement.scrollWidth")
 R("q=>phImpGo(q,'t.json')",Q);pg.wait_for_timeout(800)
 R("q=>whImpOpen(q,'j.json')",J);pg.wait_for_timeout(400);out('import bad marks',R("document.querySelectorAll('.wimpbad').length"));pg.click('[data-whimgo]');pg.wait_for_timeout(600)
 R("""(()=>{DB.ph.push({id:'tz9',no:'999',mo:'2026-12',sh:4,mod:'تعديل براندنج',st:'جاري',name:'تجربة',rows:{fh:[{sec:'Baby',nm:'Baby milk',sz:'صغير',q:3},{sec:'Baby',nm:'Premium Baby Bath',sz:'صغير',q:25},{sec:'Health',nm:'Kids Vitamins',sz:'صغير',q:2},{sec:'Baby',nm:'Toddler\\'s Growth',sz:'صغير',q:2}]}});sv();goV({v:'ph',p:'tz9',op:{fh:true},dr:{},q:V.q})})()""");pg.wait_for_timeout(600)
 out('hint',R("(document.querySelector('.rl37b')||{}).innerText"));out('width ph',wid())
 out('row opts before',R("(p=>whFromOpts(p,T.find(t=>t.id=='fh'),p.rows.fh[0]).map(o=>o.txt||o.t||JSON.stringify(o).slice(0,80)))(curP())"))
 out('net before',R("JSON.stringify(whNet(curP()).used.map(u=>[u.i,u.n,u.z]))"))
 R("v24Click({rl37:1},document.body)");pg.wait_for_timeout(300);out('sheet',R("(document.querySelector('.rl37')||{}).innerText"));out('width sheet',wid());pg.screenshot(path=W+'t66-sheet.png')
 R("document.querySelector('[data-rl37s=\"Health\"]').checked=false");R("v24Click({rl37go:1},document.body)");pg.wait_for_timeout(500)
 out('rl37',R("JSON.stringify(curP().rl37.s)"));out('rlm',R("curP().rows.fh.map(r=>r.sec+' '+r.nm+' '+(r.rlm||0))"));out('bar on',R("(document.querySelector('.rl37b')||{}).innerText"))
 out('row opts Roland',R("(p=>whFromOpts(p,T.find(t=>t.id=='fh'),p.rows.fh[0]).map(o=>o.txt||o.t||JSON.stringify(o).slice(0,90)))(curP())"))
 out('row opts Health',R("(p=>whFromOpts(p,T.find(t=>t.id=='fh'),p.rows.fh[2]).map(o=>o.txt||o.t||JSON.stringify(o).slice(0,90)))(curP())"))
 out('net after',R("JSON.stringify(whNet(curP()).used.map(u=>[u.i,u.n,u.z]))"))
 out('nq print',R("nqLines(curP(),'r').map(x=>x.nm+' '+x.mat+' ×'+x.d)"))
 out('avl 999',R("JSON.stringify(avlData('2026-12').filter(o=>o.p.no=='999').map(o=>o.R.map(x=>[x.z.slice(0,50),x.need,x.have])))"))
 out('kb keys roland',R("kbData('2026-12').filter(x=>/رولاند/.test(x.k)).map(x=>x.k.slice(0,70)+' ×'+x.n)"))
 # take via sxPull path: whTake through whRowPlan
 st0=R("WU().filter(x=>x.rol&&x.nm=='Baby milk').map(x=>x.qty)[0]");R("sxPull(curP())");pg.wait_for_timeout(300)
 out('sxPull: roland Baby milk stock / regular / received',[st0,R("WU().filter(x=>x.rol&&x.nm=='Baby milk').map(x=>x.qty)[0]"),R("WU().filter(x=>!x.rol&&x.nm=='Baby milk'&&x.ty=='Floor Header'&&x.sh==4).map(x=>x.qty)[0]"),R("curP().rows.fh.map(r=>r.nm.slice(0,8)+' r'+(r.r||0))")])
 # cancel
 R("v24Click({rl37:1},document.body)");pg.wait_for_timeout(200);R("v24Click({rl37off:1},document.body)");pg.wait_for_timeout(300);out('after cancel',[R("!!curP().rl37"),R("curP().rows.fh.map(r=>r.rlm||0)")])
 # print shop bulk
 R("goV({v:'month',op:{},dr:{},q:V.q});V.mo='2026-12'");pg.wait_for_timeout(300);R("ex33Open('p')");pg.wait_for_timeout(300);out('px37 box',R("(document.querySelector('.px37')||{}).innerText"))
 out('unset before',R("px37Rows(DB.ph.filter(p=>p.mo=='2026-12')).length"));R("v24Click({px37:'بزيادة القص'},document.body)");pg.wait_for_timeout(300);out('unset after',R("px37Rows(DB.ph.filter(p=>p.mo=='2026-12')).length"));out('confirm text',M[-1][:100] if M else '');R("cShClose()")
 # letters button on completed
 c=R("(()=>{const p=DB.ph.find(p=>p.no=='295'&&p.mo=='2026-12');p.st='مكتملة';goV({v:'ph',p:p.id,op:{al:true},dr:{},q:V.q});return 1})()");pg.wait_for_timeout(500);out('al33 on completed',R("document.querySelectorAll('.al33').length"))
 out('errors',E[:4]);b.close()
