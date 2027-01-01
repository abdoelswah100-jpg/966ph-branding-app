// ================= 0.8.3 (Abdullah 2026-12-18 10:27 «نفذ الكل») =================
// (1) End gandola «إزالة وتركيب»: choose the header, the side or both
// (3) spares: a list to tick, only the ticked ones leave the order (a spare mark can be wrong)
// (4) «🔒 قفل الصيدلية»: received and not installed → «طُلب ولم يُنفذ» (طلب العميل); not received stays short; then the prep + print order page
// (5) Decorative nail = 4 per wall board (A3, pockets 4, pockets 5): a card that fixes the count and pulls them from the warehouse in one tap
// (6) pharmacy import files: a preview of every change (added / removed / changed rows) before accepting
// (7) warehouse: «📜» on each item shows its own movement history
// (8) nail caps short in the warehouse show in the print shortages and the prep order
// (9) checks above the management report before sending (spares, received-not-installed, «لم يُنفذ» without a reason)
// (10) «📝 مراجعة وتعديل»: delete any line or section and edit any cell, then «✓ اعتماد» → PDF / Excel / WhatsApp from the approved copy

const ph83=id=>DB.ph.find(x=>String(x.id)==String(id));
const sh83=h=>{cShClose();const el=document.createElement('div');el.className='csh sh83';el.innerHTML=`<div class="cshb">${h}</div>`;document.body.appendChild(el);return el};
const tz83=(t,r,sh)=>{try{return t.z(r,sh)}catch(e){return r.nm||r.it||''}};

// ---------- (1) End gandola: header / side / both ----------
const RIP83=['السايد','الهيدر','الهيدر والسايد'];
const rip83=r=>RIP83.includes(r&&r.rip)?r.rip:'السايد';
const ripT83=r=>'إزالة وتركيب لل'+rip83(r).replace(/^ال/,'').replace(' وال',' وال');
try{RCX.push('rip')}catch(e){}
(function(){const t=T.find(x=>x.id=='eg');if(!t||!t.f)return;const j=t.f.findIndex(f=>f.k==RI78);if(j<0)return;t.f[j].l='إزالة وتركيب للأكريليك الموجود؟';
 t.f.splice(j+1,0,Object.assign(sel('rip','إزالة وتركيب لـ',()=>RIP83),{hide:d=>!(d&&d[RI78]==RIY)||!ri78Ok(t,d,curP())}));
 const z0=t.z;t.z=function(r,s){if(!r||r[RI78]!=RIY)return z0.apply(this,arguments);const c=Object.assign({},r);delete c[RI78];return z0.call(this,c,s)+' · '+ripT83(r)}})();
const _mrr83=managementReportRows;managementReportRows=function(P0){const P=(P0||[]).map(p=>(p.rows&&p.rows.eg||[]).some(r=>isRI(r))?Object.assign({},p,{rows:Object.assign({},p.rows,{eg:p.rows.eg.map(r=>{if(!isRI(r))return r;const c=Object.assign({},r,{nm:(r.nm||'')+' · '+ripT83(r)});delete c[RI78];delete c.mw;return c})})}):p);return _mrr83.call(this,P)};

// ---------- (3) spares: pick ----------
const chk83=(k,j,on,b,main,sub)=>`<label class="cnpi"><input type="checkbox" data-${k}="${j}"${on?' checked':''}><b>${b}</b><span>${main}<small>${sub||''}</small></span></label>`;
function spRow83(o,p){return esc(o.t.n)+'|'+esc(tz83(o.t,o.r,p.sh))+(o.back>0?' · يرجع المخزن '+wq(o.back):'')}
function sp83Open(pid){const p=ph83(pid);if(!p||!uEditP(p))return;const L=sp82List(p);if(!L.length)return toastT('مفيش احتياطي فاضل');
 sh83(`<b>🧰 الاحتياطي اللي ما اتركّبش · صيدلية ${esc(p.no)}</b><small>علّم اللي عايز تشيله من طلب الصيدلية. اللي مش متعلّم هيفضل زي ما هو. اللي اتركّب منه بيفضل منفذ.</small><button data-all83="sp83i">☑ علّم الكل</button><div class="cnpl">${L.map((o,j)=>{const[a,b]=spRow83(o,p).split('|');return chk83('sp83i',j,false,wq(o.q-o.x),a,b)}).join('')}</div><div class="cshr"><button class="pr" data-sp83go="${p.id}">🧰 شيل المتعلّم</button><button data-csx83="1">إلغاء</button></div>`)}
function sp83Apply(p,L){let ret=0;L.slice().sort((a,b)=>b.i-a.i||0).forEach(o=>{const r=o.r,sh=rsh(r,p.sh),R=p.rows[o.t.id]||[],i=R.indexOf(r);if(i<0)return;if(o.back>0){let P=[];try{P=whParts(o.t,r,p.sh)||[]}catch(e){}
   P.forEach(y=>{const c=wq(o.back*(+y.f||0));if(c>0){whAdd(Object.assign({},y,{sh}),c,'in','ret','🧰 رجوع احتياطي ما اتركّبش · صيدلية '+p.no);ret+=c}})}
  if(o.x>0){r.q=o.x;r.r=Math.min(+r.r||0,o.x);if(r.wf!=null)r.wf=Math.min(+r.wf||0,o.x);['rpR','rpL'].forEach(k=>{if(r[k]!=null)r[k]=Math.min(+r[k]||0,o.x)});r.nt=(r.nt||'').replace(/احتياطي(?! \()/,'احتياطي (اتركّب '+o.x+')')}
  else R.splice(i,1)});return ret}
function sp83Go(pid){const p=ph83(pid);if(!p)return;const L=sp82List(p),S=[...document.querySelectorAll('.sh83 [data-sp83i]:checked')].map(c=>L[+c.dataset.sp83i]).filter(Boolean);if(!S.length)return toastT('⚠ علّم اللي عايز تشيله الأول');
 try{snap('قبل رجوع الاحتياطي · '+p.no)}catch(e){}const ret=sp83Apply(p,S);p.modAt=nowIso();sv();cShClose();snd('ok');render();toastT('🧰 اتشال '+S.length+' من الطلب'+(ret?' ورجع '+wq(ret)+' للمخزن':''))}
sp82Go=sp83Open;

// ---------- (4) lock the pharmacy ----------
function lk83Cx(p){const L=[];if(!p||isMnt(p))return L;TY(p).forEach(t=>{if(t.auto)return;(p.rows[t.id]||[]).forEach((r,i)=>{if(r.cx||isSp82(r))return;const q=qn(r),got=Math.min(q,+r.r||0),x=Math.min(q,+r.x||0);if(got>x)L.push({t,r,i,q,x,n:wq(got-x),hand:t.id=='eg'&&(x>0||got<q||egSub(r,p.sh))})})});return L}
function lk83Short(p){let n=0;try{nqLines(p,'r').forEach(x=>{if(!isSp82(x.r)&&x.stt!='تركيب فقط')n+=x.d})}catch(e){}return wq(n)}
function lk83Open(pid){const p=ph83(pid);if(!p||!uEditP(p))return;const S=sp82List(p),C=lk83Cx(p),ns=lk83Short(p);
 sh83(`<b>🔒 قفل صيدلية ${esc(p.no)}</b><small>راجع القوايم وعلّم، وبعدين «طبّق». البرنامج بياخد نقطة استرجاع الأول.</small><div class="alr"><small>⚠ اقفل بعد ما التركيب يخلص: أي حاجة مستلمة ومتعلّمة هنا هتتسجل «طُلب ولم يُنفذ».</small></div>
 ${S.length?`<b>🧰 احتياطي ما اتركّبش (${S.length})</b><small>علّم اللي يتشال من الطلب. علامة الاحتياطي ممكن تبقى غلط، فراجعها.</small><button data-all83="lk83s">☑ علّم الكل</button><div class="cnpl">${S.map((o,j)=>{const[a,b]=spRow83(o,p).split('|');return chk83('lk83s',j,false,wq(o.q-o.x),a,b)}).join('')}</div>`:''}
 ${C.length?`<b>⏹ مستلم وما اتركّبش (${C.length}) → «طُلب ولم يُنفذ» بطلب العميل</b><small>بيتحسب في تقرير الإدارة في جدول لوحده، والقطع ترجع المخزن.</small><div class="cnpl">${C.map((o,j)=>chk83('lk83c',j,!o.hand,o.n,esc(o.t.n),esc(tz83(o.t,o.r,p.sh))+(o.hand?' · ⚠ جندولة متنفذ جزء منها أو ليها جيوب: عدّلها بإيدك':''))).join('')}</div>`:''}
 ${!S.length&&!C.length?'<div class="okall">✓ مفيش احتياطي ولا حاجة مستلمة وما اتركّبتش</div>':''}
 <small>📦 ${ns>0?`ناقص لسه ما اتستلمش: <b>${ns}</b> قطعة. هيفضلوا في الطلب ويظهروا في «اطلبه من الطباعة».`:'مفيش ناقص من الطباعة.'}</small>
 <div class="cshr"><button class="pr" data-lk83go="${p.id}">🔒 طبّق واقفل</button><button data-csx83="1">إلغاء</button></div>`)}
function lk83Mark(p,o){const r=o.r,R=p.rows[o.t.id]||[],i=R.indexOf(r);if(i<0)return 0;const q=qn(r),n=o.n;
 if(o.x<=0&&n>=q){r.cx=1;r.cxn='طلب العميل';return 1}
 const wfB=Math.min(+r.wf||0,n),B=Object.assign({},r,{q:n,r:n,x:0,cx:1,cxn:'طلب العميل',_i:rid()});if(r.wf!=null)B.wf=wfB;
 r.q=wq(q-n);r.r=wq((+r.r||0)-n);if(r.wf!=null)r.wf=wq((+r.wf||0)-wfB);R.splice(i+1,0,B);return 1}
function lk83Go(pid){const p=ph83(pid);if(!p)return;const S=sp82List(p),C=lk83Cx(p),sel=k=>[...document.querySelectorAll('.sh83 [data-'+k+']:checked')].map(c=>+c.getAttribute('data-'+k));
 const s=sel('lk83s').map(j=>S[j]).filter(Boolean),c=sel('lk83c').map(j=>C[j]).filter(Boolean);
 try{snap('قبل قفل الصيدلية · '+p.no)}catch(e){}let n=0;c.slice().sort((a,b)=>b.i-a.i).forEach(o=>{n+=lk83Mark(p,o)});const ret=s.length?sp83Apply(p,s):0;
 p.lk83=nowIso();p.modAt=nowIso();sv();cShClose();snd('ok');toastT('🔒 اتقفلت'+(n?' · '+n+' «لم يُنفذ»':'')+(s.length?' · '+s.length+' احتياطي اتشال':'')+(ret?' ورجع '+wq(ret)+' للمخزن':''));
 goV({v:'pr83',p:p.id,op:{},dr:{},q:V.q,from:V.v})}

// ---------- (4,8) prep + print order page ----------
const EPK83={Header:'h',Side:'s','Side Acrylic':'a'};
function pr83Av(p,x,U){let P=[];try{P=whParts(x.t,x.r,p.sh)||[]}catch(e){}let M;
 if(x.t.id=='eg'){const sk=x.sd?(SDS.find(s=>s[1]==x.sd)||[])[0]:null;M=(sk?P.filter(y=>y.pk==sk):P.filter(y=>!y.pk&&y.ep==EPK83[x.pt])).map(y=>Object.assign({},y,{f:1}))}else M=P.filter(y=>!y.pk);
 if(!M.length)return 0;const n=Math.min(...M.map(y=>y.f>0?Math.floor((whQty(y)-(U[whKey(y)]||0)+1e-9)/y.f):0)),k=Math.max(0,Math.min(n,x.d));M.forEach(y=>U[whKey(y)]=(U[whKey(y)]||0)+k*y.f);return k}
function cap83(p){try{const nd=wq(capNeed(p)),st=Math.max(0,Math.floor(capStock()));return nd>0?{nd,pull:Math.min(nd,st),pr:wq(Math.max(0,nd-st))}:null}catch(e){return null}}
function pr83Data(p){const U={},PR=[],WH=[],IO=[];let L=[];try{L=nqLines(p,'r')}catch(e){}
 L.forEach(x=>{if(isSp82(x.r))return;const o={nm:[x.nm,x.pt].filter(Boolean).join(' · ')||x.t.n,ty:x.t.n,sec:x.sec||'',sz:(x.sz||'—')+(x.sd?' · '+x.sd:''),mat:x.mat||'—',d:x.d};
  if(x.stt=='تركيب فقط'){IO.push(o);return}const k=pr83Av(p,x,U);if(k>0)WH.push(Object.assign({},o,{d:k}));if(x.d-k>0)PR.push(Object.assign({},o,{d:wq(x.d-k)}))});
 const cp=cap83(p);if(cp){if(cp.pull)WH.push({nm:CPNM,ty:'مستهلكات',sec:'',sz:'—',mat:'—',d:cp.pull});if(cp.pr)PR.push({nm:CPNM,ty:'مستهلكات',sec:'',sz:'—',mat:'—',d:cp.pr})}
 const RT=[];TY(p).forEach(t=>(p.rows[t.id]||[]).forEach(r=>{if(!r.cx)return;const b=wq(Math.min(qn(r),+r.r||0)-(+r.x||0));if(b>0)RT.push({nm:tz83(t,r,p.sh),ty:t.n,sec:scOf(r)||'',sz:'',mat:'',d:b})}));
 const SP=sp82List(p).map(o=>({nm:tz83(o.t,o.r,p.sh),ty:o.t.n,sec:scOf(o.r)||'',sz:'',mat:'',d:wq(o.q-o.x)}));return {PR,WH,RT,SP,IO}}
function pr83Tb(A,full){if(!A.length)return '<p class="em">—</p>';const tot=wq(A.reduce((a,x)=>a+(+x.d||0),0));
 return `<div class="sc"><table><tr><th>النوع</th><th>البند</th><th>القسم</th>${full?'<th>المقاس</th><th>الخامة</th>':''}<th>العدد</th></tr>${A.map(x=>{const c=x.sec&&COL[x.sec];return `<tr><td>${esc(x.ty)}</td><td>${esc(x.nm)}</td><td${c?` style="${bgc(c)};font-weight:700"`:''}>${esc(x.sec||'—')}</td>${full?`<td>${esc(x.sz)}</td><td>${esc(x.mat)}</td>`:''}<td><b>${x.d}</b></td></tr>`}).join('')}<tr class="tot"><td colspan="${full?5:3}">الإجمالي</td><td><b>${tot}</b></td></tr></table></div>`}
function pr83Html(p){const D=pr83Data(p);return `<div class="ph">${logoChip(22)}<b>طلب الطباعة وتجهيز المخزن — <bdi>${PL(p)}</bdi></b><small>${esc(RL(p))} · ${SH[p.sh]} · ${fd(nowIso())} · مش جزء من تقرير الإدارة</small></div>
 <h3>🖨 اطلبه من الطباعة (مش موجود في المخزن)</h3>${pr83Tb(D.PR,1)}
 <h3>📦 اسحبه من المخزن</h3>${pr83Tb(D.WH,1)}
 <h3>↩ رجّعه المخزن («طُلب ولم يُنفذ» بطلب العميل)</h3>${pr83Tb(D.RT,0)}
 ${D.SP.length?`<h3>🧰 احتياطي ما اتركّبش (برة تقرير الإدارة)</h3>${pr83Tb(D.SP,0)}`:''}
 ${D.IO.length?`<h3>🔧 تركيب فقط (الصيدلية بتوفره)</h3>${pr83Tb(D.IO,1)}`:''}`}
function pr83Page(){const p=curP();const a=$('#app');if(!p){goV({v:'home',op:{},dr:{}});return}let wp=[];try{wp=whPlan(p)}catch(e){}
 a.innerHTML=hdr(`<button data-go="${p.id}">‹ الصيدلية</button>`,'📋 طلب الطباعة والتجهيز · '+esc(p.no))+`<main>${p.lk83?`<small class="hint">🔒 اتقفلت ${fd(p.lk83)}</small>`:''}${wp.length?`<div class="tt np"><button class="pr" data-whdone="${p.id}">${ic('box')}↩ رجّع الفائض و«لم يُنفذ» للمخزن (${wp.length} صنف)</button></div>`:''}<div id="rp">${pr83Html(p)}</div><pre id="st" hidden></pre>${outBtns(false)}</main>`;fixT()}
const _render0_83=render0;render0=function(){if(V.v=='pr83'){try{cfg()}catch(e){}pr83Page();return}return _render0_83.apply(this,arguments)};
const _fname83=fname;fname=function(){const p=curP();if(V.v=='pr83'&&p)return 'Al-Dawaa '+p.no+' - Prep and Print Order - '+mLab(p.mo);return _fname83.apply(this,arguments)};

// ---------- (8) nail caps in the print shortages ----------
const _nqHtml83=nqHtml;nqHtml=function(){const h=_nqHtml83.apply(this,arguments);try{if((V.nk||'x')!='r')return h;const P=V.ns=='mo'?(V.nqa?nqOpen():DB.ph.filter(p=>p.mo==V.mo)):[curP()].filter(Boolean);
 const A=P.map(p=>({p,c:cap83(p)})).filter(o=>o.c);if(!A.length)return h;const st=Math.max(0,Math.floor(capStock())),nd=wq(A.reduce((a,o)=>a+o.c.nd,0));
 return h+`<h3>🔩 ${esc(CPNM)}</h3><div class="sc"><table><tr>${A.length>1?'<th>الصيدلية</th>':''}<th>المطلوب يتركب</th><th>في المخزن</th><th>اطلبه</th></tr>${A.length>1?A.map(o=>`<tr><td>${esc(o.p.no)}</td><td>${o.c.nd}</td><td>—</td><td>—</td></tr>`).join(''):''}<tr class="tot"><td${A.length>1?' colspan="2"':''}>${nd}</td><td>${st}</td><td><b>${wq(Math.max(0,nd-st))}</b></td></tr></table></div>`}catch(e){console.warn('cap83',e);return h}};
const _nqText83=nqText;nqText=function(){let t=_nqText83.apply(this,arguments);try{if((V.nk||'x')=='r'){const P=V.ns=='mo'?(V.nqa?nqOpen():DB.ph.filter(p=>p.mo==V.mo)):[curP()].filter(Boolean),nd=wq(P.reduce((a,p)=>a+((cap83(p)||{}).nd||0),0)),st=Math.max(0,Math.floor(capStock()));if(nd>st)t+='\n\n🔩 '+CPNM+': مطلوب '+nd+' · في المخزن '+st+' · اطلب '+wq(nd-st)}}catch(e){}return t};

// ---------- (5) Decorative nail ----------
const NLB83=['Acrylic board A3','Acrylic board pockets 4','Acrylic board pockets 5'],NLF83=4;
function nl83(p){if(!p||isMnt(p)||!p.rows)return null;const A=p.rows.ab||[];const bd=A.filter(r=>!r.cx&&NLB83.includes(r.it)).reduce((a,r)=>a+qn(r),0),N=A.filter(r=>!r.cx&&r.it=='Decorative nail');const has=wq(N.reduce((a,r)=>a+qn(r),0)),need=bd*NLF83;return {bd,need,has,N}}
function nl83Card(p){const o=nl83(p);if(!o||!o.bd||o.has==o.need)return '';return `<div class="wcard nl83"><b>📌 مسمار الديكور: المسجل ${o.has}، والمطلوب ${o.need}</b><small>${NLF83} لكل لوحة على الحيطة (A3 والجيوب): ${o.bd} لوحة. مسمار الديكور غير غطاء المسمار.</small><div class="tt"><button class="pr" data-nl83="${p.id}">📌 ظبّط العدد واسحب من المخزن</button></div></div>`}
function nl83Go(pid){const p=ph83(pid);if(!p||!uEditP(p))return;const o=nl83(p);if(!o)return;const t=T.find(x=>x.id=='ab');try{snap('قبل ظبط مسمار الديكور · '+p.no)}catch(e){}
 let r=o.N[o.N.length-1];const others=wq(o.has-(r?qn(r):0));if(!r){r={it:'Decorative nail',q:0,stt:'تصنيع وتركيب',_i:rid()};(p.rows.ab=p.rows.ab||[]).push(r)}
 r.q=Math.max(+r.x||0,wq(o.need-others));let k=0;try{const L=whRowPlan(t,r,p.sh);if(L&&L.nm>0)k=whTake(p,t,r,L,'مسمار ديكور مع لوحات الحيطة')}catch(e){console.warn('nl83',e)}
 p.modAt=nowIso();sv();snd('ok');render();toastT('📌 مسمار الديكور = '+r.q+(k?' · اتسحب '+k+' من المخزن':''))}

// ---------- (6) import preview ----------
const FL83={q:'العدد',r:'المستلم',x:'المتنفذ',wf:'من المخزن',cx:'لم يُنفذ',cxn:'السبب',nt:'ملاحظة',ri:'إزالة وتركيب',rip:'إزالة وتركيب لـ',egp:'المطلوب',rpR:'جيوب يمين',rpL:'جيوب شمال',st:'الحالة',sh:'الرفوف',mod:'نوع التعديل',name:'الاسم'};
const v83=v=>v==null||v===''?'—':typeof v=='object'?JSON.stringify(v).slice(0,40):String(v).slice(0,40);
function df83(a,b){const K=new Set(Object.keys(a).concat(Object.keys(b)));const o=[];K.forEach(k=>{if(k=='_i'||k=='modAt')return;if(JSON.stringify(a[k])!==JSON.stringify(b[k]))o.push((FL83[k]||k)+': كان '+v83(a[k])+' · هيبقى '+v83(b[k]))});return o}
function im83Diff(q){const mp=q.mode==='mergePatch',out=[];(q.ph||[]).forEach(z=>{let i=-1;try{i=impIdx(z,mp)}catch(e){}const cur=i>=0?DB.ph[i]:null,L=[],zr=z.rows||{};
 if(!cur){const n=Object.keys(zr).reduce((a,k)=>a+(Array.isArray(zr[k])?zr[k].length:0),0);out.push({h:'صيدلية '+z.no+(z.mo?' · '+z.mo:'')+': جديدة',L:['➕ '+n+' سطر']});return}
 const cr=cur.rows||{},keys=mp?Object.keys(zr):[...new Set(Object.keys(zr).concat(Object.keys(cr)))];
 keys.forEach(k=>{const t=T.find(x=>x.id==k),A=Array.isArray(cr[k])?cr[k]:[],B=Array.isArray(zr[k])?zr[k]:[],tn=t?t.n:k,z_=(r,sh)=>t?tz83(t,r,sh):(r.nm||r.it||'');
  if(mp){B.forEach(r=>{if(!A.some(a=>Object.keys(r).every(f=>f=='_i'||JSON.stringify(a[f])===JSON.stringify(r[f]))))L.push('➕ '+tn+' · '+z_(r,cur.sh)+' × '+qn(r))});return}
  const used=new Set();B.forEach(r=>{let a=r._i!=null?A.find(x=>x._i===r._i&&!used.has(x)):null;if(!a)a=A.find(x=>!used.has(x)&&z_(x,cur.sh)==z_(r,z.sh));if(a){used.add(a);const c=df83(a,r);if(c.length)L.push('✏️ '+tn+' · '+z_(r,z.sh)+': '+c.join('، '))}else L.push('➕ '+tn+' · '+z_(r,z.sh)+' × '+qn(r))});
  A.forEach(a=>{if(!used.has(a))L.push('➖ '+tn+' · '+z_(a,cur.sh)+' × '+qn(a))})});
 if(!mp)Object.keys(FL83).forEach(k=>{if(['q','r','x','wf','cx','cxn','nt','ri','rip','egp','rpR','rpL'].includes(k))return;if(k in z&&JSON.stringify(z[k])!==JSON.stringify(cur[k]))L.push('✏️ '+FL83[k]+': كان '+v83(cur[k])+' · هيبقى '+v83(z[k]))});
 out.push({h:'صيدلية '+cur.no+' · '+(cur.mo||'')+(mp?': هتتضاف بنود':': هتتستبدل'),L})});return out}
let IM83=null;
const _phImpGo83=phImpGo;phImpGo=function(q,fn){if(q&&q.__ok83){delete q.__ok83;const c0=window.confirm;window.confirm=m=>/^(دمج|استيراد) /.test(String(m))?true:c0.call(window,m);try{return _phImpGo83.apply(this,arguments)}finally{window.confirm=c0}}
 let D=[];try{D=im83Diff(q)}catch(e){console.warn('im83',e);return _phImpGo83.apply(this,arguments)}IM83={q,fn};const nw=(()=>{try{return impNewer(q)}catch(e){return ''}})(),tot=D.reduce((a,x)=>a+x.L.length,0);
 sh83(`<b>📥 معاينة الاستيراد · ${esc(fn||'ملف')}</b><small>${q.mode==='mergePatch'?'دمج: بيضيف بنود من غير ما يمسح.':'استبدال: الصيدلية هتبقى زي الملف بالظبط.'} البرنامج بياخد نقطة استرجاع قبل الاستيراد.</small>${nw?`<div class="alr nw104"><b>⚠ اتعدّلت بعد الملف</b><small>${esc(nw.trim().replace(/^⚠ /,''))}</small><small>راجع الفروق تحت: أي سطر «كان … هيبقى» ممكن يكون تعديلك إنت.</small></div>`:''}
 <div class="cnpl im83">${D.map(x=>`<details${D.length<4?' open':''}><summary><b>${esc(x.h)}</b> <small>${x.L.length?x.L.length+' تغيير':'مفيش تغيير'}</small></summary>${x.L.slice(0,150).map(l=>`<small class="${l[0]=='➖'?'im83d':l[0]=='➕'?'im83a':'im83e'}">${esc(l)}</small>`).join('')}${x.L.length>150?`<small>… و${x.L.length-150} كمان</small>`:''}</details>`).join('')}</div>
 <small>${tot} تغيير في ${D.length} صيدلية.</small><div class="cshr"><button class="pr" data-im83go="1">✓ استورد</button><button data-csx83="1">إلغاء</button></div>`)};
function im83Go(){const o=IM83;IM83=null;cShClose();if(!o)return;o.q.__ok83=1;phImpGo(o.q,o.fn)}

// ---------- (7) warehouse item history ----------
function wl83Open(id){const x=WU().find(y=>String(y.id)==String(id));if(!x)return;const L=(DB.wlog||[]).filter(e=>String(e.id)==String(id));const TY83={in:'دخول',out:'خروج',adj:'تعديل/جرد'};
 sh83(`<b>📜 حركة الصنف</b><small>${esc([x.ty,whNm(x),x.size,SH[x.sh]].filter(Boolean).join(' · '))} · الرصيد الحالي <b>${wq(x.qty)}</b></small>${L.length?`<div class="sc"><table class="wl83"><tr><th>التاريخ</th><th>الكمية</th><th>البيان</th></tr>${L.map(e=>`<tr><td>${fd(e.at)}</td><td class="${+e.qty<0?'c-exp':'c-rem'}"><b>${+e.qty>0?'+':''}${wq(e.qty)}</b></td><td>${esc(TY83[e.typ]||e.typ||'')}${e.note?' · '+esc(e.note):''}${e.src&&!String(e.note||'').includes(e.src)?' <small>('+esc(e.src)+')</small>':''}</td></tr>`).join('')}</table></div>`:'<p class="em">مفيش حركات متسجلة للصنف ده.</p>'}<small>السجل بيحفظ آخر 3000 حركة في المخزن كله.</small><div class="cshr"><button data-csx83="1">قفل</button></div>`)}

// ---------- (9) checks above the management report ----------
function ck83(p){const A=[];if(!p||isMnt(p))return A;const S=sp82List(p),C=lk83Cx(p),N=[];TY(p).forEach(t=>(p.rows[t.id]||[]).forEach(r=>{if(r.cx&&!r.cxn)N.push(t.n+' · '+tz83(t,r,p.sh))}));const sh=lk83Short(p);
 if(S.length)A.push(`🧰 ${S.length} احتياطي ما اتركّبش لسه في الطلب، وهيظهر منفذ في التقرير. <button data-sp82="${p.id}">راجعه</button>`);
 if(C.length)A.push(`⏹ ${C.length} صف مستلم وما اتركّبش ومش متعلّم «لم يُنفذ». <button data-lk83="${p.id}">🔒 قفل الصيدلية</button>`);
 if(N.length)A.push(`«لم يُنفذ» من غير سبب: ${N.slice(0,5).map(esc).join('، ')}${N.length>5?' …':''}`);
 if(sh>0)A.push(`📦 ${sh} قطعة لسه ما اتستلمتش من الطباعة، وهتظهر منفذة في التقرير.`);return A}
function ck83Box(p){const A=ck83(p);return A.length?`<div class="alr ck83 np"><b>⚠ راجع قبل ما تبعت التقرير</b>${A.map(x=>`<small>• ${x}</small>`).join('')}</div>`:'<div class="ph ck83 np"><small>✓ مراجعة التقرير: مفيش ملاحظات.</small></div>'}

// ---------- (10) review → approve → send ----------
const ED83='#rp td,#rp th,#rp h3,#rp h4,#rp .rhd b,#rp .ph b';
function num83(t){t=String(t).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[,\s]/g,'');return /^-?\d+(\.\d+)?$/.test(t)?+t:null}
function tot83(tb){const R=[...tb.rows];let st=0;R.forEach((tr,ri)=>{const isT=tr.classList.contains('tot')||/^\s*(الإجمالي|إجمالي)/.test(tr.cells[0]?tr.cells[0].textContent:'');if(!isT)return;
  const col=r=>{const m=[];let c=0;[...r.cells].forEach(x=>{m.push([c,x]);c+=x.colSpan||1});return m},T=col(tr);
  T.forEach(([c,cell])=>{if(num83(cell.textContent)==null)return;let s=0,ok=0;R.slice(st,ri).forEach(r=>{if([...r.cells].every(x=>x.tagName=='TH'))return;const e=col(r).find(([cc])=>cc==c);if(!e)return;const v=num83(e[1].textContent);if(v!=null){s+=v;ok=1}});if(ok){const b=cell.querySelector('b')||cell;b.textContent=String(wq(s))}});st=ri+1})}
function x83Add(){const rp=$('#rp');if(!rp)return;rp.querySelectorAll('table').forEach(tb=>[...tb.rows].forEach(tr=>{if([...tr.cells].every(x=>x.tagName=='TH')||tr.classList.contains('tot')||tr.querySelector('button,.act'))return;const c=tr.cells[0];if(c)c.insertAdjacentHTML('beforeend','<button class="x83 x83r np" data-x83r="1" title="احذف السطر">✕</button>')}));
 rp.querySelectorAll('h3,h4').forEach(h=>{if(!h.querySelector('.x83'))h.insertAdjacentHTML('beforeend','<button class="x83 np" data-x83h="1" title="احذف الجزء كله">✕</button>')})}
function ed83(on){const rp=$('#rp'),b=$('#edt');if(!rp)return;rp.classList.toggle('edm',on);rp.dataset.ed83='1';if(b){b.dataset.on=on?'1':'';b.innerHTML=on?'✓ اعتماد':'📝 مراجعة وتعديل قبل الإرسال';b.classList.toggle('pr',on)}
 const h=$('#edh');if(h){h.hidden=!on;h.textContent='المراجعة شغالة: اضغط على أي خانة وعدّلها، أو ✕ لحذف سطر أو جزء كامل. الإجمالي بيتحسب تاني. التعديل بيظهر في PDF والـ Excel وواتساب، ومش بيتحفظ في بيانات الصيدلية. لما تخلص اضغط «✓ اعتماد».'}
 document.querySelectorAll(ED83).forEach(c=>{if(!c.querySelector('input,select,textarea,button:not(.x83)'))c.contentEditable=on});
 if(on){x83Add();document.querySelectorAll('.ok83').forEach(x=>x.remove())}else{rp.querySelectorAll('.x83').forEach(x=>x.remove());rp.querySelectorAll('[contenteditable]').forEach(x=>x.removeAttribute('contenteditable'));rp.querySelectorAll('table').forEach(tot83);
  const ob=document.querySelector('.obar');if(ob&&!document.querySelector('.ok83'))ob.insertAdjacentHTML('beforebegin',`<div class="ok83 np"><b>✓ اتعتمد. ابعته:</b><div class="tt"><button class="pr" data-ok83="spdf">${ic('share')}PDF</button><button class="pr" data-ok83="shr">Excel</button><button class="pr" data-ok83="wa">${ic('chat')}واتساب</button><button data-ok83="cp">${ic('copy')}نسخ النص</button></div><small>لو خرجت من الشاشة، التعديلات بتضيع وبيرجع التقرير الأصلي.</small></div>`)}}
const _rpText83=rpText;rpText=function(){const rp=$('#rp'),st=$('#st');if(rp&&rp.dataset.ed83&&st&&st.textContent.trim()){const s=st.textContent;st.textContent='';try{return _rpText83.apply(this,arguments)}finally{st.textContent=s}}return _rpText83.apply(this,arguments)};

document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b)return;const d=b.dataset;
 if(b.id=='edt'){e.stopPropagation();e.preventDefault();ed83(!b.dataset.on);return}
 const rp=$('#rp');if(rp&&rp.classList.contains('edm')&&(['spdf','xls','shr','wa','cp','pt'].includes(b.id)||d.nqtxt||d.nqpdf))ed83(false);
 if(rp&&rp.dataset.ed83&&d.nqtxt){e.stopPropagation();shareText(rpText());return}
},true);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button,label.cnpi');if(!b||b.tagName!='BUTTON')return;const d=b.dataset;
 if(d.x83r){e.preventDefault();const tr=b.closest('tr'),tb=b.closest('table');if(tr)tr.remove();if(tb)tot83(tb);EDTD=true;return}
 if(d.x83h){e.preventDefault();const h=b.closest('h3,h4');if(!h)return;const lv=+h.tagName[1];let n=h.nextElementSibling;h.remove();while(n&&!(/^H[1-4]$/.test(n.tagName)&&+n.tagName[1]<=lv)){const x=n;n=n.nextElementSibling;x.remove()}EDTD=true;return}
 if(d.ok83){const t=document.getElementById(d.ok83);if(t)t.click();return}
 if(d.csx83){cShClose();IM83=null;return}
 if(d.all83){const C=[...document.querySelectorAll('.sh83 [data-'+d.all83+']')],on=!C.every(c=>c.checked);C.forEach(c=>c.checked=on);b.textContent=on?'☐ شيل العلامات':'☑ علّم الكل';return}
 if(d.sp83go){sp83Go(d.sp83go);return}if(d.lk83go){lk83Go(d.lk83go);return}if(d.im83go){im83Go();return}
 if(d.lk83){lk83Open(d.lk83);return}if(d.pr83){goV({v:'pr83',p:+d.pr83,op:{},dr:{},q:V.q,from:V.v});return}if(d.nl83){nl83Go(d.nl83);return}if(d.wl83){wl83Open(d.wl83);return}});

// ---------- hooks ----------
const _render83=render;render=function(){const r=_render83.apply(this,arguments);try{const m=document.querySelector('#app main'),p=curP();
 if(V.v=='ph'&&p&&m&&!isMnt(p)&&!m.querySelector('.lk83')){const at=m.querySelector('.sp82')||m.querySelector('.j80');const h=nl83Card(p)+(uEditP(p)?`<div class="wcard lk83"><b>🔒 ${p.lk83?'اتقفلت '+fd(p.lk83):'قفل الصيدلية لما تخلص'}</b><small>بيعلّم المستلم اللي ما اتركّبش «طُلب ولم يُنفذ»، وبيعرض الاحتياطي تختار منه، ويطلّع طلب الطباعة وتجهيز المخزن.</small><div class="tt"><button class="pr" data-lk83="${p.id}">🔒 ${p.lk83?'قفل تاني':'قفل الصيدلية'}</button><button data-rc104="${p.id}">🧮 مطابقة الصيدلية</button><button data-pr83="${p.id}">📋 طلب الطباعة والتجهيز</button></div></div>`:'');if(h){if(at)at.insertAdjacentHTML('afterend',h);else m.insertAdjacentHTML('afterbegin',h)}}
 if(V.v=='exec'&&p&&m&&!m.querySelector('[data-lk83]')){const tt=m.querySelector('[data-whdone]');if(tt&&uEditP(p))tt.insertAdjacentHTML('beforebegin',`<button class="pr" data-lk83="${p.id}">🔒 قفل الصيدلية</button><button data-pr83="${p.id}">📋 طلب الطباعة والتجهيز</button>`)}
 if(V.sm=='mgmt'&&(V.v=='sum'||(V.v=='all'&&V.am=='ph'))&&p&&!document.querySelector('.ck83')){const rp=$('#rp');if(rp)rp.insertAdjacentHTML('beforebegin',ck83Box(p))}
 if(V.v=='wh')document.querySelectorAll('[data-whed]').forEach(b=>{if(b.parentElement.querySelector('[data-wl83]'))return;b.insertAdjacentHTML('afterend',`<button data-wl83="${b.dataset.whed}" title="حركة الصنف">📜</button>`)});
 const eb=$('#edt');if(eb&&!eb.dataset.on)eb.innerHTML='📝 مراجعة وتعديل قبل الإرسال'}catch(e){console.warn('n8.3',e)}return r};
