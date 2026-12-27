// ---------- 3.3 (file n3.3.js) ----------
// 1) 🔤 letters from the layout (rule: 58+ → 45, 48–57 → 40, 43–47 → 35, 28–42 → layout − 8 (min 20), under 28 → one line;
//    width by the section ratio, fitted to the wall − 10 with your OK; walls under 150 get no letters; added as «⏳ مؤقت» until approved)
// 2) alerts: a layout wall without letters, temporary letters, an incomplete health room, a size not marked net / with cut allowance
// 3) health room: «عيش الصحة» width = real door − 10 (max 100), real door = door sticker − 5 when it was written with the allowance
// 4) health room and Thank you are printed by size (not from a roll); new Wall Sticker kind «لون فقط» (printed by size)
// 5) 📤 «تصنيع الأكريليك» (letters only) and 📤 «قسم الطباعة» (everything printed by size, print size with the allowance, + the month's rolls)
// 6) 🧻 the month's rolls in the month tab, roll request by ½
// 7) photos: zoom (pinch / double tap / wheel / drag) + save or share the original
// 8) pharmacy file import says how many identical rows it skipped (core v1.3)
// 9) ✅ review before ordering + 📐 checked on the plan, per ad type
// 10) 📋 paste a stock-take (Instinct table or JSON) instead of a file
// 11) new pharmacy defaults (core ABD): تعديل براندنج = 6 A3 (with نقاتي stc) + 4 / 5 pockets installation only, no smoking and 32 decorative nails made + installed;
//     براندنج جديد = 5 A3 + pockets made + installed, 28 nails; صيانة = nothing
const C33=()=>DB.cfg.c33=DB.cfg.c33||{};
setTimeout(()=>{try{PHEDIT.push('al33','al33ok','al33go','ck33','ex33','ex33go');STEDIT.push('ps33','ps33go','ex33','ex33go')}catch(e){console.warn(e)}},0);
const LSEC33=['Beauty','Baby','Personal','Health','Pharmacy','Mizan'],PXN='مش محدد',PXO=[PXN,'صافي','بزيادة القص'];
const pxA=k=>{const c=C33();return k=='door'?(c.ad!=null?+c.ad:5):(c.al!=null?+c.al:10)};
const isDoor33=r=>/باب غرفة/.test(String(r&&r.nm||''));
function pxNeed(tid,r){if(!r)return false;if(tid=='ws')return ['لوجو','لون فقط'].includes(r.kd)||['Health Room','Thank you - نشكركم'].includes(r.sec);if(tid=='so')return isDoor33(r);return false}
const pxSet=r=>r&&(r.px=='صافي'||r.px=='بزيادة القص');
// print size: written net → add the allowance; written with the allowance → as is
function prSz33(tid,r){const A=pxA(tid=='so'?'door':'logo'),h=+r.h||0,w=+r.w||0;return r.px=='صافي'?[h+A,w+A]:[h,w]}
// real door width (for the outside letters)
const doorNet33=r=>{const w=+r.w||0;return r.px=='صافي'?w:Math.max(0,w-pxA('door'))};
function hoW33(doorW){if(!(doorW>0))return 100;return doorW>110?100:Math.max(20,doorW-10)}
const r05=x=>Math.round(x*2)/2;
// ---- fields
(function(){const t=T.find(x=>x.id=='ws');if(t){const f=t.f.find(y=>y.k=='kd');if(f){const o=f.o;f.o=function(){const L=(typeof o=='function'?o.apply(this,arguments):o).slice();if(!L.includes('لون فقط'))L.push('لون فقط');return L}}
  const qi=t.f.findIndex(y=>y.k=='q');if(!t.f.some(y=>y.k=='px'))t.f.splice(qi<0?t.f.length:qi,0,{k:'px',l:'المقاس اللي كتبته (للطباعة)',o:()=>PXO,hide:d=>!pxNeed('ws',d),hint:'صافي = المقاس بالظبط، والبرنامج يزوّد زيادة القص للطباعة. بزيادة القص = اتكتب بالزيادة.'});
  const z0=t.z;t.z=function(r){let z=z0.apply(this,arguments);if(pxNeed('ws',r))z+=pxSet(r)?' · '+r.px+(r.px=='صافي'?' (طباعة '+prSz33('ws',r).join('×')+')':''):' · ⚠ مش محدد صافي ولا بالزيادة';return z}}
 const s=T.find(x=>x.id=='so');if(s){const qi=s.f.findIndex(y=>y.k=='q');if(!s.f.some(y=>y.k=='px'))s.f.splice(qi<0?s.f.length:qi,0,{k:'px',l:'المقاس اللي كتبته (للطباعة)',o:()=>PXO,hide:d=>!pxNeed('so',d)});
  const z1=s.z;s.z=function(r){let z=z1.apply(this,arguments);if(pxNeed('so',r))z+=pxSet(r)?' · '+r.px:' · ⚠ مش محدد صافي ولا بالزيادة';return z}}
 const a=T.find(x=>x.id=='al');if(a){const z2=a.z;a.z=function(r){const z=z2.apply(this,arguments);return r&&r.tmp?z+' · ⏳ مؤقت (راجع المخطط)':z}}})();
// ---- 1) letters from the layout
function alLh33(H){H=+H||0;if(H>=58)return 45;if(H>=48)return 40;if(H>=43)return 35;if(H>=28)return Math.max(20,Math.floor(H-8));return null}
function alWalls33(p){const L=[];((p.rows||{}).ws||[]).forEach(r=>{if(r.cx||r.kd!='تخطيط'||!LSEC33.includes(r.sec)||!(+r.w>=150))return;if(r.sec!='Mizan'&&!(+r.h<=150))return;L.push(r)});return L}
// layout walls: a band (height up to 150, the Mizan wall any height) at least 150 wide
// walls that have no letters yet (matched by the wall width first, then by the letters left over)
function alMissing33(p){const W=alWalls33(p),A=((p.rows||{}).al||[]).filter(r=>!r.cx&&LSEC33.includes(r.sec)),left={};A.forEach(r=>{left[r.sec]=left[r.sec]||[];left[r.sec].push({tw:+r.tw||0,q:+r.q||1})});const miss=[];
 W.forEach(w=>{let n=+w.q||1;const L=left[w.sec]||[];L.forEach(a=>{if(n&&a.q&&a.tw==+w.w){const u=Math.min(n,a.q);a.q-=u;n-=u}});if(n)miss.push({w,n})});
 miss.forEach(m=>{const L=left[m.w.sec]||[];L.forEach(a=>{if(m.n&&a.q){const u=Math.min(m.n,a.q);a.q-=u;m.n-=u}})});return miss.filter(m=>m.n>0)}
function alProp33(w,n){const sec=w.sec,H=+w.h||0,W=+w.w||0,mx=W-10,k=RATIO[sec],lh=alLh33(H),o={sec,h:H-10,tw:W,mx,q:n,tmp:1};
 if(!lh||!k)return Object.assign(o,{lh:'',w:'',sz:'غير محدد',ar:'سطر واحد',_one:1});
 let L=lh,ww=ratW(sec,L);const was=ww;if(ww>mx){L=Math.floor(mx*k[0]/k[1]);while(L>=20&&ratW(sec,L)>mx)L--;ww=L>=20?ratW(sec,L):''}
 return Object.assign(o,{lh:L>=20?L:'',w:ww,sz:L>=40?'كبير':'غير محدد',ar:'فوق بعض',_fit:ww!==was?was:0,_bad:!(L>=20)})}
let AL33=null;
function al33Open(){const p=curP();if(!p)return;const M=alMissing33(p);if(!M.length)return toastT('✓ كل جدار تخطيط (150 سم أو أكتر) ليه حروف');AL33={pid:p.id,L:M.map(m=>alProp33(m.w,m.n))};cShClose();const el=document.createElement('div');el.className='csh';
 el.innerHTML=`<div class="cshb"><b>🔤 الحروف من التخطيط · صيدلية ${esc(p.no)}</b><small>القاعدة: التخطيط 58+ = 45 · 48–57 = 40 · 43–47 = 35 · 28–42 = التخطيط − 8 (أقل حاجة 20) · أقل من 28 = سطر واحد. العرض بنسبة القسم، وجوه الجدار − 10 (5 يمين و5 شمال). الجدار أقل من 150 مالوش حروف. اللي هيتضاف هيبقى «⏳ مؤقت» لحد ما تعتمده.</small>
 <div class="sc"><table class="ctab"><tr><th></th><th>القسم</th><th>الجدار</th><th>الحروف</th><th>ملاحظة</th></tr>${AL33.L.map((r,i)=>`<tr${r._bad||r._one?' class="w29off"':''}><td><input type="checkbox" data-al33c="${i}"${r._bad?'':' checked'}></td><td>${esc(r.sec)}${r.q>1?' ×'+r.q:''}</td><td>${r.h+10}×${r.tw}</td><td>${r.lh?r.lh+' × '+r.w:'—'}</td><td>${r._one?'⚠ سطر واحد: اكتب الارتفاع والعرض بنفسك بعد الإضافة':r._bad?'⚠ الجدار ضيق، الحروف هتبقى أقل من 20':r._fit?'⚠ اتصغّرت عشان الجدار (كانت '+r._fit+')':''}</td></tr>`).join('')}</table></div>
 <div class="cshr"><button class="pr" data-al33go="1">ضيف المتعلّم عليهم</button><button data-cshx="1">إلغاء</button></div></div>`;document.body.appendChild(el)}
function al33Go(){const p=curP();if(!p||!AL33||AL33.pid!=p.id)return;const on=[...document.querySelectorAll('[data-al33c]')].filter(x=>x.checked).map(x=>+x.dataset.al33c);if(!on.length)return cShClose();
 p.rows.al=p.rows.al||[];on.forEach(i=>{const r=Object.assign({},AL33.L[i]);['_one','_bad','_fit'].forEach(k=>delete r[k]);r._i=rid();p.rows.al.push(r)});p.modAt=nowIso();sv();cShClose();render();toastT('✓ اتضاف '+on.length+' سطر حروف (⏳ مؤقت)')}
// ---- 2) alerts
function hrMiss33(p){const R=p.rows||{},ws=R.ws||[],al=R.al||[],so=R.so||[];const has=ws.some(r=>r.sec=='Health Room')||al.some(r=>r.sec==HRI||r.sec==HRO)||so.some(r=>/باب غرفة الصحة/.test(r.nm||''));if(!has)return [];const m=[];
 if(!so.some(r=>/باب غرفة الصحة/.test(r.nm||'')))m.push('ستيكر الباب');const W=ws.filter(r=>r.sec=='Health Room');if(W.length<2)m.push('جدار يمين أو شمال');
 if(!al.some(r=>r.sec==HRI&&/نبض/.test(r.nt||'')))m.push('خط نبض القلب');if(!al.some(r=>r.sec==HRI&&r.pc))m.push('اللوحات 30×30');if(!al.some(r=>r.sec==HRO))m.push('حروف «عيش الصحة» برّه');return m}
const pxMiss33=p=>{const R=p.rows||{};let n=0;['ws','so'].forEach(k=>(R[k]||[]).forEach(r=>{if(!r.cx&&pxNeed(k,r)&&!pxSet(r))n++}));return n};
const _alerts33=alerts;alerts=function(p){const a=_alerts33.apply(this,arguments);try{if(!p||p.st=='مكتملة')return a;
 const M=alMissing33(p);if(M.length){const S={};M.forEach(m=>S[m.w.sec]=(S[m.w.sec]||0)+m.n);a.push('🔤 قسم فيه تخطيط ومالوش حروف: '+Object.keys(S).map(s=>s+(S[s]>1?' ('+S[s]+' جدار)':'')).join('، ')+' · من نوع Acrylic letters ← «احسب الحروف من التخطيط»')}
 const T0=((p.rows||{}).al||[]).filter(r=>r.tmp);if(T0.length)a.push('⏳ حروف مؤقتة لسه ما اتعتمدتش: '+[...new Set(T0.map(r=>r.sec))].join('، ')+' · راجع المخطط واعتمدها');
 const H=hrMiss33(p);if(H.length)a.push('🏥 غرفة الصحة ناقصها: '+H.join('، '));
 const X=pxMiss33(p);if(X)a.push('📏 '+X+' بند بيتطبع بالمقاس (لوجو / لون فقط / غرفة الصحة / نشكركم / الباب) مش محدد مكتوب صافي ولا بزيادة القص');
 const W=alWalls33(p);((p.rows||{}).al||[]).forEach(r=>{if(r.cx||!LSEC33.includes(r.sec)||!(+r.w>0))return;const tw=+r.tw||Math.max(0,...W.filter(x=>x.sec==r.sec).map(x=>+x.w));if(tw&&+r.w>tw-10)a.push('🔤 حروف '+r.sec+' عرضها '+r.w+' أكبر من الجدار − 10 ('+(tw-10)+')')})}catch(e){console.warn(e)}return a};
// ---- 3) health room: outside letters from the door
const _hrOpen33=hrOpen;hrOpen=function(){const r=_hrOpen33.apply(this,arguments);try{const dw=document.getElementById('hr29dw');if(dw&&!document.getElementById('hr33px')){const l=dw.closest('label')||dw;
  l.insertAdjacentHTML('afterend',`<label>المقاس اللي كتبته<select id="hr33px">${PXO.map(o=>`<option${o=='بزيادة القص'?' selected':''}>${o}</option>`).join('')}</select></label>`);
  const ow=document.getElementById('hr29ow'),oh=document.getElementById('hr29oh'),upd=()=>{if(ow.dataset.man)return;const W=+dw.value||0;if(!W)return;const px=document.getElementById('hr33px').value,net=px=='صافي'?W:Math.max(0,W-pxA('door')),w=hoW33(net);ow.value=w;oh.value=r05(w*35/100)};
  [ow,oh].forEach(x=>x&&x.addEventListener('input',()=>{ow.dataset.man=1}));dw.addEventListener('input',upd);document.getElementById('hr33px').addEventListener('change',upd);
  if(ow)ow.closest('fieldset').insertAdjacentHTML('beforeend','<small class="hint">الافتراضي: عرض الباب الحقيقي − 10، وأقصاها 100. لو كتبت عرض بنفسك يتاخد زي ما هو.</small>')}}catch(e){console.warn(e)}return r};
const _hrGo33=hrGo;hrGo=function(k){const pxe=document.getElementById('hr33px'),px=pxe?pxe.value:PXN,ow=document.getElementById('hr29ow'),man=!!(ow&&ow.dataset.man),p=curP(),n0=p?JSON.stringify(Object.keys(p.rows||{}).map(t=>(p.rows[t]||[]).length)):'';
 const r=_hrGo33.apply(this,arguments);try{const q=curP();if(q&&JSON.stringify(Object.keys(q.rows||{}).map(t=>(q.rows[t]||[]).length))!=n0){const ids=Object.values(q.rows).flat().map(x=>x&&x.hr).filter(Boolean).sort();const hr=ids[ids.length-1];
  Object.keys(q.rows).forEach(t=>(q.rows[t]||[]).forEach(x=>{if(x&&x.hr==hr){if(t=='so'&&isDoor33(x))x.px=px;if(t=='al'&&x.sec==HRO&&man)x.wm=1}}));sv();render()}}catch(e){console.warn(e)}return r};
// ---- 4) not from a roll: health room, Thank you, «لون فقط» (rlK in n2.6 and rlNeed in features/warehouse.js skip them)
// ---- 6) the month's rolls
function mRolls33(mo){const P=DB.ph.filter(p=>p.mo==mo&&p.st!='مكتملة'&&!isHold(p)),o={};P.forEach(p=>{const N=rlMeters(p,'left');Object.keys(N).forEach(s=>{o[s]=o[s]||{k:N[s].k,m:0,ph:[]};o[s].m=wq(o[s].m+N[s].m);o[s].ph.push(p.no)})});
 return Object.keys(o).map(s=>{const st=rlStockOf(o[s].k),miss=wq(o[s].m-st);return {s,need:o[s].m,st,miss:miss>0?miss:0,rolls:miss>0?Math.ceil(miss/RLM*2)/2:0,ph:o[s].ph}}).sort((a,b)=>b.rolls-a.rolls||a.s.localeCompare(b.s))}
function mRollsHtml33(mo,pdf){const L=mRolls33(mo);if(!L.length)return '';const tot=L.reduce((a,x)=>a+x.rolls,0);
 return `<h3>🧻 الرولات المطلوبة · شهر ${esc(mo)}</h3><div class="sc"><table class="ctab"><tr><th>الرول</th><th>المحتاج</th><th>في المخزن</th><th>الناقص</th><th>تطلب</th></tr>${L.map(x=>`<tr><td>${esc(x.s)}</td><td>${x.need} م</td><td>${x.st} م</td><td>${x.miss?x.miss+' م':'✓ يكفي'}</td><td><b>${x.rolls?x.rolls+' رول':'—'}</b></td></tr>`).join('')}<tr class="tot"><td colspan="4">الإجمالي (الرول ${RLM} م)</td><td><b>${tot} رول</b></td></tr></table></div>${pdf?'':'<small class="hint">التخطيط والسي ثرو والثلجي بس، من الصيدليات اللي لسه ما خلصتش (المتنفذ اتخصم خلاص). الطلب بالنص رول.</small>'}`}
// ---- 5) exports for the acrylic workshop and the print shop
const exRows33=(p,k)=>{const R=p.rows||{},o=[];if(k=='a'){(R.al||[]).forEach(r=>{if(r.cx)return;o.push({it:T.find(t=>t.id=='al').z(r,p.sh),q:+r.q||0,tmp:r.tmp})});(R.eg||[]).forEach(r=>{if(r.cx||!egSub(r,p.sh))return;SDS.forEach(([sd,n])=>{const c=egN(r,p.sh,sd),d=c-Math.min(c,pkv(r,'r',sd));if(d>0)o.push({it:'Side Acrylic Pocket · '+r.nm+' — '+n+' · أكريليك',q:d})})})}
 else{(R.ws||[]).forEach(r=>{if(r.cx||!pxNeed('ws',r))return;const[h,w]=prSz33('ws',r);o.push({it:(r.sec+' · '+r.kd+(r.nt?' · '+r.nt:'')),net:r.h+'×'+r.w,pr:h+'×'+w,px:pxSet(r)?r.px:'',q:+r.q||0})});
  (R.so||[]).forEach(r=>{if(r.cx||r.km=='ثلجي')return;const[h,w]=prSz33('so',r);o.push({it:'ستيكر خارجي · '+soNm31(r),net:r.h+'×'+r.w,pr:h+'×'+w,px:pxNeed('so',r)?(pxSet(r)?r.px:''):'—',q:+r.q||0})})}return o};
let EX33=null;
function ex33Open(k){const p=V.v=='ph'||V.v=='sum'?curP():null,mo=(p&&p.mo)||V.mo||MN(),P=DB.ph.filter(q=>q.mo==mo&&q.st!='مكتملة'&&!isHold(q)&&isBr(q)).sort(pSort);EX33={k,mo};cShClose();const el=document.createElement('div');el.className='csh';
 el.innerHTML=`<div class="cshb"><b>📤 ${k=='a'?'تصنيع الأكريليك (الحروف + Side Acrylic Pocket)':'قسم الطباعة (اللي بيتطبع بالمقاس)'}</b><small>شهر ${esc(mo)} · اختار الصيدليات</small>
 <div class="ex33">${P.map(q=>`<label class="ck"><input type="checkbox" data-ex33p="${q.id}"${!p||q.id==p.id?' checked':''}> ${esc(q.no)} ${esc(q.name||'')} <small>(${exRows33(q,k).length} بند)</small></label>`).join('')||'<p class="em">مفيش صيدليات</p>'}</div>
 ${k=='p'?`<div class="c2"><label>زيادة القص للوجو (سم)<input id="ex33al" type="number" inputmode="numeric" value="${pxA('logo')}"></label><label>زيادة القص للباب (سم)<input id="ex33ad" type="number" inputmode="numeric" value="${pxA('door')}"></label></div><small class="hint">«صافي» بيتطبع بالمقاس + الزيادة في العرض والارتفاع، و«بزيادة القص» زي ما هو. ومعاه رولات الشهر.</small>`:''}
 <div class="cshr"><button class="pr" data-ex33go="1">${ic('share')}PDF</button><button data-cshx="1">إلغاء</button></div></div>`;document.body.appendChild(el)}
function ex33El(k,P,mo){const el=document.createElement('div'),rows=[];P.forEach(p=>exRows33(p,k).forEach(x=>rows.push(Object.assign({no:p.no},x))));
 el.innerHTML=`<div class="cpt"><b>${k=='a'?'طلب تصنيع الأكريليك — الحروف + Side Acrylic Pocket':'طلب قسم الطباعة — بالمقاس'} · شهر ${esc(mo)}</b><small>${TD().split('-').reverse().join('-')} · ${esc(DB.cfg.dsup||'')}</small></div>`+
 (k=='a'?`<table class="cpdf"><tr><th>م</th><th>الصيدلية</th><th>البند</th><th>العدد</th></tr>${rows.map((x,i)=>`<tr><td>${i+1}</td><td>${esc(x.no)}</td><td>${esc(x.it)}</td><td><b>${x.q}</b></td></tr>`).join('')}<tr class="tot"><td colspan="3">الإجمالي</td><td><b>${rows.reduce((a,x)=>a+x.q,0)}</b></td></tr></table>`
 :`<table class="cpdf"><tr><th>م</th><th>الصيدلية</th><th>البند</th><th>المقاس المكتوب</th><th>مقاس الطباعة</th><th>العدد</th></tr>${rows.map((x,i)=>`<tr><td>${i+1}</td><td>${esc(x.no)}</td><td>${esc(x.it)}</td><td>${x.net}${x.px&&x.px!='—'?' ('+esc(x.px)+')':''}</td><td><b>${x.pr}</b></td><td><b>${x.q}</b></td></tr>`).join('')}</table>`+mRollsHtml33(mo,1));return {el,rows}}
async function ex33Go(){if(!EX33)return;const k=EX33.k,ids=[...document.querySelectorAll('[data-ex33p]')].filter(x=>x.checked).map(x=>x.dataset.ex33p),P=DB.ph.filter(p=>ids.includes(String(p.id))).sort(pSort);if(!P.length)return alert('اختار صيدلية');
 if(k=='p'){const a=document.getElementById('ex33al'),d=document.getElementById('ex33ad');C33().al=Math.max(0,+(a&&a.value)||0);C33().ad=Math.max(0,+(d&&d.value)||0);sv()}
 const W=[];P.forEach(p=>{const t=k=='a'?((p.rows.al||[]).filter(r=>r.tmp).length?'حروف مؤقتة':''):(pxMiss33(p)?pxMiss33(p)+' بند مش محدد صافي ولا بالزيادة':''),rv=rvMiss33(p);if(t||rv.length)W.push(p.no+': '+[t,rv.length?'لسه ما اتراجعش ('+rv.join('، ')+')':''].filter(Boolean).join(' · '))});
 if(W.length&&!confirm('⚠ قبل ما تبعت:\n'+W.join('\n')+'\n\nتكمل وتبعت؟'))return;const E=ex33El(k,P,EX33.mo);if(!E.rows.length)return alert('مفيش بنود للصيدليات دي');cShClose();
 return sharePdf({src:E.el,name:(k=='a'?'Acrylic letters order':'Print order')+' - '+EX33.mo,title:k=='a'?'تصنيع الأكريليك':'قسم الطباعة'})}
// ---- 9) review before ordering + checked on the plan
const fp33=a=>{const s=JSON.stringify((a||[]).map(r=>{const o={};Object.keys(r).sort().forEach(k=>{if(!['x','r','_i','hk','tmp','wf','wxh','wxs','wxa','xxh','xxs','xxa'].includes(k))o[k]=r[k]});return o}));let h=5381;for(let i=0;i<s.length;i++)h=(h*33+s.charCodeAt(i))|0;return h};
const ck33=p=>p.ck33=p.ck33||{};
const ckTypes33=p=>TY(p).filter(t=>((p.rows||{})[t.id]||[]).some(r=>!r.cx));
const rvOk33=(p,t)=>{const c=ck33(p)[t.id];return !!(c&&c.rv!=null&&c.rv===fp33(p.rows[t.id]))};
const rvMiss33=p=>ckTypes33(p).filter(t=>!rvOk33(p,t)).map(t=>t.n);
function ckHtml33(p){const L=ckTypes33(p);if(!L.length)return '';const ok=L.filter(t=>rvOk33(p,t)).length,pl=L.filter(t=>(ck33(p)[t.id]||{}).pl).length;
 return `<details class="pinfo ck33" data-id="__ck33"${V.op.__ck33?' open':''}><summary>✅ مراجعة قبل الطلب (${ok}/${L.length})${pl<L.length?` · 📐 من المخطط ${pl}/${L.length}`:''}</summary><small class="hint">✅ = راجعت البنود قبل ما تبعت للطباعة أو التصنيع (لو البنود اتغيرت بعدها بترجع تتشال لوحدها). 📐 = اتأكدت منها من المخطط.</small>
 ${L.map(t=>{const c=ck33(p)[t.id]||{};return `<div class="ck33r"><span>${esc(t.n)}</span><button class="${c.pl?'pr':''}" data-ck33="${t.id}:pl">📐${c.pl?' ✓':''}</button><button class="${rvOk33(p,t)?'pr':''}" data-ck33="${t.id}:rv">✅${rvOk33(p,t)?' ✓':''}</button></div>`}).join('')}</details>`}
// ---- 7) photos: zoom + save the original
function zoom33(blob,name){const u=URL.createObjectURL(blob),o=document.createElement('div');o.className='ovl pov z33';o.innerHTML=`<div class="z33b"><button class="pr" data-ovlx="1">✕ إغلاق</button><button data-z33s="1">${ic('share')}حفظ / مشاركة</button><button data-z33r="1">1:1</button></div><div class="z33v"><img src="${u}" alt="" draggable="false"></div><small class="z33h">صباعين للزوم · دبل كليك للتكبير · اسحب للتحريك</small>`;document.body.appendChild(o);
 const im=o.querySelector('img'),v=o.querySelector('.z33v');let s=1,x=0,y=0,P={},d0=0,s0=1,lx=0,ly=0,drag=0;const ap=()=>{s=Math.min(8,Math.max(1,s));if(s==1){x=0;y=0}im.style.transform=`translate(${x}px,${y}px) scale(${s})`};
 v.addEventListener('wheel',e=>{e.preventDefault();s*=e.deltaY<0?1.2:1/1.2;ap()},{passive:false});v.addEventListener('dblclick',()=>{s=s>1?1:2.5;ap()});
 v.addEventListener('touchstart',e=>{if(e.touches.length==2){d0=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);s0=s}else if(e.touches.length==1){lx=e.touches[0].clientX;ly=e.touches[0].clientY;const t=Date.now();if(P.t&&t-P.t<300){s=s>1?1:2.5;ap()}P.t=t}},{passive:true});
 v.addEventListener('touchmove',e=>{e.preventDefault();if(e.touches.length==2&&d0){s=s0*Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY)/d0;ap()}else if(e.touches.length==1&&s>1){x+=e.touches[0].clientX-lx;y+=e.touches[0].clientY-ly;lx=e.touches[0].clientX;ly=e.touches[0].clientY;ap()}},{passive:false});
 v.addEventListener('mousedown',e=>{drag=1;lx=e.clientX;ly=e.clientY});window.addEventListener('mouseup',()=>drag=0);v.addEventListener('mousemove',e=>{if(!drag||s==1)return;x+=e.clientX-lx;y+=e.clientY-ly;lx=e.clientX;ly=e.clientY;ap()});
 o._z={blob,name,reset:()=>{s=1;ap()}}}
// ---- 10) paste a stock-take
const MAT33=(ty,sh,m)=>{m=String(m||'').trim();if(/خشب|ماجنتيك/.test(m))return 'ستيكر';if(/أكريليك|اكريليك/.test(m)&&/ستيكر/.test(m))return 'ستيكر + أكريليك';if(ty=='Floor Header'&&!/old/i.test(String(sh)))return 'باك لايت';if(/فقط|^ستيكر$/.test(m))return 'ستيكر';return m||'ستيكر'};
function pasteParse33(t){t=String(t||'').replace(/```(json)?/g,'').trim();if(!t)return null;if(/^[\[{]/.test(t)){try{const q=JSON.parse(t);return Array.isArray(q)?{kind:'966-warehouse',items:q}:q}catch(e){return {err:'الـ JSON فيه غلط: '+e.message}}}
 const L=t.split(/\n/).map(x=>x.trim()).filter(x=>/^\|/.test(x)&&!/^\|\s*-/.test(x)).map(x=>x.replace(/^\||\|$/g,'').split('|').map(c=>c.trim()));let H=null;const items=[];
 L.forEach(c=>{if(c.includes('النوع')&&c.includes('العدد')){H={};c.forEach((h,i)=>H[h]=i);return}if(!H)return;const g=k=>{const i=Object.keys(H).find(h=>h.includes(k));return i!=null?c[H[i]]:''};const ty=g('النوع'),q=+g('العدد')||0;if(!ty||!q)return;
  let sh=g('نوع الرفوف');const mt=g('الخامة');const wood=/خشب|ماجنتيك/.test(mt);if(wood||!sh||/^[—\-]$/.test(sh))sh=-1;items.push({ty,sh,sec:g('القسم'),nm:g('المسمى'),size:String(g('المقاس')).replace(/\s*[xX*]\s*/g,'×'),mat:MAT33(ty,sh,mt),qty:q})});
 return items.length?{kind:'966-warehouse',note:'لصق جرد',items}:{err:'مالقيتش جدول فيه «النوع» و«العدد»'}}
function ps33Open(){cShClose();const el=document.createElement('div');el.className='csh';el.innerHTML=`<div class="cshb"><b>📋 لصق جرد</b><small>الزق جدول الجرد من Instinct زي ما هو (فيه أعمدة النوع، القسم، المسمى، نوع الرفوف، المقاس، الخامة، العدد)، أو ملف الـ JSON. البنود بتتضاف على الموجود، وبتشوفها قبل الحفظ.</small><textarea id="ps33t" rows="10" dir="auto"></textarea><div class="cshr"><button class="pr" data-ps33go="1">اقرا</button><button data-cshx="1">إلغاء</button></div></div>`;document.body.appendChild(el)}
function ps33Go(){const q=pasteParse33((document.getElementById('ps33t')||{}).value);if(!q)return alert('الصق الجدول الأول');if(q.err)return alert(q.err);cShClose();whImpOpen(q,'لصق جرد '+TD())}
// ---- rendering
const _render033=render0;render0=function(){const out=_render033.apply(this,arguments);try{
 if(V.v=='ph'){const p=curP();if(p&&uEditP(p)){const d=document.querySelector('details[data-id="al"]');if(d&&!d.querySelector('.al33')){const n=((p.rows.al||[]).filter(r=>r.tmp)).length,m=alMissing33(p).length,s=d.querySelector('summary');
   if(s)s.insertAdjacentHTML('afterend',`<div class="al33 tt">${m?`<button class="pr" data-al33="1">🔤 احسب الحروف من التخطيط (${m})</button>`:`<button data-al33="1">🔤 احسب الحروف من التخطيط</button>`}${n?`<button data-al33ok="1">✓ اعتمد الحروف المؤقتة (${n})</button>`:''}</div>`)}
  if(!document.querySelector('.ck33')){const f=document.querySelector('details[data-id]:not(.pinfo)');const h=ckHtml33(p);if(f&&h)f.insertAdjacentHTML('beforebegin',h)}}}
 if(V.v=='sum'&&V.sm=='print'){const rp=document.getElementById('rp');if(rp&&!document.querySelector('.ex33b')){const p=curP();rp.insertAdjacentHTML('beforebegin',`<div class="ex33b tt np"><button data-ex33="a">📤 تصنيع الأكريليك</button><button data-ex33="p">📤 قسم الطباعة</button></div>${p&&rvMiss33(p).length?`<div class="ywarn np">✅ لسه ما راجعتش قبل الطلب: ${esc(rvMiss33(p).join('، '))}</div>`:''}`)}}
 if(V.v=='month'){const w=document.querySelector('.wcard');if(w&&!document.querySelector('.mr33')){const h=mRollsHtml33(V.mo||MN());w.insertAdjacentHTML('afterend',`<div class="wcard mr33">${h||'<small class="hint">🧻 مفيش رولات تخطيط محتاجها الشهر ده.</small>'}<div class="tt"><button data-ex33="a">📤 تصنيع الأكريليك</button><button data-ex33="p">📤 قسم الطباعة</button></div></div>`)}}
 if(V.v=='wha'){const b=document.querySelector('[data-whimp]');if(b&&!document.querySelector('[data-ps33]'))b.insertAdjacentHTML('afterend','<button class="lnk" data-ps33="1">📋 لصق جرد (من Instinct) ›</button>')}
}catch(e){console.warn(e)}return out};
const _v24Click33=v24Click;v24Click=function(d,b){
 if(d.phov){const p=curP();if(p){const[sl,k]=d.phov.split(':'),key=phoKey(p.id,sl,k);idbGet(key).then(bl=>{if(!bl)return alert('الصورة مش موجودة على الجهاز ده');zoom33(bl,'Al-Dawaa '+p.no+' - '+(sl=='a'?'after':sl=='b'?'before':'old')+' '+k+'.jpg')});return 1}}
 if(d.z33s){const o=b.closest('.z33');if(o&&o._z){const z=o._z;if(CAPN())nativeSave(z.name,z.blob,z.blob.type||'image/jpeg',true);else shr(z.name,z.blob,z.blob.type||'image/jpeg')}return 1}
 if(d.z33r){const o=b.closest('.z33');if(o&&o._z)o._z.reset();return 1}
 if(d.al33){al33Open();return 1}if(d.al33go){al33Go();return 1}
 if(d.al33ok){const p=curP();if(p){let n=0;(p.rows.al||[]).forEach(r=>{if(r.tmp){delete r.tmp;n++}});p.modAt=nowIso();sv();render();toastT('✓ اتعتمد '+n+' سطر حروف')}return 1}
 if(d.ck33){const p=curP();if(p){const[t,k]=d.ck33.split(':'),c=ck33(p)[t]=ck33(p)[t]||{};if(k=='pl')c.pl=c.pl?0:1;else c.rv=rvOk33(p,{id:t})?null:fp33(p.rows[t]);V.op.__ck33=1;sv();render()}return 1}
 if(d.ex33){ex33Open(d.ex33);return 1}if(d.ex33go){ex33Go();return 1}
 if(d.ps33){ps33Open();return 1}if(d.ps33go){ps33Go();return 1}
 return _v24Click33(d,b)};
