// ================= 0.7.8 =================
// (1)  edit opens a sheet over the page with «حفظ التعديل» (the page stays where it is)
// (2)  speed: one warehouse calculation per drawing of the page
// (3)  «تبديل؟» is not asked when only the count changed (empty field = its default)
// (4,10,12) «فائض في العربية»: lowering the count of a received row or deleting it keeps its pieces with you,
//      a new or raised row takes from it first, and it goes back to the warehouse once with «يرجع للمخزن»
// (5,8) «إزالة وتركيب» on Wall Header, Old Turkish Floor Header, gondola sides and the health-room glass door, one row or all at once
// (6,7) acrylic boards: any board can take another size; «وصفتي» = Wasfaty board 48×80 or 20×60
// (9,10) «حطهم في العربية»: every pull from the warehouse waits for a ✓ when it is in the car, with its shelf type and size
// (11) editing keeps the «جهزت» marks
// (13) receiving: gondola header or side on its own; (14) receiving rolls
// (15) prepared more than needed: «احتياطي معايا» or «رجعت الرف»; (16) banner when marks are not registered
// (17) «يظبط الرصيد» stock-take keeps material and Roland apart
// (18) print receiving checklist for the month; (19) «بكره» screen; (20) «فرق الرف»

const RI78='ri',RIY='نعم',MW78=['wh','fh','eg','so'],HRD78='باب غرفة الصحة';
const RS78=s=>String(s==null?'':s);
RCS.car='من فائض العربية';
try{KEEP25.push('pj','pjr','pjv')}catch(e){}
try{RCX.push(RI78)}catch(e){}

// ---------- (6,7) acrylic boards: size per row
const ABX0={'Wasfaty board':['20×60']},ABPLUS='➕ مقاس تاني…';
const abDef78=it=>ABV(it)[0];
function abz78Opts(it){if(!it||it=='Decorative nail')return ['—'];const c=(DB.cfg.abx78||{})[it]||[];return [...new Set([abDef78(it)].concat(ABX0[it]||[],c))].concat([ABPLUS])}
const abSz78=r=>r&&r.abz&&r.abz!=ABPLUS&&r.abz!='—'?r.abz:abDef78(r&&r.it);
const abNm78=r=>{const n=abNm(r);return r&&r.it=='Wasfaty board'?n+' · وصفتي':n};
(function(){const t=T.find(x=>x.id=='ab');if(!t)return;const j=t.f.findIndex(f=>f.k=='it');t.f.splice(j+1,0,Object.assign(sel('abz','المقاس',d=>abz78Opts(d&&d.it)),{hide:d=>!d||d.it=='Decorative nail'}));
 t.z=r=>`${abNm78(r)} · ${abSz78(r)} · ${ABV(r.it)[1]} · ${stD(r.stt)}`})();
const _whParts78=whParts;whParts=function(t,r,s){const L=_whParts78.apply(this,arguments);try{if(t&&t.id=='ab'&&r&&abSz78(r)!=abDef78(r.it))L.forEach(y=>{y.size=abSz78(r)})}catch(e){}return L};
const _nqLines78=nqLines;nqLines=function(p,k){const L=_nqLines78.apply(this,arguments);try{L.forEach(x=>{if(x.t&&x.t.id=='ab')x.sz=abSz78(x.r)})}catch(e){}return L};

// ---------- (5,8) «إزالة وتركيب»
function ri78Ok(t,d,p){if(!p||isMnt(p)||p._wh||p._rc)return false;if(!MW78.includes(t.id))return false;if(t.id=='fh')return rsh(d||{},p.sh)===2;if(t.id=='so')return !!d&&d.nm==HRD78;return true}
const riLab78=t=>t.id=='eg'?'السايد: إزالة وتركيب للأكريليك الموجود؟':t.id=='so'?'الباب الزجاج: إزالة وتركيب؟':'إزالة وتركيب للأكريليك الموجود؟';
T.forEach(t=>{if(!MW78.includes(t.id)||!t.f)return;t.f.push(Object.assign(sel(RI78,riLab78(t),()=>['لا',RIY]),{hide:d=>!ri78Ok(t,d,curP())}));
 const z0=t.z;t.z=function(r,s){const z=z0.apply(this,arguments);return r&&r[RI78]==RIY?z+(t.id=='eg'?' · إزالة وتركيب للسايد':' · إزالة وتركيب'):z}});
function ri78All(tid,on){const p=curP(),t=T.find(x=>x.id==tid);if(!p||!t||!uEditP(p))return;let n=0;(p.rows[tid]||[]).forEach(r=>{if(!ri78Ok(t,r,p))return;if(on){if(r[RI78]!=RIY){r[RI78]=RIY;n++}}else if(r[RI78]==RIY){delete r[RI78];n++}});
 if(!n)return toastT('مفيش بنود تتغير');p.modAt=nowIso();sv();render();toastT(on?`🔧 ${n} بند بقى «إزالة وتركيب»`:`↺ اتشالت «إزالة وتركيب» من ${n} بند`)}
// management report: «إزالة وتركيب» lines apart
const _sizeRows78=sizeRows;sizeRows=function(P){const A=[],B=[],C=[];let any=false;(P||[]).forEach(p=>{const ra={},rb={};Object.keys(p.rows||{}).forEach(k=>{const L=p.rows[k];if(k=='ab'&&Array.isArray(L)){ra[k]=L.filter(r=>!isRI(r)&&abSz78(r)==abDef78(r.it));L.filter(r=>isRI(r)||abSz78(r)!=abDef78(r.it)).forEach(r=>{C.push({n:abNm(r)+(isRI(r)?' · إزالة وتركيب':''),sz:abSz78(r),mat:ABV(r.it)[1],q:r.q!=null?+r.q:1,a:0,lm:0,ty:'Acrylic boards',st:stD(r.stt)||'—'});any=true});return}if(!Array.isArray(L)||k=='eg'){ra[k]=L;return}ra[k]=L.filter(r=>!isRI(r));const b=L.filter(isRI);if(b.length){rb[k]=b;any=true}});A.push(Object.assign({},p,{rows:ra}));B.push(Object.assign({},p,{rows:rb}))});
 if(!any)return _sizeRows78.apply(this,arguments);const o=_sizeRows78(A).concat(_sizeRows78(B).map(x=>Object.assign({},x,{n:x.n+' · إزالة وتركيب'})));C.forEach(c=>{const e=o.find(x=>x.n==c.n&&x.sz==c.sz&&x.mat==c.mat&&(x.st||'—')==c.st);if(e)e.q+=c.q;else o.push(c)});return o};
const _mrr78=managementReportRows;managementReportRows=function(P0){const P=(P0||[]).map(p=>(p.rows&&p.rows.eg||[]).some(r=>r[RI78]==RIY)?Object.assign({},p,{rows:Object.assign({},p.rows,{eg:p.rows.eg.map(r=>r[RI78]==RIY?Object.assign({},r,{nm:(r.nm||'')+' · إزالة وتركيب للسايد'}):r)})}):p);return _mrr78.call(this,P)};

// ---------- (4,10,12) «فائض في العربية»
const C78=p=>p.car78=p.car78||[];
const y78=y=>({sh:y.sh,ty:y.ty,nm:y.nm||'',sec:y.sec||'',mat:y.mat||'',size:y.size||''});
function car78Add(p,y,q,why,rid0){q=wq(+q||0);if(!(q>0))return;const k0=whKey0(y),L=C78(p),e=rid0?null:L.find(x=>x.k0==k0&&x.why==why&&!x.rid);if(e)e.q=wq(e.q+q);else L.push({id:rid(),k0,y:y78(y),q,why:why||'',rid:rid0||'',at:nowIso()});p.modAt=nowIso()}
const car78Q=(p,k0)=>wq((p.car78||[]).filter(x=>x.k0==k0).reduce((a,x)=>a+(+x.q||0),0));
const car78Tot=p=>wq((p&&p.car78||[]).reduce((a,x)=>a+(+x.q||0),0));
function car78Take(p,k0,n){let left=wq(n);(p.car78||[]).filter(x=>x.k0==k0).forEach(x=>{if(left<=0)return;const d=Math.min(left,+x.q||0);x.q=wq(x.q-d);left=wq(left-d)});p.car78=(p.car78||[]).filter(x=>x.q>0);return wq(n-left)}
// pieces of a row that leave it (lower count / delete): its parts × n, plus pockets
function car78FromRow(p,t,r,n,pk,why,rid0){let c=0;(whParts(t,r,p.sh)||[]).forEach(y=>{if(y.pk){const k=+(pk&&pk[y.pk])||0;if(k>0){car78Add(p,y,k,why,rid0);c+=k}return}if(!(y.f>0))return;const k=wq(n*y.f+(y.ep&&pk&&pk['wx'+y.ep]?+pk['wx'+y.ep]:0));if(k>0){car78Add(p,y,k,why,rid0);c+=k}});return wq(c)}
// a row that is short takes from the car first
function car78Cover(p,t,r){if(!p||!p.car78||!p.car78.length||!r||r.cx)return 0;const P=whParts(t,r,p.sh)||[];let got=0;const m=rcvSnap(p,[r]);
 if(t.id=='eg'){P.forEach(y=>{if(y.pk){const need=Math.max(0,egN(r,p.sh,y.pk)-(+r['rp'+y.pk]||0)),k=need?car78Take(p,whKey0(y),need):0;if(k){r['rp'+y.pk]=(+r['rp'+y.pk]||0)+k;got+=k}return}if(!y.ep||!(y.f>0))return;
   const need=Math.max(0,egRd(y.f*qn(r)-y.f*(+r.r||0)-egX(r,y.ep))),k=need?car78Take(p,whKey0(y),need):0;if(k){r['wx'+y.ep]=egRd(egX(r,y.ep)+k);got+=k}});try{egNorm(r)}catch(e){}}
 else{const M=P.filter(y=>!y.pk&&y.f>0);if(!M.length)return 0;let can=Math.max(0,qn(r)-(+r.r||0));M.forEach(y=>{can=Math.min(can,Math.floor((car78Q(p,whKey0(y))+1e-9)/y.f))});if(can>0){M.forEach(y=>car78Take(p,whKey0(y),can*y.f));r.r=(+r.r||0)+can;got=can}}
 if(got){rcvDiff(p,m,'car',TD());p.modAt=nowIso()}return got}
function car78CoverAll(p){let n=0;TY(p).forEach(t=>{if(t.auto)return;(p.rows[t.id]||[]).forEach(r=>{n+=car78Cover(p,t,r)})});return n}
// surplus («يرجع للمخزن») counts the car; after the transfer the car is empty
const _whSur78=whSurplus;whSurplus=function(p){const m=_whSur78.apply(this,arguments);try{if(typeof isHold=='function'&&isHold(p))return m;(p.car78||[]).forEach(e=>{const k=whKey(e.y);if(!m[k])m[k]=Object.assign({},e.y,{q:0,why:[]});m[k].q=wq(m[k].q+e.q);const w='فائض في العربية';if(!m[k].why.includes(w))m[k].why.push(w)})}catch(e){}return m};
const _whApply78=whApply;whApply=function(){const p=curP();const S=V.w29||{off:{}},C={};if(p)(p.car78||[]).forEach(e=>{const k=whKey(e.y);if(!(S.off||{})[k])C[k]=wq((C[k]||0)+e.q)});
 const r=_whApply78.apply(this,arguments);try{if(p&&Object.keys(C).length){p.whT=p.whT||{};Object.keys(C).forEach(k=>{if(p.whT[k]){p.whT[k].q=wq(Math.max(0,(+p.whT[k].q||0)-C[k]));if(!p.whT[k].q)delete p.whT[k]}});p.car78=(p.car78||[]).filter(e=>!C[whKey(e.y)]);sv()}}catch(e){console.warn(e)}return r};
// a new row: the car first, then the warehouse offer
const _wpo78=whPullOffer;whPullOffer=function(p,t,r){try{if(p&&t&&r&&car78Tot(p)>0){const n=car78Cover(p,t,r);if(n){sv();render();toastT('🚚 اتغطى '+n+' من فائض العربية');if(qn(r)-(+r.r||0)<=0)return}}}catch(e){console.warn(e)}return _wpo78.apply(this,arguments)};

// edit: capture the old row, make empty fields equal their defaults (no false «تبديل؟»), then move the lost pieces to the car
let ED78=null,DEL78=null;
window.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-add]');if(!b||V.v!='ph'||!V.ed||V.ed.t!=b.dataset.add)return;const p=curP(),tid=b.dataset.add,t=T.find(x=>x.id==tid);if(!p||!t)return;
 const o=(p.rows[tid]||[])[V.ed.i],d=V.dr[tid];if(!o||!d)return;ED78={pid:p.id,tid,i:V.ed.i,ref:o,o:JSON.parse(JSON.stringify(o))};
 t.f.forEach(f=>{if(!f.o)return;const ov=o[f.k];if(ov!=null&&ov!=='')return;let L=[];try{L=opts(f,d,p.sh)}catch(e){}if(L.length&&RS78(d[f.k])==RS78(L[0]))d[f.k]=''});
 setTimeout(ed78After,40)},true);
function ed78After(){const s=ED78;ED78=null;if(!s)return;const p=DB.ph.find(x=>x.id==s.pid);if(!p)return;const t=T.find(x=>x.id==s.tid),n=(p.rows[s.tid]||[])[s.i];if(!t||!n||n===s.ref||(V.ed&&V.ed.t==s.tid))return;
 let moved=0,cov=0;const o=s.o,lost=Math.max(0,(+o.r||0)-(+n.r||0)),pk={};if(t.id=='eg')SDS.forEach(([sd])=>{const k=Math.max(0,(+o['rp'+sd]||0)-(+n['rp'+sd]||0));if(k)pk[sd]=k});
 if(lost>0||Object.keys(pk).length)moved=car78FromRow(p,t,o,lost,pk,'تقليل العدد');
 if(qn(n)>(+n.r||0))cov=car78Cover(p,t,n);if(moved||cov){sv();render();toastT([moved?'🚚 '+moved+' قطعة راحت «فائض في العربية»':'',cov?'✓ اتغطى '+cov+' من فائض العربية':''].filter(Boolean).join(' · '))}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-del]');if(!b||V.v!='ph')return;const p=curP();if(!p)return;const[tid,i]=String(b.dataset.del).split(':'),r=(p.rows[tid]||[])[+i];if(!r)return;
 DEL78={pid:p.id,tid,ref:r,o:JSON.parse(JSON.stringify(r))};setTimeout(()=>{const s=DEL78;DEL78=null;if(!s)return;const p=DB.ph.find(x=>x.id==s.pid);if(!p||(p.rows[s.tid]||[]).includes(s.ref))return;const t=T.find(x=>x.id==s.tid),o=s.o;if(!t)return;
  const pk={};if(t.id=='eg')SDS.forEach(([sd])=>{const k=+o['rp'+sd]||0;if(k)pk[sd]=k});['h','s','a'].forEach(ep=>{if(+o['wx'+ep])pk['wx'+ep]=+o['wx'+ep]});
  const n=car78FromRow(p,t,o,+o.r||0,pk,'بند اتحذف',o._i||rid());if(n){sv();render();toastT('🚚 '+n+' قطعة من البند المحذوف راحت «فائض في العربية»')}},60)},true);
// undo of a delete: the row is back, so its pieces leave the car
function car78Sync(p){if(!p||!p.car78)return;const ids=new Set();rcvRows(p).forEach(([tid,r])=>{if(r._i)ids.add(r._i)});const b=p.car78.length;p.car78=p.car78.filter(e=>!(e.why=='بند اتحذف'&&e.rid&&ids.has(e.rid)));if(p.car78.length!=b){p.modAt=nowIso();svq()}}

// ---------- (9,10) «حطهم في العربية»
let LD78OFF=0;
function ph78(no){try{const c=curP();if(c&&String(c.no)==no)return c}catch(e){}const L=DB.ph.filter(p=>String(p.no)==no&&p.st!='مكتملة');return L.sort((a,b)=>String(b.mo||'').localeCompare(String(a.mo||''))||String(b.ds||'').localeCompare(String(a.ds||'')))[0]||null}
const LD=p=>p.ld78=p.ld78||[];
const _whAdd78=whAdd;whAdd=function(o,qty,typ,src,note){const x=_whAdd78.apply(this,arguments);try{if(LD78OFF||!/^ph:/.test(RS78(src))||!(+qty))return x;const p=ph78(RS78(src).slice(3));if(!p||p.st=='مكتملة')return x;const nt=RS78(note);
 if(+qty<0&&typ=='out'&&!/بعد الترحيل/.test(nt)){LD(p).push({id:rid(),at:nowIso(),k:whKey(x),y:y78(x),n:wq(-qty),ok:0,w:/من مخزن/.test(nt)?1:0})}
 else if(+qty>0&&!/فائض/.test(nt)){let left=wq(+qty);const k=whKey(x);LD(p).filter(e=>!e.ok&&e.k==k).reverse().forEach(e=>{if(left<=0)return;const d=Math.min(left,e.n);e.n=wq(e.n-d);left=wq(left-d)});p.ld78=LD(p).filter(e=>e.n>0)}}catch(e){console.warn(e)}return x};
function ld78G(p){const G=new Map();(p.ld78||[]).forEach(e=>{let g=G.get(e.k);if(!g){g={k:e.k,y:e.y,n:0,ok:0,w:0};G.set(e.k,g)}g.n=wq(g.n+e.n);if(e.ok)g.ok=wq(g.ok+e.n);if(e.w)g.w=1});return [...G.values()]}
const ld78Left=p=>wq(ld78G(p).reduce((a,g)=>a+(g.n-g.ok),0));
const SHA78=['تركي عادي','تركي جديد','تركي قديم','أوكراني','يوناني'],shN78=sh=>sh>=0?(SHA78[sh]||SH[sh]||''):'مشترك';
// Regular Turkish and Greek Floor Header are the same print (11.5×57), so no warning between them
const shEq78=(a,b,ty)=>a==b||a<0||b<0||(ty=='Floor Header'&&[0,4].includes(+a)&&[0,4].includes(+b));
function yLab78(y){return [y.ty,y.nm||y.sec||''].filter(Boolean).join(' · ')}
function ld78Rows(p,onlyLeft){const G=ld78G(p).filter(g=>!onlyLeft||g.ok<g.n);if(!G.length)return '';
 return `<div class="sc"><table class="ctab ld78t"><tr><th>✓</th><th>القطعة</th><th>المقاس</th><th>العدد</th></tr>${G.map(g=>{const done=g.ok>=g.n,dif=!shEq78(g.y.sh,p.sh,g.y.ty);return `<tr class="${done?'tk-ok':''}"><td><button class="np ld78b${done?' on':''}" data-ld78="${p.id}|${esc(g.k)}" aria-label="اتحطت في العربية">${done?'✅':'⬜'}</button></td><td><b>${esc(yLab78(g.y))}</b>${g.y.mat?' <small>'+esc(g.y.mat)+'</small>':''} <small class="sh78${dif?' w':''}">${esc(shN78(g.y.sh))}</small>${dif?`<small class="w78">⚠ نوع رف غير الصيدلية (${esc(shN78(p.sh))}): اتأكد من المقاس قبل ما تحمّل</small>`:''}</td><td><b class="sz78">${esc(g.y.size||'—')}</b></td><td><b>${g.ok&&!done?g.ok+'/':''}${g.n}</b></td></tr>`}).join('')}</table></div>`}
function ld78Card(p){if(!(p.ld78||[]).length)return '';const left=ld78Left(p),tot=wq(ld78G(p).reduce((a,g)=>a+g.n,0));const op=V.op['ld78_'+p.id]!=null?V.op['ld78_'+p.id]:left>0;
 return `<details class="wcard ld78" data-id="ld78_${p.id}"${op?' open':''}><summary><b>🚚 حطهم في العربية</b><small>${left?'فاضل تحميل <b class="c-exp">'+left+'</b> من '+tot+' قطعة':'✅ كله اتحط في العربية ('+tot+')'}</small></summary><p class="sub">كل قطعة اتسحبت من المخزن للصيدلية دي. علّم ✓ وإنت بتحطها في العربية. العلامة ما بتخصمش حاجة تاني من المخزن. اللي من غير ✓ ناقصك قبل ما تتحرك.</p>${ld78Rows(p)}${left?`<div class="tt"><button data-ld78all="${p.id}">✅ اتحطوا كلهم (${left})</button></div>`:''}</details>`}
function ld78Tog(a){const j=a.indexOf('|'),pid=a.slice(0,j),k=a.slice(j+1),p=DB.ph.find(x=>String(x.id)==pid);if(!p)return;const E=(p.ld78||[]).filter(e=>e.k==k);if(!E.length)return;const all=E.every(e=>e.ok);E.forEach(e=>e.ok=all?0:1);p.modAt=nowIso();sv();snd(all?'tick':'ok');tkRe()}
function ld78All(pid){const p=DB.ph.find(x=>String(x.id)==pid);if(!p)return;(p.ld78||[]).forEach(e=>e.ok=1);p.modAt=nowIso();sv();snd('ok');tkRe()}
// the car surplus card on the pharmacy page
function car78Card(p){const L=p.car78||[];if(!L.length)return '';const n=car78Tot(p),short=rcvRows(p).some(([tid,r])=>!r.cx&&qn(r)>(+r.r||0));
 return `<details class="wcard car78" data-id="car78_${p.id}"${V.op['car78_'+p.id]?' open':''}><summary><b>🧰 فائض معاك في العربية</b><small><b>${n}</b> قطعة · بترجع المخزن مرة واحدة مع «يرجع للمخزن»</small></summary><p class="sub">قطع اتسحبت أو اتستلمت للصيدلية وبقت زيادة (عدد قل، بند اتحذف، أو احتياطي). أي بند ناقص في الصيدلية بياخد منها الأول قبل المخزن.</p>
 <div class="sc"><table class="ctab"><tr><th>القطعة</th><th>المقاس</th><th>العدد</th><th></th></tr>${L.map(e=>`<tr><td><b>${esc(yLab78(e.y))}</b> <small class="sh78">${esc(shN78(e.y.sh))}</small>${e.why?'<br><small>'+esc(e.why)+'</small>':''}</td><td>${esc(e.y.size||'—')}</td><td><b>${e.q}</b></td><td><button class="np" data-car78x="${p.id}|${e.id}" aria-label="شيل">✕</button></td></tr>`).join('')}</table></div>
 <div class="tt">${short?`<button class="pr" data-car78c="${p.id}">✓ غطّي البنود الناقصة منه</button>`:''}</div></details>`}
function car78X(a){const[pid,id]=a.split('|'),p=DB.ph.find(x=>String(x.id)==pid);if(!p)return;const e=(p.car78||[]).find(x=>x.id==id);if(!e)return;if(!confirm('تشيل «'+yLab78(e.y)+' '+(e.y.size||'')+'» ×'+e.q+' من فائض العربية؟\nاستخدمها لو القطعة اتركبت في مكان تاني أو اتلفت (مش هترجع المخزن).'))return;p.car78=p.car78.filter(x=>x!==e);p.modAt=nowIso();sv();render()}

// ---------- pharmacy page: the two cards + «إزالة وتركيب للكل»
function ph78Post(){const p=curP();if(!p)return;car78Sync(p);const m=document.querySelector('#app main');if(!m)return;const h=car78Card(p)+ld78Card(p);
 if(h){const f=m.querySelector('details[data-id]');if(f)f.insertAdjacentHTML('beforebegin','<div class="c78">'+h+'</div>');else m.insertAdjacentHTML('beforeend','<div class="c78">'+h+'</div>')}
 if(isMnt(p)||!uEditP(p))return;MW78.forEach(tid=>{const t=T.find(x=>x.id==tid),det=m.querySelector('details[data-id="'+tid+'"]');if(!t||!det)return;const R=(p.rows[tid]||[]).filter(r=>ri78Ok(t,r,p));if(!R.length)return;const on=R.every(r=>r[RI78]==RIY);
  const s=det.querySelector('summary');if(s)s.insertAdjacentHTML('afterend',`<div class="tt ri78"><button data-ri78="${tid}:${on?0:1}">${on?'↺ إلغاء «إزالة وتركيب» للكل':'🔧 إزالة وتركيب للكل'} (${R.length})</button></div>`)})}
// (1) the edit form in a sheet
function ed78Pop(){document.querySelectorAll('.ed78').forEach(x=>x.remove());document.body.classList.remove('ed78on');if(V.v!='ph'||!V.ed)return;const det=document.querySelector('#app details[data-id="'+V.ed.t+'"]');if(!det)return;const fm=det.querySelector('.fm');if(!fm)return;
 const p=curP(),t=T.find(x=>x.id==V.ed.t),r=p&&(p.rows[V.ed.t]||[])[V.ed.i];const o=document.createElement('div');o.className='csh ed78';
 o.innerHTML=`<div class="cshb"><b>✏️ تعديل · ${esc(t?t.n:'')}</b>${r&&t?`<small class="ed78z">${esc(t.z(r,p.sh))}</small>`:''}</div>`;o.querySelector('.cshb').appendChild(fm);document.body.appendChild(o);document.body.classList.add('ed78on')}
document.addEventListener('click',e=>{const o=e.target;if(o&&o.classList&&o.classList.contains('ed78')){V.ed=null;V.dr={};render()}});

// ---------- (13) receiving: a gondola header or side on its own
const _tkPk78=tkPk;tkPk=function(x,k){const h=_tkPk78.apply(this,arguments);try{if(k!='r'||!x||x.t.id!='eg'||tkRO(k)||egAO(x.r,x.s))return h;const P=(whParts(x.t,x.r,x.s)||[]).filter(y=>y.ep&&y.f>0);
 return P.map(y=>{const v=egX(x.r,y.ep),id=y.ep+':'+x.t.id+':'+x.i;return `<tr class="tkp tk78"><td>↳</td><td>${y.ep=='h'?'هيدر لوحده':y.ep=='s'?'سايد لوحده':'سايد أكريليك لوحده'} <small>${esc(y.size||'')} · ${esc(y.mat||'')}</small></td><td><small>جزء</small></td><td><input type="number" inputmode="numeric" min="0" data-tv78="${id}" value="${v}" aria-label="العدد"></td></tr>`}).join('')+h}catch(e){return h}};
document.addEventListener('change',e=>{const x=e.target;if(!x||!x.dataset||x.dataset.tv78==null)return;e.stopPropagation();const p=curP();if(!p||!uEditP(p))return;const[ep,tid,i]=x.dataset.tv78.split(':'),r=(p.rows[tid]||[])[+i];if(!r)return;
 const v=Math.max(0,Math.round(+x.value||0));r['wx'+ep]=v;if(!v)delete r['wx'+ep];try{egNorm(r)}catch(e){}p.modAt=nowIso();sv();tkRe()},true);

// ---------- (14) receiving rolls
function rl78Html(){const R=WU().filter(x=>x.ty=='رول ستيكر');if(!R.length)return '';return `<div class="wcard rl78"><h3>🧻 استلام رولات من الطباعة</h3><p class="sub">اكتب الأمتار اللي استلمتها لكل رول، وبتتضاف على رصيد المخزن. التخطيط بيتخصم منها وقت التنفيذ.</p>
 <div class="sc"><table class="ctab"><tr><th>الرول</th><th>في المخزن</th><th>استلمت (متر)</th></tr>${R.map(x=>`<tr><td><b>${esc([x.nm,x.sec].filter(Boolean).join(' · '))}</b> <small>${esc(x.size||'')}</small></td><td>${wq(+x.qty||0)} م</td><td><input type="number" inputmode="decimal" min="0" step="any" data-rl78i="${x.id}" value="${esc((V.rl78||{})[x.id]||'')}" aria-label="أمتار"></td></tr>`).join('')}</table></div>
 <div class="tt"><button class="pr" data-rl78go="1">${ic('check')}ضيف الرولات للمخزن</button></div></div>`}
function rl78Go(){const S=V.rl78||{},L=Object.keys(S).filter(k=>+S[k]>0);if(!L.length)return alert('اكتب عدد الأمتار قدام الرول');const W=WU(),A=L.map(k=>[W.find(x=>String(x.id)==k),+S[k]]).filter(a=>a[0]);
 if(!confirm('تضيف للمخزن:\n'+A.map(([x,m])=>'• '+[x.nm,x.sec].filter(Boolean).join(' · ')+': '+m+' م').join('\n')))return;snap('قبل استلام رولات');A.forEach(([x,m])=>whAdd(x,wq(m),'in','rcv','استلام رول من الطباعة'));V.rl78={};sv();snd('ok');render();toastT('✓ اتضاف '+A.length+' رول للمخزن')}
document.addEventListener('input',e=>{const x=e.target;if(!x||!x.dataset||x.dataset.rl78i==null)return;V.rl78=V.rl78||{};V.rl78[x.dataset.rl78i]=x.value},true);
const _rcvHtml78=rcvHtml;rcvHtml=function(){return `<div class="wcard pr78o"><b>📋 استلام طلب الطباعة للشهر</b><small>تشيك ليست لكل الصيدليات مرة واحدة: ✓ للبند اللي جه مظبوط، واكتب العدد لو مختلف.</small><div class="tt"><button class="pr" data-pr78o="1">📋 افتح التشيك ليست</button></div></div>`+_rcvHtml78.apply(this,arguments)+rl78Html()};

// ---------- (18) print receiving checklist for the month
const PR78=()=>V.pr78=V.pr78||{mo:MN(),c:{},n:{}};
const SDN78={};SDS.forEach(([sd,n])=>SDN78[n]=sd);
const EP78={'Header':'h','Side':'s','Side Acrylic':'a'};
function pr78Ph(mo){return DB.ph.filter(p=>p.mo==mo&&p.st!='مكتملة'&&!isMnt(p)).sort((a,b)=>RS78(a.ds||'9').localeCompare(RS78(b.ds||'9'))||pSort(a,b))}
function pr78Lines(mo){const o=[];pr78Ph(mo).forEach(p=>{let L=[];try{L=nqLines(p,'r')}catch(e){}L.forEach(x=>{if(!x.r||x.r.cx)return;if(x.t.id=='ws'&&x.r.kd=='تخطيط')return;if(x.t.id=='ab'&&x.r.stt==ABIO)return;
  const i=(p.rows[x.t.id]||[]).indexOf(x.r);if(i<0)return;o.push(Object.assign({},x,{i,key:[p.id,x.t.id,i,x.pt||'',x.sd||''].join('|')}))})});return o}
function pr78N(S,x){const v=S.n[x.key];if(v!=null&&v!=='')return Math.max(0,+v||0);return S.c[x.key]?x.d:0}
function pr78Html(){const S=PR78(),ms=months().reverse(),L=pr78Lines(S.mo),P=pr78Ph(S.mo);const sel=L.filter(x=>pr78N(S,x)>0).length;
 let h=`<div class="wcard"><h2>📋 استلام طلب الطباعة</h2><p class="sub">اللي لسه ما اتستلمش لكل صيدليات الشهر (من غير التخطيط اللي بيتاخد من الرولات، ومن غير الأكريليك «تركيب فقط»). علّم ✓ على اللي جه بنفس العدد، ولو جه عدد مختلف اكتبه في الخانة. الزيادة في أجزاء الجندولة بتروح «فائض في العربية».</p>
 <label>الشهر<select id="pr78m">${ms.map(m=>`<option${m==S.mo?' selected':''}>${esc(m)}</option>`).join('')}</select></label>${L.length?`<div class="tt"><button data-pr78a="1">✓ علّم الكل</button><button data-pr78z="1">↺ شيل العلامات</button></div>`:''}</div>`;
 if(!L.length)return h+'<p class="em">مفيش حاجة مستنية استلام في الشهر ده.</p>';
 P.forEach(p=>{const A=L.filter(x=>x.p===p);if(!A.length)return;h+=`<div class="wcard"><h3>🏥 ${esc(p.no)} · ${esc(SH[p.sh]||'')}${p.name?' · '+esc(p.name):''}</h3><div class="sc"><table class="ctab pr78t"><tr><th>✓</th><th>البند</th><th>مستني</th><th>لو مختلف</th></tr>${A.map(x=>{const on=!!S.c[x.key],c=x.sec&&COL[x.sec];
   return `<tr class="${on||S.n[x.key]!=null&&S.n[x.key]!==''?'tk-ok':''}"><td><button class="np ld78b${on?' on':''}" data-pr78c="${esc(x.key)}" aria-label="استلمت">${on?'✅':'⬜'}</button></td><td>${c?`<small class="pr78s" style="${bgc(c)}">${esc(x.sec)}</small> `:''}<b>${esc(x.t.n)}</b>${x.nm?' · '+esc(x.nm):''}${x.pt?' · <b>'+esc(x.pt)+'</b>':''}${x.sd?' '+esc(x.sd):''}<br><small>${esc(RS78(x.sz||''))}${x.mat?' · '+esc(x.mat):''}${sh76(rsh(x.r,p.sh))}</small></td><td><b>${x.d}</b></td><td><input type="number" inputmode="numeric" min="0" data-pr78n="${esc(x.key)}" value="${esc(S.n[x.key]!=null?S.n[x.key]:'')}" placeholder="${x.d}" aria-label="العدد المستلم"></td></tr>`}).join('')}</table></div></div>`});
 return h+`<div class="tt what"><button class="pr big" data-pr78go="1"${sel?'':' disabled'}>${ic('check')}سجّل الاستلام${sel?' ('+sel+' سطر)':''}</button></div>`}
function pr78Go(){const S=PR78(),L=pr78Lines(S.mo).filter(x=>pr78N(S,x)>0);if(!L.length)return alert('علّم ✓ على اللي استلمته الأول');const dt=TD();
 if(!confirm('تسجيل الاستلام من الطباعة:\n'+[...new Set(L.map(x=>x.p.no))].map(no=>'• صيدلية '+no+': '+L.filter(x=>x.p.no==no).reduce((a,x)=>a+pr78N(S,x),0)+' قطعة').join('\n')+'\n\nالبرنامج هياخد نقطة استرجاع قبلها.'))return;
 snap('قبل استلام طلب الطباعة');let a=0,car=0;const G=new Map();L.forEach(x=>{const k=x.p.id+'|'+x.t.id+'|'+x.i;if(!G.has(k))G.set(k,[]);G.get(k).push(x)});
 G.forEach(A=>{const x0=A[0],p=x0.p,t=x0.t,r=x0.r;
  if(t.id=='eg'){const m=rcvSnap(p,[r]);A.forEach(x=>{const n=pr78N(S,x);if(x.pt=='Side Acrylic Pocket'){const sd=SDN78[x.sd];if(sd){r['rp'+sd]=(+r['rp'+sd]||0)+n;a+=n}return}const ep=EP78[x.pt];if(!ep)return;const y=(whParts(t,r,p.sh)||[]).find(z=>z.ep==ep);const use=Math.min(n,x.d),ex=wq(n-use);r['wx'+ep]=egRd(egX(r,ep)+use);a+=use;if(ex>0&&y){car78Add(p,y,ex,'زيادة من الطباعة');car+=ex}});try{egNorm(r)}catch(e){}rcvDiff(p,m,'rcv',dt);p.modAt=nowIso();return}
  if(A.length>1&&(t.id=='md'||t.id=='ga')){const N=A.map(x=>pr78N(S,x)),use=Math.min(...N);if(use>0){const y=JSON.parse(JSON.stringify(r));['r','x','_i','wf','pj','pjr','pjv','rcv','hk'].forEach(k=>delete y[k]);y.q=use;if(rcvPut(p,t,y,dt))a+=use}
   const P=whParts(t,r,p.sh)||[];A.forEach((x,j)=>{const ex=wq(N[j]-use);if(ex>0){const yy=P.find(z=>String(z.ty).includes(x.pt))||P[j];if(yy){car78Add(p,yy,ex,'زيادة من الطباعة');car+=ex}}});return}
  const n=pr78N(S,x0);if(!(n>0))return;const y=JSON.parse(JSON.stringify(r));['r','x','_i','wf','pj','pjr','pjv','rcv','hk'].forEach(k=>delete y[k]);y.q=n;if(rcvPut(p,t,y,dt))a+=n});
 V.pr78={mo:S.mo,c:{},n:{}};sv();snd('ok');render();toastT('✓ اتسجل '+a+' مستلم'+(car?' · 🧰 '+car+' زيادة راحت فائض العربية':''))}

// ---------- (19) «بكره»
function tm78Ph(d){return DB.ph.filter(p=>p.st!='مكتملة'&&p.ds&&p.ds<=d&&d<=(p.de||p.ds)).sort(pSort)}
function tm78Html(){const d=V.tm78||addD(TD(),1),P=tm78Ph(d);let h=`<div class="wcard"><h2>🚚 تجهيز بكره</h2><p class="sub">الصيدليات اللي شغلها في اليوم ده: اللي لسه ما اتحطش في العربية، واللي لسه ما اتستلمش، والرولات.</p><label>اليوم<input type="date" id="tm78d" value="${d}"></label></div>`;
 if(!P.length)return h+'<p class="em">مفيش صيدليات في اليوم ده (اتأكد من تاريخ البدء والانتهاء).</p>';
 P.forEach(p=>{let N=[];try{N=nqLines(p,'r').filter(x=>!x.r.cx&&!(x.t.id=='ws'&&x.r.kd=='تخطيط')&&!(x.t.id=='ab'&&x.r.stt==ABIO))}catch(e){}let R={};try{R=rlMeters(p,'left')}catch(e){}const RL=Object.values(R).filter(o=>o.m>0),left=ld78Left(p),cn=car78Tot(p);
  h+=`<div class="wcard tm78"><h3>🏥 ${esc(p.no)} · ${esc(SH[p.sh]||'')}${p.name?' · '+esc(p.name):''}</h3><small>${p.ds?ddm(p.ds):''}${p.de&&p.de!=p.ds?' → '+ddm(p.de):''}</small>
  <h4>🚚 لسه ما اتحطش في العربية ${left?'(<b class="c-exp">'+left+'</b>)':'✅'}</h4>${left?ld78Rows(p,1):'<small>كل اللي اتسحب اتعلّم عليه ✓</small>'}
  <h4>❌ لسه ما اتستلمش (${N.reduce((a,x)=>a+x.d,0)})</h4>${N.length?`<div class="sc"><table class="ctab"><tr><th>البند</th><th>المقاس</th><th>ناقص</th></tr>${N.map(x=>`<tr><td><b>${esc(x.t.n)}</b>${x.nm?' · '+esc(x.nm):''}${x.pt?' · '+esc(x.pt):''}${x.sd?' '+esc(x.sd):''}</td><td>${esc(RS78(x.sz||'—'))}</td><td><b>${x.d}</b></td></tr>`).join('')}</table></div>`:'<small>✅ كله مستلم</small>'}
  <h4>🧻 رولات التخطيط</h4>${RL.length?`<div class="sc"><table class="ctab"><tr><th>الرول</th><th>محتاج</th><th>في المخزن</th></tr>${RL.map(o=>{const w=WU().find(x=>x.ty=='رول ستيكر'&&whKey0(x)==whKey0(Object.assign({sh:-1},o.k))),st=w?wq(+w.qty||0):0;return `<tr><td><b>${esc([o.k.nm,o.k.sec].filter(Boolean).join(' · '))}</b></td><td>${wq(o.m)} م</td><td class="${st<o.m?'c-exp':'c-rem'}">${st} م</td></tr>`}).join('')}</table></div>`:'<small>مفيش تخطيط فاضل</small>'}
  ${cn?`<small class="hint">🧰 معاك في العربية فائض ${cn} قطعة من الصيدلية دي.</small>`:''}<div class="tt"><button data-tm78p="${p.id}">افتح الصيدلية</button></div></div>`});return h}
const _homeHtml78=homeHtml;homeHtml=function(){let b='';try{const d=addD(TD(),1),P=tm78Ph(d).filter(p=>p.ds==d||p.ds==TD());if(P.length)b=`<div class="wcard tm78b"><b>🚚 بكره: صيدلية ${P.map(p=>esc(p.no)).join('، ')}</b><small>شوف اللي يتحمّل واللي لسه ناقص قبل ما تتحرك.</small><div class="tt"><button class="pr" data-tm78o="1">🚚 تجهيز بكره</button></div></div>`}catch(e){}return b+_homeHtml78.apply(this,arguments)};
const _ldHtml78=ldHtml;ldHtml=function(){const d=V.ld||addD(TD(),1);let h=_ldHtml78.apply(this,arguments);try{const P=ldPh(d).filter(p=>ld78Left(p)>0);h=`<div class="tt"><button class="pr" data-tm78o="1">🚚 تجهيز بكره (القايمة الكاملة)</button></div>`+h;if(P.length)h+=P.map(p=>`<div class="wcard"><h3>🚚 ${esc(p.no)}: اتسحب ولسه ما اتحطش في العربية (${ld78Left(p)})</h3>${ld78Rows(p,1)}</div>`).join('')}catch(e){}return h};

// ---------- (15,16) checklist: marks above the need, and marks not registered
let PJ78RUN=0;const _snap78=snap;snap=function(why){if(why=='قبل تسجيل المتجهز كمستلم')PJ78RUN=1;return _snap78.apply(this,arguments)};
const _p70R78=prep70Reg;prep70Reg=function(key){const mo=V.pm||V.xm||MN(),P=key=='*'?s70Sel('prep',p70Ph(mo)):p70Ph(mo).filter(p=>String(p.id)==key),O0=prep70Plan(P.map(p=>p.id));PJ78RUN=0;
 const r=_p70R78.apply(this,arguments);try{if(!O0.length||PJ78RUN)setTimeout(()=>pj78Extra(P),120)}catch(e){console.warn(e)}return r};
// a mark is extra only above what is already registered or received for that row (or part)
function pj78Rec(p,t,r,ep){if(!ep)return +r.r||0;const y=(whParts(t,r,p.sh)||[]).find(z=>z.ep==ep);const f=y?y.f:1;return egRd(Math.max(+r.r||0,+r.wf||0)*f+egX(r,ep))}
function pj78List(P){const X=[];P.forEach(p=>ckRows(p).forEach(x=>{const r=x.r;if(r.cx)return;Object.keys(r.pj||{}).forEach(ep=>{const d=wq(pjG(r,ep)-Math.max(pjrG(r,ep),pj78Rec(p,x.t,r,ep)));if(d>0)X.push({p,t:x.t,r,ep,d})})}));return X}
function pj78Extra(P){const X=pj78List(P);if(!X.length)return;const n=X.reduce((a,x)=>a+x.d,0);
 const ok=confirm(`فيه ${n} قطعة متعلّمة «جهزت» ومش هتتسجل مستلمة (زيادة عن المطلوب أو مفيش رصيد):\n${X.slice(0,8).map(x=>'• صيدلية '+x.p.no+': '+x.t.n+(x.ep?' ('+(EGPN[x.ep]||x.ep)+')':'')+(x.r.nm?' · '+x.r.nm:'')+' ×'+x.d).join('\n')}${X.length>8?'\n…':''}\n\nموافق = خدتها معاك احتياطي: تتخصم من المخزن وتدخل «فائض في العربية».\nإلغاء = رجّعتها الرف: العلامة الزيادة تتشال.`);
 let g=0;X.forEach(x=>{const r=x.r;if(ok){let got=0;(whParts(x.t,r,x.p.sh)||[]).filter(y=>!y.pk&&y.f>0&&(x.ep?y.ep==x.ep:true)).forEach(y=>{const c=x.ep?x.d:x.d*y.f,k=whTakeQ(y,c,'ph:'+x.p.no,'تجهيز زيادة — احتياطي في العربية');if(k){car78Add(x.p,y,k,'تجهيز زيادة');got+=k}});g+=got;r.pjr=Object.assign({},r.pjr||{});if(got)r.pjr[x.ep]=pjG(r,x.ep);else{r.pj=Object.assign({},r.pj||{});r.pj[x.ep]=pjrG(r,x.ep)}}
  else{r.pj=Object.assign({},r.pj||{});r.pj[x.ep]=pjrG(r,x.ep)}x.p.modAt=nowIso()});sv();render();toastT(ok?'🧰 '+g+' قطعة دخلت فائض العربية':'↺ العلامة الزيادة اتشالت')}
const _prepHtml78=prepHtml;prepHtml=function(){let h=_prepHtml78.apply(this,arguments);try{const mo=V.pm||V.xm||MN(),P=p70Ph(mo),n1=prep70Plan(P.map(p=>p.id)).reduce((a,x)=>a+x.d,0),n2=pj78List(P).reduce((a,x)=>a+x.d,0);
 const b=(n1||n2?`<div class="ywarn pj78">${n1?`<b>⚠ ${n1} قطعة متعلّمة «جهزت» ولسه ما اتسجلتش مستلمة</b><small>النسبة ممكن تبان 100% والبنود لسه ناقصة في الصيدلية لحد ما تسجلها.</small>`:''}${n2?`<b>⚠ ${n2} قطعة متعلّمة «جهزت» زيادة عن المطلوب</b><small>ما اتخصمتش من المخزن. لما تدوس «سجّل»، البرنامج هيسألك: احتياطي معاك (تتخصم وتدخل فائض العربية) ولا رجّعتها الرف.</small>`:''}<div class="tt"><button class="pr" data-pp70r="*">📥 سجّل المتجهز كمستلم</button></div></div>`:'')+`<div class="tt sh78o"><button data-sh78o="1">📏 فرق الرف (عدّ سريع للأصناف المتشابهة)</button></div>`;
 const d=document.createElement('div');d.innerHTML=h;const f=d.querySelector('.wcard');if(f)f.insertAdjacentHTML('afterend',b);else d.insertAdjacentHTML('afterbegin',b);h=d.innerHTML}catch(e){console.warn(e)}return h};

// ---------- (20) «فرق الرف»
const SH78T=['Floor Header','Wall Header','End gandola - Side','End gandola - Header'];
function sh78Groups(){const mo=V.pm||V.xm||MN(),need=new Set();p70Ph(mo).forEach(p=>ckRows(p).forEach(x=>{(whParts(x.t,x.r,p.sh)||[]).forEach(y=>{if(!y.pk)need.add([y.ty,nk(y.nm),nk(y.sec)].join('|'))})}));
 const G=new Map();WU().forEach(x=>{if(!SH78T.includes(x.ty)||!(+x.qty>0||x.rol))return;const k0=[x.ty,nk(x.nm),nk(x.sec)].join('|');if(!need.has(k0))return;const k=k0+'|'+x.sh;if(!G.has(k))G.set(k,[]);G.get(k).push(x)});
 return [...G.values()].filter(A=>new Set(A.map(x=>RS78(x.size).replace(/\s+/g,'')+'|'+(x.rol?'R':'')+'|'+RS78(x.mat))).size>1).sort((a,b)=>RS78(a[0].ty).localeCompare(RS78(b[0].ty))||RS78(a[0].nm).localeCompare(RS78(b[0].nm)))}
function sh78Html(){const G=sh78Groups(),S=V.sh78=V.sh78||{};let h=`<div class="wcard"><h2>📏 فرق الرف</h2><p class="sub">الأصناف اللي بتجهزها الشهر ده وليها أكتر من مقاس أو خامة (زي 57 و76، أو رولاند وباك لايت). وإنت واقف قدام الرف، اكتب العدد الحقيقي في الصنف اللي مختلف بس. الفرق بيتسجل جرد.</p></div>`;
 if(!G.length)return h+'<p class="em">مفيش أصناف متشابهة في تجهيز الشهر ده.</p>';
 h+=G.map(A=>`<div class="wcard"><h3>${esc(A[0].ty)} · ${esc(A[0].nm||A[0].sec||'')} <small class="sh78">${esc(shN78(A[0].sh))}</small></h3><div class="sc"><table class="ctab"><tr><th>المقاس والخامة</th><th>البرنامج</th><th>على الرف</th></tr>${A.map(x=>`<tr><td><b>${esc(x.size||'—')}</b> <small>${esc(x.mat||'')}${x.rol?' · رولاند':''}</small> <small class="sh78">${esc(shN78(x.sh))}</small></td><td>${wq(+x.qty||0)}</td><td><input type="number" inputmode="numeric" min="0" data-sh78i="${x.id}" value="${esc(S[x.id]!=null?S[x.id]:'')}" placeholder="${wq(+x.qty||0)}" aria-label="العدد على الرف"></td></tr>`).join('')}</table></div></div>`).join('');
 return h+`<div class="tt what"><button class="pr big" data-sh78go="1">${ic('check')}سجّل الفرق</button></div>`}
function sh78Go(){const S=V.sh78||{},W=WU(),L=Object.keys(S).filter(k=>S[k]!==''&&S[k]!=null).map(k=>[W.find(x=>String(x.id)==k),Math.max(0,+S[k]||0)]).filter(a=>a[0]&&wq(a[1]-(+a[0].qty||0))!=0);
 if(!L.length)return alert('مفيش فرق: الأرقام اللي كتبتها زي البرنامج');if(!confirm('تسجيل فرق الرف:\n'+L.map(([x,v])=>'• '+[x.ty,x.nm,x.size,x.rol?'رولاند':''].filter(Boolean).join(' · ')+': '+wq(+x.qty||0)+' ← '+v).join('\n')))return;
 snap('قبل فرق الرف');L.forEach(([x,v])=>whAdd(x,wq(v-(+x.qty||0)),'adj','jard','فرق الرف (تجهيز)'));V.sh78={};sv();snd('ok');render();toastT('✓ اتسجل فرق '+L.length+' صنف')}
document.addEventListener('input',e=>{const x=e.target;if(!x||!x.dataset)return;if(x.dataset.sh78i!=null){V.sh78=V.sh78||{};V.sh78[x.dataset.sh78i]=x.value}else if(x.dataset.pr78n!=null){PR78().n[x.dataset.pr78n]=x.value}},true);

// ---------- (17) stock-take «يظبط الرصيد»: material and Roland apart
const _jrdFind78=jrdFind;jrdFind=function(z){const L=_jrdFind78.apply(this,arguments);try{if(!z)return L;const R=L.filter(x=>!!x.rol==!!z.rol&&(z.mat==null||z.mat===''||RS78(x.mat)==RS78(z.mat)));return R}catch(e){return L}};

// ---------- acrylic size: «➕ مقاس تاني…»
document.addEventListener('change',e=>{const x=e.target;if(!x||!x.dataset||x.dataset.k!='abz'||x.value!=ABPLUS)return;e.stopImmediatePropagation();const t=x.dataset.t,d=V.dr[t]||{},it=d.it;
 let v=prompt('المقاس الجديد لـ «'+it+'» (مثال: 20×60):','');v=RS78(v).trim().replace(/[xX*×]/g,'×').replace(/\s+/g,'');if(!/^\d+(\.\d+)?×\d+(\.\d+)?$/.test(v)){d.abz=abDef78(it);render();if(v)alert('اكتب المقاس كده: 20×60');return}
 DB.cfg.abx78=DB.cfg.abx78||{};const L=DB.cfg.abx78[it]=DB.cfg.abx78[it]||[];if(!L.includes(v)&&!(ABX0[it]||[]).includes(v)&&v!=abDef78(it))L.push(v);d.abz=v;V.dr[t]=d;sv();render()},true);

// ---------- screens, clicks, changes
const _render078=render0;render0=function(){const a=$('#app'),pg=(t,b)=>{try{if(typeof cfg=='function')cfg()}catch(e){}a.innerHTML=hdr(backBtn(),t)+`<main>${b}</main>`};
 if(V.v=='pr78')return pg('📋 استلام طلب الطباعة',pr78Html());if(V.v=='tm78')return pg('🚚 تجهيز بكره',tm78Html());if(V.v=='sh78')return pg('📏 فرق الرف',sh78Html());return _render078.apply(this,arguments)};
const _render78=render;render=function(){const y=scrollY,v0=V.v,p0=V.p;const r=_render78.apply(this,arguments);try{if(V.v=='ph'){ph78Post();ed78Pop();if(v0=='ph'&&p0==V.p&&Math.abs(scrollY-y)>2)scrollTo(0,y)}else{document.querySelectorAll('.ed78').forEach(x=>x.remove());document.body.classList.remove('ed78on')}}catch(e){console.warn(e)}return r};
const _v24Click78=v24Click;v24Click=function(d,b){
 if(d.ri78){const[t,on]=d.ri78.split(':');ri78All(t,on=='1');return 1}
 if(d.ld78){ld78Tog(d.ld78);return 1}
 if(d.ld78all){ld78All(d.ld78all);return 1}
 if(d.car78x){car78X(d.car78x);return 1}
 if(d.car78c){const p=DB.ph.find(x=>String(x.id)==d.car78c);if(p){const n=car78CoverAll(p);sv();render();toastT(n?'✓ اتغطى '+n+' من فائض العربية':'مفيش بند ناقص يتغطى من الفائض')}return 1}
 if(d.rl78go){rl78Go();return 1}
 if(d.pr78o){goV({v:'pr78',from:'rcv',op:{},dr:{},q:V.q,pr78:V.pr78});return 1}
 if(d.pr78c){const S=PR78();S.c[d.pr78c]=!S.c[d.pr78c];if(!S.c[d.pr78c])delete S.n[d.pr78c];tkRe();return 1}
 if(d.pr78a){const S=PR78();pr78Lines(S.mo).forEach(x=>S.c[x.key]=true);tkRe();return 1}
 if(d.pr78z){V.pr78={mo:PR78().mo,c:{},n:{}};tkRe();return 1}
 if(d.pr78go){pr78Go();return 1}
 if(d.tm78o){goV({v:'tm78',from:V.v=='load'?'load':'home',op:{},dr:{},q:V.q,tm78:addD(TD(),1)});return 1}
 if(d.tm78p){goV({v:'ph',p:+d.tm78p||d.tm78p,op:{},dr:{},q:V.q});return 1}
 if(d.sh78o){goV({v:'sh78',from:'prep',op:{},dr:{},q:V.q,pm:V.pm,sh78:{}});return 1}
 if(d.sh78go){sh78Go();return 1}
 return _v24Click78(d,b)};
document.addEventListener('change',e=>{const x=e.target;if(!x)return;if(x.id=='pr78m'){PR78().mo=x.value;PR78().c={};PR78().n={};render()}else if(x.id=='tm78d'){V.tm78=x.value;render()}else if(x.dataset&&x.dataset.pr78n!=null){PR78().n[x.dataset.pr78n]=x.value;tkRe()}},true);
// the car-surplus and car-list sections remember open / closed
document.addEventListener('toggle',e=>{const d=e.target;if(!d||!d.matches||!d.matches('details.ld78,details.car78'))return;V.op[d.dataset.id]=d.open},true);

// ---------- (2) speed: one warehouse calculation per drawing (tested: 3.5–7.9 s → 0.5–0.8 s on a 4× slower browser, same page)
(()=>{let RC=null;const R=render;render=function(){if(RC)return R.apply(this,arguments);RC={p:new Map(),n:new Map(),wu:0};try{return R.apply(this,arguments)}finally{RC=null}};
const W=WU;WU=function(){if(RC&&RC.wu)return DB.wh;const r=W();if(RC)RC.wu=1;return r};
const P=whPool;whPool=function(y){if(!RC)return P(y);const k=JSON.stringify(y);let v=RC.p.get(k);if(!v){v=P(y);RC.p.set(k,v)}return v.slice()};
const IX=new WeakMap();const q=(st,y)=>{const K=Object.keys(st);let m=IX.get(st);if(!m||m.n!=K.length){m={n:K.length,g:new Map()};for(const k of K){const s=k.slice(k.indexOf('|')+1),a=m.g.get(s);a?a.push(k):m.g.set(s,[k])}IX.set(st,m)}let n=0;for(const k of m.g.get(whKey0(y))||[])n+=+st[k]||0;return n};
whStQ=function(st,y){let n=q(st,y);const f=eg66Fb(y);if(f)n+=q(st,f);return n};
const N=whNet;whNet=function(p,s){if(!RC||s)return N.apply(this,arguments);let v=RC.n.get(p);if(!v){v=N(p);RC.n.set(p,v)}return v}})();
