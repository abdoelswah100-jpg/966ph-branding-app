# 3.4: import card + menu entry, layout PDF/image inside the app
import json,sys
from playwright.sync_api import sync_playwright
W='/home/claude/work/';D=json.load(open(W+'bk1129/raw.json',encoding='utf-8'));F=sys.argv[1] if len(sys.argv)>1 else 'new34.html'
def out(k,v):print(k,'=>',v)
with sync_playwright() as pw:
 br=pw.chromium.launch()
 for vw in (360,400):
  c=br.new_context(viewport={'width':vw,'height':800});pg=c.new_page();E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.on('dialog',lambda x:x.accept())
  pg.goto('file://'+W+F);pg.evaluate("d=>{localStorage.clear();localStorage.setItem('ads',d)}",json.dumps(D,ensure_ascii=False));pg.reload();pg.wait_for_timeout(3500)
  R=lambda js:pg.evaluate(js);wid=lambda:R("[document.documentElement.scrollWidth,document.documentElement.clientWidth]")
  out('ver',R("VER"))
  R("goV({v:'bk',op:{},dr:{},q:V.q})");pg.wait_for_timeout(500)
  out('card',R("(m=>[m.firstElementChild.className,(m.querySelector('.imp34')||{}).innerText])(document.querySelector('#app main'))"))
  out('old link left',R("document.querySelectorAll('button.lnk[data-pick=\"imp\"]').length"));out('imp input',R("!!document.getElementById('imp')"));out('width bk '+str(vw),wid())
  pg.screenshot(path=W+'t63-bk-%d.png'%vw)
  # card opens the picker
  with pg.expect_file_chooser(timeout=3000) as fc: pg.click('.imp34')
  out('card picker',fc.value.element.get_attribute('id'))
  # menu entry from home
  R("goV({v:'home',op:{},dr:{},q:V.q})");pg.wait_for_timeout(400);R("document.querySelector('[data-hm],.hmb,[data-menu]')&&0")
  R("document.body.insertAdjacentHTML('beforeend',menuHtml())");pg.wait_for_timeout(200)
  out('menu items',R("[...document.querySelectorAll('.hmenu button')].slice(0,4).map(b=>b.innerText.trim())"))
  with pg.expect_file_chooser(timeout=3000) as fc: pg.click('.hmenu [data-mgo="imp34"]')
  out('menu picker',[fc.value.element.get_attribute('id'),R("document.querySelectorAll('.hmenu').length")])
  # import through the menu input still routes (a warehouse paste-type file)
  if vw==360:
   p0=R("DB.ph.find(p=>p.no=='682'&&p.mo=='2026-12').id")
   R("goV({v:'ph',p:%d,op:{__att:true},dr:{},q:V.q})"%p0) if isinstance(p0,int) else R("goV({v:'ph',p:'%s',op:{__att:true},dr:{},q:V.q})"%p0);pg.wait_for_timeout(400)
   # put an image plan + a pdf plan2
   R("""(async()=>{const p=curP();const cv=document.createElement('canvas');cv.width=800;cv.height=500;const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,800,500);x.fillStyle='#c00';x.fillRect(100,100,300,200);
     const img=await new Promise(r=>cv.toBlob(r,'image/jpeg',.9));await idbSet(attKey(p.id,'plan'),img);await idbSet(attKey(p.id,'plan2'),new Blob(['%PDF-1.4 test'],{type:'application/pdf'}));
     p.att=p.att||{};p.att.plan={n:'PH-682 REV2.jpg',t:'image/jpeg',sz:img.size};p.att.plan2={n:'PH-682 REV3.pdf',t:'application/pdf',sz:13};window._jp=(await b64of(img));render()})()""");pg.wait_for_timeout(800)
   out('att buttons',R("[...document.querySelectorAll('[data-attopen]')].map(b=>b.dataset.attopen)"))
   R("v24Click({attopen:'plan'},document.body)");pg.wait_for_timeout(500);out('image plan zoom',R("[...document.querySelectorAll('.z33')].map(o=>[o.className,!!o.querySelector('img'),o._z.name])"));out('width z img',wid())
   R("document.querySelectorAll('.ovl').forEach(o=>o.remove())")
   R("v24Click({attopen:'plan2'},document.body)");pg.wait_for_timeout(600);out('laptop pdf frame',R("[...document.querySelectorAll('.z34')].map(o=>[!!o.querySelector('iframe'),o._z.name,o._z.blob.type])"));out('width frame',wid())
   R("document.querySelectorAll('.ovl').forEach(o=>o.remove())")
   # phone: mocked Capacitor
   R("""window._calls=[];window.Capacitor={isNativePlatform:()=>true,Plugins:{Filesystem:{writeFile:async a=>{_calls.push('write');return {uri:'file:///c/'+a.path}},deleteFile:async()=>{_calls.push('del')}},
     PdfTools:{render:async a=>{_calls.push('render '+a.pages+' '+a.width);return {count:3,pages:[_jp,_jp,_jp]}},open:async()=>{_calls.push('open')}},Share:{share:async()=>{_calls.push('share')}}}}""")
   R("v24Click({attopen:'plan2'},document.body)");pg.wait_for_timeout(900)
   out('phone pdf',R("[_calls.join(','),...[...document.querySelectorAll('.z34')].map(o=>[!!o.querySelector('img'),(o.querySelector('.z34n')||{}).innerText,o._z.blob.type,o._z.name])]"))
   pg.screenshot(path=W+'t63-zoom.png');out('width zoom',wid())
   R("document.querySelector('[data-z34=\"1\"]').click()");pg.wait_for_timeout(200);R("document.querySelector('[data-z34=\"1\"]').click()");R("document.querySelector('[data-z34=\"1\"]').click()");pg.wait_for_timeout(200)
   out('page after 3 next',R("document.querySelector('.z34n i').textContent"))
   R("document.querySelector('[data-z34=\"-1\"]').click()");out('page after prev',R("document.querySelector('.z34n i').textContent"))
   R("document.querySelectorAll('.ovl').forEach(o=>o.remove())")
   # render fails → external viewer
   R("Capacitor.Plugins.PdfTools.render=async()=>{throw new Error('x')};_calls=[]")
   R("v24Click({attopen:'plan2'},document.body)");pg.wait_for_timeout(900);out('fail fallback',[R("_calls.join(',')"),R("document.querySelectorAll('.z34').length")])
   R("delete window.Capacitor")
  out('errors',E[:5]);c.close()
 br.close()
