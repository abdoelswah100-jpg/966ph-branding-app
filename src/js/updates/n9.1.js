// ================= 0.9.1 (Abdullah 2026-12-25 «نفذ 0.9.1 كلها ومعاها المؤجل») =================
// (1) data check: «متنفذ أكتر من المستلم» skips install-only boards and Decorative nail (n2.6)   (2) invoices without a photo = one line that opens
// (3) a custody month with no opening balance shows «—» and asks for it; the arithmetic does not change
// (5) «النواقص» with a counter on «مراجعة»   (6) small «هالك» on top of the warehouse   (7) side menu in 3 groups
// (8) data check: empty city / district, one city written in two ways (read only)
// (9) «محتاج طباعة»: a maintenance pharmacy close to its day with pieces not received and not in the stock
// (10) «شغل النهارده»   (11) one search for everything   (12) minimum stock: below the minimum + suggested minimums

// ---------- (2) + (8) data check ----------
const _chkList91=chkList;chkList=function(){const o0=_chkList91.apply(this,arguments),IM='فواتير عهدة من غير صورة',P=o0.filter(x=>x.g==IM),o=o0.filter(x=>x.g!=IM);
 if(P.length)o.push({g:IM,t:P.length+' فاتورة من غير صورة',go:'cust',sub:P.map(x=>({t:x.t,go:'cust'}))});
 try{const E=DB.ph.filter(p=>!String(p.ct||'').trim()||!String(p.name||'').trim());if(E.length)o.push({g:'مدينة أو حي فاضي',t:E.length+' صيدلية',go:'',sub:E.slice().sort(pSort).map(p=>({t:PL(p)+' · '+(p.mo||'')+' · ناقص: '+[!String(p.ct||'').trim()&&'المدينة',!String(p.name||'').trim()&&'الحي'].filter(Boolean).join(' و'),go:p.id}))});
  ct91Dup().forEach(g=>o.push({g:'مدينة مكتوبة بشكلين',t:g.map(x=>'«'+x.ct+'» ('+x.L.length+')').join(' / '),go:'',sub:g.flatMap(x=>x.L.map(p=>({t:PL(p)+' · '+(p.mo||'')+' · '+x.ct,go:p.id})))}))}catch(e){console.warn('chk91',e)}return o};
// city names: English spellings of the same city (general list, no pharmacy data)
const CT91=[['الرياض','riyadh','riyad','ar riyadh'],['الدوادمي','dawadmi','ad dawadimi','dawadimi','duwadimi'],['عنيزة','unaizah','unayzah','onaizah','unaiza'],['بريدة','buraydah','buraidah','buraida'],['البدائع','badaya','al badai','bukairiyah badai'],['الزلفي','zulfi','az zulfi'],['شقراء','shaqra'],['مرات','marat'],['الخرج','kharj'],['المجمعة','majmaah','majma'],['القويعية','quwayiyah','quwaiiyah'],['الرس','rass','ar rass'],['حائل','hail'],['الدمام','dammam'],['الخبر','khobar'],['الظهران','dhahran'],['الجبيل','jubail'],['الاحساء','ahsa','hofuf'],['القطيف','qatif'],['حفر الباطن','hafar al batin'],['جدة','jeddah','jedda'],['مكة','makkah','mecca','مكه المكرمه'],['المدينة','madinah','medina','المدينه المنوره'],['الطائف','taif'],['تبوك','tabuk'],['ابها','abha'],['خميس مشيط','khamis mushait','khamis mushayt'],['نجران','najran'],['جازان','jazan','jizan'],['عفيف','afif'],['الافلاج','aflaj'],['وادي الدواسر','wadi ad dawasir'],['ثادق','thadiq'],['حريملاء','huraymila'],['الدرعية','diriyah'],['المزاحمية','muzahimiyah'],['ينبع','yanbu'],['سكاكا','sakaka'],['عرعر','arar']];
const ctN91=s=>gn89(s).replace(/^(ال|al |ad |ar |az |ash )/,'').replace(/\s+/g,' ');
function ctK91(s){const n=ctN91(s);const r=CT91.find(g=>g.some(x=>ctN91(x)==n));return r?ctN91(r[0]):n}
function ct91Dup(){const m={};DB.ph.forEach(p=>{const c=String(p.ct||'').trim();if(!c)return;const k=ctK91(c);(m[k]=m[k]||{});(m[k][c]=m[k][c]||[]).push(p)});return Object.values(m).filter(o=>Object.keys(o).length>1).map(o=>Object.keys(o).sort((a,b)=>o[b].length-o[a].length).map(ct=>({ct,L:o[ct]})))}

// ---------- (3) opening balance of a new custody month ----------
const cop91=()=>{const C=CU(),M=cMo();return !!M&&!(M.items||[]).length&&!cDep(M)&&!M.why&&!M.os&&(!(+M.open)||(+M.open==+C.cfg.base&&Object.keys(C.m).length==1))};
function cop91Go(){const i=$('#cop91'),v=i&&i.value!==''?+i.value:NaN;if(!(v>=0))return alert('اكتب رصيد البداية');const M=cMo();M.open=Math.round(v*100)/100;M.os=1;sv();render();toastT('✓ رصيد البداية '+f2(M.open))}

// ---------- (7) side menu ----------
const MG91=[['يومي',['td91','sr91','nq86','prep','avl','cust','req','plc','gd89','calc']],['تقارير وملفات',['all','bk','imp34','lo91','chk','cdoc','prc']],['إعدادات',null]];
MENU.push(['td91','شغل النهارده','clip'],['sr91','بحث في كل حاجة','filter'],['lo91','الحد الأدنى للمخزن','box']);
menuItems91=function(){const used=new Set(),out=[];MG91.forEach(([t,K])=>{const L=(K?K.map(k=>MENU.find(m=>m[0]==k)).filter(Boolean):MENU.filter(m=>!used.has(m[0])));L.forEach(m=>used.add(m[0]));if(L.length)out.push([t,L])});return out};

// ---------- (9) «محتاج طباعة» ----------
NTD.on.prt=1;NTL.prt='صيانة موعدها قرب ومحتاجة طباعة (5 أيام)';const PRD91=5;
const dd91=d=>Math.round((new Date(d)-new Date(TD()))/864e5);
// not received and not in the stock (the month's stock is shared in order of the start dates, like «الموجود والناقص»)
function prt91(p){try{const o=avlData(p.mo).find(x=>x.p===p||x.p.id==p.id);if(!o)return [];return o.R.filter(x=>x.need>x.have&&!(x.tid=='ws'&&x.r.kd=='تخطيط')&&!(x.tid=='ab'&&stD(x.r.stt)=='تركيب فقط')&&!pf85(x.r)&&!mv89(x.r)).map(x=>({t:x.t.n,z:x.z,lab:x.lab,n:x.need-x.have}))}catch(e){console.warn('prt91',e);return []}}
function prt91L(){return DB.ph.filter(p=>isMnt(p)&&p.st!='مكتملة'&&p.ds).map(p=>({p,d:dd91(p.ds)})).filter(x=>x.d>=0&&x.d<=PRD91).map(x=>Object.assign(x,{L:prt91(x.p)})).filter(x=>x.L.length).sort((a,b)=>a.d-b.d)}
const dT91=d=>d==0?'النهارده':d==1?'بكره':d==2?'بعد بكره':'بعد '+d+' أيام';
const prT91=x=>'صيدلية '+x.p.no+' ('+dT91(x.d)+') محتاج طباعة: '+x.L.reduce((a,y)=>a+y.n,0)+' قطعة';
const _ntfNow91=ntfNow;ntfNow=function(){const o=_ntfNow91.apply(this,arguments);try{if(NTF().on.prt)prt91L().forEach(x=>o.push({k:'prt',p:x.p,t:prT91(x)}))}catch(e){}return o};
const _ntfPlan91=ntfPlan;ntfPlan=function(){const o=_ntfPlan91.apply(this,arguments);try{const c=NTF();if(c.on.prt)DB.ph.filter(p=>isMnt(p)&&p.st!='مكتملة'&&p.ds&&dd91(p.ds)>=0&&dd91(p.ds)<=30).forEach(p=>{const L=prt91(p);if(!L.length)return;const n=L.reduce((a,y)=>a+y.n,0);[5,3,1].forEach(k=>{const at=atDay(new Date(+new Date(p.ds)-k*864e5),c.tm);if(at>new Date())o.push({id:nid('prt:'+p.id+':'+k),title:'🖨 محتاج طباعة',body:'صيدلية '+p.no+' ميعادها '+dT91(k)+' وفيها '+n+' قطعة مش مستلمة ومش في المخزن',schedule:{at,allowWhileIdle:true},extra:{pid:p.id},channelId:'ph966'})})})}catch(e){console.warn('plan91',e)}return o};
const prtCard91=L=>L.length?`<div class="wcard pr91"><h3>🖨 محتاج طباعة</h3>${L.map(x=>`<details data-id="pr91_${x.p.id}"${V.op['pr91_'+x.p.id]?' open':''}><summary><b>${esc(x.p.no)}</b> <small>${esc([x.p.name,x.p.ct].filter(Boolean).join(' · '))} · ${dT91(x.d)} · ${x.L.reduce((a,y)=>a+y.n,0)} قطعة</small></summary>${x.L.map(y=>`<div class="li91"><span>${esc(y.t)} · ${esc(y.z)}${y.lab?' <small>'+esc(y.lab)+'</small>':''}</span><b>×${y.n}</b></div>`).join('')}<div class="tt"><button data-go="${x.p.id}">افتح الصيدلية</button></div></details>`).join('')}<small class="hint">بنود مش مستلمة ومش في المخزن، وميعاد الصيدلية خلال ${PRD91} أيام.</small></div>`:'';

// ---------- (10) «شغل النهارده» ----------
function td91Row(p,x){const e=tkProg(p,'x'),r=tkProg(p,'r');return `<button class="xrow r91" data-go="${p.id}"><span class="xn"><b>${esc(p.no)}</b><small>${esc([p.name,p.ct].filter(Boolean).join(' · ')||RL(p))}${isMnt(p)?' · 🔧 صيانة':''}</small></span><span class="xp">${e.n?`<span class="pg"><i style="width:${e.pc}%"></i></span><small>المتنفذ ${e.d}/${e.n} · المستلم ${r.d}/${r.n}</small>`:'<small>لسه من غير بنود</small>'}${x?`<small class="x91">${x}</small>`:''}</span>${ic('chev')}</button>`}
function td91Html(){const t=TD(),tm=addD(t,1),A=DB.ph.filter(p=>p.st!='مكتملة'),dt=p=>p.ds?(p.de&&p.de!=p.ds?ddm(p.ds)+' ← '+ddm(p.de):ddm(p.ds)):'من غير تاريخ',S=(ti,L,f,em)=>`<div class="wcard"><h3>${ti} <small>(${L.length})</small></h3>${L.length?L.map(f).join(''):`<small class="mu">${em}</small>`}</div>`;
 const by=(a,b)=>String(a.ds||'9').localeCompare(String(b.ds||'9'))||pSort(a,b),R=A.filter(p=>p.st==ST[1]).sort(by),W=A.filter(p=>p.st==WN85).sort(by),M=A.filter(p=>isMnt(p)&&(vIn(p,t)||vIn(p,tm))).sort(by),late=A.filter(p=>p.st!=WN85&&(p.de||p.ds)&&(p.de||p.ds)<t).sort(by);
 const N=[];DB.ph.forEach(p=>{const s=String(p.pnt||'').trim();if(s)N.push({p,s,at:p.modAt||'',k:'📝'});if(p.st==WN85&&String(p.wn85||'').trim())N.push({p,s:String(p.wn85).trim(),at:p.modAt||'',k:'⏳'});const n=String(p.rn||'').trim();if(n)N.push({p,s:n,at:p.modAt||'',k:'📄'})});N.sort((a,b)=>(a.p.st=='مكتملة')-(b.p.st=='مكتملة')||b.at.localeCompare(a.at));
 const wd=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'][new Date(t+'T12:00:00').getDay()];
 return `<div class="wcard"><h2>☀️ ${wd} ${t.split('-').reverse().join('-')}</h2><div class="k91"><div><b>${R.length}</b><small>جاري</small></div><div><b>${W.length}</b><small>بانتظار النواقص</small></div><div><b>${M.length}</b><small>صيانة النهارده وبكره</small></div></div><div class="tt"><button class="pr" data-mgo="nq86">النواقص</button><button data-tm78o="1">🚚 تجهيز بكره</button><button data-mgo="sr91">🔎 بحث</button></div></div>`+
 prtCard91(prt91L())+(late.length?S('⚠ فات ميعادها',late,p=>td91Row(p,'الميعاد: '+dt(p)),''):'')+
 S('🔧 صيانة النهارده وبكره',M,p=>td91Row(p,(vIn(p,t)?'النهارده':'بكره')+' · '+dt(p)),'مفيش صيانة النهارده ولا بكره.')+
 S('▶ جاري',R,p=>td91Row(p,dt(p)),'مفيش صيدليات جاري.')+
 S('⏳ بانتظار النواقص',W,p=>{let n=0;try{n=nqLines(p,'r').reduce((a,x)=>a+x.d,0)}catch(e){}return td91Row(p,[n?'ناقص استلام '+n+' قطعة':'',p.wn85].filter(Boolean).map(esc).join(' · '))},'مفيش.')+
 S('📝 آخر الملاحظات',N.slice(0,8),x=>`<button class="nt91" data-go="${x.p.id}"><b>${x.k} ${esc(x.p.no)}</b><span>${esc(x.s)}</span></button>`,'مفيش ملاحظات.')}

// ---------- (11) one search for everything ----------
const sn91=s=>gn89(String(s||'').replace(/(\d)\s*[×xX*]\s*(?=\d)/g,'$1x').replace(/(\d)\.(\d)/g,'$1p$2')).split(' ').map(gs89).join(' ');
function sr91Res(){const q=String(V.sq91||'').trim();if(!q)return '<p class="em">اكتب رقم صيدلية، أو اسم صنف، أو مقاس (مثال: 249 · Baby milk · 11.5×57).</p>';const W=sn91(q).split(' ').filter(Boolean);if(!W.length)return '<p class="em">اكتب حرف أو رقم.</p>';
 const num=/^\d{2,5}$/.test(q),ok=h=>{const s=sn91(h);return W.every(w=>/^\d+(p\d+)?$/.test(w)?new RegExp('(^|[^0-9p])'+w+'($|[^0-9p])').test(s):s.includes(w))},MX=30;
 const more=(n)=>n>MX?`<small class="hint">معروض ${MX} من ${n}. زوّد كلمة علشان تضيّق البحث.</small>`:'',S=(k,ti,L,f)=>L.length?`<details class="wcard" data-id="s91_${k}"${V.op['s91_'+k]!==false?' open':''}><summary><b>${ti}</b><i>${L.length}</i></summary>${L.slice(0,MX).map(f).join('')}${more(L.length)}</details>`:'';
 const byP=(a,b)=>(a.st=='مكتملة')-(b.st=='مكتملة')||String(b.mo||'').localeCompare(String(a.mo||''))||pSort(a,b);
 const P=DB.ph.filter(p=>num?String(p.no).includes(q):ok([p.no,p.name,p.ct,p.rg,p.mod].join(' '))).sort((a,b)=>(String(b.no)==q)-(String(a.no)==q)||byP(a,b)),H=HOLDL().filter(p=>num?String(p.no).includes(q):ok([p.no,p.name,p.ct].join(' ')));
 const I=[];if(!num||W[0].length<3)DB.ph.slice().sort(byP).forEach(p=>TY(p).forEach(t=>{if(t.auto||!t.z)return;(p.rows[t.id]||[]).forEach(r=>{let z='';try{z=t.z(r,p.sh)}catch(e){}if(ok(t.n+' '+z+' '+(r.nt||'')))I.push({p,t,r,z})})}));
 const X=num&&W[0].length>=3?[]:WU().filter(x=>ok([x.ty,x.nm,x.sec,x.size,x.mat,x.sh>=0?SH[x.sh]:'مشترك',x.wloc||''].join(' '))).sort((a,b)=>(+b.qty>0)-(+a.qty>0)||String(a.ty).localeCompare(String(b.ty))||a.sh-b.sh);
 const G=(MU().items||[]).filter(x=>num?String(x.ph)==q:ok([x.ph,x.ct,x.work,x.ad,x.det,x.sz,x.note].join(' '))).sort((a,b)=>String(b.dt).localeCompare(String(a.dt)));
 const h=S('p','🏥 الصيدليات',P,p=>`<button class="xrow r91" data-go="${p.id}"><span class="xn"><b>${esc(p.no)}</b></span><span class="xp"><span>${esc([p.name,p.ct].filter(Boolean).join(' · ')||RL(p))}</span><small>${esc(p.mo||'')} · ${esc(p.mod||'')} · ${esc(p.st||'')} · ${esc(SH[p.sh]||'')}</small></span>${ic('chev')}</button>`)+
 (H.length?`<div class="wcard"><b>⏸ تحت الانتظار:</b> ${H.map(p=>esc(p.no)).join('، ')}</div>`:'')+
 S('w','📦 المخزن · '+wq(X.reduce((a,x)=>a+(x.unit=='متر'?0:+x.qty||0),0))+' قطعة',X,x=>`<button class="nt91" data-w91="${x.id}"><b>${wq(x.qty)} ${esc(x.unit||'')}</b><span>${esc([x.ty,x.nm,x.sec].filter(Boolean).join(' · '))}<small><bdi dir="ltr">${esc(x.size||'')}</bdi> · ${esc(x.sh>=0?SH[x.sh]:'مشترك')}${x.mat?' · '+esc(x.mat):''}${x.wloc?' · 📍'+esc(x.wloc):''}</small></span></button>`)+
 S('i','📋 بنود الصيدليات · مطلوب '+wq(I.reduce((a,x)=>a+qn(x.r),0)),I,x=>`<button class="nt91" data-go="${x.p.id}"><b>${esc(x.p.no)}</b><span>${esc(x.t.n)} · ${esc(x.z)}<small>مطلوب ${qn(x.r)} · مستلم ${+x.r.r||0} · متنفذ ${+x.r.x||0} · ${esc(x.p.mo||'')} · ${esc(x.p.st||'')}</small></span></button>`)+
 S('m','🔧 سجل الصيانة',G,x=>`<button class="nt91" data-m91="${x.id}"><b>${esc(x.ph)}</b><span>${esc([x.work,x.ad,x.det].filter(Boolean).join(' · '))}<small>${esc(String(x.dt).split('-').reverse().join('-'))} · ×${esc(x.q)}</small></span></button>`);
 return h||`<p class="em">مفيش نتيجة لـ «${esc(q)}».</p>`}
const sr91Html=()=>`<div class="wcard"><input class="sf" id="sq91" type="search" placeholder="🔎 رقم صيدلية، صنف، أو مقاس" value="${esc(V.sq91||'')}"><small class="hint">في الصيدليات وبنودها والمخزن وسجل الصيانة. عرض فقط.</small></div><div id="sr91">${sr91Res()}</div>`;
let SRT91=0;document.addEventListener('input',e=>{if(!e.target||e.target.id!='sq91')return;V.sq91=e.target.value;clearTimeout(SRT91);SRT91=setTimeout(()=>{const r=document.getElementById('sr91');if(r){r.innerHTML=sr91Res();try{trNode(r)}catch(_){}}},180)});

// ---------- (12) minimum stock ----------
const lb91=x=>[x.ty,x.nm,x.sec].filter(Boolean).join(' · '),hasMin91=x=>x.min!==''&&x.min!=null;
// what went out to pharmacies in the last 90 days (returns taken off); suggested minimum = two weeks of use, at least 3
function sug91(){const t0=new Date(Date.now()-90*864e5).toISOString(),m={};let first=nowIso();(DB.wlog||[]).forEach(e=>{const s=String(e.src||'');if(e.at<t0||!/^(ph|mnt):/.test(s)&&s!='ret')return;if(e.at<first)first=e.at;const o=m[e.id]=m[e.id]||{n:0,q:0};if(e.typ=='out')o.n++;o.q=wq(o.q-(+e.qty||0))});
 const wk=Math.max(4,(Date.now()-new Date(first))/6048e5);return WU().filter(x=>!hasMin91(x)&&x.unit!='متر'&&x.ty!='أخرى'&&!cncIs65(x)&&!x.rol&&!x.old&&m[x.id]&&m[x.id].n>=3&&m[x.id].q>0).map(x=>({x,n:m[x.id].n,q:m[x.id].q,s:Math.max(3,Math.ceil(m[x.id].q/wk*2))})).sort((a,b)=>b.n-a.n||b.q-a.q)}
function lo91Html(){const L=WU().filter(hasMin91),B=L.filter(x=>+x.qty<=+x.min).sort((a,b)=>(a.qty-a.min)-(b.qty-b.min)),O=L.filter(x=>+x.qty>+x.min).sort((a,b)=>String(a.ty).localeCompare(String(b.ty))),ro=uStoreRO(),S=ro?[]:sug91();const lab=x=>`<span>${esc(lb91(x))}<small><bdi dir="ltr">${esc(x.size||'')}</bdi> · ${esc(x.sh>=0?SH[x.sh]:'مشترك')}${x.mat?' · '+esc(x.mat):''}</small></span>`,inp=(x)=>ro?`<b>الحد ${x.min}</b>`:`<label class="mn91">الحد<input type="number" inputmode="numeric" min="0" data-mn91="${x.id}" value="${esc(x.min)}"></label>`;
 return `<div class="wcard"><h2>📉 تحت الحد <small>(${B.length})</small></h2>${B.length?B.map(x=>`<div class="lo91">${lab(x)}<b class="c-exp">${wq(x.qty)}</b>${inp(x)}</div>`).join(''):`<small class="mu">${L.length?'✓ مفيش صنف تحت الحد.':'لسه مفيش أصناف ليها حد.'}</small>`}</div>
 ${S.length?`<div class="wcard"><h3>💡 حد مقترح <small>(${S.length} صنف)</small></h3><small class="hint">الأصناف اللي اتصرفت 3 مرات أو أكتر في آخر 90 يوم. الحد المقترح = صرف أسبوعين، وأقله 3. عدّل أي رقم، وعلّم اللي عايزه، واعتمد. مفيش حاجة بتتغير قبل الاعتماد.</small><div class="tt"><button data-al91="1">✓ علّم الكل</button><button data-al91="0">شيل العلامات</button></div>${S.map(o=>`<div class="lo91 s91"><input type="checkbox" data-ck91="${o.x.id}" aria-label="اختار">${lab(o.x)}<small class="us91">اتصرف ${wq(o.q)} في ${o.n} مرة · الرصيد ${wq(o.x.qty)}${+o.x.qty<=o.s?' <b class="c-exp">⚠ تحت الحد</b>':''}</small><label class="mn91">الحد<input type="number" inputmode="numeric" min="1" data-sg91="${o.x.id}" value="${o.s}"></label></div>`).join('')}<div class="tt sb91"><button class="pr big" data-ok91="1">✓ اعتمد المحدد</button></div></div>`:''}
 ${O.length?`<details class="wcard" data-id="lo91o"${V.op.lo91o?' open':''}><summary><b>✓ فوق الحد</b><i>${O.length}</i></summary>${O.map(x=>`<div class="lo91">${lab(x)}<b>${wq(x.qty)}</b>${inp(x)}</div>`).join('')}</details>`:''}<small class="hint">امسح رقم الحد علشان الصنف يبقى من غير حد.</small>`}
function ok91(){const C=[...document.querySelectorAll('[data-ck91]:checked')];if(!C.length)return alert('علّم صنف واحد على الأقل');const S=[];C.forEach(c=>{const i=document.querySelector('[data-sg91="'+c.dataset.ck91+'"]'),v=Math.round(+(i&&i.value)||0),x=WU().find(y=>String(y.id)==c.dataset.ck91);if(x&&v>0)S.push([x,v])});if(!S.length)return;if(!confirm('تعتمد الحد الأدنى لـ '+S.length+' صنف؟\nالرصيد نفسه مش بيتغير.'))return;
 const old=S.map(([x])=>[x,x.min]);S.forEach(([x,v])=>x.min=v);sv();snd('ok');tkRe();undoT('✓ اتحط حد لـ '+S.length+' صنف',()=>{old.forEach(([x,v])=>x.min=v==null?'':v);sv();tkRe()})}

// ---------- pages ----------
Object.assign(TABOF,{td91:'home',sr91:'',lo91:'wh'});
const _render0_91=render0;render0=function(){const G={td91:['شغل النهارده',td91Html],sr91:['بحث في كل حاجة',sr91Html],lo91:['الحد الأدنى للمخزن',lo91Html]}[V.v];if(!G)return _render0_91.apply(this,arguments);cfg();V.op=V.op||{};let h;try{h=G[1]()}catch(e){console.error(e);h='<p class="em">حصل خطأ في الشاشة دي. ابعت لـ Claude.</p>'}$('#app').innerHTML=hdr(backBtn(),G[0])+`<main class="p91">${h}</main>`};
const _homeHtml91=homeHtml;homeHtml=function(){let b='';try{const L=prt91L();if(L.length)b=`<button class="wcard pb91" data-mgo="td91"><b>🖨 محتاج طباعة</b><small>${L.map(x=>esc(x.p.no)+' ('+dT91(x.d)+'): '+x.L.reduce((a,y)=>a+y.n,0)+' قطعة').join(' · ')}</small></button>`}catch(e){}return `<div class="qk91"><button data-mgo="td91">☀️ شغل النهارده</button><button data-mgo="sr91">🔎 بحث في كل حاجة</button></div>`+b+_homeHtml91.apply(this,arguments)};
// (5) «النواقص» on top of «مراجعة»: the same total as its screen
const _rhTabs91=rhTabs;rhTabs=function(){let n=0;const mo=V.mo||MN();try{DB.ph.forEach(p=>{if(p.mo==mo)n+=nqLines(p,'x').reduce((a,x)=>a+x.d,0)})}catch(e){}return `<button class="nqb91" data-mgo="nq86"><b>📋 النواقص</b><small>شهر ${mo}</small><i>${wq(n)}</i></button>`+_rhTabs91.apply(this,arguments)};
const _whHtml91=whHtml;whHtml=function(){return _whHtml91.apply(this,arguments).replace(/<div class="alr"><small>(⚠ \d+ صنف رصيده وصل[^<]*)<\/small><\/div>/,'<button class="alr al91" data-mgo="lo91"><small>$1 اعرضهم ›</small></button>').replace('<button data-whlog="1">','<button data-mgo="lo91">📉 الحد الأدنى</button><button data-whlog="1">')};

document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.cop91){cop91Go();return}if(d.ok91){ok91();return}
 if(d.al91!=null){document.querySelectorAll('[data-ck91]').forEach(x=>x.checked=d.al91=='1');return}
 if(d.w91){const x=WU().find(y=>String(y.id)==d.w91);if(x)goV({v:'wh',op:{},dr:{},q:V.q,wf:{sh:'',t:[x.ty,x.nm,x.size].filter(Boolean).join(' ')}});return}
 if(d.m91){try{const C=MU();const x=C.items.find(y=>String(y.id)==d.m91);if(x)C.cur=mQx(x)}catch(_){}goV({v:'mnt',op:{},dr:{},q:V.q});return}});
document.addEventListener('change',e=>{const x=e.target;if(!x||!x.dataset)return;
 if(x.dataset.mn91!=null){if(uStoreRO())return;const w=WU().find(y=>String(y.id)==x.dataset.mn91);if(!w)return;const v=String(x.value).trim();w.min=v===''?'':Math.max(0,+v||0);w.at=nowIso();sv();tkRe();toastT(v===''?'✓ اتشال الحد':'✓ الحد بقى '+w.min);return}
 if(x.dataset.sg91!=null){const c=document.querySelector('[data-ck91="'+x.dataset.sg91+'"]');if(c)c.checked=true}});
const _render91=render;render=function(){const o=_render91.apply(this,arguments);try{if(V.v=='cust'&&cop91()&&!uStoreRO()){const m=document.querySelector('#app main'),k=m&&m.querySelector('.ckpi');if(k&&!m.querySelector('.cop91')){['.c-open','.c-rem'].forEach(s=>{const b=k.querySelector(s);if(b)b.textContent='—'});k.insertAdjacentHTML('afterend',`<div class="alr cop91"><label>رصيد بداية الشهر لسه ما اتكتبش<input id="cop91" type="number" inputmode="decimal" min="0" step="any" placeholder="${esc(CU().cfg.base)}"></label><button class="pr" data-cop91="1">✓ احفظ</button></div>`)}}}catch(e){console.warn('n9.1',e)}return o};
