// ---------- 4.1 (file n4.1.js) ----------
// 1) End cap suggestion from the Floor Header, only for a pharmacy marked «مخطط بخط اليد» (not binding)
// 2) letters alert: one sentence can cover a whole run of walls of the same section (its width covers them);
//    any wall can be marked «من غير حروف» so it stops counting
// 3) Mizan letters: the width field reads «عرض مكان الحروف (بين العمدان)»; «عيش الصحة» = door − 10, at most 110
// 4) Door sticker and Care for Life: asked in «مراجعة الأدوات قبل ما تمشي» (موجود / محتاج تغيير), no alert
// 5) «بند مكرر» skips reserve rows (احتياطي)
// 6) preparation list: the reserve bag per shelf type (except Old Turkish)
// 7) letters height: below a 30 cm layout band = one line (was 28)
// 8) a pharmacy file can carry plan attachments (_files), saved on import
const isRes41=r=>/احتياطي/.test((r&&r.nt)||'');
// ---- 7) letters height
alLh33=function(H){H=+H||0;if(H>=58)return 45;if(H>=48)return 40;if(H>=43)return 35;if(H>=30)return Math.floor(H-8);return null};
// ---- 3) health room outside letters
hoW33=function(doorW){if(!(doorW>0))return 100;return Math.min(110,Math.max(20,doorW-10))};
const _hrOpen41=hrOpen;hrOpen=function(){const r=_hrOpen41.apply(this,arguments);try{document.querySelectorAll('.csh small.hint,.cshb small.hint,main small.hint').forEach(h=>{if(/وأقصاها 100/.test(h.textContent))h.textContent=h.textContent.replace('وأقصاها 100','وأقصاها 110')})}catch(e){console.warn(e)}return r};
setTimeout(()=>{try{const a=T.find(x=>x.id=='al'),f=a&&a.f.find(y=>y.k=='tw');if(f){const l0=f.l;Object.defineProperty(f,'l',{configurable:true,get(){const d=(V.dr||{}).al;return d&&d.sec=='Mizan'?'عرض مكان الحروف (بين العمدان) — سم':l0}})}}catch(e){console.warn(e)}},0);
// ---- 2) letters: runs of walls + «من غير حروف»
alWalls33=(function(f){return function(p){return f(p).filter(w=>!w.nl41)}})(alWalls33);
alMissing33=function(p){const W=alWalls33(p),A=((p.rows||{}).al||[]).filter(r=>!r.cx&&LSEC33.includes(r.sec)),left={};A.forEach(r=>{left[r.sec]=left[r.sec]||[];left[r.sec].push({tw:+r.tw||0,q:+r.q||1})});
 const open=[];W.forEach(w=>{let n=+w.q||1;(left[w.sec]||[]).forEach(a=>{if(n&&a.q&&a.tw==+w.w){const u=Math.min(n,a.q);a.q-=u;n-=u}});for(let i=0;i<n;i++)open.push(w)});
 // a sentence wider than one wall covers the next walls of its section while their widths fit in it (one run = one sentence)
 const miss=[];Object.keys(left).concat(open.map(w=>w.sec)).filter((s,i,a)=>a.indexOf(s)==i).forEach(sec=>{const O=open.filter(w=>w.sec==sec).sort((a,b)=>+b.w-+a.w),L=(left[sec]||[]).filter(a=>a.q>0).sort((a,b)=>b.tw-a.tw);
  L.forEach(a=>{while(a.q>0&&O.length){let room=(a.tw||0)+10,took=0;for(let i=0;i<O.length;){if(+O[i].w<=room||!took){room-=+O[i].w;O.splice(i,1);took++}else i++}a.q--}});O.forEach(w=>miss.push({w,n:1}))});
 const M=[];miss.forEach(m=>{const o=M.find(x=>x.w===m.w);if(o)o.n++;else M.push(m)});return M};
// ---- 5) duplicates skip reserve rows
const _alerts41=alerts;alerts=function(p){const a=_alerts41.apply(this,arguments);try{const R=p.rows||{},keep=new Set();
 TY(p).forEach(t=>{if(!t.f)return;const seen={};(R[t.id]||[]).forEach(r=>{if(isRes41(r))return;const g=JSON.stringify(t.f.filter(f=>f.k!='q'&&f.k!='nt').map(f=>r[f.k]));if(seen[g])keep.add(`${t.n}: بند مكرر (${r.nm||r.it||r.sec||''})`);seen[g]=1})});
 return a.filter(x=>!/: بند مكرر \(/.test(x)||keep.has(x))}catch(e){console.warn(e);return a}};
// ---- 1) End cap suggestion
const EC41=[[['Baby milk'],'Baby','Baby milk · حليب الطفل',1],[['Baby food'],'Baby','Baby Food · طعام الطفل',1],[['Baby wipes'],'Baby','Baby wipes · مناديل الطفل'],[['Baby Bath Essentials'],'Baby','Baby Bath · مستلزمات حمام الطفل'],
 [['Feminine Napkins'],'Personal','Feminine care · العناية النسائية'],[['Feminine Hair Removers','Feminine Blades & Razors'],'Personal','Hair removers · مزيل الشعر'],[['Razors & Blades','Condoms & Lubes','Pre & Post Shave Care'],'Personal','Men care · العناية بالرجل'],
 [['Toothbrushes','Complete Care','Mouthwash'],'Personal','Oral care · العناية بالفم'],[['Deodorant Spray','Deodorant Stick','Deodorant Roll On'],'Personal','Deodorant · مزيل عرق'],
 [['Strong H Vitamins'],'Health','Vitamins · فيتامينات'],[['Pain Killers','Cough & Cold','Digestive Care','Topical Preparation'],'Health','OTC · أدوية لا وصفية'],[['First aid'],'Health','First aid · الاسعافات الاولية'],
 [['Muscle & Joints Supp'],'Health','Medical supports · الدعامات الطبية'],[['Healthy food'],'Health','Healthy food · الأغذية الصحية'],[['Geriatric care'],'Health','Geriatric care · العناية بالمسنين'],
 [['Hair Care Routine','Hair Cleansing & Moisturizing'],'Beauty','Hair care · عناية بالشعر'],[['Cleansers & Moisturizers','Brightening & Radiance'],'Beauty','Skin care · العناية بالبشرة'],
 [['Complete skin care','Professional Hair Care'],'Beauty','Complete hair & skin · العناية المتكاملة']];
function ec41Sug(p){const R=p.rows||{},F=(R.fh||[]).filter(r=>!r.cx&&!isRes41(r)).map(r=>r.nm),E=(R.ec||[]).filter(r=>!r.cx).map(r=>r.nm);
 return EC41.map((x,i)=>({i,from:x[0].filter(n=>F.includes(n)),sec:x[1],nm:x[2],big:!!x[3]})).filter(x=>x.from.length&&!E.includes(x.nm)&&(EC[x.sec]||[]).includes(x.nm))}
function ec41Box(p){const on=!!p.hd41,S=on?ec41Sug(p):[];return `<div class="ec41 ph"><div class="tt"><button class="${on?'pr':''}" data-hd41="1">${on?'✓ ':''}✍️ المخطط بخط اليد: اقترح End cap</button></div>${on?(S.length?`<small class="hint">اقتراح بس، مش إلزامي (ممكن الطرف عليه سايد أكريليك أو جندولة).</small><div style="display:grid;gap:4px">${S.map(x=>`<button data-ec41add="${x.i}" style="white-space:normal;max-width:100%;text-align:start">➕ ${esc(x.nm.split(' · ')[0])} ${x.big?'(كبير)':''} <small>· من ${esc(x.from.join('، '))}</small></button>`).join('')}</div>`:'<small class="hint">✓ مفيش End cap ناقص من الـ Floor Header.</small>'):''}</div>`}
function ec41Add(p,i){const x=EC41[i];if(!x)return;const Z=SZ('ec.'+p.sh)||[],sz=(x[3]?Z.find(z=>/^كبير/.test(z)):Z.find(z=>/^صغير/.test(z)))||Z[0]||'';(p.rows.ec=p.rows.ec||[]).push({sec:x[1],sz,nm:x[2],q:1,_i:rid39()});p.modAt=nowIso()}
// ---- 2b) walls without letters box
function nl41Box(p){const WS=(p.rows||{}).ws||[],ix=w=>WS.indexOf(w),M=alMissing33(p),N=WS.filter(w=>w.nl41&&!w.cx);if(!M.length&&!N.length)return '';
 return `<div class="nl41 ph"><small><b>🔤 حيطان من غير حروف:</b> لو الحيطة دي مكملة لحيطة عليها جملة، الجملة الأعرض بتغطيها لوحدها.</small>${M.map(m=>`<div class="tt"><small>${esc(m.w.sec)} · ${esc(m.w.h)}×${esc(m.w.w)}${m.n>1?' ×'+m.n:''}</small><button data-nl41="${ix(m.w)}">من غير حروف</button></div>`).join('')}${N.map(w=>`<div class="tt"><small>✓ ${esc(w.sec)} · ${esc(w.h)}×${esc(w.w)} من غير حروف</small><button data-nl41="${ix(w)}">رجّعها</button></div>`).join('')}</div>`}
// ---- 4) ask in the tools check before leaving
const Q41=[['ds','Door sticker','ds',()=>({sz:'صغير 100×5',q:1})],['c4','ستيكر الهواية (Care for Life)','c4',()=>({sz:'صغير 40×100',q:1})]];
const _tlDraw41=tlDraw;tlDraw=function(){const r=_tlDraw41.apply(this,arguments);try{const p=DB.ph.find(x=>x.id==TLS.pid),b=document.querySelector('.csh .cshb');if(p&&b&&!b.querySelector('.q41')){const A=p.q41||{};
 const h=`<div class="q41"><small class="hint"><b>اسأل قبل ما تمشي:</b> موجود ولا محتاج تغيير؟</small>${Q41.map(([k,t])=>`<div class="tt"><small>${t}</small><button class="${A[k]=='ok'?'pr':''}" data-q41="${k}:ok">موجود</button><button class="${A[k]=='chg'?'pr':''}" data-q41="${k}:chg">محتاج تغيير</button></div>`).join('')}</div>`;
 const rr=b.querySelector('.cshr');if(rr)rr.insertAdjacentHTML('beforebegin',h);else b.insertAdjacentHTML('beforeend',h)}}catch(e){console.warn(e)}return r};
// ---- 6) reserve bag per shelf type
const KIT41=[['Personal','Feminine Napkins',2],['Personal','Complete Care',1],['Personal',"Men's Hair Coloration",1],['Personal','Body Mists',1],['Personal','Razors & Blades',1],['Personal','Sanitizers & Antiseptic Wipes',1],['Personal','BODY LOTION',1],['Personal','Body Cream',1],
 ['Health','Pain Killers',1],['Health','Cough & Cold',1],['Health','Digestive Care',1],['Health','Topical Preparation',1],['Health','Strong H Vitamins',2],['Health','Home Care Ess',1],
 ['Beauty','Professional Hair Care',1],['Beauty','Complete skin care',1],['Beauty','Brightening & Radiance',1],['Beauty','Cleansers & Moisturizers',1],['Beauty','Beauty accessories',1],['Beauty','Lip Care',1]];
function kit41Html(){try{const mo=V.pm||V.xm||MN(),P=DB.ph.filter(p=>p.mo==mo&&p.st!='مكتملة'&&!isMnt(p)),SHN={0:'تركي عادي / يوناني',4:'تركي عادي / يوناني',1:'تركي جديد',3:'أوكراني'},G=[...new Set(P.map(p=>+p.sh).filter(s=>s!==2&&SHN[s]))].map(s=>SHN[s]).filter((s,i,a)=>a.indexOf(s)==i);if(!G.length)return '';
 const n=KIT41.reduce((a,x)=>a+x[2],0);return `<details class="wcard kit41"><summary>🎒 شنطة الاحتياطي (${n} Floor Header لكل نوع رف): ${G.map(esc).join(' · ')}</summary><small class="hint">بتبقى معاك في الخامات، مش جوه الصيدلية. ولو اتسجلت جوه صيدلية بتتعلم «احتياطي». التركي القديم مالوش شنطة لأنه بيحتاج تركيب.</small><div style="display:grid;gap:2px">${KIT41.map(x=>`<small>• ${esc(x[1])} <b>${x[2]}</b> <span style="opacity:.6">${esc(x[0])}</span></small>`).join('')}</div></details>`}catch(e){console.warn(e);return ''}}
// ---- rendering
const _render041=render0;render0=function(){const out=_render041.apply(this,arguments);try{
 if(V.v=='ph'){const p=curP();if(p&&uEditP(p)){
  const d=document.querySelector('details[data-id="ec"]');if(d&&!d.querySelector('.ec41')){const s=d.querySelector('summary');if(s)s.insertAdjacentHTML('afterend',ec41Box(p))}
  const a=document.querySelector('details[data-id="al"]');if(a&&!a.querySelector('.nl41')){const h=nl41Box(p);const s=a.querySelector('summary');if(h&&s)s.insertAdjacentHTML('afterend',h)}}}
 if(V.v=='prep'){const m=document.querySelector('main');if(m&&!m.querySelector('.kit41')){const h=kit41Html();if(h){const c=m.querySelector('.chip26');if(c)c.insertAdjacentHTML('afterend',h);else m.insertAdjacentHTML('afterbegin',h)}}}
}catch(e){console.warn(e)}return out};
const _v24Click41=v24Click;v24Click=function(d,b){
 if(d.hd41){const p=curP();if(p){p.hd41=p.hd41?0:1;p.modAt=nowIso();sv();render()}return 1}
 if(d.ec41add!=null){const p=curP();if(p){ec41Add(p,+d.ec41add);sv();render();toastT('✓ اتضاف End cap')}return 1}
 if(d.nl41!=null){const p=curP();if(p){const w=((p.rows||{}).ws||[])[+d.nl41];if(w){w.nl41=w.nl41?0:1;if(!w.nl41)delete w.nl41;p.modAt=nowIso();sv();render()}}return 1}
 if(d.q41&&typeof TLS!='undefined'&&TLS){const p=DB.ph.find(x=>x.id==TLS.pid);if(p){const [k,v]=d.q41.split(':'),q=Q41.find(x=>x[0]==k);p.q41=p.q41||{};p.q41[k]=v;
   if(v=='chg'&&q&&!((p.rows||{})[q[2]]||[]).some(r=>!r.cx)){p.rows[q[2]]=p.rows[q[2]]||[];p.rows[q[2]].push(Object.assign(q[3](),{_i:rid39()}));toastT('✓ اتضاف '+q[1])}
   p.modAt=nowIso();svq();tlDraw()}return 1}
 return _v24Click41(d,b)};
setTimeout(()=>{try{PHEDIT.push('hd41','ec41add','nl41')}catch(e){console.warn(e)}},0);
// ---- 8) pharmacy file with plan attachments: {"ph":[…], "_files":{"<no>|<mo>|<slot>":"data:…"}}; the slot meta comes in ph[].att
const _phImpGo41=phImpGo;phImpGo=function(q,fn){const F=q&&q._files,w0=((DB.cfg.piLog||[])[0]||{}).wi;if(F)delete q._files;const r=_phImpGo41.apply(this,arguments);
 if(F&&((DB.cfg.piLog||[])[0]||{}).wi!=w0){(async()=>{let n=0;for(const k of Object.keys(F)){const [no,mo,slot]=k.split('|'),p=DB.ph.find(x=>String(x.no)==no&&(!mo||x.mo==mo));if(!p||!/^(plan|plan2|xls)$/.test(slot))continue;
   try{const b=await (await fetch(F[k])).blob();if(await idbSet(attKey(p.id,slot),b)){p.att=p.att||{};const z=(q.ph||[]).find(x=>String(x.no)==no&&(!mo||x.mo==mo));p.att[slot]=Object.assign({n:slot+'.jpg',t:b.type,sz:b.size,rev:'',at:nowIso()},((z||{}).att||{})[slot]||{});n++}}catch(e){console.warn(e)}}
  if(n){sv();render();toastT('✓ اتحفظ '+n+' مخطط مرفق')}})()}return r};
