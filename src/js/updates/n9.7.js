// ================= 0.9.7 (Abdullah 2026-12-27, item 16): the warehouse of the phone and the laptop is merged by movements =================
// Every change of a quantity is a line in the log, so: quantity here + the other device's lines that are not here. Nothing is counted twice,
// and neither device replaces the other. Names, places and minimums: the side that changed since the last agreement wins (SY94.wf).
const wk97=e=>[e.at,e.id,e.qty,e.typ,e.src||''].join('|'),wfh97=x=>{const o=Object.assign({},x);delete o.qty;delete o.at;delete o.fa;return fullHash(syncN(o))};
const cnt97=L=>{const m=new Map();L.forEach(e=>{const k=wk97(e);m.set(k,(m.get(k)||0)+1)});return m},new97=(A,B)=>{const m=cnt97(B);return A.filter(e=>{const k=wk97(e),n=m.get(k)||0;if(n){m.set(k,n-1);return false}return true})};
const sum97=L=>{const m=new Map();L.forEach(e=>m.set(String(e.id),wq((m.get(String(e.id))||0)+(+e.qty||0))));return m},byId97=W=>new Map(W.map(x=>[String(x.id),x])),same97=(A,B)=>{const s=W=>W.map(x=>JSON.stringify(syncN(x))).sort().join('\n');return A.length==B.length&&s(A)==s(B)};
// returns null when the two logs have nothing in common (then the old way decides: the newest section, with its warning)
function whMerge97(W,L,TW,TL){const lo=A=>A.reduce((a,e)=>!a||e.at<a?e.at:a,''),t0=[lo(L),lo(TL)].sort().pop()||'',A=L.filter(e=>e.at>=t0),B=TL.filter(e=>e.at>=t0),nT=new97(B,A),nM=new97(A,B);
 if(A.length&&B.length&&nT.length==B.length)return null;if(!A.length!=!B.length)return null;
 const cp=x=>JSON.parse(JSON.stringify(x)),sT=sum97(nT),sM=sum97(nM),M=byId97(W),Q=byId97(TW),idL=new Set(L.map(e=>String(e.id))),idT=new Set(TL.map(e=>String(e.id))),map=new Map(),bad=[],out=[];
 // the same item created on both devices: one id (the smaller) on both
 W.forEach(x=>{if(Q.has(String(x.id))||idT.has(String(x.id)))return;const k=whKey(x),y=TW.find(z=>!M.has(String(z.id))&&!idL.has(String(z.id))&&whKey(z)==k);if(y){const a=String(x.id),b=String(y.id),c=+a<+b?a:b;map.set(a,c);map.set(b,c)}});
 const ID=id=>map.get(String(id))||String(id),done=new Set(),fix=x=>{const c=map.get(String(x.id));if(c)x.id=+c;return x};
 W.forEach(x=>{const id=String(x.id),y=Q.get(id)||(map.has(id)?TW.find(z=>map.get(String(z.id))==map.get(id)):null),r=cp(x);
  if(y){done.add(String(y.id));const tw=map.has(id),add=tw?+y.qty||0:sT.get(id)||0;r.qty=wq((+x.qty||0)+add);if(!tw){const e=wq((+y.qty||0)+(sM.get(id)||0));if(Math.abs(e-r.qty)>.001)bad.push({id,ty:x.ty,nm:x.nm,size:x.size,a:r.qty,b:e})}
   const hm=wfh97(x),ht=wfh97(y);if(hm!=ht){const K=(z,h)=>[z.fa||'',z.at||'',h].join('|'),th=K(y,ht)>K(x,hm);if(th){const q=r.qty;Object.keys(r).forEach(k=>delete r[k]);Object.assign(r,cp(y));r.qty=q}}
   r.at=[x.at||'',y.at||''].sort().pop();out.push(fix(r));return}
  // only here: new here, or deleted there (its lines are in their log)
  if(idT.has(id)&&!sM.has(id)){if((+x.qty||0)+(sT.get(id)||0)>.001)bad.push({id,ty:x.ty,nm:x.nm,size:x.size,a:wq((+x.qty||0)+(sT.get(id)||0)),b:0,del:1});else return}
  if(idT.has(id))r.qty=wq((+x.qty||0)+(sT.get(id)||0));out.push(r)});
 TW.forEach(y=>{const id=String(y.id);if(done.has(id))return;const r=cp(y);if(idL.has(id)&&!sT.has(id)){if((+y.qty||0)+(sM.get(id)||0)>.001)bad.push({id,ty:y.ty,nm:y.nm,size:y.size,a:wq((+y.qty||0)+(sM.get(id)||0)),b:0,del:1});else return}if(idL.has(id))r.qty=wq((+y.qty||0)+(sM.get(id)||0));out.push(fix(r))});
 let G=L.concat(nT).map(e=>map.has(String(e.id))?Object.assign({},e,{id:+ID(e.id)}):e);const uB=new Set(B.filter(e=>e.u77).map(wk97));G.forEach(e=>{if(uB.has(wk97(e)))e.u77=1});
 // both devices took the same last pieces: zero, with a line that is the same on both devices
 out.forEach(x=>{if(+x.qty<0){const s=wq(-x.qty),at=G.filter(e=>String(e.id)==String(x.id)).reduce((a,e)=>e.at>a?e.at:a,'');bad.push({id:String(x.id),ty:x.ty,nm:x.nm,size:x.size,a:x.qty,b:0,neg:1});x.qty=0;G.push({at,typ:'adj',id:x.id,qty:s,src:'fix',note:'⚠ الجهازين صرفوا من نفس الرصيد: ناقص '+s+' (اتسجل صفر)',nm:x.nm,ty:x.ty,size:x.size,sh:x.sh})}});
 G=G.map((e,i)=>[e,i]).sort((a,b)=>b[0].at.localeCompare(a[0].at)||a[1]-b[1]).map(x=>x[0]).slice(0,3000);
 return {W:out,L:G,nT:nT.length,nM:nM.length,bad}}
// when a name, a place or a minimum changed (x.fa): found by comparing with the last known state, so no screen has to stamp it
function fa97(){if(uStoreRO())return;const f=SY94.wf,n={};let ch=0;WU().forEach(x=>{const h=wfh97(x);n[x.id]=h;if(f&&f[x.id]!==h){ch=1;if(f[x.id]!==undefined)x.fa=nowIso()}});if(ch||!f){SY94.wf=n;sySave94()}}
const _gdDay97=gdDay;gdDay=function(){try{fa97()}catch(e){console.warn('fa97',e)}return _gdDay97.apply(this,arguments)};
const _gdMerge97=gdMerge;gdMerge=function(q,why){const uid=STO||U().id,u=q&&q.uw&&q.uw[uid],g=k=>u&&u[k]!==undefined?u[k]:q[k];let R=null,TW,TL,qa={};
 try{if(q&&Array.isArray(q.ph)){TW=g('wh');TL=g('wlog');qa=(q.cfg||{}).sat||{};if(Array.isArray(TW)&&Array.isArray(TL)&&TW.length&&WU().length&&!uStoreRO()){DB.wlog=DB.wlog||[];fa97();TW=TW.filter(x=>x&&x.id!=null);
   R=whMerge97(WU(),DB.wlog,TW,TL);if(R){[u,q].forEach(o=>{if(o){delete o.wh;delete o.wlog}})}}}}catch(e){console.warn('wh97',e);R=null}
 const res=_gdMerge97.apply(this,arguments);if(!R)return res;
 const la=DB.cfg.sat=DB.cfg.sat||{},eM=same97(R.W,WU())&&!R.nT,eT=same97(R.W,TW)&&!R.nM;
 if(!eM){DB.wh=eT?JSON.parse(JSON.stringify(TW)):R.W;DB.wlog=R.L;['wh','wlog'].forEach(k=>{la[k]=eT?(qa[k]||la[k]||''):nowIso();if(!res.sec.includes(k))res.sec.push(k)});res.whc=0;SECH=null;try{localStorage.removeItem('gdsh')}catch(e){}secStamp();sv()}
 {SY94.wf={};R.W.forEach(x=>SY94.wf[x.id]=wfh97(x));if(!eM||R.bad.length){let l=SY94.log[0];if(!l||Date.now()-new Date(l.at)>3000){l={at:nowIso(),dev:q.device||oth94(),fat:q.at||'',ch:[],hold:[],sec:[]};SY94.log.unshift(l);SY94.log=SY94.log.slice(0,10)}
   l.w={t:R.nT,m:R.nM,bad:R.bad.slice(0,40)};if(R.bad.length){SY94.seen=0;SY94.wbad=R.bad.slice(0,40)}['wh','wlog'].forEach(k=>{if(!eM&&!l.sec.includes(k))l.sec.push(k)})}sySave94()}
 res.w97=R;return res};
const bd97=L=>L.map(b=>`<div class="li91"><span>${esc([b.ty,b.nm,b.size].filter(Boolean).join(' · '))}<small class="mu"> · ${b.neg?'الجهازين صرفوا من نفس الرصيد، واتسجل صفر':b.del?'اتمسح على جهاز، وعليه حركة على التاني':'الرصيد مش راكب على السجل ('+b.a+' أو '+b.b+')'}</small></span><b class="c-exp">${b.neg?0:b.a}</b></div>`).join('');
const _syn94Html97=syn94Html;syn94Html=function(){const B=SY94.wbad||[],G=SY94.log.filter(g=>g.w&&g.w.t);let h=_syn94Html97.apply(this,arguments);const w=(B.length?`<div class="wcard"><h3>⚠ راجع رصيد ${B.length} صنف في المخزن</h3>${bd97(B)}<div class="tt"><button data-w97="1">✓ راجعتهم</button></div></div>`:'')+(G.length?`<div class="wcard"><h3>📦 حركات المخزن اللي اتدمجت</h3>${G.slice(0,5).map(g=>`<div class="li91"><span>${fd(g.at)} · من ${esc(g.dev)}</span><b>${g.w.t} حركة</b></div>`).join('')}<small class="hint">الحركات بتتجمع من الجهازين، ومفيش حركة بتتحسب مرتين.</small></div>`:'');if(w)h=h.replace('<p class="em">لسه مفيش تغييرات من الجهاز التاني.</p>','');return w+h};
const _homeHtml97=homeHtml;homeHtml=function(){const B=SY94.wbad||[];return (B.length?`<button class="alr s94b" data-mgo="syn94"><b>⚠ راجع رصيد ${B.length} صنف بعد دمج المخزن</b><small>${B.slice(0,3).map(b=>esc([b.ty,b.nm].filter(Boolean).join(' '))).join('، ')} ›</small></button>`:'')+_homeHtml97.apply(this,arguments)};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-w97]');if(!b)return;SY94.wbad=[];sySave94();tkRe()});
