# 3.8: Beauty names, stock import auto-names, Excel colour marks (674 / 695 files on a fresh test pharmacy)
import json,base64
from playwright.sync_api import sync_playwright
W='/home/claude/work/';D=json.load(open(W+'bk1129/raw.json',encoding='utf-8'))
X={k:base64.b64encode(open(f'/tmp/claude-0/xl/{k}.xlsx','rb').read()).decode() for k in ('674','695')}
def out(k,v):print(k,'=>',v)
with sync_playwright() as pw:
 b=pw.chromium.launch();pg=b.new_page(viewport={'width':360,'height':800});E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.on('dialog',lambda x:x.accept())
 pg.goto('file://'+W+'new38.html');pg.evaluate("d=>{localStorage.clear();localStorage.setItem('ads',d)}",json.dumps(D,ensure_ascii=False));pg.reload();pg.wait_for_timeout(4000)
 R=lambda j,a=None:pg.evaluate(j,a) if a is not None else pg.evaluate(j)
 out('Beauty has',R("['Body Lotion','Body Cream','Body Mists'].map(n=>NM.Beauty.includes(n))"));out('Personal keeps',R("['Body Cream','Body Mists'].map(n=>NM.Personal.includes(n))"))
 out('fh form Beauty options',R("(T.find(t=>t.id=='fh').f.find(f=>f.k=='nm').o({sec:'Beauty'},0)||[]).filter(n=>/Body/.test(n))"))
 # stock import with a made-up name
 R("whImpOpen({kind:'966-warehouse',items:[{ty:'Floor Header',sh:'Greece',sec:'Beauty',nm:'Test Glow',size:'11.5×57',mat:'باك لايت',qty:3},{ty:'Floor Header',sh:'Greece',sec:'Beauty',nm:'Body Cream',size:'11.5×57',mat:'باك لايت',qty:4}]},'t.json')");pg.wait_for_timeout(300)
 out('import marks',R("[...document.querySelectorAll('.cnpi')].map(e=>e.innerText.replace(/\\s+/g,' ').slice(0,90))"));pg.click('[data-whimgo]');pg.wait_for_timeout(1200)
 out('Test Glow in Beauty list',R("NM.Beauty.includes('Test Glow')"));out('xn',R("JSON.stringify(DB.cfg.xn&&DB.cfg.xn['nm:Beauty'])"))
 for no,k in (('9674','674'),('9695','695')):
  R(f"(()=>{{DB.ph.push({{id:'t{k}',no:'{no}',mo:'2026-12',sh:0,mod:'تعديل براندنج',st:'جاري',rows:{{}}}});sv()}})()")
  R("async([pid,b64])=>{const u=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));await xOpen(pid,new Blob([u]),'x.xlsx')}",['t'+k,X[k]]);pg.wait_for_timeout(1200)
  out(k+' swapped',R("V.xr.items.filter(x=>x.csw).map(x=>x.t+' '+x.nm+' '+x.csw+'→'+x.sec)"))
  out(k+' review notes',R("[...document.querySelectorAll('.x38')].map(e=>e.innerText)"))
  out(k+' width',R("document.documentElement.scrollWidth"))
  if k=='674':pg.screenshot(path=W+'t67-674.png',full_page=False)
  R("v24Click&&0");pg.evaluate("document.querySelector('[data-xgo]')&&document.querySelector('[data-xgo]').click()");pg.wait_for_timeout(800)
  out(k+' rows',R(f"(p=>['wh','fh'].flatMap(t=>(p.rows[t]||[]).filter(r=>clr38(r)||['Feminine Hygiene & Wellbeing','Brightening & Radiance'].includes(r.nm)).map(r=>t+' '+r.sec+' '+r.nm+' | '+T.find(x=>x.id==t).z(r,p.sh))))(DB.ph.find(p=>p.id=='t{k}'))"))
  out(k+' shortages tag',R(f"nqLines(DB.ph.find(p=>p.id=='t{k}'),'r').filter(x=>/🎨/.test(x.mat)).map(x=>x.nm+' · '+x.mat)"))
 # summary screen shows the tag
 R("goV({v:'sum',p:'t674',sm:'print',op:{},dr:{},q:V.q})");pg.wait_for_timeout(500);out('summary 🎨 count',R("(document.querySelector('#rp').innerText.match(/🎨/g)||[]).length"))
 out('errors',E[:4]);b.close()
