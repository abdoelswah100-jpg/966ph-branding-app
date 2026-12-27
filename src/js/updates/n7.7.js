// ================= 0.7.7 =================
// (1) «🗑 تسجيل هالك»: one screen, reached from the warehouse (button on top), the end of the checklist and the pharmacy page.
//     First question: from the warehouse (stock goes down, log «هالك») or received from the printer for a pharmacy (the row's received goes down,
//     so it is short again). «هالك النهارده» with ↩ to undo. The 🗑 button under every warehouse item stays as it was.
// (2) «إضافة للمخزن»: no «هالك» field there, the shelf type must be chosen every time, and after saving a card says where it went with ↩ for a minute
// (3) search box in the checklist

// ---------- (1) damage screen
const D77=()=>V.d77=V.d77||{src:'wh',q:'',ty:'',sel:null,pid:null};
function d77Open(ctx){const back={v:V.v,p:V.p,op:V.op,dr:V.dr,q:V.q,pm:V.pm};const s=D77();s.back=back;s.sel=null;s.q='';s.ctx=ctx||'';
 if(ctx=='ph'&&V.p){s.src='pr';s.pid=V.p}else s.src='wh';goV({v:'dmg77',op:{},dr:{},q:V.q,d77:s})}
const d77Mo=()=>V.pm||V.xm||MN();
// warehouse items, the month's ones first (what you are preparing)
function d77WhList(){const s=D77(),mo=d77Mo(),used=new Set();try{avlData(mo).forEach(o=>o.R.forEach(x=>used.add(x.t.n+'|'+String(x.z).split(' · ')[1])))}catch(e){}
 const q=String(s.q||'').trim().toLowerCase();return WU().map((w,i)=>({w,i})).filter(o=>(+o.w.qty||0)>0&&(!s.ty||o.w.ty==s.ty)&&(!q||[o.w.ty,o.w.nm,o.w.sec,o.w.size,o.w.mat].join(' ').toLowerCase().includes(q)))
  .map(o=>Object.assign(o,{hot:used.has(o.w.ty+'|'+o.w.nm)})).sort((a,b)=>(b.hot-a.hot)||String(a.w.ty).localeCompare(String(b.w.ty))||String(a.w.nm).localeCompare(String(b.w.nm)))}
// a pharmacy's received rows (End gandola: per part)
function d77PrList(p){const s=D77(),q=String(s.q||'').trim().toLowerCase(),L=[];if(!p)return L;
 ckRows(p).forEach(x=>{const r=x.r;if(x.t.id=='eg'){const P=whParts(x.t,r,p.sh).filter(y=>y.ep);P.forEach(y=>{const n=Math.max(+r.r||0,+r.wf||0)*y.f+egX(r,y.ep);if(n>0)L.push({p,t:x.t,r,i:x.i,ep:y.ep,f:y.f,n,z:egZ70(x.t.z(r,x.s),y.ep,y.size)})})}
  else{const n=+r.r||0;if(n>0)L.push({p,t:x.t,r,i:x.i,ep:'',n,z:x.t.z(r,x.s)+sh76(rsh(r,x.s))})}});
 return L.filter(x=>(!s.ty||x.t.n==s.ty)&&(!q||(x.t.n+' '+x.z).toLowerCase().includes(q)))}
function d77Today(){const t=new Date().toISOString().slice(0,10),W=(DB.wlog||[]).filter(e=>e.src=='dmg'&&String(e.at).slice(0,10)==t&&!e.u77),P=[];
 (DB.ph||[]).forEach(p=>(p.dmg77||[]).forEach(e=>{if(String(e.at).slice(0,10)==t&&!e.u)P.push(Object.assign({p},e))}));return {W,P}}
function d77Html(){const s=D77(),mo=d77Mo(),wh=s.src=='wh';let h=`<div class="wcard"><h2>🗑 تسجيل هالك</h2><p class="sub">الهالك ده منين؟ <b>من المخزن</b>: بيتخصم من رصيد المخزن. <b>استلمته من الطباعة لصيدلية</b>: بيتخصم من المستلم بتاع البند في الصيدلية، فيرجع يبان ناقص في نواقص الطباعة.</p>
 <div class="rtchips"><button class="${wh?'pr':''}" data-d77s="wh">📦 من المخزن</button><button class="${wh?'':'pr'}" data-d77s="pr">🖨 استلمته من الطباعة</button></div>`;
 if(!wh){const P=DB.ph.filter(p=>p.mo==mo).sort((a,b)=>String(a.ds||'9').localeCompare(String(b.ds||'9'))||pSort(a,b));if(!s.pid&&P[0])s.pid=P[0].id;
  h+=`<label>الصيدلية<select id="d77p">${P.map(p=>`<option value="${p.id}"${p.id==s.pid?' selected':''}>${esc(p.no)} · ${esc(SH[p.sh]||'')}${p.name?' · '+esc(p.name):''}</option>`).join('')}</select></label>`}
 const tys=wh?[...new Set(WU().filter(w=>+w.qty>0).map(w=>w.ty))]:[...new Set(d77PrList(DB.ph.find(p=>p.id==s.pid)).map(x=>x.t.n))];
 h+=`<label>النوع<select id="d77t"><option value="">الكل</option>${tys.map(t=>`<option${t==s.ty?' selected':''}>${esc(t)}</option>`).join('')}</select></label><input id="d77q" type="search" placeholder="🔍 ابحث بالاسم أو المقاس…" value="${esc(s.q||'')}">`;
 if(s.sel){h+=`<div class="ph d77sel"><b>${esc(s.sel.lab)}</b><small>${esc(s.sel.sub||'')}</small></div><label>العدد التالف<input id="d77n" type="number" inputmode="decimal" min="0.5" step="any" value="1"></label><label>ملحوظة (اختياري)<input id="d77nt" type="text" placeholder="مثال: اتقطع وهو بيتشال"></label><div class="tt"><button class="pr big" data-d77go="1">🗑 سجّل الهالك</button><button data-d77x="1">اختار صنف تاني</button></div>`}
 else if(wh){const L=d77WhList().slice(0,120);h+=L.length?L.map(o=>{const w=o.w,sh=SHA76[w.sh]||(w.sh>=0?SH[w.sh]:'');return `<button class="ppr d77i" data-d77w="${o.i}"><span class="ppn">${o.hot?'<small class="ppt">الشهر ده</small>':''}${sh?shB76(sh):''}${mtB72(mt72(w.mat))}<span class="ppx">${esc(w.ty)} · ${esc(w.nm||'')}${w.sec?' · '+esc(w.sec):''} · ${esc(w.size||'')} · ${esc(w.mat||'')}</span></span><b>${w.qty}</b></button>`}).join(''):'<p class="em">مفيش أصناف.</p>'}
 else{const L=d77PrList(DB.ph.find(p=>p.id==s.pid));h+=L.length?L.map((x,j)=>`<button class="ppr d77i" data-d77r="${j}"><span class="ppn">${mtB72(mt72(x.z))}<span class="ppx">${esc(x.t.n)} · ${esc(x.z)}</span></span><b>${x.n}</b></button>`).join(''):'<p class="em">مفيش حاجة مستلمة في الصيدلية دي.</p>'}
 h+='</div>';const T=d77Today();
 h+=`<div class="wcard"><h3>هالك النهارده</h3>${T.W.length+T.P.length?T.W.map(e=>`<div class="ppr"><span class="ppn"><small class="ppt">📦 المخزن</small><span class="ppx">${esc(e.ty||'')} · ${esc(e.nm||'')} · ${esc(e.size||'')}${SHA76[e.sh]?' · '+SHA76[e.sh]:''}</span></span><b>${-e.qty}</b><button data-d77uw="${esc(e.at)}|${e.id}">↩</button></div>`).join('')+T.P.map(e=>`<div class="ppr"><span class="ppn"><small class="ppt">🖨 صيدلية ${esc(e.p.no)}</small><span class="ppx">${esc(e.lab)}</span></span><b>${e.n}</b><button data-d77up="${e.p.id}|${e.k}">↩</button></div>`).join(''):'<p class="em">مفيش هالك متسجل النهارده.</p>'}</div>`;
 return h}
function d77Go(){const s=D77(),n=+String(($('#d77n')||{}).value||'').replace(/[^\d.]/g,''),nt=(($('#d77nt')||{}).value||'').trim();if(!(n>0))return alert('اكتب العدد');const sel=s.sel;if(!sel)return;
 if(sel.kind=='wh'){const w=WU()[sel.i];if(!w)return;if(n>+w.qty&&!confirm('العدد أكبر من الرصيد ('+w.qty+'). تكمل؟'))return;whAdd(w,-n,'out','dmg','🗑 هالك'+(nt?': '+nt:''));toastT('✓ اتخصم '+n+' هالك من المخزن')}
 else{const p=DB.ph.find(x=>x.id==sel.pid),x=d77PrList(p)[sel.j];if(!x)return;const r=x.r;if(n>x.n&&!confirm('العدد أكبر من المستلم ('+x.n+'). تكمل؟'))return;const m=Math.min(n,x.n);
  if(x.ep){// End gandola part: take from the loose parts first, then open a full gondola into parts
   const P=whParts(x.t,r,p.sh).filter(y=>y.ep);let left=m;const k1=Math.min(left,egX(r,x.ep));r['wx'+x.ep]=wq(egX(r,x.ep)-k1);left=wq(left-k1);
   while(left>0&&(+r.r||0)>0){r.r=(+r.r||0)-1;P.forEach(y=>{r['wx'+y.ep]=wq(egX(r,y.ep)+y.f)});const k=Math.min(left,egX(r,x.ep));r['wx'+x.ep]=wq(egX(r,x.ep)-k);left=wq(left-k)}}
  else r.r=wq(Math.max(0,(+r.r||0)-m));
  p.dmg77=(p.dmg77||[]).concat([{k:Date.now().toString(36),at:nowIso(),tid:x.t.id,i:x.i,ep:x.ep,n:m,lab:x.t.n+' · '+x.z,nt}]);p.modAt=nowIso();toastT('✓ اتسجل '+m+' هالك على صيدلية '+p.no+' (المستلم قل)')}
 s.sel=null;sv();snd('ok');render()}
function d77Undo(kind,a){if(!confirm('تلغي الهالك ده؟'))return;
 if(kind=='w'){const[at,id]=a.split('|'),e=(DB.wlog||[]).find(e=>e.at==at&&String(e.id)==id);const w=(DB.wh||[]).find(x=>String(x.id)==id);if(!e||!w)return;whAdd(w,-e.qty,'adj','dmg-undo','↩ إلغاء هالك');e.u77=1}
 else{const[pid,k]=a.split('|'),p=DB.ph.find(x=>String(x.id)==pid);if(!p)return;const e=(p.dmg77||[]).find(e=>e.k==k);if(!e||e.u)return;const r=(p.rows[e.tid]||[])[e.i];if(r){if(e.ep)r['wx'+e.ep]=wq(egX(r,e.ep)+e.n);else r.r=wq((+r.r||0)+e.n)}e.u=1;p.modAt=nowIso()}
 sv();render()}
const _render77=render;render=function(){if(V.v=='dmg77'){const a=$('#app');a.innerHTML=hdr('<button data-d77b="1">‹ رجوع</button>','🗑 تسجيل هالك')+`<main>${d77Html()}</main>`;return}
 const r=_render77.apply(this,arguments);try{
  if(V.v=='wh'&&!document.querySelector('.d77o')){const m=document.querySelector('main');if(m)m.insertAdjacentHTML('afterbegin','<button class="big d77o" data-d77o="wh">🗑 تسجيل هالك (من المخزن أو من استلام الطباعة)</button>')}
  if(V.v=='ph'&&!document.querySelector('.d77o')){const m=document.querySelector('main');if(m)m.insertAdjacentHTML('afterbegin','<button class="d77o" data-d77o="ph">🗑 هالك</button>')}
 }catch(e){}return r};
// the checklist: a last card after the rolls and the extras
const _prepHtml77=prepHtml;prepHtml=function(){return _prepHtml77()+'<div class="wcard d77w"><h3>🗑 الهالك</h3><p class="sub">قطعة اتلفت وإنت بتجهز؟ سجّلها من هنا (من المخزن أو من استلام الطباعة) من غير ما تخرج من القائمة.</p><button class="pr big" data-d77o="prep">🗑 تسجيل هالك</button></div>'};

// ---------- (3) search in the checklist
const _prepHtml77b=prepHtml;prepHtml=function(){let h=_prepHtml77b();const q=String(V.q77||'').trim().toLowerCase();
 const box=`<input id="q77" type="search" placeholder="🔍 ابحث في القائمة (اسم، مقاس، صيدلية…)" value="${esc(V.q77||'')}">`;
 const d=document.createElement('div');d.innerHTML=h;const j=d.querySelector('.j73');if(j)j.insertAdjacentHTML('afterend',box);else{const f=d.querySelector('.wcard');if(f)f.insertAdjacentHTML('afterend',box)}
 if(q){let n=0;d.querySelectorAll('.ppr,.f73,.eg72').forEach(el=>{if(el.closest('.d77w,.px72w'))return;const t=el.textContent.toLowerCase();if(!t.includes(q)){el.style.display='none'}else n++});
  d.querySelectorAll('.wcard').forEach(c=>{if(c.querySelector('.ty70')&&![...c.querySelectorAll('.ppr,.f73,.eg72')].some(e=>e.style.display!='none'))c.style.display='none'});
  const b=d.querySelector('#q77');if(b)b.insertAdjacentHTML('afterend',`<small class="hint">${n} نتيجة لـ «${esc(V.q77)}»</small>`)}
 return d.innerHTML};

// ---------- (2) «إضافة للمخزن»
let WHPO77=null;
const _whaHtml77=whaHtml;whaHtml=function(){const p=WHP(),ok=V.whsh77===p;let h=_whaHtml77();
 if(!ok)h=h.replace('<select id="whash">','<select id="whash"><option value="" selected disabled>— اختار نوع الرفوف الأول —</option>').replace(/(<option value="\d+") selected>/g,'$1>').replace('<label>نوع الرفوف','<label class="req77">⚠ نوع الرفوف (لازم تختاره)');
 return (V.r77&&Date.now()-V.r77.t<60000?'':'')+h};
const _whaSave77=whaSave;whaSave=function(){const p=WHP();if(V.whsh77!==p){alert('اختار نوع الرفوف الأول (فوق الشاشة)، عشان البنود ما تروحش على نوع غلط.');return}
 const t0=new Date(Date.now()-1000).toISOString();_whaSave77.apply(this,arguments);const E=(DB.wlog||[]).filter(e=>e.src=='manual'&&String(e.at)>=t0&&e.note!='↩ تراجع عن إضافة');V.r77={t:Date.now(),E:E.map(e=>({id:e.id,qty:e.qty,lab:[e.ty,e.nm,SH[e.sh]||'',e.size].filter(Boolean).join(' · ')}))};V.whsh77=null;render()};
// result card on the warehouse screen for one minute, with ↩
const _render77b=render;render=function(){const r=_render77b.apply(this,arguments);try{if(V.v=='wh'&&V.r77&&Date.now()-V.r77.t<60000&&!document.querySelector('.r77')){const m=document.querySelector('main');
 if(m)m.insertAdjacentHTML('afterbegin',`<div class="ph r77"><b>✓ اتضاف للمخزن:</b>${V.r77.E.map(e=>`<small>+${e.qty} · ${esc(e.lab)}</small>`).join('')}<div class="tt"><button data-r77u="1">↩ تراجع عن الإضافة دي</button></div></div>`)}}catch(e){}return r};
function r77Undo(){const R=V.r77;if(!R||Date.now()-R.t>60000)return toastT('عدّت الدقيقة. صلّح من ⋮ جنب الصنف');if(!confirm('تلغي الإضافة دي كلها؟'))return;
 R.E.forEach(e=>{const w=(DB.wh||[]).find(x=>String(x.id)==String(e.id));if(!w)return;whAdd(w,-e.qty,'adj','manual','↩ تراجع عن إضافة');if(+w.qty<=0&&String(w.at||'').slice(0,10)==new Date().toISOString().slice(0,10)&&!(DB.wlog||[]).some(l=>String(l.id)==String(w.id)&&l.src!='manual'))DB.wh=DB.wh.filter(x=>x!==w)});V.r77=null;sv();render();toastT('↩ اتلغت الإضافة')}
// no «هالك» field in «إضافة للمخزن»
const _render77c=render;render=function(){if(V.v=='wha'){const S=[];T.forEach(t=>{if(t.f&&t.f.some(f=>f.k=='hk')){S.push([t,t.f]);t.f=t.f.filter(f=>f.k!='hk')}});try{return _render77c.apply(this,arguments)}finally{S.forEach(([t,f])=>t.f=f)}}return _render77c.apply(this,arguments)};

// ---------- clicks / changes
const _v24Click77=v24Click;v24Click=function(d,b){
 if(d.d77o){d77Open(d.d77o);return 1}
 if(d.d77b){const s=D77(),bk=s.back||{v:'wh'};V.d77=null;goV(Object.assign({op:{},dr:{},q:V.q},bk));return 1}
 if(d.d77s){const s=D77();s.src=d.d77s;s.sel=null;s.ty='';s.q='';render();return 1}
 if(d.d77w!=null&&d.d77w!==undefined&&d.d77w!==''){const w=WU()[+d.d77w];if(w){D77().sel={kind:'wh',i:+d.d77w,lab:[w.ty,w.nm,w.sec].filter(Boolean).join(' · '),sub:[w.size,w.mat,(SHA76[w.sh]||SH[w.sh]||''),'في المخزن '+w.qty].filter(Boolean).join(' · ')};render()}return 1}
 if(d.d77r!=null&&d.d77r!==''){const s=D77(),p=DB.ph.find(x=>x.id==s.pid),x=d77PrList(p)[+d.d77r];if(x){s.sel={kind:'pr',pid:p.id,j:+d.d77r,lab:x.t.n+' · '+x.z,sub:'صيدلية '+p.no+' · المستلم '+x.n};render()}return 1}
 if(d.d77x){D77().sel=null;render();return 1}
 if(d.d77go){d77Go();return 1}
 if(d.d77uw){d77Undo('w',d.d77uw);return 1}
 if(d.d77up){d77Undo('p',d.d77up);return 1}
 if(d.r77u){r77Undo();return 1}
 return _v24Click77(d,b)};
document.addEventListener('change',e=>{const x=e.target;if(!x)return;
 if(x.id=='d77p'){const s=D77();s.pid=+x.value||x.value;s.sel=null;s.ty='';s.q='';render()}
 else if(x.id=='d77t'){D77().ty=x.value;D77().sel=null;render()}
 else if(x.id=='whash'){V.whsh77=WHP()}},true);
let T77=null;document.addEventListener('input',e=>{const x=e.target;if(!x)return;
 if(x.id=='d77q'||x.id=='q77'){clearTimeout(T77);const v=x.value;T77=setTimeout(()=>{if(x.id=='d77q')D77().q=v;else V.q77=v;const y=scrollY;render();const n=document.getElementById(x.id);if(n){n.focus();try{n.setSelectionRange(v.length,v.length)}catch(e){}}scrollTo(0,y)},350)}},true);
