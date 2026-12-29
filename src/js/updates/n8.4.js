// ================= 0.8.4 (Abdullah 2026-12-20 03:43 «نفذ» — items 1, 3–10 of «تحديثات مطلوبة للنسخة 0.8.4») =================
// (1) custody notification uses cRem(M) (opening + received − spent), like the screen
// (3) nail caps and Decorative nail = a tracked balance only: never in pull / prep / print shortages; executed is deducted from the warehouse; caps added in bags of 4
// (4) review edits: each edit can be saved on the pharmacy (kept and coloured on screen) or kept for this report only
// (5) management report snapshot on every export + «🔍 الفروق بعد آخر تقرير»
// (6) warehouse file mode:'adjust' (signed quantities with a reason) with a preview
// (7) «🔄 اتركبت جندولة تانية» on an executed End gandola row: row + warehouse in one step
// (8) rows whose return to the warehouse was recorded get «↩ رجع المخزن» (r.rt84)
// (9) lock: each received-not-installed row asks «طُلب ولم يُنفذ / رجوع للمخزن / سيبه»
// (10) a file shared to the app or opened with it (WhatsApp, Files) goes to the normal import with its preview (plugin ShareIn)

// ---------- (1) custody notification ----------
const _ntfNow84=ntfNow;ntfNow=function(){const o=_ntfNow84.apply(this,arguments).filter(x=>x.k!='cust');try{const c=NTF();if(c.on.cust){const M=cMo(),lim=cAl();if(M&&lim){const rem=cRem(M);if(rem<lim)o.push({k:'cust',t:'العهدة: المتبقي '+Math.round(rem)+' ريال أقل من '+lim})}}}catch(e){}return o};

// ---------- (3) caps and Decorative nail: balance only ----------
const NL84='Decorative nail',isNl84=r=>!!r&&r.it==NL84;
const _prepRows84=prepRows;prepRows=function(){return _prepRows84.apply(this,arguments).filter(x=>!(x.t&&x.t.id=='ab'&&isNl84(x.r)))};
const _nqLines84=nqLines;nqLines=function(){return _nqLines84.apply(this,arguments).filter(x=>!(x.t&&x.t.id=='ab'&&isNl84(x.r)))};
cap83=()=>null;
nl83Go=function(pid){const p=ph83(pid);if(!p||!uEditP(p))return;const o=nl83(p);if(!o)return;try{snap('قبل ظبط مسمار الديكور · '+p.no)}catch(e){}
 let r=o.N[o.N.length-1];const others=wq(o.has-(r?qn(r):0));if(!r){r={it:NL84,q:0,stt:'تصنيع وتركيب',_i:rid()};(p.rows.ab=p.rows.ab||[]).push(r)}
 r.q=Math.max(+r.x||0,wq(o.need-others));p.modAt=nowIso();sv();snd('ok');render();toastT('📌 مسمار الديكور = '+r.q+' · بيتخصم من المخزن لما يتعلّم منفذ')};
function nl84Due(p){return wq((p.rows&&p.rows.ab||[]).filter(r=>isNl84(r)&&!r.cx&&stD(r.stt)!='تركيب فقط').reduce((a,r)=>a+Math.max(0,Math.min(qn(r),+r.x||0)-(+r.wf||0)),0))}
function nl84Item(p){const t=T.find(x=>x.id=='ab');try{return (whParts(t,{it:NL84,q:1,stt:'تصنيع وتركيب'},p.sh)||[])[0]||null}catch(e){return null}}
function nl84Auto(p){if(!p||!p.rows||isMnt(p))return;const due=nl84Due(p);if(p.m84n==null){p.m84n=1;p.nlx84=due;return}const d=wq(due-(+p.nlx84||0));if(!d)return;const y=nl84Item(p);if(!y)return;
 if(d>0){const k=Math.min(d,Math.max(0,Math.floor(whQty(y))));if(k>0){whAdd(Object.assign({},y),-k,'out','ph:'+p.no,'مسمار ديكور مع لوحات الحيطة (متنفذ)');p.nlx84=wq((+p.nlx84||0)+k)}}
 else{whAdd(Object.assign({},y),-d,'in','ph:'+p.no,'تصحيح مسمار ديكور (المتنفذ قل)');p.nlx84=due}}
const _capAuto84=capAuto;capAuto=function(){const r=_capAuto84.apply(this,arguments);try{if(!uStoreRO()){const p=V&&V.p?DB.ph.find(x=>x.id==V.p):null;if(p&&uEditP(p))nl84Auto(p);DB.ph.forEach(q=>{if(q!==p&&q.m84n&&nl84Due(q)>(+q.nlx84||0))nl84Auto(q)})}}catch(e){console.warn('nl84',e)}return r};
const bag84=n=>{n=Math.round(+n||0);const b=Math.floor(n/4),k=n%4;return b+' كيس'+(k?' + '+k:'')};

// ---------- (4) review edits: save on the pharmacy or for this report only ----------
const rk84=()=>[V.v,V.sm||'',V.nk||'',V.am||''].join('|');
const one84=()=>{const p=curP();if(!p)return null;if(V.v=='nq'&&V.ns=='mo')return null;if(V.v=='all'&&V.am!='ph')return null;return p};
const ct84=c=>{const x=c.cloneNode(true);x.querySelectorAll('button,.x83').forEach(b=>b.remove());return x.textContent.replace(/\s+/g,' ').trim()};
const rt84=tr=>[...tr.cells].map(ct84).join('¦');
function k84Tag(){const rp=$('#rp');if(!rp)return;rp.querySelectorAll('table').forEach((tb,ti)=>[...tb.rows].forEach(tr=>{if(!tr.dataset.k84){tr.dataset.k84=rt84(tr);tr.dataset.t84=ti}}))}
let DL84=[];
function ro84Apply(){const rp=$('#rp'),p=one84();if(!rp||!p||!p.ro84)return;const o=p.ro84[rk84()];if(!o)return;k84Tag();let n=0;const T=[...rp.querySelectorAll('table')],chg=new Set();
 T.forEach((tb,ti)=>[...tb.rows].forEach(tr=>{const k=tr.dataset.k84;if((o.d||[]).includes(k)){tr.remove();n++;chg.add(tb);return}
  [...tr.cells].forEach((c,ci)=>{const v=o.c&&o.c[k+'|'+ci];if(v==null)return;const b=c.querySelector('b')||c;b.textContent=v;c.classList.add('ov84');n++;chg.add(tb)})}));
 (o.a||[]).forEach(a=>{const tb=T[a.ti];if(!tb)return;const tr=document.createElement('tr');tr.className='ov84 add84';tr.innerHTML=a.cells.map(x=>`<td>${esc(x)}</td>`).join('');const tot=[...tb.rows].reverse().find(r=>r.classList.contains('tot'));(tot?tot.parentNode:tb.tBodies[0]||tb).insertBefore(tr,tot||null);tr.dataset.k84=rt84(tr);n++;chg.add(tb)});
 (o.h||[]).forEach(h=>{const H=[...rp.querySelectorAll('h3,h4')].find(x=>ct84(x)==h);if(!H)return;const lv=+H.tagName[1];let s=H.nextElementSibling;H.remove();while(s&&!(/^H[1-4]$/.test(s.tagName)&&+s.tagName[1]<=lv)){const x=s;s=s.nextElementSibling;x.remove()}n++});
 chg.forEach(tot83);if(n&&!document.querySelector('.ro84b'))rp.insertAdjacentHTML('beforebegin',`<div class="ro84b np"><small>✏️ فيه ${n} تعديل محفوظ على التقرير ده في الصيدلية (ملوّن على الشاشة بس، ومش بيظهر لون في الملف).</small><button data-ro84x="1">↺ رجّع التقرير الأصلي</button></div>`)}
const _ed83_84=ed83;ed83=function(on){const rp=$('#rp');if(!rp)return;
 if(on){k84Tag();DL84=[];rp.querySelectorAll('td,th').forEach(c=>{if(c.dataset.o84==null)c.dataset.o84=ct84(c)});_ed83_84(true);
  rp.querySelectorAll('table').forEach((tb,ti)=>{if(!tb.nextElementSibling||!tb.nextElementSibling.classList||!tb.nextElementSibling.classList.contains('add84b'))(tb.closest('.sc')||tb).insertAdjacentHTML('afterend',`<button class="add84b np" data-add84="${ti}">➕ سطر</button>`)});return}
 const ev=window.event,btn=ev&&ev.target&&ev.target.closest&&ev.target.closest('#edt');const E=ed84List();if(E.length&&one84()&&!ed84Ok&&btn){ed84Open(E);return}ed84Ok=0;rp.querySelectorAll('.add84b').forEach(x=>x.remove());_ed83_84(false)};
let ed84Ok=0;
function ed84List(){const rp=$('#rp');if(!rp)return[];const E=[];rp.querySelectorAll('tr').forEach(tr=>{if(tr.classList.contains('add84')&&!tr.dataset.s84){const cells=[...tr.cells].map(ct84);if(cells.some(Boolean))E.push({k:'a',tr,ti:+tr.dataset.t84||0,cells,lab:'➕ سطر جديد: '+cells.filter(Boolean).join(' · ')});return}
  [...tr.cells].forEach((c,ci)=>{if(c.dataset.o84==null)return;const v=ct84(c);if(v!==c.dataset.o84)E.push({k:'c',c,key:tr.dataset.k84+'|'+ci,v,lab:'✏️ '+(c.dataset.o84||'—')+' ← '+(v||'—')})})});
 DL84.forEach(x=>E.push(x));return E}
function ed84Open(E){window.ED84=E;sh83(`<b>💾 التعديلات دي تتحفظ فين؟</b><small>علّم اللي يتحفظ في الصيدلية: بيفضل في التقرير ده كل مرة، وبيتلوّن على الشاشة. اللي مش متعلّم بيطلع في الملف المبعوت بس، وبعد كده التقرير يرجع زي ما كان.</small><button data-all83="ed84i">☑ علّم الكل</button><div class="cnpl">${E.map((e,j)=>chk83('ed84i',j,false,e.k=='d'||e.k=='h'?'🗑':e.k=='a'?'➕':'✏️',esc(e.lab),'')).join('')}</div><div class="cshr"><button class="pr" data-ed84go="1">✓ اعتماد</button><button data-csx83="1">رجوع للتعديل</button></div>`)}
function ed84Go(){const E=window.ED84||[],S=new Set([...document.querySelectorAll('.sh83 [data-ed84i]:checked')].map(c=>+c.dataset.ed84i)),p=one84();cShClose();
 if(p&&S.size){const k=rk84(),o=(p.ro84=p.ro84||{})[k]=p.ro84[k]||{c:{},d:[],a:[],h:[]};E.forEach((e,j)=>{if(!S.has(j))return;
   if(e.k=='c'){o.c[e.key]=e.v;e.c.classList.add('ov84')}else if(e.k=='d'){if(!o.d.includes(e.key))o.d.push(e.key)}else if(e.k=='h'){if(!o.h.includes(e.txt))o.h.push(e.txt)}else if(e.k=='a'){o.a.push({ti:e.ti,cells:e.cells});e.tr.classList.add('ov84');e.tr.dataset.s84=1}});
  o.at=nowIso();sv();toastT('💾 اتحفظ '+S.size+' تعديل في صيدلية '+p.no)}
 ed84Ok=1;ed83(false)}
const _pdfClone84=pdfClone;pdfClone=function(){const c=_pdfClone84.apply(this,arguments);try{c.querySelectorAll('.ov84').forEach(x=>x.classList.remove('ov84'));c.querySelectorAll('.add84b,.ro84b,.x83').forEach(x=>x.remove())}catch(e){}return c};

// ---------- (5) management report snapshot ----------
function mr84Rows(){const rp=$('#rp');if(!rp)return[];const o=[];rp.querySelectorAll('table').forEach(tb=>{if(tb.closest('.np'))return;[...tb.rows].forEach(tr=>{if([...tr.cells].every(c=>c.tagName=='TH'))return;const c=[...tr.cells].map(ct84);if(c.some(Boolean))o.push(c)})});return o}
function mr84Snap(){const p=one84();if(!p||V.sm!='mgmt')return;p.mr84={at:nowIso(),rows:mr84Rows()};sv()}
function mr84Diff(p){const kv=c=>{const N=c.filter(x=>/^-?[\d.,]+$/.test(x.replace(/\s|قطعة|م²|م/g,''))),K=c.filter(x=>!N.includes(x));return [K.join(' · '),N.join(' / ')]};
 const A=new Map(),B=new Map();(p.mr84.rows||[]).forEach(c=>{const[k,v]=kv(c);A.set(k,v)});mr84Rows().forEach(c=>{const[k,v]=kv(c);B.set(k,v)});const L=[];
 B.forEach((v,k)=>{if(!A.has(k))L.push('➕ '+k+(v?' · '+v:''));else if(A.get(k)!==v)L.push('✏️ '+k+': كان '+(A.get(k)||'—')+' · بقى '+(v||'—'))});A.forEach((v,k)=>{if(!B.has(k))L.push('➖ '+k+(v?' · '+v:''))});return L}
function mr84Open(){const p=one84();if(!p||!p.mr84)return;const L=mr84Diff(p);sh83(`<b>🔍 الفروق بعد آخر تقرير اتبعت</b><small>آخر تصدير لتقرير الإدارة: ${fd(p.mr84.at)}. ده الفرق بينه وبين التقرير دلوقتي.</small>${L.length?`<div class="cnpl im83">${L.map(l=>`<small class="${l[0]=='➖'?'im83d':l[0]=='➕'?'im83a':'im83e'}">${esc(l)}</small>`).join('')}</div>`:'<div class="okall">✓ مفيش فرق</div>'}<div class="cshr"><button data-csx83="1">قفل</button></div>`)}

// ---------- (6) warehouse adjust file ----------
let ADJ84=null;
function adj84Open(q,fn){const L=(q.items||[]).map(z=>{const s=+z.qty||0;const n=whImpNorm(Object.assign({},z,{qty:Math.abs(s)}));const cur=WU().find(y=>whKey(y)==whKey(n));return {n,s:wq(s),cur:cur?wq(cur.qty):null,why:z.why||z.note||q.note||'تصحيح',ph:String(z.ph||q.ph||''),mo:z.mo||q.mo||''}}).filter(x=>x.n.ty&&x.s);
 if(!L.length)return alert('الملف مفيهوش أصناف صالحة');ADJ84={L,fn:fn||'ملف'};
 sh83(`<b>⚖️ تعديل رصيد المخزن · ${esc(fn||'ملف')}</b><small>زيادة (+) أو خصم (−) بسبب. الرصيد ما بينزلش تحت الصفر. البرنامج بياخد نقطة استرجاع الأول.</small><div class="sc"><table><tr><th>الصنف</th><th>دلوقتي</th><th>التعديل</th><th>بعده</th><th>السبب</th></tr>${L.map(x=>`<tr${x.cur==null&&x.s<0?' class="wimpbad"':''}><td>${esc([x.n.ty,x.n.nm,x.n.sec,x.n.size,x.n.sh>=0?SH[x.n.sh]:''].filter(Boolean).join(' · '))}</td><td>${x.cur==null?'⚠ مش موجود':x.cur}</td><td><b class="${x.s<0?'c-exp':'c-rem'}">${x.s>0?'+':''}${x.s}</b></td><td>${Math.max(0,wq((x.cur||0)+x.s))}</td><td>${x.ph?`<b>صيدلية ${esc(x.ph)}</b><br>`:''}${esc(x.why)}</td></tr>`).join('')}</table></div><div class="cshr"><button class="pr" data-adj84go="1">✓ طبّق</button><button data-csx83="1">إلغاء</button></div>`)}
function adj84Go(){const o=ADJ84;ADJ84=null;cShClose();if(!o)return;try{snap('قبل تعديل رصيد المخزن · '+o.fn)}catch(e){}let n=0;o.L.forEach(x=>{if(x.s<0&&x.cur==null)return;whAdd(Object.assign({},x.n),x.s,x.s<0?'out':'in','adj84','⚖️ '+x.why+' · '+o.fn);if(x.ph)adjPh104(x);n++});sv();snd('ok');render();toastT('⚖️ اتعدّل '+n+' صنف')}
const _whImpOpen84=whImpOpen;whImpOpen=function(q,fn){if(q&&q.kind=='966-warehouse'&&q.mode=='adjust')return adj84Open(q,fn);return _whImpOpen84.apply(this,arguments)};

// ---------- (7) another gondola was installed ----------
function sw84Open(pid,i){const p=ph83(pid),r=p&&(p.rows.eg||[])[+i];if(!r||!uEditP(p))return;const x=Math.min(qn(r),+r.x||0);if(!(x>0))return toastT('الجندولة دي مش متعلّمة منفذة');
 sh83(`<b>🔄 اتركبت جندولة تانية بدل</b><small>${esc(r.nm||'')} · منفذ ${x}</small><label class="fld">الجندولة اللي اتركبت<select id="sw84n">${EG.filter(n=>n!=r.nm).map(n=>`<option>${esc(n)}</option>`).join('')}</select></label><label class="fld">العدد<input id="sw84q" type="number" inputmode="numeric" min="1" max="${x}" value="1"></label>
 <label class="cnpi"><input type="checkbox" id="sw84a" checked><b>📦</b><span>الجديدة اتسحبت من المخزن<small>تتخصم من المخزن (هيدر وسايد)</small></span></label><label class="cnpi"><input type="checkbox" id="sw84b" checked><b>↩</b><span>القديمة رجعت المخزن<small>${esc(r.nm||'')} ترجع المخزن</small></span></label>
 <div class="cshr"><button class="pr" data-sw84go="${p.id}:${i}">✓ طبّق</button><button data-csx83="1">إلغاء</button></div>`)}
function sw84Go(v){const[pid,i]=v.split(':'),p=ph83(pid),R=p&&p.rows.eg,r=R&&R[+i];if(!r)return;const t=T.find(x=>x.id=='eg'),nm=$('#sw84n').value,x=Math.min(qn(r),+r.x||0),n=Math.max(1,Math.min(x,Math.round(+$('#sw84q').value||1))),take=$('#sw84a').checked,back=$('#sw84b').checked,sh=rsh(r,p.sh);cShClose();
 try{snap('قبل تبديل جندولة · '+p.no)}catch(e){}const B=Object.assign({},r,{nm,q:n,r:n,x:n,_i:rid(),sw84:r.nm});['wf','wxh','wxs','wxa','xxh','xxs','xxa','wfpR','wfpL','rcv','sw','swf','cx','cxn','rt84'].forEach(k=>delete B[k]);
 ['pR','pL'].forEach(k=>{if(r[k]!=null&&r[k]!==''){B[k]=n;r[k]=Math.max(0,(+r[k]||0)-n)}});['rpR','rpL','xpR','xpL'].forEach(k=>{if(r[k]!=null){B[k]=Math.min(n,+r[k]||0);r[k]=Math.max(0,(+r[k]||0)-B[k])}});
 const parts=row=>{try{return (whParts(t,Object.assign({},row,{q:n}),p.sh)||[]).filter(y=>!y.pk)}catch(e){return[]}};
 if(back)parts(r).forEach(y=>{const c=wq(n*(+y.f||0));if(c>0)whAdd(Object.assign({},y,{sh}),c,'in','ret','🔄 رجوع جندولة اتبدلت · صيدلية '+p.no)});
 if(take)parts(B).forEach(y=>{const c=wq(n*(+y.f||0));if(c>0)whAdd(Object.assign({},y,{sh}),-c,'out','ph:'+p.no,'🔄 جندولة اتركبت بدل '+(r.nm||'')+' · صيدلية '+p.no)});
 r.q=wq(qn(r)-n);r.r=Math.max(0,wq((+r.r||0)-n));r.x=wq(x-n);if(r.wf!=null)r.wf=Math.min(+r.wf||0,r.r);
 if(r.q<=0)R.splice(+i,1,B);else R.splice(+i+1,0,B);p.modAt=nowIso();sv();snd('ok');render();toastT('🔄 '+n+' × '+nm.split(' · ')[1]+' بدل '+(r.nm||'').split(' · ')[1])}

// ---------- (8) returned rows ----------
const _whApply84=whApply;whApply=function(){const p=curP(),L=[];try{if(p)TY(p).forEach(t=>(p.rows[t.id]||[]).forEach(r=>{if((r.cx||isSp82(r))&&!r.rt84&&Math.min(qn(r),+r.r||0)-(+r.x||0)>0)L.push(r)}))}catch(e){}const out=_whApply84.apply(this,arguments);if(L.length){const at=nowIso();L.forEach(r=>r.rt84=at);sv()}return out};

// ---------- (9) lock: ask per row ----------
lk83Open=function(pid){const p=ph83(pid);if(!p||!uEditP(p))return;const S=sp82List(p),C=lk83Cx(p),ns=lk83Short(p);
 sh83(`<b>🔒 قفل صيدلية ${esc(p.no)}</b><small>راجع وعلّم، وبعدين «طبّق». البرنامج بياخد نقطة استرجاع الأول.</small><div class="alr"><small>⚠ اقفل بعد ما التركيب يخلص.</small></div>
 ${S.length?`<b>🧰 احتياطي ما اتركّبش (${S.length})</b><small>علّم اللي يتشال من الطلب ويرجع المخزن. علامة الاحتياطي ممكن تبقى غلط، فراجعها.</small><button data-all83="lk83s">☑ علّم الكل</button><div class="cnpl">${S.map((o,j)=>{const[a,b]=spRow83(o,p).split('|');return chk83('lk83s',j,false,wq(o.q-o.x),a,b)}).join('')}</div>`:''}
 ${C.length?`<b>⏹ مستلم وما اتركّبش (${C.length}): كل سطر طُلب ولم يُنفذ ولا رجوع؟</b><small>«طُلب ولم يُنفذ» = بطلب العميل وبيتحسب في التقرير. «رجوع للمخزن» = زيادة، المطلوب بينزل للمتنفذ والقطع ترجع المخزن.</small><div class="cnpl">${C.map((o,j)=>`<div class="lk84r"><span><b>${o.n}</b> ${esc(o.t.n)}<small>${esc(tz83(o.t,o.r,p.sh))} · متنفذ ${o.x} من ${o.q}${o.hand?' · ⚠ جندولة متنفذ جزء منها أو ليها جيوب: الأفضل تعدّلها بإيدك':''}</small></span><select data-lk84c="${j}"><option value="cx"${o.hand?'':' selected'}>⏹ طُلب ولم يُنفذ</option><option value="ret">↩ رجوع للمخزن</option><option value=""${o.hand?' selected':''}>سيبه</option></select></div>`).join('')}</div>`:''}
 ${!S.length&&!C.length?'<div class="okall">✓ مفيش احتياطي ولا حاجة مستلمة وما اتركّبتش</div>':''}
 <small>📦 ${ns>0?`ناقص لسه ما اتستلمش: <b>${ns}</b> قطعة، هيفضلوا في الطلب ويظهروا في «اطلبه من الطباعة».`:'مفيش ناقص من الطباعة.'}</small>
 <div class="cshr"><button class="pr" data-lk83go="${p.id}">🔒 طبّق واقفل</button><button data-csx83="1">إلغاء</button></div>`)};
function lk84Ret(p,o){const r=o.r;r.q=wq(qn(r)-o.n);r.nt=((r.nt||'')+' · رجوع للمخزن '+o.n).replace(/^ · /,'');return 1}
lk83Go=function(pid){const p=ph83(pid);if(!p)return;const S=sp82List(p),C=lk83Cx(p);
 const s=[...document.querySelectorAll('.sh83 [data-lk83s]:checked')].map(c=>S[+c.dataset.lk83s]).filter(Boolean),c=[...document.querySelectorAll('.sh83 [data-lk84c]')].map(x=>({o:C[+x.dataset.lk84c],v:x.value})).filter(x=>x.o&&x.v);
 try{snap('قبل قفل الصيدلية · '+p.no)}catch(e){}let n=0,m=0;c.slice().sort((a,b)=>b.o.i-a.o.i).forEach(x=>{if(x.v=='cx')n+=lk83Mark(p,x.o);else m+=lk84Ret(p,x.o)});const ret=s.length?sp83Apply(p,s):0;
 p.lk83=nowIso();p.modAt=nowIso();sv();cShClose();snd('ok');toastT('🔒 اتقفلت'+(n?' · '+n+' «لم يُنفذ»':'')+(m?' · '+m+' رجوع للمخزن':'')+(s.length?' · '+s.length+' احتياطي اتشال':'')+(ret?' ورجع '+wq(ret)+' للمخزن':''));
 goV({v:'pr83',p:p.id,op:{},dr:{},q:V.q,from:V.v})};

// ---------- (10) files shared to the app ----------
let SI84=[];
function si84Feed(o){if(!o||!o.text)return;SI84.push(o);si84Next()}
function si84Next(){if(!SI84.length)return;if(typeof DB=='undefined'||!DB||!document.querySelector('#app main')||document.getElementById('lkm')||document.querySelector('.lklogo')||document.querySelector('.sh83')){clearTimeout(si84Next.t);si84Next.t=setTimeout(si84Next,800);return}
 const o=SI84.shift();let i=document.getElementById('imp');if(!i){i=document.createElement('input');i.type='file';i.id='imp';i.accept='.json,application/json';i.hidden=true;document.body.appendChild(i)}
 try{const dt=new DataTransfer();dt.items.add(new File([o.text],String(o.name||'shared-file.json'),{type:'application/json'}));i.files=dt.files;i.dispatchEvent(new Event('change',{bubbles:true}));toastT('📥 فتحت الملف: '+(o.name||''))}catch(e){console.warn('si84',e);alert('ما قدرتش أفتح الملف: '+e.message)}
 if(SI84.length)setTimeout(si84Next,1500)}
function si84Init(){if(si84Init.on)return;const P=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.ShareIn;if(!P)return;si84Init.on=1;try{P.addListener('file',si84Feed)}catch(e){console.warn('si84',e)}}
setTimeout(si84Init,600);

// ---------- clicks ----------
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.whcap){e.stopPropagation();e.preventDefault();const v=prompt('عدد أكياس '+CPNM+' اللي هتتضاف للمخزن (الكيس = 4 قطع)');const k=Math.round(+String(v||'').replace(/[^\d.]/g,''));if(!(k>0))return;whAdd(CAPO,k*4,'in','manual','إضافة '+CPNM+' · '+k+' كيس');sv();snd('ok');toastT('✓ اتضاف '+k+' كيس = '+k*4+' '+CPNM);render();return}
 const rp=$('#rp');if(rp&&V.sm=='mgmt'&&(['spdf','xls','shr','wa','cp','pt'].includes(b.id)))setTimeout(mr84Snap,0);
},true);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.x83r){const tr=b.closest('tr');if(tr&&tr.dataset.k84&&!tr.classList.contains('add84'))DL84.push({k:'d',key:tr.dataset.k84,lab:'🗑 '+tr.dataset.k84.split('¦').filter(Boolean).slice(0,3).join(' · ')});return}
 if(d.x83h){const h=b.closest('h3,h4');if(h){const t=ct84(h);DL84.push({k:'h',txt:t,lab:'🗑 الجزء: '+t})}return}
 if(d.add84!=null){e.preventDefault();const tb=$('#rp').querySelectorAll('table')[+d.add84];if(!tb)return;const rows=[...tb.rows].filter(r=>![...r.cells].every(c=>c.tagName=='TH'));const ref=rows.filter(r=>!r.classList.contains('tot')).pop()||rows[0];const cols=ref?[...ref.cells].reduce((a,c)=>a+(c.colSpan||1),0):(tb.rows[0]?tb.rows[0].cells.length:2);
  const tr=document.createElement('tr');tr.className='add84';tr.dataset.t84=d.add84;tr.innerHTML=Array.from({length:cols},()=>'<td contenteditable="true"></td>').join('');const tot=[...tb.rows].reverse().find(r=>r.classList.contains('tot'));(tot?tot.parentNode:tb.tBodies[0]||tb).insertBefore(tr,tot||null);tr.cells[0].insertAdjacentHTML('beforeend','<button class="x83 x83r np" data-x83r="1">✕</button>');tr.cells[0].focus();EDTD=true;return}
 if(d.ed84go){ed84Go();return}if(d.ro84x){const p=one84();if(p&&p.ro84&&confirm('ترجع التقرير الأصلي وتمسح التعديلات المحفوظة عليه؟')){delete p.ro84[rk84()];sv();render()}return}
 if(d.mr84){mr84Open();return}if(d.adj84go){adj84Go();return}if(d.sw84){const p=curP();if(p)sw84Open(p.id,d.sw84);return}if(d.sw84go){sw84Go(d.sw84go);return}});

// ---------- render hooks ----------
let NLI84=0;const _render84=render;render=function(){const r=_render84.apply(this,arguments);try{si84Init();if(!NLI84&&DB&&DB.ph){NLI84=1;DB.ph.forEach(q=>{if(q.m84n==null&&q.rows&&!isMnt(q)){q.m84n=1;q.nlx84=nl84Due(q)}})}const m=document.querySelector('#app main'),p=curP();
 if($('#rp')){k84Tag();ro84Apply()}
 if(V.sm=='mgmt'&&p&&p.mr84&&$('#rp')&&!document.querySelector('[data-mr84]')){const ck=document.querySelector('.ck83');const h=`<div class="tt np"><button data-mr84="1">🔍 الفروق بعد آخر تقرير (${fd(p.mr84.at)})</button></div>`;if(ck)ck.insertAdjacentHTML('afterend',h);else $('#rp').insertAdjacentHTML('beforebegin',h)}
 if(V.v=='ph'&&p&&m){const ro=uStoreRO()||!uEditP(p);document.querySelectorAll('.rw .bt button[data-ed]').forEach(b=>{const[tid,i]=b.dataset.ed.split(':'),rw=(p.rows[tid]||[])[+i];if(!rw)return;const sp=b.closest('.rw').querySelector('span');
   if(rw.rt84&&sp&&!sp.querySelector('.rt84'))sp.insertAdjacentHTML('beforeend',`<small class="rshc rt84">↩ رجع المخزن ${fd(rw.rt84)}</small>`);
   if(rw.sw84&&sp&&!sp.querySelector('.sw84t'))sp.insertAdjacentHTML('beforeend',`<small class="rshc sw84t">🔄 اتركبت بدل ${esc(rw.sw84)}</small>`);
   if(!ro&&tid=='eg'&&Math.min(qn(rw),+rw.x||0)>0&&!b.parentElement.querySelector('[data-sw84]'))b.insertAdjacentHTML('beforebegin',`<button data-sw84="${i}" title="اتركبت جندولة تانية">🔄 جندولة تانية</button>`)})}
 if(V.v=='wh'){const x=WU().find(y=>y.ty==CPNM);if(x){const bt=document.querySelector(`[data-whed="${x.id}"]`),c=bt&&bt.closest('.whc,.card,div');if(c&&!c.querySelector('.bag84'))bt.insertAdjacentHTML('beforebegin',`<small class="bag84">= ${bag84(x.qty)}</small>`)}}
 }catch(e){console.warn('n8.4',e)}return r};
