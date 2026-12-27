// ================= 0.7.3 =================
// (1) speed: the warehouse plan (avlData) is cached; a checklist mark does not rebuild it
// (2) a finished line folds to one thin line; a part still missing stays open
// (3) «انتقل لـ» bar on top: jump to a type, the whole list stays open
// (4) rolls in the checklist (metres): mark only, «سجّل المتجهز كمستلم» takes what was marked (even more than needed) out of the warehouse;
//     the roll stays WITH the pharmacy (p.rl73[s].h), execution uses it first (no second deduction), the rest → asked: back to the warehouse or wasted
// (5) extras «زيادة مش في اللستة» read from every pharmacy of the month (completed ones too)

// ---------- (1) cache
let AVV73=0,PJ73=0,AVC73=null;
const _capAuto73=capAuto;capAuto=function(){if(!PJ73)AVV73++;PJ73=0;return _capAuto73.apply(this,arguments)};
const _avlData73=avlData;avlData=function(mo){const k=mo+'|'+AVV73+'|'+(DB.ph||[]).length;if(AVC73&&AVC73.k==k&&AVC73.db===DB)return AVC73.v;const v=_avlData73.apply(this,arguments);AVC73={k,v,db:DB};return v};
const pjSave73=()=>{PJ73=1;sv()};
// marks: no warehouse rebuild
prep70Set=(function(f){return function(id,dv){const _sv=null;PJ73=1;return f.apply(this,arguments)}})(prep70Set);
grp70Set=(function(f){return function(j,dv){PJ73=1;return f.apply(this,arguments)}})(grp70Set);

// ---------- (4) rolls
const RLT73={id:'rl',n:'🧻 الرولات'};
const rl73O=(p,s)=>{p.rl73=p.rl73||{};return p.rl73[s]=p.rl73[s]||{pj:{},pjr:{},h:0}};
const rl73H=(p,s)=>+(((p.rl73||{})[s]||{}).h)||0;
// what is still needed from the warehouse = not executed yet − what the pharmacy already holds
const _rlMeters73=rlMeters;rlMeters=function(p,k){const o=_rlMeters73.apply(this,arguments);if(k=='left'&&p&&p.rl73)Object.keys(o).forEach(s=>{o[s].m=wq(Math.max(0,o[s].m-rl73H(p,s)))});return o};
// execution takes from what the pharmacy holds first
const _rlAuto73=rlAuto;rlAuto=function(p){try{if(p&&p.rl73&&p.m26r){const X=_rlMeters73(p,'x');p.rlx=p.rlx||{};Object.keys(p.rl73).forEach(s=>{const o=p.rl73[s],h=+o.h||0;if(h<=0||!X[s])return;const d=wq(X[s].m-(+p.rlx[s]||0));if(d<=0)return;const t=Math.min(d,h);p.rlx[s]=wq((+p.rlx[s]||0)+t);o.h=wq(h-t);o.used=wq((+o.used||0)+t)})}}catch(e){console.warn('rl73',e)}return _rlAuto73.apply(this,arguments)};
function rl73Key(p,s){const X=_rlMeters73(p,'q');if(X[s])return X[s].k;return /^سي ثرو/.test(s)?{nm:'سي ثرو',sec:''}:/^ثلجي/.test(s)?{nm:'ثلجي شفاف',sec:''}:{nm:'تخطيط',sec:s.replace(/^تخطيط ?/,'')}}
function rl73Lines(mo,src){const out=[],used={};p70Ph(mo).forEach(p=>{const N=rlMeters(p,'left'),S=new Set(Object.keys(N).concat(Object.keys(p.rl73||{})));
 S.forEach(s=>{const o=(p.rl73||{})[s],pj=o?pjG(o,''):0,pjr=o?pjrG(o,''):0,k=N[s]?N[s].k:rl73Key(p,s);let tgt;
  if(src=='wh'){const ks=rlKs(k),av=wq(rlStockOf(k)-(used[ks]||0)),need=N[s]?N[s].m:0,al=wq(Math.max(0,Math.min(need,av)));used[ks]=wq((used[ks]||0)+al);tgt=wq(al+pjr)}
  else tgt=wq((N[s]?N[s].m:0)+rl73H(p,s)+(o&&o.used||0));
  if(tgt<=0&&pj<=0)return;const r=rl73O(p,s);out.push({p,t:RLT73,r,tid:'rl',i:s,ep:'',z:'رول '+s,sec:'',tgt,done:Math.min(tgt,pj),rl:1,k,stock:rlStockOf(k),hold:rl73H(p,s)})})});return out}
const _prep70Lines73=prep70Lines;prep70Lines=function(mo,src){return _prep70Lines73(mo,src).concat(rl73Lines(mo,src))};
// per-pharmacy mark on a roll (id = pid:rl:s:-)
const _prep70Set73=prep70Set;prep70Set=function(id,dv){const a=id.split(':');if(a[1]!='rl')return _prep70Set73(id,dv);const p=DB.ph.find(x=>String(x.id)==a[0]);if(!p)return;const s=a[2],o=rl73O(p,s),x=rl73Lines(p.mo,V.pq||'wh').find(y=>y.p.id==p.id&&y.i==s);
 const cur=pjG(o,''),lo=pjrG(o,''),tg=x?x.tgt:0;let v=dv=='all'?Math.max(cur,tg):dv&&dv[0]=='='?+dv.slice(1):cur+(+dv);if(!isFinite(v))return;v=Math.max(lo,wq(v));o.pj=Object.assign({},o.pj,{'':v});p.modAt=nowIso();PJ73=1;sv();snd('ok');render()};
// grouped set: metres (0.1), not whole numbers
const _grp70Set73=grp70Set;grp70Set=function(j,dv){const g=PG70[+j];if(!g||!g.L[0]||!g.L[0].rl)return _grp70Set73(j,dv);const lo=x=>pjrG(x.r,''),LO=g.L.reduce((a,x)=>a+lo(x),0),cur=g.L.reduce((a,x)=>a+Math.max(x.done,pjG(x.r,'')),0);
 let v=dv=='all'?Math.max(cur,g.tgt):dv&&dv[0]=='='?+dv.slice(1):cur+(+dv);if(!isFinite(v))return;v=Math.max(LO,wq(v));let left=wq(v-LO);
 g.L.forEach(x=>{const a=lo(x),add=Math.min(Math.max(0,x.tgt-a),left);left=wq(left-add);x._nv=wq(a+add)});if(left>0)g.L[0]._nv=wq(g.L[0]._nv+left);
 g.L.forEach(x=>{x.r.pj=Object.assign({},x.r.pj,{'':x._nv});x.p.modAt=nowIso()});PJ73=1;sv();snd('ok');render()};
// registering: rolls take what was marked (even above the need), as far as the warehouse has
const _prep70Plan73=prep70Plan;prep70Plan=function(pids){const A=_prep70Plan73(pids).filter(x=>!x.rl);const mo=V.pm||V.xm||MN();
 rl73Lines(mo,'wh').filter(x=>pids.includes(x.p.id)).forEach(x=>{const d=wq(pjG(x.r,'')-pjrG(x.r,''));if(d>0)A.push(Object.assign({d},x))});return A};
const _prep70Reg73=prep70Reg;prep70Reg=function(key){const mo=V.pm||V.xm||MN(),P=key=='*'?s70Sel('prep',p70Ph(mo)):p70Ph(mo).filter(p=>String(p.id)==key),O=prep70Plan(P.map(p=>p.id)),R=O.filter(x=>x.rl);
 if(!R.length)return _prep70Reg73(key);
 // rolls first (own confirm line), then the rest through the normal path
 const by={};O.forEach(x=>{by[x.p.no]=by[x.p.no]||[0,0];if(x.rl)by[x.p.no][1]=wq(by[x.p.no][1]+x.d);else by[x.p.no][0]+=x.d});
 if(!confirm('تسجيل اللي جهزته كمستلم؟\n\n'+Object.keys(by).map(n=>'صيدلية '+n+': '+(by[n][0]?by[n][0]+' قطعة':'')+(by[n][0]&&by[n][1]?' + ':'')+(by[n][1]?by[n][1]+' م رول':'')).join('\n')+'\n\nهيتسجل مستلم ويتخصم من المخزن دلوقتي. الرول بيفضل مع الصيدلية وما بيتخصمش تاني وقت التنفيذ، والباقي البرنامج هيسألك عليه. البرنامج هياخد نقطة استرجاع قبلها.'))return;
 snap('قبل تسجيل المتجهز كمستلم (رولات)');let m=0,miss=0;
 R.forEach(x=>{const t=rlTake(x.p,x.k,x.d);const o=rl73O(x.p,x.i);o.pjr=Object.assign({},o.pjr,{'':wq(pjrG(o,'')+t)});o.h=wq((+o.h||0)+t);o.k=x.k;x.p.modAt=nowIso();m=wq(m+t);miss=wq(miss+x.d-t)});
 const NC=window.confirm;window.confirm=()=>true;try{if(O.some(x=>!x.rl))_prep70Reg73(key)}finally{window.confirm=NC}
 sv();render();toastT('✓ اتسحب '+m+' م رول من المخزن واتسجل مع الصيدلية'+(miss>0?' · ⚠ '+miss+' م ما اتسحبش (مفيش رصيد)':''))};

// leftover question: Wall Sticker of the roll all executed and the pharmacy still holds metres
function rl73Left(p){if(!p||!p.rl73)return [];const N=_rlMeters73(p,'left');return Object.keys(p.rl73).map(s=>({s,h:rl73H(p,s),o:p.rl73[s]})).filter(x=>x.h>0&&!(N[x.s]&&N[x.s].m>0)&&!x.o.ask)}
function rl73Box(p){const L=rl73Left(p);if(!L.length)return '';return `<div class="alr rl73"><b>🧻 رول فاضل مع الصيدلية بعد التنفيذ</b>${L.map(x=>`<div class="tt"><span><bdi>${esc(x.s)}</bdi>: <b><bdi>${x.h} م</bdi></b></span><input type="number" inputmode="decimal" step="0.5" min="0" max="${x.h}" value="${x.h}" id="rl73v_${p.id}_${esc(x.s).replace(/\s/g,'_')}" style="width:5em"><button class="pr" data-rl73r="${p.id}|${esc(x.s)}">↩ رجّعهم للمخزن</button><button data-rl73w="${p.id}|${esc(x.s)}">اتهدر / مش راجع</button></div>`).join('')}<small class="hint">اللي اتسحب من المخزن بالتجهيز ناقص اللي اتنفذ. اكتب اللي رجع فعلًا.</small></div>`}
function rl73Ret(a,waste){const[pid,s]=a.split('|'),p=DB.ph.find(x=>String(x.id)==pid);if(!p||!p.rl73||!p.rl73[s])return;const o=p.rl73[s],h=+o.h||0,el=document.getElementById('rl73v_'+pid+'_'+s.replace(/\s/g,'_'));
 let v=waste?0:Math.min(h,Math.max(0,+(el&&el.value)||0));const k=o.k||rl73Key(p,s);
 if(!waste&&v>0){const it=rlItems(k)[0]||{sh:-1,ty:RLTY,nm:k.nm,sec:k.sec,mat:'',size:'عرض 1 م'};whAdd(it,v,'in','ph:'+p.no,'رول '+s+' — فائض رجع من الصيدلية بعد التنفيذ')}
 o.ret=wq((+o.ret||0)+v);o.w=wq((+o.w||0)+(h-v));o.h=0;o.ask=1;p.modAt=nowIso();sv();render();toastT(v?'✓ رجع '+v+' م للمخزن'+(h-v>0?' · '+wq(h-v)+' م اتسجلوا هالك':''):'✓ اتسجل هالك '+h+' م')}
// shown in the pharmacy screen (next to the rolls box) and in «مراجعة» via alerts
const _rlBox73=rlBox26;rlBox26=function(p){return rl73Box(p)+_rlBox73.apply(this,arguments)};
const _alerts73=alerts;alerts=function(p){const a=_alerts73.apply(this,arguments);try{rl73Left(p).forEach(x=>a.push('🧻 فاضل '+x.h+' م '+x.s+' مع الصيدلية — رجّعهم للمخزن ولا اتهدروا؟ (من صفحة الصيدلية)'))}catch(e){}return a};
// when the pharmacy becomes «مكتملة» and the question is still open
let RLQ73={};const _capAuto73b=capAuto;capAuto=function(){const r=_capAuto73b.apply(this,arguments);try{(DB.ph||[]).forEach(p=>{if(p.st!='مكتملة'||RLQ73[p.id])return;const L=rl73Left(p);if(!L.length)return;RLQ73[p.id]=1;
 setTimeout(()=>{if(confirm('صيدلية '+p.no+' اتقفلت «مكتملة» ومعاها رول فاضل:\n'+L.map(x=>x.s+': '+x.h+' م').join('\n')+'\n\nترجعهم كلهم للمخزن كفائض؟\n(إلغاء = تقرر بعدين من صفحة الصيدلية)'))L.forEach(x=>{const o=p.rl73[x.s],k=o.k||rl73Key(p,x.s),it=rlItems(k)[0]||{sh:-1,ty:RLTY,nm:k.nm,sec:k.sec,mat:'',size:'عرض 1 م'};whAdd(it,x.h,'in','ph:'+p.no,'رول '+x.s+' — فائض رجع من الصيدلية بعد التنفيذ');o.ret=wq((+o.ret||0)+x.h);o.h=0;o.ask=1});p.modAt=nowIso();sv();render()},60)})}catch(e){}return r};

// ---------- (2) folded finished lines + (3) jump bar
V.op=V.op||{};
const f73k=s=>'f73_'+String(s).replace(/[^\w؀-ۿ]+/g,'_').slice(0,80);
function fold73(h){// a finished line (class tk-ok with the counter) → thin line unless opened
 const d=document.createElement('div');d.innerHTML=h;
 d.querySelectorAll('.ppr.tk-ok').forEach(el=>{const b=el.querySelector('[data-pg70],[data-pp70]');if(!b)return;const key=f73k((b.dataset.pg70?'g':'p')+(el.querySelector('.ppx')||el).textContent+(b.dataset.pp70||''));if(V.op[key])return el.insertAdjacentHTML('beforeend',`<button class="f73x" data-f73="${key}">⌃ صغّر</button>`);
  const nm=(el.querySelector('.ppn b')?el.querySelector('.ppn b').textContent+' ':'')+((el.querySelector('.ppx')||{}).textContent||''),mt={outerHTML:[...el.querySelectorAll('.sh76,.mt72')].map(e=>e.outerHTML).join('')},sm=el.querySelector('.pps small'),num=el.querySelector('.pps input,.pps b');
  el.outerHTML=`<div class="f73" data-f73="${key}"><span>✓</span>${mt?mt.outerHTML:''}<span class="f73n">${esc(nm.trim())}</span><b>${num?(num.value||num.textContent):''}${sm?sm.textContent:''}</b></div>`});
 // a gondola card with every part finished → one line
 d.querySelectorAll('.eg72').forEach(c=>{if(c.querySelector('.ppr'))return;const nm=(c.querySelector('.eg72h .ppx')||{}).textContent||'',key=f73k('c'+nm+(c.querySelector('.eg72n')||{}).textContent);if(V.op[key])return;
  c.outerHTML=`<div class="f73" data-f73="${key}"><span>✓</span><span class="f73n">${esc(nm)} — الجندولة كلها اتجهزت</span></div>`});
 return d.innerHTML}
const _prepHtml73=prepHtml;prepHtml=function(){let h=_prepHtml73();h=fold73(h);
 // jump bar: one chip per type (and per pharmacy in «صيدلية صيدلية»)
 const d=document.createElement('div');d.innerHTML=h;const T=[];let n=0;
 if(V.pg70!='ph')d.querySelectorAll('.ty70').forEach(t=>{const id='j73_'+(n++),b=t.querySelector('b'),pc=t.querySelector('.pg70 b');t.id=id;T.push({id,n:b?b.textContent:'',pc:pc?pc.textContent:''})});
 if(V.pg70=='ph')d.querySelectorAll('details.ppw').forEach(x=>{const id='j73_'+(n++),s=x.querySelector('summary b');x.id=id;T.push({id,n:s?s.textContent.replace(/^.*?(\d{2,4}).*$/,'$1'):'',pc:((x.querySelector('summary .pg70 b')||{}).textContent)||''})});
 const ex=d.querySelector('.px72w');if(ex){ex.id='j73_x';T.push({id:'j73_x',n:'➕ زيادة',pc:''})}
 if(T.length>1){const bar=`<div class="j73"><small>انتقل لـ:</small>${T.map(t=>`<button data-j73="${t.id}">${esc(t.n)}${t.pc?` <small>${esc(t.pc)}</small>`:''}</button>`).join('')}</div>`;const first=d.querySelector('.wcard');if(first)first.insertAdjacentHTML('afterend',bar);else d.insertAdjacentHTML('afterbegin',bar)}
 return d.innerHTML};
// the extras card gets a marker for the jump bar; (5) extras from every pharmacy of the month
const _px72Html73=px72Html;px72Html=function(mo){return _px72Html73(mo).replace('<div class="wcard"><h3>➕','<div class="wcard px72w"><h3>➕')};
px72All=function(mo){return DB.ph.filter(p=>p.mo==mo).flatMap(p=>(p.px72||[]).map(e=>Object.assign({p},e)))};
const _v24Click73=v24Click;v24Click=function(d,b){
 if(d.j73){const el=document.getElementById(d.j73);if(el){const top=el.getBoundingClientRect().top+scrollY-((document.querySelector('.j73')||{}).offsetHeight||0)-((document.querySelector('header')||{}).offsetHeight||72)-8;scrollTo(0,top)}return 1}
 if(d.f73){V.op[d.f73]=!V.op[d.f73];const y=scrollY;render();scrollTo(0,y);return 1}
 if(d.rl73r){rl73Ret(d.rl73r,false);return 1}
 if(d.rl73w){if(confirm('تسجّل الباقي هالك (مش راجع للمخزن)؟'))rl73Ret(d.rl73w,true);return 1}
 return _v24Click73(d,b)};

// leftover card on top of the pharmacy screen (the rolls box only shows inside the Wall Sticker form)
const _render73=render;render=function(){const r=_render73.apply(this,arguments);try{if(V.v=='ph'){const p=curP(),h=p?rl73Box(p):'';if(h&&!document.querySelector('.rl73t')){const m=document.querySelector('main');if(m)m.insertAdjacentHTML('afterbegin',h.replace('class="alr rl73"','class="alr rl73 rl73t"'))}}}catch(e){}return r};
