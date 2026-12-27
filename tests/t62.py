# 3.3 on the 29-11 backup
import json
from playwright.sync_api import sync_playwright
W='/home/claude/work/';D=json.load(open(W+'bk1129/raw.json',encoding='utf-8'))
def out(k,v):print(k,'=>',v)
with sync_playwright() as pw:
  br=pw.chromium.launch();c=br.new_context(viewport={'width':360,'height':800});pg=c.new_page();E=[];M=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.on('dialog',lambda x:(M.append(x.message[:200]),x.accept()))
  pg.goto('file://'+W+'new33.html');pg.evaluate("d=>{localStorage.clear();localStorage.setItem('ads',d)}",json.dumps(D,ensure_ascii=False));pg.reload();pg.wait_for_timeout(3500)
  R=lambda js,a=None:pg.evaluate(js,a) if a is not None else pg.evaluate(js)
  wid=lambda:R("[document.documentElement.scrollWidth,document.documentElement.clientWidth]")
  P="(n=>DB.ph.find(p=>p.no==n&&p.mo=='2026-12'))"
  out('ver',R("VER"))
  for n in ['249','295','832','682']:out('alerts '+n,R(P+"('"+n+"')&&alerts("+P+"('"+n+"'))"))
  for n in ['295','832','249']:out('props '+n,R("JSON.stringify(alMissing33("+P+"('"+n+"')).map(m=>{const r=alProp33(m.w,m.n);return [r.sec,r.h+10,r.tw,r.lh,r.w,r.ar,r.q,r._fit||'',r._one||'']}))"))
  out('rule',R("[60,58,57,50,48,47,43,42,34,30,28,27].map(h=>h+':'+alLh33(h))"))
  out('ws kinds',R("T.find(t=>t.id=='ws').f.find(f=>f.k=='kd').o({})"))
  out('rl 249 keys',R("Object.keys(rlMeters("+P+"('249'),'left'))"))
  out('month rolls',R("JSON.stringify(mRolls33('2026-12').map(x=>[x.s,x.need,x.st,x.miss,x.rolls]))"))
  out('hoW',R("[[210,'بزيادة القص'],[104,'بزيادة القص'],[99,'صافي'],[100,'صافي'],[115,'صافي']].map(([w,px])=>{const n=px=='صافي'?w:w-pxA('door');const x=hoW33(n);return w+'/'+px+' → '+x+'×'+r05(x*.35)})"))
  # pharmacy 295 page
  R(P+"('295')&&goV({v:'ph',p:"+P+"('295').id,op:{al:true},dr:{},q:V.q})");pg.wait_for_timeout(500)
  out('al33 bar',R("(document.querySelector('.al33')||{}).innerText"));out('ck33',R("(document.querySelector('.ck33 summary')||{}).innerText"));out('width ph',wid())
  R("v24Click({al33:1},document.body)");pg.wait_for_timeout(300);out('sheet rows',R("document.querySelectorAll('[data-al33c]').length"));out('width sheet',wid())
  R("v24Click({al33go:1},document.body)");pg.wait_for_timeout(400)
  out('tmp after add',R("(p=>(p.rows.al||[]).filter(r=>r.tmp).map(r=>r.sec+' '+r.lh+'×'+r.w+' q'+r.q))("+P+"('295'))"))
  out('alerts 295 after',R("alerts("+P+"('295'))"))
  R("v24Click({al33ok:1},document.body)");pg.wait_for_timeout(300);out('tmp after ok',R("("+P+"('295').rows.al||[]).filter(r=>r.tmp).length"))
  # review toggles
  R("v24Click({ck33:'ws:rv'},document.body)");pg.wait_for_timeout(200);out('rv ws',R("rvOk33("+P+"('295'),{id:'ws'})"))
  R("(p=>{p.rows.ws[0].w=1100})("+P+"('295'))");out('rv ws after edit',R("rvOk33("+P+"('295'),{id:'ws'})"))
  # health room sheet
  R("hrOpen('h')");pg.wait_for_timeout(300)
  R("(()=>{const d=document.getElementById('hr29dw');d.value=104;d.dispatchEvent(new Event('input'))})()");out('hr auto 104',R("[document.getElementById('hr29ow').value,document.getElementById('hr29oh').value]"))
  R("(()=>{const s=document.getElementById('hr33px');s.value='صافي';s.dispatchEvent(new Event('change'))})()");out('hr auto 104 net',R("[document.getElementById('hr29ow').value,document.getElementById('hr29oh').value]"));out('width hr',wid())
  R("cShClose()")
  # exports
  R("V.mo='2026-12'");e=R("(()=>{const P=DB.ph.filter(p=>p.mo=='2026-12'&&p.st!='مكتملة');const a=ex33El('a',P,'2026-12'),b=ex33El('p',P,'2026-12');return [a.rows.length,b.rows.length,b.rows.slice(0,6).map(x=>x.no+' '+x.it.slice(0,30)+' '+x.net+'→'+x.pr+' '+x.px)]})()");out('exports',e)
  R("goV({v:'month',op:{},dr:{},q:V.q})");pg.wait_for_timeout(500);out('month block',R("(document.querySelector('.mr33')||{}).innerText"));out('width month',wid())
  R("(()=>{V.v='sum';V.sm='print';V.p="+P+"('682').id;render()})()");pg.wait_for_timeout(500);out('sum bar',R("(document.querySelector('.ex33b')||{}).innerText"));out('width sum',wid())
  R("v24Click({ex33:'p'},document.body)");pg.wait_for_timeout(300);out('ex sheet',R("document.querySelectorAll('[data-ex33p]').length"));out('width ex',wid());R("cShClose()")
  # photo zoom
  R("""async()=>{const p=DB.ph.find(p=>p.no=='682'&&p.mo=='2026-12');p.pho=p.pho||{};p.pho.b=[{k:'zz1',sz:10}];const c=document.createElement('canvas');c.width=40;c.height=30;await idbSet(phoKey(p.id,'b','zz1'),await new Promise(r=>c.toBlob(r)));V.p=p.id}""")
  R("v24Click({phov:'b:zz1'},document.body)");pg.wait_for_timeout(500);out('zoom',R("!!document.querySelector('.z33 img')"));R("document.querySelector('.z33 .z33v').dispatchEvent(new MouseEvent('dblclick',{bubbles:true}))");out('zoomed',R("document.querySelector('.z33 img').style.transform"));out('width zoom',wid())
  R("document.querySelector('.z33').remove()")
  # paste
  t="| النوع | القسم | المسمى | نوع الرفوف | المقاس | الخامة | العدد |\n|---|---|---|---|---|---|---|\n| Wall Header | Baby | Baby Diaper | Regular Turkish | 20x50 | ستيكر فقط | 2 |\n| Floor Header | Health | Strong H Vitamins | Greece | 11.5×76 | ستيكر فقط | 3 |\n| Wall Header | Beauty | Hair colorants | — | 24×85 | خشب ماجنتيك | 1 |"
  out('paste parse',R("t=>JSON.stringify(pasteParse33(t))",t))
  R("goV({v:'wha',op:{},dr:{},q:V.q})");pg.wait_for_timeout(400);out('paste btn',R("!!document.querySelector('[data-ps33]')"))
  R("v24Click({ps33:1},document.body)");R("t=>{document.getElementById('ps33t').value=t}",t);R("v24Click({ps33go:1},document.body)");pg.wait_for_timeout(500)
  out('paste preview',R("((document.querySelector('.csh')||{}).innerText||'').slice(0,300)"))
  out('errors',E);out('dialogs',M[-3:])
  br.close()
