// ---------- 3.7 (file n3.7.js) ----------
// 1) 🖨 Roland per pharmacy (owner's rule): a pharmacy is «عادي» unless he presses «🖨 طبّق رولاند على الصيدلية دي»;
//    the sheet shows, per section (Baby / Health / Personal / Beauty): needed, Roland in stock, regular in stock, missing if Roland;
//    each section Roland or regular (default all Roland). Roland sections take Roland stock only in every pull (row, print-only-missing,
//    pull per type, car load, available / missing) and their shortages say «🖨 اطبع على رولاند». Old Turkish rows stay regular.
//    The old per-row Roland offer for any pharmacy is removed; a hint on the Floor Header card says how much Roland the stock has.
// 2) stock-take import: Roland Floor Header items are not marked «مش هيتسحب»
// 3) 📤 «قسم الطباعة»: one button sets every size still «مش محدد» to «بزيادة القص» or «صافي» for the chosen pharmacies (asks first)
// 4) «🔤 احسب الحروف من التخطيط» hidden on completed pharmacies
const RL4=['Baby','Health','Personal','Beauty'],RLMAT='مات فيلم'+ROLM;
const rl37=p=>p&&p.rl37&&p.rl37.on?p.rl37:null;
const rlSec37=(p,s)=>{const c=rl37(p);return !!c&&RL4.includes(s)&&(c.s||{})[s]!==0};
function rl37Sync(p){if(!p||!p.rows)return 0;let n=0;(p.rows.fh||[]).forEach(r=>{const v=rlSec37(p,r.sec)&&rsh(r,p.sh)!=2?1:0;if((r.rlm?1:0)!==v){if(v)r.rlm=1;else delete r.rlm;n++}});return n}
FPX.push('rlm');RCX.push('rlm');
// stock parts: a Roland row asks for the Roland item (same name / section / size, any shelf type)
const _whParts37=whParts;whParts=function(t,r,s){const L=_whParts37.apply(this,arguments);if(t&&t.id=='fh'&&r&&r.rlm)return L.map(y=>y.ty=='Floor Header'&&y.sh!=2?Object.assign({},y,{mat:RLMAT,rol:1}):y);return L};
// a new stock item from a Roland row keeps the Roland flag
const _whAdd37=whAdd;whAdd=function(o){const x=_whAdd37.apply(this,arguments);try{if(x&&o&&o.rol&&!x.rol)x.rol=1}catch(e){}return x};
// no Roland offer on a row unless the pharmacy chose Roland (then the normal offer already is Roland)
const _whFromOpts37=whFromOpts;whFromOpts=function(p,t,r){return (_whFromOpts37.apply(this,arguments)||[]).filter(o=>!o.rol)};
// shortages and item text
const _nqLines37=nqLines;nqLines=function(p,k){const L=_nqLines37.apply(this,arguments);return L.map(x=>x&&x.t&&x.t.id=='fh'&&x.r&&x.r.rlm&&!/رولاند/.test(x.mat||'')?Object.assign({},x,{mat:'مات فيلم · 🖨 اطبع على رولاند'}):x)};
(function(){const t=T.find(x=>x.id=='fh');if(!t)return;const z0=t.z;t.z=function(r){const z=z0.apply(this,arguments);return r&&r.rlm?z.replace(/ · (باك لايت|مات فيلم)(?=$| · )/,'')+' · مات فيلم 🖨 رولاند':z}})();
// what the stock has for this pharmacy, per section
function rl37Data(p){const R=(p.rows.fh||[]).filter(r=>RL4.includes(r.sec)&&rsh(r,p.sh)!=2&&!r.cx),t=T.find(x=>x.id=='fh'),S={},sz=v=>String(v||'').replace(/\s+/g,'');
 R.forEach(r=>{const need=Math.max(0,qn(r)-(+r.r||0)),y=(_whParts37(t,r,p.sh)||[])[0];if(!y)return;const s=S[r.sec]=S[r.sec]||{sec:r.sec,need:0,rol:0,reg:0,items:{},done:0};s.need+=need;if(+r.r||+r.wf)s.done=1;
  const k=r.nm+'|'+y.size,it=s.items[k]=s.items[k]||{nm:r.nm,size:y.size,need:0,rol:0,reg:0};it.need+=need;
  it.rol=wq(WU().filter(x=>x.rol&&x.ty==y.ty&&x.nm==y.nm&&x.sec==y.sec&&sz(x.size)==sz(y.size)).reduce((a,x)=>a+(+x.qty||0),0));
  it.reg=wq(whPool(y).filter(x=>!x.rol&&!x.old).reduce((a,x)=>a+(+x.qty||0),0))});
 Object.values(S).forEach(s=>{const I=Object.values(s.items);s.rol=I.reduce((a,x)=>a+Math.min(x.need,x.rol),0);s.reg=I.reduce((a,x)=>a+Math.min(x.need,x.reg),0);s.miss=I.filter(x=>x.need>x.rol).map(x=>({nm:x.nm,size:x.size,n:wq(x.need-x.rol)}));s.mn=s.miss.reduce((a,x)=>a+x.n,0)});
 return RL4.filter(s=>S[s]).map(s=>S[s])}
function rl37Open(){const p=curP();if(!p)return;const D=rl37Data(p);if(!D.length)return alert('مفيش Floor Header في Baby / Health / Personal / Beauty (غير التركي القديم) في الصيدلية دي');
 const c=rl37(p),on=s=>c?(c.s||{})[s]!==0:1;cShClose();const el=document.createElement('div');el.className='csh';
 el.innerHTML=`<div class="cshb rl37"><b>🖨 رولاند للصيدلية ${esc(p.no)}</b><small>اختار كل قسم رولاند ولا عادي. القسم الرولاند بيتسحب من الرولاند بس، وناقصه بيتطلب «🖨 اطبع على رولاند». الأعداد = اللي لسه ما اتستلمش.</small>
 <div class="sc"><table class="rl37t"><tr><th>القسم</th><th>المطلوب</th><th>رولاند موجود</th><th>عادي موجود</th><th>لو رولاند: ناقص</th><th>رولاند؟</th></tr>${D.map(s=>`<tr><td ${x35c(s.sec)}>${esc(s.sec)}</td><td><b>${s.need}</b></td><td>${s.rol}</td><td>${s.reg}</td><td>${s.mn?`<b class="x35t">${s.mn}</b>`:'✓'}</td><td><input type="checkbox" data-rl37s="${esc(s.sec)}"${on(s.sec)?' checked':''}></td></tr>`).join('')}</table></div>
 ${D.some(s=>s.done)?'<div class="ywarn">⚠ فيه أقسام اتستلم أو اتسحب لها Floor Header قبل كده. الاختيار بيغيّر اللي لسه ما اتستلمش فقط.</div>':''}
 <div class="rl37m"><b>اللي هتطلبه من قسم الطباعة «رولاند» (لو القسم رولاند):</b>${D.filter(s=>s.mn).map(s=>`<div><span ${x35c(s.sec)} class="rl37c">${esc(s.sec)}</span> ${s.miss.map(x=>`${esc(x.nm)} ${esc(x.size)} ×${x.n}`).join(' · ')}</div>`).join('')||'<div>✓ مفيش، الرولاند يكفي</div>'}</div>
 <div class="cshr"><button class="pr" data-rl37go="1">حفظ</button>${c?'<button data-rl37off="1" style="color:var(--rd)">إلغاء الرولاند</button>':''}<button data-cshx="1">رجوع</button></div></div>`;document.body.appendChild(el)}
function rl37Save(off){const p=curP();if(!p)return;if(off){if(!confirm('إلغاء الرولاند للصيدلية دي؟ الـ Floor Header هيتسحب من العادي.'))return;delete p.rl37}
 else{const s={};document.querySelectorAll('[data-rl37s]').forEach(x=>s[x.dataset.rl37s]=x.checked?1:0);if(!Object.values(s).some(Boolean)){if(!confirm('مفيش ولا قسم رولاند. تلغي الرولاند للصيدلية دي؟'))return;delete p.rl37}else p.rl37={on:1,s,at:nowIso()}}
 rl37Sync(p);p.modAt=nowIso();cShClose();sv();render();toastT(rl37(p)?'🖨 رولاند: '+rl37Data(p).filter(x=>rlSec37(p,x.sec)).map(x=>x.sec).join('، '):'✓ الصيدلية دي عادي')}
function rl37Bar(p){const D=rl37Data(p);if(!D.length)return '';const c=rl37(p);
 if(c){const on=D.filter(s=>rlSec37(p,s.sec)).map(s=>s.sec),off=D.filter(s=>!rlSec37(p,s.sec)).map(s=>s.sec);return `<div class="rl37b on"><span>🖨 رولاند: <b>${esc(on.join('، ')||'—')}</b>${off.length?` · عادي: ${esc(off.join('، '))}`:''}</span><button data-rl37="1">تعديل / إلغاء</button></div>`}
 const n=D.reduce((a,s)=>a+s.rol,0),need=D.reduce((a,s)=>a+s.need,0);if(!rolOn())return '';
 return `<div class="rl37b"><span>${n?`🖨 فيه رولاند في المخزن يكفي <b>${n}</b> من ${need}`:'🖨 مفيش رولاند في المخزن للأسماء دي'}</span><button data-rl37="1">طبّق رولاند على الصيدلية دي</button></div>`}
// ---- 2) import check
const _whImpOk37=whImpOk;whImpOk=function(x){if(x&&x.rol&&x.ty=='Floor Header'){const sz=v=>String(v||'').replace(/\s+/g,'');return whCatalog().some(c=>c.ty==x.ty&&c.nm==x.nm&&c.sec==x.sec&&sz(c.size)==sz(x.size))}return _whImpOk37.apply(this,arguments)};
// ---- 3) print shop: set the unmarked sizes at once
function px37Rows(P){const o=[];P.forEach(p=>{((p.rows||{}).ws||[]).forEach(r=>{if(!r.cx&&pxNeed('ws',r)&&!pxSet(r))o.push([p,r,r.sec+' · '+r.kd+' '+r.h+'×'+r.w])});((p.rows||{}).so||[]).forEach(r=>{if(!r.cx&&pxNeed('so',r)&&!pxSet(r))o.push([p,r,'باب غرفة الصحة '+r.h+'×'+r.w])})});return o}
function px37Go(v){const ids=[...document.querySelectorAll('[data-ex33p]')].filter(x=>x.checked).map(x=>x.dataset.ex33p),P=DB.ph.filter(p=>ids.includes(String(p.id))),L=px37Rows(P);
 if(!L.length)return toastT('✓ كل المقاسات متحددة في الصيدليات دي');
 if(!confirm(`تحدد «${v}» لـ ${L.length} بند:\n`+L.map(([p,r,t])=>p.no+': '+t).join('\n')+'\n\nموافق؟'))return;
 L.forEach(([p,r])=>{r.px=v;p.modAt=nowIso()});sv();toastT('✓ اتحدد «'+v+'» لـ '+L.length+' بند');const b=document.querySelector('.px37');if(b)b.remove()}
const _ex33Open37=ex33Open;ex33Open=function(k){const out=_ex33Open37.apply(this,arguments);if(k=='p'){const r=document.querySelector('.csh .cshr');if(r)r.insertAdjacentHTML('beforebegin',`<div class="px37"><small>البنود اللي لسه «مش محدد» في الصيدليات اللي اخترتها:</small><div class="tt"><button data-px37="بزيادة القص">حدّد الكل: بزيادة القص</button><button data-px37="صافي">حدّد الكل: صافي</button></div></div>`)}return out};
// ---- rendering + clicks
const _render037=render0;render0=function(){try{(DB.ph||[]).forEach(p=>{if(p.rl37||(p.rows&&(p.rows.fh||[]).some(r=>r.rlm)))rl37Sync(p)})}catch(e){console.warn(e)}const out=_render037.apply(this,arguments);try{
 if(V.v=='ph'){const p=curP();if(p){if(p.st=='مكتملة')document.querySelectorAll('.al33').forEach(x=>x.remove());
  const d=document.querySelector('details[data-id="fh"]');if(d&&!d.querySelector('.rl37b')&&uEditP(p)){const h=rl37Bar(p),s=d.querySelector('summary');if(h&&s)s.insertAdjacentHTML('afterend',h)}}}
}catch(e){console.warn(e)}return out};
const _v24Click37=v24Click;v24Click=function(d,b){
 if(d.rl37){rl37Open();return 1}if(d.rl37go){rl37Save(0);return 1}if(d.rl37off){rl37Save(1);return 1}
 if(d.px37){px37Go(d.px37);return 1}
 return _v24Click37(d,b)};
