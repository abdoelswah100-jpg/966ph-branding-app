// ================= 0.8.6 (Abdullah 2026-12-21 22:30 «نفذ 0.8.6 من ملف التحديثات») =================
// (1) PDF: a table never splits when it fits on one page; combined tables split per type (pdf86Split + pdfLayout); «إجمالي» never alone
// (2) management report: one line per letters sentence (section · height × width), Roland Floor Header = backlight, spares counted by executed,
//     Side Acrylic Shelves Floor with its section, boards the pharmacy supplied = «تركيب فقط»
// (3) custody files (966cust) through the common import (and the Claude inbox) with a preview
// (4) custody «تابعة لـ» (own) — «👤 سعيد»: badge, filter, totals, «اتحاسب»; file kind 966cust-own marks invoices
// (5) code review: lock «رجوع للمخزن» toast points to the return button
// (6) interface: «النواقص» in the menu, visible active tab, custody zeros, maintenance hints, damage button at the end, data checks, English
// (7) replace-import preview shows counts before / after; team names removed from the code

// ---------- (1) PDF: split combined tables per type ----------
function pdf86Split(src){[...src.querySelectorAll('table')].forEach(tb=>{const B=[...tb.tBodies].flatMap(b=>[...b.rows]);if(!B.length)return;const head=tb.tHead,hr=!head&&B[0]&&[...B[0].cells].every(c=>c.tagName=='TH')?B[0]:null,R=hr?B.slice(1):B;
 const G=[];let cur=[];R.forEach((r,i)=>{cur.push(r);const t=r.classList.contains('tot'),nx=R[i+1];if(t&&!(nx&&nx.classList.contains('tot'))){G.push(cur);cur=[]}});if(cur.length)G.push(cur);if(G.length<2)return;
 const W=tb.parentElement&&tb.parentElement.classList.contains('sc')&&tb.parentElement.children.length==1?tb.parentElement:tb;if(W.parentElement!==src&&tb.parentElement!==src&&W===tb)return;
 const out=G.map(g=>{const t=tb.cloneNode(false);t.removeAttribute('id');if(head)t.appendChild(head.cloneNode(true));const bd=document.createElement('tbody');if(hr)bd.appendChild(hr.cloneNode(true));g.forEach(r=>bd.appendChild(r));t.appendChild(bd);if(W===tb)return t;const w=W.cloneNode(false);w.appendChild(t);return w});
 W.replaceWith(...out)})}

// ---------- (2) management report ----------
const ALS86={Baby:'Baby · نهتم بطفلك',Personal:'Personal',Health:'Health · صحتك اختصاصنا',Beauty:'Beauty · أسرار الجمال',Pharmacy:'Pharmacy · صيدلية'};
const SFS86={Beauty:'Beauty · قسم الجمال',Baby:'Baby · قسم الطفل',Personal:'Personal · قسم العناية',Health:'Health · قسم الصحة',Pharmacy:'Pharmacy · الصيدلية'};
const sp86=r=>/احتياطي/.test(String(r&&r.nt||''));
function mr86Prep(p){const rows={};Object.keys(p.rows||{}).forEach(k=>{let L=p.rows[k];if(!Array.isArray(L)){rows[k]=L;return}
  L=L.map(r=>{let c=r;if(sp86(r)&&!r.cx){const x=Math.min(qn(r),+r.x||0);if(!x)return null;c=Object.assign({},r,{q:x})}
   if(k=='fh'&&c.rlm){c=Object.assign({},c);delete c.rlm}if(k=='ab'&&c.pf85){c=Object.assign({},c,{stt:'تركيب فقط'})}return c}).filter(Boolean);rows[k]=L});return Object.assign({},p,{rows})}
const _mrr86=managementReportRows;managementReportRows=function(P0){const P=(P0||[]).map(p=>{try{return mr86Prep(p)}catch(e){return p}});const R=_mrr86.call(this,P);try{
  const tal=(T.find(t=>t.id=='al')||{}).n,tsf=(T.find(t=>t.id=='saf')||{}).n;
  // letters: one line per sentence
  const i0=R.findIndex(r=>r.ty==tal&&/ارتفاع الحروف/.test(r.sz||''));if(i0>=0){const old=R.filter(r=>r.ty==tal&&/ارتفاع الحروف/.test(r.sz||'')),mat=old[0].mat,m=new Map();
   P.forEach(p=>(p.rows.al||[]).forEach(r=>{if(r.pc||r.cx)return;const lab=ALS86[r.sec]||r.sec||'',sz=(r.lh||'—')+'×'+(r.w||'—'),k=lab+'|'+sz;const o=m.get(k)||{n:tal+' · '+lab,sz,mat:(typeof mm4=='function'&&mm4(r))?'أكريليك أخضر 4 مم':mat,q:0,a:0,lm:0,ty:tal};o.q=wq(o.q+qn(r));m.set(k,o)}));
   if(m.size){const L=R.filter(r=>!(r.ty==tal&&/ارتفاع الحروف/.test(r.sz||'')));L.splice(Math.min(i0,L.length),0,...m.values());R.length=0;L.forEach(x=>R.push(x))}}
  // Side Acrylic Shelves Floor with its section
  const j0=R.findIndex(r=>r.ty==tsf);if(j0>=0){const t=T.find(x=>x.id=='saf'),m=new Map();P.forEach(p=>(p.rows.saf||[]).forEach(r=>{if(r.cx)return;let y={};try{y=(_whParts85(t,r,p.sh)||[])[0]||{}}catch(e){}const lab=SFS86[r.sec]||r.sec||'',sz=y.size||'',ri=isRI(r)?' · إزالة وتركيب':'',k=lab+'|'+sz+'|'+(y.mat||'')+ri;const o=m.get(k)||{n:tsf+' · '+lab+ri,sz,mat:y.mat||'أكريليك',q:0,a:0,lm:0,ty:tsf};o.q=wq(o.q+qn(r));m.set(k,o)}));
   if(m.size){const L=R.filter(r=>r.ty!=tsf);L.splice(Math.min(j0,L.length),0,...m.values());R.length=0;L.forEach(x=>R.push(x))}}
 }catch(e){console.warn('mr86',e)}return R};

// ---------- (3) custody files through the common import ----------
function c86Imp(o,fn){const L=Array.isArray(o)?o:o.items||[];const C=CU(),mo=o.month||C.cur,tot=wq(L.reduce((a,x)=>a+(+x.amt||0),0)),own=L.filter(x=>x.own||/سعيد/.test(String(x.note||''))).length;
 sh83(`<b>🧾 فواتير عهدة · ${esc(fn||'ملف')}</b><small>${L.length} فاتورة · الإجمالي ${f2(tot)} · على شهر العهدة ${cMoLab(mo)}${mo!=C.cur?' ⚠ (مش الشهر المفتوح '+cMoLab(C.cur)+')':''}${own?' · منهم '+own+' تابعة لـ «سعيد»':''}</small><div class="sc"><table><tr><th>التاريخ</th><th>البيان</th><th>الشركة</th><th>المبلغ</th></tr>${L.map(x=>`<tr><td>${esc(String(x.dt||'').slice(5).split('-').reverse().join('-'))} ${esc(x.tm||'')}</td><td>${esc(x.desc||'')}${x.own?` <small class="own86">👤 ${esc(x.own)}</small>`:''}</td><td>${esc(x.comp||'')}</td><td>${f2(+x.amt||0)}${(x.att||[]).length?'<small>📎 معاها مرفق</small>':cNp(x)?'<small class="na103">📎 ناقص مرفق</small>':''}</td></tr>`).join('')}</table></div><small>الفواتير المكررة بتتجاهل لوحدها.</small><div class="cshr"><button class="pr" data-c86go="1">✓ ضيف للعهدة</button><button data-csx83="1">إلغاء</button></div>`);window.C86={o,fn}}
async function c86Go(){const z=window.C86;window.C86=null;cShClose();if(!z)return;const o=z.o,L=Array.isArray(o)?o:o.items||[];try{snap('قبل استيراد فواتير · '+(z.fn||''))}catch(e){}
 const before=new Set(Object.values(CU().m).flatMap(M=>(M.items||[]).map(x=>x.id)));await cImport(new File([JSON.stringify(o)],z.fn||'invoices.json',{type:'application/json'}));
 const NEW=Object.values(CU().m).flatMap(M=>M.items||[]).filter(x=>!before.has(x.id));let n=0;NEW.forEach(x=>{const y=L.find(v=>String(v.dt)==String(x.dt)&&Math.abs((+v.amt||0)-(+x.amt||0))<.01&&String(v.tm||'')==String(x.tm||''));const ow=y&&(y.own||(/سعيد/.test(String(y.note||''))?'سعيد':''));if(ow){x.own=ow;n++}});if(n){sv();render()}}
function o86Open(o,fn){const own=o.own||'سعيد',ALL=Object.entries(CU().m).flatMap(([k,M])=>(M.items||[]).map(x=>({k,x})));
 const hit=(o.ids||[]).map(id=>ALL.find(z=>String(z.x.id)==String(id))).concat((o.match||[]).map(m=>ALL.find(z=>String(z.x.dt)==String(m.dt)&&Math.abs((+z.x.amt||0)-(+m.amt||0))<.01&&(!m.tm||String(z.x.tm||'')==String(m.tm))))).filter(Boolean);
 const miss=(o.ids||[]).length+(o.match||[]).length-hit.length,tot=wq(hit.reduce((a,z)=>a+(+z.x.amt||0),0));window.O86={hit,own,fn};
 sh83(`<b>👤 علامة «${esc(own)}» على فواتير العهدة · ${esc(fn||'')}</b><small>${hit.length} فاتورة · الإجمالي ${f2(tot)}${miss?' · ⚠ '+miss+' مش لاقيها في العهدة':''}${o.note?' · '+esc(o.note):''}</small><div class="sc"><table><tr><th>التاريخ</th><th>البيان</th><th>الشركة</th><th>المبلغ</th></tr>${hit.map(({x})=>`<tr><td>${esc(String(x.dt).slice(5).split('-').reverse().join('-'))} ${esc(x.tm||'')}</td><td>${esc(x.desc)}${x.own?` <small class="own86">👤 ${esc(x.own)}</small>`:''}</td><td>${esc(x.comp)}</td><td>${f2(x.amt)}</td></tr>`).join('')}</table></div><div class="cshr"><button class="pr" data-o86go="1">✓ علّمهم</button><button data-csx83="1">إلغاء</button></div>`)}
function o86Go(){const z=window.O86;window.O86=null;cShClose();if(!z)return;z.hit.forEach(({x})=>x.own=z.own);sv();render();toastT('👤 اتعلّم '+z.hit.length+' فاتورة «'+z.own+'»')}
document.addEventListener('change',e=>{const x=e.target;if(!x||x.id!='imp'||e.__86||!x.files||!x.files[0])return;e.stopImmediatePropagation();const f=x.files[0];
 f.text().then(t=>{let q=null;try{q=JSON.parse(t)}catch(_){}if(q&&(q.kind=='966cust'||(Array.isArray(q.items)&&q.kind==null&&q.items.some&&q.items.some(v=>v&&v.amt!=null&&v.comp!=null)))){c86Imp(q,f.name);return}if(q&&q.kind=='966-bundle'){bd104Open(q,f.name);return}if(q&&q.kind=='966cust-att'){a103Open(q,f.name);return}if(q&&q.kind=='966cust-own'){o86Open(q,f.name);return}if(q&&q.kind=='966docs'){dOpen92(q,f.name);return}if(q&&q.kind=='966-exec'){xf95Open(q,f.name);return}
  const dt=new DataTransfer();dt.items.add(new File([t],f.name,{type:f.type||'application/json'}));x.files=dt.files;const ev=new Event('change',{bubbles:true});ev.__86=1;x.dispatchEvent(ev)}).catch(err=>alert('ما قدرتش أقرا الملف: '+err.message))},true);

// ---------- (4) custody «تابعة لـ» ----------
const OWN86=['سعيد'];
function own86Open(){const own=V.own86||'سعيد',ALL=Object.entries(CU().m).sort((a,b)=>b[0].localeCompare(a[0])).flatMap(([k,M])=>(M.items||[]).filter(x=>!x.qt&&x.own==own).map(x=>({k,x})));
 const tot=wq(ALL.reduce((a,z)=>a+(+z.x.amt||0),0)),pd=wq(ALL.filter(z=>z.x.opd).reduce((a,z)=>a+(+z.x.amt||0),0));
 sh83(`<b>👤 فواتير ${esc(own)}</b><small>الكل ${f2(tot)} · اتحاسب ${f2(pd)} · <b>لسه ${f2(wq(tot-pd))}</b></small>${ALL.length?`<div class="sc"><table class="o86t"><tr><th>اتحاسب</th><th>التاريخ</th><th>البيان</th><th>المبلغ</th></tr>${ALL.map(({k,x})=>`<tr><td><input type="checkbox" data-o86pd="${esc(String(x.id))}"${x.opd?' checked':''}>${x.opd?`<small>${esc(String(x.opd).slice(5).split('-').reverse().join('-'))}</small>`:''}</td><td>${esc(String(x.dt).slice(5).split('-').reverse().join('-'))}<small>${cMoLab(k)}</small></td><td>${esc(x.desc)}<small>${esc(x.comp)}</small></td><td><b>${f2(x.amt)}</b></td></tr>`).join('')}</table></div><div class="tt"><button data-o86all="1">✓ علّم الباقي «اتحاسب» النهارده</button></div>`:'<p class="em">مفيش فواتير متعلّمة. افتح أي فاتورة واختار «تابعة لـ: سعيد».</p>'}<div class="cshr"><button data-csx83="1">قفل</button></div>`)}
document.addEventListener('change',e=>{const x=e.target;if(!x||!x.dataset||x.dataset.o86pd==null)return;const it=Object.values(CU().m).flatMap(M=>M.items||[]).find(y=>String(y.id)==x.dataset.o86pd);if(!it)return;if(x.checked)it.opd=TD();else delete it.opd;sv();own86Open();if(V.v=='cust')render()});

// ---------- (6) interface ----------
MENU.splice(MENU.findIndex(m=>m[0]=='prep')+1,0,['nq86','النواقص','list']);
function nq86Go(){document.querySelectorAll('.mshade,.hmenu').forEach(x=>x.remove());const p=curP();goV({v:'nq',nk:'x',ns:'mo',nqa:1,mo:V.mo||MN(),p:p?p.id:(DB.ph[0]||{}).id,from:V.v,op:{},dr:{},q:V.q})}
const _chkList86=chkList;chkList=function(){const o=_chkList86.apply(this,arguments);const add=(g,t,go)=>o.push({g,t,go});try{
  sdMiss85().forEach(x=>add('سايد من غير جهة',x.ty+' · '+(x.sec||'')+' · '+x.size+' ('+wq(x.qty)+')','wh'));
  DB.ph.forEach(p=>{if(p.st==WN85){const d=wnDays85(p);if(d!=null&&d>3)add('بانتظار النواقص من أكتر من 3 أيام',PL(p)+' · '+(p.wn85||'')+' · '+d+' يوم',p.id)}});
  const M=cMo();(M.dl?[]:(M.items||[]).filter(x=>!x.qt&&np103(x))).forEach(x=>add('«بدون فاتورة ورقية» من غير مرفق',String(x.dt).slice(5).split('-').reverse().join('-')+' · '+x.desc+' · '+x.comp+' · '+f2(x.amt),'cust'))}catch(e){console.warn('chk86',e)}return o};

// ---------- (7) replace-import preview counts ----------
const _im83Diff86=im83Diff;im83Diff=function(q){const D=_im83Diff86.apply(this,arguments);try{if(q.mode==='mergePatch')return D;const sum=p=>{let n=0,r=0,x=0;TY(p).forEach(t=>(Array.isArray(p.rows&&p.rows[t.id])?p.rows[t.id]:[]).forEach(w=>{n++;r+=+w.r||0;x+=+w.x||0}));return [n,wq(r),wq(x)]};
 (q.ph||[]).forEach((z,j)=>{let i=-1;try{i=impIdx(z,false)}catch(e){}const cur=i>=0?DB.ph[i]:null;if(!cur||!D[j])return;const a=sum(cur),b=sum(Object.assign({},cur,z));D[j].L.unshift(`⚠ هتتستبدل: البنود ${a[0]} ← ${b[0]} · المستلم ${a[1]} ← ${b[1]} · المنفذ ${a[2]} ← ${b[2]}`)})}catch(e){}return D};

// ---------- clicks ----------
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.mgo=='nq86'){e.stopPropagation();e.preventDefault();nq86Go();return}},true);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.c86go){c86Go();return}if(d.o86go){o86Go();return}if(d.own86){V.own86=d.own86;own86Open();return}
 if(d.o86all){const own=V.own86||'سعيد';Object.values(CU().m).forEach(M=>(M.items||[]).forEach(x=>{if(x.own==own&&!x.qt&&!x.opd)x.opd=TD()}));sv();own86Open();return}
 if(d.ownset!=null&&V.ce){V.ce.own=d.ownset||undefined;if(!d.ownset)delete V.ce.own;const i=document.querySelector('[data-cf="own"]');if(i)i.value=d.ownset;document.querySelectorAll('[data-ownset]').forEach(x=>x.classList.toggle('pr',x.dataset.ownset==d.ownset));return}});

// ---------- render hooks ----------
const _render86=render;render=function(){const r=_render86.apply(this,arguments);try{const m=document.querySelector('#app main');
 if(V.v=='ced'&&V.ce&&m&&!m.querySelector('[data-cf="own"]')){const nl=m.querySelector('[data-cf="note"]'),lb=nl&&nl.closest('label');if(lb)lb.insertAdjacentHTML('afterend',`<label class="own86f">تابعة لـ (مش بتطلع في ملف المحاسب)<input data-cf="own" value="${esc(V.ce.own||'')}" placeholder="—"><span class="tt">${OWN86.map(o=>`<button type="button" data-ownset="${o}" class="${V.ce.own==o?'pr':''}">👤 ${o}</button>`).join('')}<button type="button" data-ownset="">من غير</button></span></label>`)}
 if(V.v=='cust'&&m){const M=cMo(),I=Object.values(CU().m).flatMap(z=>z.items||[]);m.querySelectorAll('tr[data-ced]').forEach(tr=>{const x=I.find(y=>String(y.id)==tr.dataset.ced);if(x&&x.own&&tr.cells[2]&&!tr.querySelector('.own86'))tr.cells[2].insertAdjacentHTML('beforeend',`<small class="own86">👤 ${esc(x.own)}${x.opd?' · ✓ اتحاسب':''}</small>`)});
  m.querySelectorAll('.ckpi b').forEach(b=>{if(/^0(\.00)?$/.test(b.textContent.trim()))b.classList.add('z86')});
  const ck=m.querySelector('.ckpi');if(ck&&!m.querySelector('[data-own86]')){const n=Math.max(0,own90Rem('سعيد'));ck.insertAdjacentHTML('afterend',`<div class="tt np"><button data-own86="سعيد">👤 فواتير سعيد${n?' · لسه '+f2(n):''}</button></div>`)}}
 if(V.v=='mnt'&&m&&!m.querySelector('.mh86')){const a=m.querySelector('[data-newpm]'),b=m.querySelector('[data-madd]');const host=(a||b)&&(a||b).parentElement;if(host)host.insertAdjacentHTML('afterend','<small class="mh86">«➕ صيدلية صيانة»: صيدلية جديدة كلها صيانة · «صيانة جديدة»: طلب صيانة جوه صيدلية موجودة</small>')}
 if(V.v=='wh'&&m){const d=m.querySelector('[data-d77o="wh"]');if(d&&!d.classList.contains('d86')){d.classList.add('d86');d.classList.remove('big');d.textContent='🗑 هالك'}}
 }catch(e){console.warn('n8.6',e)}return r};
