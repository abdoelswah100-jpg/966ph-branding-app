// ================= 0.8.5 (Abdullah 2026-12-21 09:33 «نفذ» — items 1–7 of «تحديثات مطلوبة للنسخة 0.8.5» + review of 0.8.4) =================
// (1) maintenance tab: location + Al-Dawaa site links on every maintenance line and card
// (2) 4th status «بانتظار النواقص» ⏳ with «what are you waiting for» line
// (3) row mark «🏪 الصيدلية وفّرتها»: stays in reports, leaves pulls / shortages, warehouse pull given back
// (4) same name + size from other shelf types / materials offered in «📦 من المخزن»
// (5) Side Acrylic Shelves Floor / Wall: the side (يمين / يسار) is part of the warehouse item; old items without a side still serve
// (6) checked: the 682 Vitamins pull is in the log (12-12 12:44, prep list) — no code change
// (7) «📥 ملفات من Claude»: files named 966-in-*.json in the Drive folder, read with drive.readonly, preview + one tap
// review 0.8.4: «↩ رجع المخزن» only when the transfer really changed p.whT

// ---------- (2) status ----------
const WN85='بانتظار النواقص';
if(!ST.includes(WN85))ST.splice(2,0,WN85);SC[WN85]='#6D28D9';
const _mStats85=mStats;mStats=function(L){const S=_mStats85.apply(this,arguments);S.w=(L||[]).filter(p=>p.st==WN85).length;return S};
const wnDays85=p=>p.wn85at?Math.max(0,Math.floor((Date.now()-new Date(p.wn85at))/864e5)):null;
const wnLine85=p=>p&&p.st==WN85?`<div class="wn85">⏳ مستني: ${esc(p.wn85||'—')}${wnDays85(p)!=null?` · من ${wnDays85(p)} يوم`:''}</div>`:'';
const _pCard85=pCard;pCard=function(p){const h=_pCard85.apply(this,arguments);try{const w=wnLine85(p);if(w)return h.replace(/<\/div>\s*$/,w+'</div>')}catch(e){}return h};
document.addEventListener('change',e=>{const x=e.target;if(!x||!['cst','rvst'].includes(x.id))return;const p=x.id=='cst'?curP():(typeof rvP=='function'?rvP():null)||curP();if(!p)return;
 if(x.value==WN85){const v=prompt('إيه اللي مستنيه؟ (طباعة، أكريليك، مسامير، أي توريد)',p.wn85||'');if(v===null){e.stopImmediatePropagation();x.value=p.st;return}p.wn85=String(v).trim();if(p.st!=WN85)p.wn85at=nowIso()}},true);

// ---------- (3) the pharmacy supplied it ----------
const pf85=r=>!!(r&&r.pf85);
const _prepRows85=prepRows;prepRows=function(){return _prepRows85.apply(this,arguments).filter(x=>!pf85(x.r))};
const _nqLines85=nqLines;nqLines=function(){return _nqLines85.apply(this,arguments).filter(x=>!pf85(x.r))};
nl84Due=function(p){return wq((p.rows&&p.rows.ab||[]).filter(r=>isNl84(r)&&!r.cx&&!pf85(r)&&stD(r.stt)!='تركيب فقط').reduce((a,r)=>a+Math.max(0,Math.min(qn(r),+r.x||0)-(+r.wf||0)),0))};
function pf85Back(p,t,r){let P=[];try{P=whParts(t,r,p.sh)||[]}catch(e){}const sh=rsh(r,p.sh),L=[];const wf=+r.wf||0;
 P.forEach(y=>{let n=0;if(y.pk)n=+r['wfp'+y.pk]||0;else n=wf*(+y.f||0)+(y.ep?(+r['wx'+y.ep]||0):0);n=wq(n);if(n>0)L.push({y:Object.assign({},y,{sh:NOSH.includes(t.id)?-1:sh}),n})});return L}
function pf85Go(tid,i){const p=curP();if(!p||!uEditP(p))return;const t=T.find(x=>x.id==tid),r=(p.rows[tid]||[])[+i];if(!r)return;
 if(r.pf85){if(!confirm('تشيل علامة «الصيدلية وفّرتها»؟ البند هيرجع للسحب والنواقص (اللي اترجّع للمخزن مش هيتسحب تاني لوحده).'))return;delete r.pf85;p.modAt=nowIso();sv();render();return}
 const B=pf85Back(p,t,r),tot=wq(B.reduce((a,x)=>a+x.n,0));let back=false;
 if(tot>0)back=confirm('البند ده اتسحب له '+tot+' قطعة من المخزن.\n\n«موافق» = يرجعوا المخزن (الصيدلية وفّرته)\n«إلغاء» = سيبهم زي ما هم');
 try{snap('قبل «الصيدلية وفّرتها» · '+p.no)}catch(e){}
 if(back){B.forEach(x=>whAdd(x.y,x.n,'in','ret','🏪 الصيدلية وفّرتها · رجوع سحب · صيدلية '+p.no));const wf=+r.wf||0;r.r=Math.max(0,wq((+r.r||0)-wf));['wf','wxh','wxs','wxa','wfpR','wfpL'].forEach(k=>{if(r[k]!=null)r[k]=0})}
 r.pf85={at:nowIso(),ret:back?tot:0};p.modAt=nowIso();sv();snd('ok');render();toastT('🏪 اتعلّم «الصيدلية وفّرتها»'+(back?' · رجع '+tot+' للمخزن':''))}

// ---------- (4) same size, other shelf type / material ----------
const sz85=v=>String(v||'').replace(/\s+/g,'').replace(/[xX*]/g,'×');
const _whFromOpts85=whFromOpts;whFromOpts=function(p,t,r){const o=_whFromOpts85.apply(this,arguments)||[];try{if(!p||p._wh||p._rc||!t||['eg','al','ga','ws','ab'].includes(t.id)||pf85(r))return o;const need=Math.max(0,qn(r)-(+r.r||0));if(!need)return o;
  const P=(whParts(t,r,p.sh)||[]).filter(y=>!y.pk);if(P.length!=1||+P[0].f!==1)return o;const y=P[0],ids=new Set(o.map(x=>x.id).filter(Boolean)),k0=whKey0(y);
  WU().filter(x=>+x.qty>=1&&!x.old&&!x.rol&&!cncIs65(x)&&x.ty==y.ty&&nk(x.nm)==nk(y.nm)&&nk(x.sec)==nk(y.sec)&&sz85(x.size)==sz85(y.size)&&whKey0(x)!=k0&&!ids.has(x.id)).sort((a,b)=>(+b.qty)-(+a.qty)).forEach(x=>{const n=Math.min(need,Math.floor(+x.qty+1e-9));if(n>0)o.push({k:'a',id:x.id,n,near:1,txt:`🔁 نفس المقاس من ${x.sh>=0?SH[x.sh]:'مخزن مشترك'}${nk(x.mat)!=nk(y.mat)?' · '+esc(x.mat||''):''}: ${n} قطعة ${esc(x.size)} (فيه ${wq(x.qty)})`})})}catch(e){console.warn('alt85',e)}return o};

// ---------- (5) side in the warehouse item ----------
const SDT85=['saf','saw'],SDN85=['يمين','يسار'],SDTY85=()=>SDT85.map(id=>(T.find(x=>x.id==id)||{}).n).filter(Boolean);
const _whParts85=whParts;whParts=function(t,r){const L=_whParts85.apply(this,arguments);try{if(t&&SDT85.includes(t.id)&&r&&SDN85.includes(r.sd))L.forEach(y=>{if(!y.nm)y.nm=r.sd})}catch(e){}return L};
const _whPool85=whPool;whPool=function(y){const B=_whPool85.apply(this,arguments);try{if(y&&SDN85.includes(y.nm)&&SDTY85().includes(y.ty)){const z=Object.assign({},y,{nm:''}),k0=whKey0(z),ids=new Set(B.map(x=>x.id));WU().forEach(x=>{if(+x.qty>0&&!ids.has(x.id)&&whKey0(x)==k0)B.push(x)})}}catch(e){}return B};
function sd85Fix(){if(!DB||!DB.ph)return;DB.ph.forEach(p=>{if(p.m85s||!p.whT)return;p.m85s=1;const D=p.whT,old=Object.keys(D).filter(k=>{const a=k.split('|');return SDTY85().includes(a[1])&&a[2]===''});if(!old.length)return;let S={};try{S=whSurplus(p)}catch(e){return}
  old.forEach(k=>{const a=k.split('|');const C=Object.keys(S).filter(n=>{const b=n.split('|');return b[0]==a[0]&&b[1]==a[1]&&SDN85.includes(b[2])&&b.slice(3).join('|')==a.slice(3).join('|')});if(!C.length)return;let q=+(D[k]||{}).q||0;const base=D[k];delete D[k];
   C.forEach((n,j)=>{const take=j==C.length-1?q:Math.min(q,S[n].q);if(take<=0)return;D[n]=Object.assign({},base,S[n],{q:wq((+(D[n]||{}).q||0)+take)});q=wq(q-take)})})})}
const sdMiss85=()=>WU().filter(x=>SDTY85().includes(x.ty)&&!SDN85.includes(x.nm)&&!x.old);
const _whImpOk85=whImpOk;whImpOk=function(x){if(x&&SDTY85().includes(x.ty)&&!x.old&&!SDN85.includes(x.nm))return false;return _whImpOk85.apply(this,arguments)};

// ---------- (7) inbox from Claude ----------
const RO85='https://www.googleapis.com/auth/drive.readonly';let RT85=null,IN85=null,IN85E='';
const inS85=()=>{DB.cfg.in85=DB.cfg.in85||{done:[]};return DB.cfg.in85};
async function ro85Tok(ia){if(RT85&&Date.now()<RT85.exp)return RT85.t;
 if(CAPN()){const P=CP('DriveAuth');if(!P)throw new Error('مفيش ربط Google');const r=await P.authorize({interactive:!!ia,scope:RO85});if(r&&r.need){const e=new Error('need');e.need=1;throw e}
  const sc=(r.scopes||[]).join(' ');if(sc&&!/drive\.readonly|auth\/drive(\s|$)/.test(sc)){const e=new Error('جوجل ما اداش صلاحية القراية');e.scope=1;throw e}RT85={t:r.token,exp:Date.now()+50*60e3};return RT85.t}
 if(GWEB()){try{const o=JSON.parse(localStorage.getItem('966gwr')||'null');if(o&&o.exp>Date.now()+60e3){RT85={t:o.t,exp:o.exp};return o.t}}catch(e){}if(!ia){const e=new Error('need');e.need=1;throw e}await gwLoad();
  return await new Promise((ok,no)=>{const c=google.accounts.oauth2.initTokenClient({client_id:GWID,scope:RO85,callback:r=>{if(r&&r.access_token){const exp=Date.now()+((+r.expires_in||3600)-120)*1000;try{localStorage.setItem('966gwr',JSON.stringify({t:r.access_token,exp}))}catch(e){}RT85={t:r.access_token,exp};ok(r.access_token)}else no(new Error((r&&(r.error_description||r.error))||'ما نجحش'))},error_callback:e=>no(new Error((e&&e.type)||'ما نجحش'))});c.requestAccessToken({prompt:''})})}
 throw new Error('مفيش ربط Google على الجهاز ده')}
async function in85F(path,ia,again){const t=await ro85Tok(ia);const r=await fetch(GDA+path,{headers:{Authorization:'Bearer '+t}});if(r.status==401&&!again){RT85=null;try{localStorage.removeItem('966gwr')}catch(e){}try{const P=CP('DriveAuth');if(P)await P.clearToken({token:t})}catch(e){}return in85F(path,ia,1)}if(!r.ok)throw new Error('Drive '+r.status);return r}
async function in85Check(ia){try{if(!navigator.onLine)return;const st=gdS();if(!(st.on||st.fid)&&!ia)return;const fid=await gdFolder();
  const r=await in85F('drive/v3/files?pageSize=100&orderBy=createdTime desc&fields=files(id,name,size,createdTime)&q='+gdQ("'"+fid+"' in parents and name contains '966-in-' and trashed=false"),ia);
  const done=new Set(inS85().done);IN85=((await r.json()).files||[]).filter(f=>/^966-in-.*\.json$/i.test(f.name)&&!done.has(f.id));IN85E='';inS85().at=nowIso()}
 catch(e){IN85E=e.need?'need':e.scope?'scope':String(e.message||e).slice(0,120);if(e.need)IN85=null}in85Draw()}
async function in85Open(id){const f=(IN85||[]).find(x=>x.id==id);if(!f)return;try{const r=await in85F('drive/v3/files/'+id+'?alt=media',true);const text=await r.text();in85Done(id);si84Feed({name:f.name,text});toastT('📥 من Claude: '+f.name)}catch(e){alert('ما قدرتش أفتح الملف: '+(e.message||e))}}
function in85Done(id){const s=inS85();if(!s.done.includes(id))s.done.unshift(id);s.done=s.done.slice(0,300);IN85=(IN85||[]).filter(x=>x.id!=id);sv();in85Draw()}
function in85Html(){if(IN85E=='need'||IN85E=='scope')return `<div class="in85 np"><b>📥 ملفات من Claude</b><small>${IN85E=='scope'?'جوجل ما اداش صلاحية قراية الملفات. جرّب تاني، ولو ما نفعش ابعت الملف على واتساب وافتحه بالتطبيق.':'علشان التطبيق يشوف الملفات اللي Claude بيحطها في فولدر 966Ph Backups، محتاج موافقة جوجل مرة واحدة (قراية بس). ممكن يظهر «التطبيق مش موثّق»: اختار متابعة.'}</small><div class="tt"><button class="pr" data-in85a="1">🔓 اسمح بالقراية</button></div></div>`;
 if(!IN85||!IN85.length)return '';return `<div class="in85 np"><b>📥 ملفات من Claude (${IN85.length})</b>${IN85.map(f=>`<div class="in85r"><span><bdi dir="ltr">${esc(f.name.replace(/^966-in-/i,'').replace(/\.json$/i,''))}</bdi><small>${fd(f.createdTime)}</small></span><button class="pr" data-in85o="${esc(f.id)}">📥 افتح</button><button data-in85x="${esc(f.id)}" title="تجاهل">✕</button></div>`).join('')}<small>«افتح» بيعرض المعاينة الأول، والملف مش بيتدخل غير بعد الاعتماد.</small></div>`}
function in85Draw(){document.querySelectorAll('.in85').forEach(x=>x.remove());const h=in85Html();if(!h)return;const m=document.querySelector('#app main');if(!m)return;if(['home','bk'].includes(V.v))m.insertAdjacentHTML('afterbegin',h)}
setTimeout(()=>in85Check(false),5000);setInterval(()=>{if(document.visibilityState=='visible')in85Check(false)},10*60e3);document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='visible'&&(!inS85().at||Date.now()-new Date(inS85().at)>120e3))in85Check(false)});

// ---------- review 0.8.4: returned mark only when the transfer happened ----------
whApply=(function(prev){return function(){const p=curP(),before=p?JSON.stringify(p.whT||{}):'';const L=[];try{if(p)TY(p).forEach(t=>(p.rows[t.id]||[]).forEach(r=>{if((r.cx||isSp82(r))&&!r.rt84&&Math.min(qn(r),+r.r||0)-(+r.x||0)>0)L.push(r)}))}catch(e){}
 const out=_whApply84.apply(this,arguments);try{if(p&&L.length&&JSON.stringify(p.whT||{})!==before){const at=nowIso();L.forEach(r=>r.rt84=at);sv()}}catch(e){}return out}})(whApply);

// ---------- clicks ----------
document.addEventListener('click',e=>{const t=e.target;if(!t||!t.closest)return;const ml=t.closest('.ml85');if(ml){const tr=ml.closest('[data-med]');if(tr){const v=tr.getAttribute('data-med');tr.removeAttribute('data-med');setTimeout(()=>tr.setAttribute('data-med',v),0)}}},true);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.pf85){const[tid,i]=d.pf85.split(':');pf85Go(tid,i);return}
 if(d.in85a){in85Check(true);return}if(d.in85o){in85Open(d.in85o);return}if(d.in85x){if(confirm('تتجاهل الملف ده؟ مش هيظهر تاني.'))in85Done(d.in85x);return}
 if(d.sd85){const L=sdMiss85();sh83(`<b>⚠ سايد من غير جهة في المخزن (${L.length})</b><small>الجهة (يمين / يسار) بقت جزء من الصنف. القطع دي بتتسحب لأي جهة لحد ما تتحدد. ابعت لـ Claude جهة كل قطعة ويعملك ملف.</small><div class="sc"><table><tr><th>النوع</th><th>القسم</th><th>المقاس</th><th>الرف</th><th>العدد</th></tr>${L.map(x=>`<tr><td>${esc(x.ty)}</td><td>${esc(x.sec||'—')}</td><td>${esc(x.size)}</td><td>${x.sh>=0?SH[x.sh]:'—'}</td><td>${wq(x.qty)}</td></tr>`).join('')}</table></div><div class="cshr"><button data-csx83="1">قفل</button></div>`);return}});

// ---------- render hooks ----------
let SD85=0;const _render85=render;render=function(){const r=_render85.apply(this,arguments);try{const m=document.querySelector('#app main'),p=curP();
 if(!SD85&&DB&&DB.ph){SD85=1;try{sd85Fix()}catch(e){console.warn('sd85',e)}}
 in85Draw();
 if(V.v=='ph'&&p&&m){const ro=uStoreRO()||!uEditP(p);document.querySelectorAll('.rw .bt button[data-ed]').forEach(b=>{const[tid,i]=b.dataset.ed.split(':'),rw=(p.rows[tid]||[])[+i];if(!rw)return;const sp=b.closest('.rw').querySelector('span');
   if(rw.pf85&&sp&&!sp.querySelector('.pf85t'))sp.insertAdjacentHTML('beforeend',`<small class="rshc pf85t">🏪 الصيدلية وفّرتها${rw.pf85.ret?' · رجع '+rw.pf85.ret+' للمخزن':''}</small>`);
   if(!ro&&!b.parentElement.querySelector('[data-pf85]'))b.insertAdjacentHTML('beforebegin',`<button data-pf85="${tid}:${i}" title="الصيدلية وفّرتها">${rw.pf85?'↺ 🏪':'🏪 وفّرتها'}</button>`)});
  const h=m.querySelector('.phhd,.pc-top');if(p.st==WN85&&!m.querySelector('.wn85'))(m.querySelector('.pinfo')||m.firstElementChild).insertAdjacentHTML('beforebegin',wnLine85(p))}
 if(V.v=='month'&&!document.querySelector('.m-wn85')){const run=document.querySelector('.m-run[data-mf]');if(run){const mo=V.mo||MN();const n=DB.ph.filter(q=>q.mo==mo&&q.st==WN85).length;run.insertAdjacentHTML('afterend',`<div class="m-run m-wn85${V.mf==WN85?' on':''}" data-mf="${WN85}"><small>${WN85}:</small><b>${n}</b></div>`)}}
 if(V.v=='mnt'){const I=(MU().items||[]);document.querySelectorAll('tr[data-med]').forEach(tr=>{if(tr.querySelector('.ml85'))return;const x=I.find(y=>String(y.id)==tr.dataset.med);const no=x?x.ph:(tr.cells[1]&&tr.cells[1].querySelector('b')||{}).textContent;if(!no)return;const q=mPh(no),c=tr.cells[1];if(!c)return;
   c.insertAdjacentHTML('beforeend',`<div class="ml85 np">${q&&q.loc?`<a href="${esc(q.loc)}" target="_blank" rel="noopener" title="فتح الموقع">📍</a>`:q?`<button data-addloc="${q.id}" title="أضف الموقع">📍+</button>`:''}<a href="${esc(DAWAA(no))}" target="_blank" rel="noopener" data-dcopy="${esc(no)}" title="موقعها على موقع الدواء">🌐</a></div>`)});
  document.querySelectorAll('.locs').forEach(l=>{if(l.querySelector('[data-dcopy]'))return;const c=l.closest('[data-open],[data-go],.pcard,.card');const id=c&&(c.dataset.open||c.dataset.go);const q=id?DB.ph.find(z=>String(z.id)==String(id)):null;if(q)l.insertAdjacentHTML('beforeend',`<a class="locb" href="${esc(DAWAA(q.no))}" target="_blank" rel="noopener" data-dcopy="${esc(q.no||'')}">${ic('globe')}موقع الدواء</a>`)})}
 if(V.v=='wh'&&!document.querySelector('[data-sd85]')){const n=sdMiss85().length;const at=document.querySelector('.whst');if(n&&at)at.insertAdjacentHTML('afterend',`<div class="alr np"><small>⚠ ${n} صنف سايد أكريليك من غير جهة (يمين / يسار).</small> <button data-sd85="1">اعرضهم</button></div>`)}
 }catch(e){console.warn('n8.5',e)}return r};
