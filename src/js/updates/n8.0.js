// ================= 0.8.0 (approved by Abdullah 2026-12-16, all 10 items) =================
// (1) QR text with extra characters (Al-Romansiah invoice: «\/» instead of «/») is cleaned before reading
// (2) photo/PDF with no QR vs. a QR that is not an invoice get different messages
// (3)(9) «انتقل لـ» jump bar on the pharmacy page, review, execution, receiving checklist, summary, inventory, «فرق الرف» and waste
// (4) «اتنفذ الكل / استلمت الكل» asks first, and «↩ تراجع» (also after «تصفير الكل») puts back the exact old numbers
// (5) a new invoice is dated today (a date read from the QR is kept); it still goes to the open custody month
// (6) «🚚 حطهم في العربية» list for pharmacies pulled before 0.7.8 (built from what is received; no stock change, no wlog line)
// (7) inventory grouped by type (closed until opened; counts kept), movements log in batches
// (8) «الباقي فقط» in execution and receiving checklists (view only)
// (10) one quiet line on the home screen for maintenance past its date and not completed

// ---------- (1)(2) QR ----------
let QR80=null;// raw text of the last code that was read but is not an invoice
const _zatca80=zatca;zatca=function(s){const raw=String(s==null?'':s),r=_zatca80(raw.replace(/[^A-Za-z0-9+\/=_-]/g,''));if(!r&&raw.trim())QR80=raw;return r};
cFromImages=async function(files){const Q=[];const t=toast(`<span>جاري قراءة ${files.length} ملف…</span>`);try{for(const f of files){const pdf=isPdfF(f);if(pdf&&f.size>CPMAX){alert('⚠ الملف '+f.name+' حجمه '+fsz(f.size)+'، والحد الأقصى 5 ميجا.');continue}
  QR80=null;const z=pdf?await qrFromPdf(f):await qrFromBlobN(f)||await qrFromBlobB(f)||await qrFromBlob(f);
  const d=cDraft(z?{comp:z.comp,amt:z.amt,dt:z.dt,tm:z.tm,_alt:z.alt,src:'qr'}:{src:pdf?'pdf':'img'});if(!z)d._qrm=QR80?'bad':'none';const k=pdf?await cPdfPut(d,f):await cImgPut(d.id,f);if(k)d.imgs=[k];d._qr=!!z;Q.push(d)}}finally{t.remove()}
 if(!Q.length)return;V.cq=Q;V.ce=Q.shift();goV(Object.assign(V,{v:'ced'}))};
const QRM80={none:'⚠ ما لقيتش كود QR في الملف. كمّل البيانات يدوي.',bad:'⚠ لقيت كود QR، لكن بياناته مش مفهومة. كمّل البيانات يدوي.'};
const _cedHtml80=cedHtml;cedHtml=function(){let h=_cedHtml80.apply(this,arguments);const d=V.ce;if(d&&d._qrm&&QRM80[d._qrm]){const m=QRM80[d._qrm];
  h=h.replace('⚠ ما قدرتش أقرا كود QR من الصورة. كمّل البيانات يدوي من الصورة.',m).replace(/⚠ ما قدرتش أقرا كود QR من الـ PDF\. كمّل البيانات يدوي/,m.replace(/\.$/,''))}return h};
const _cSave80=cSave;cSave=function(){const d=V.ce,m=d&&d._qrm;if(d)delete d._qrm;const r=_cSave80.apply(this,arguments);if(V.ce===d&&d&&m)d._qrm=m;return r};

// ---------- (5) invoice date = today ----------
const _cDraft80=cDraft;cDraft=function(o){const had=!!(o&&o.dt),d=_cDraft80.apply(this,arguments);try{if(!had&&d&&d.dt!==TD()&&/-01$/.test(d.dt||''))d.dt=TD()}catch(e){}return d};

// ---------- (4) «اتنفذ الكل» confirm + undo ----------
const UN80={};
function un80Toast(p,before,lab){const id='u'+Date.now();UN80[id]={pid:p.id,j:before};document.querySelectorAll('.toast.un80').forEach(x=>x.remove());
 const t=toast(`<span>${esc(lab)}</span><button class="np" data-un80="${id}">↩ تراجع</button>`);t.classList.add('un80');setTimeout(()=>{t.remove();delete UN80[id]},12000)}
function un80Go(id){const u=UN80[id];if(!u)return;const p=DB.ph.find(x=>x.id==u.pid);if(!p)return;const o=JSON.parse(u.j);Object.keys(p).forEach(k=>{if(!(k in o))delete p[k]});Object.assign(p,o);delete UN80[id];
 document.querySelectorAll('.toast.un80').forEach(x=>x.remove());sv();snd('tick');tkRe();toastT('↩ رجعت الأعداد زي ما كانت')}
function tk80Count(p,k){let n=0,pcs=0;ckRows(p).forEach(x=>{if(k=='x'&&x.r.cx)return;const q=qn(x.r),v=+x.r[k]||0;if(v<q){n++;pcs+=q-v}});return{n,pcs}}
window.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.un80){e.preventDefault();e.stopImmediatePropagation();un80Go(d.un80);return}
 if(!(d.tkall||d.tkclr))return;let p=null;try{p=curP()}catch(er){}if(!p)return;const k=d.tkall||d.tkclr;if(tkRO(k))return;
 const before=JSON.stringify(p);
 if(d.tkall){const c=tk80Count(p,k);if(!c.n){toastT('✓ كله '+TKL[k].done+' أصلًا');e.preventDefault();e.stopImmediatePropagation();return}
  if(!confirm(`${TKL[k].all}: هيتعلّم ${c.n} بند (${wq(c.pcs)} قطعة) إنهم ${TKL[k].done}.\nمتأكد؟ تقدر ترجعها بـ «↩ تراجع» بعدها على طول.`)){e.preventDefault();e.stopImmediatePropagation();return}
  try{snap('قبل '+TKL[k].all+' · '+p.no)}catch(er){}}
 setTimeout(()=>{if(JSON.stringify(p)!==before)un80Toast(p,before,d.tkall?'✓ '+TKL[k].all:'↺ اتصفّر الكل')},0)},true);

// ---------- (6) car list for pharmacies pulled before 0.7.8 ----------
function ld80Ok(p){return p&&!isMnt(p)&&p.st!='مكتملة'&&!(p.ld78||[]).length&&ld80Build(p,true).length>0}
function ld80Build(p,dry){const E=[];TY(p).forEach(t=>(p.rows[t.id]||[]).forEach(r=>{if(r.cx)return;const q=qn(r),n=Math.max(0,Math.min(q,+r.r||0)-(+r.x||0));if(!n)return;const sh=rsh(r,p.sh);let parts=[];try{parts=whParts(t,r,p.sh)||[]}catch(er){}
  if(!parts.length)parts=[{ty:t.n,nm:'',sec:scOf(r)||'',mat:'',size:t.z(r,p.sh),f:1}];
  parts.forEach(y=>{const c=wq(n*(+y.f||0));if(!(c>0))return;const x=Object.assign({},y,{sh});E.push({id:dry?'':rid(),at:nowIso(),k:whKey(x),y:y78(x),n:c,ok:0,w:0,b80:1})})}));
 return E}
function ld80Go(pid){const p=DB.ph.find(x=>String(x.id)==pid);if(!p)return;if((p.ld78||[]).length)return toastT('القايمة موجودة بالفعل');const E=ld80Build(p);if(!E.length)return toastT('مفيش حاجة مستلمة لسه');
 p.ld78=E;p.modAt=nowIso();V.op['ld78_'+p.id]=true;sv();snd('ok');tkRe();toastT('🚚 اتعملت قايمة العربية ('+wq(E.reduce((a,e)=>a+e.n,0))+' قطعة). علّم ✓ على اللي حطيته')}
const _ld78Card80=ld78Card;ld78Card=function(p){const h=_ld78Card80.apply(this,arguments);if(h)return h;try{if(ld80Ok(p)){const E=ld80Build(p,true),tot=wq(E.reduce((a,e)=>a+e.n,0));
  return `<div class="wcard ld80"><b>🚚 حطهم في العربية</b><small>الصيدلية دي اتسحبت قبل نسخة 0.7.8، فقايمة العربية فاضية. اعملها من المستلم (${tot} قطعة لسه ما اتنفذتش). مش هتخصم من المخزن.</small><div class="tt"><button class="pr" data-ld80="${p.id}">🚚 اعمل قايمة العربية</button></div></div>`}}catch(e){}return ''};

// ---------- (7) inventory by type + movements in batches ----------
const inv80Key=ty=>'inv80:'+ty;
function inv80L(){return WU().slice().sort((a,b)=>a.ty.localeCompare(b.ty)||a.sh-b.sh||String(a.nm).localeCompare(String(b.nm)))}
const inv80Set=(I,x)=>I[x.id]!==undefined&&I[x.id]!=='';
function inv80Row(x,I){const c=I[x.id],df=c===undefined||c===''?null:wq(+c-x.qty);return `<tr><td>${esc([whNm(x),x.size,SH[x.sh]].filter(Boolean).join(' · ')||x.ty)}</td><td><b>${wq(x.qty)}</b></td><td><input class="invc" type="number" inputmode="decimal" data-invc="${x.id}" value="${c===undefined?'':esc(c)}"></td><td><b id="invd_${x.id}" class="${df==null?'':df<0?'c-exp':df>0?'c-rem':''}">${df==null?'—':(df>0?'+':'')+df}</b></td></tr>`}
function inv80Tab(ty){const I=V.inv||{},only=V.invo,L=inv80L().filter(x=>x.ty==ty&&(!only||!inv80Set(I,x)));return L.length?`<div class="sc"><table class="ctab"><tr><th>الصنف</th><th>الرصيد</th><th>العدّ الفعلي</th><th>الفرق</th></tr>${L.map(x=>inv80Row(x,I)).join('')}</table></div>`:'<p class="em">كله اتعدّ.</p>'}
function inv80Sum(ty){const I=V.inv||{},L=WU().filter(x=>x.ty==ty),c=L.filter(x=>inv80Set(I,x)),df=c.filter(x=>wq(+I[x.id]-x.qty)!=0).length;return `${c.length}/${L.length}${df?` · <b class="c-exp">${df} فرق</b>`:''}${c.length==L.length?' ✓':''}`}
invHtml=function(){const L=inv80L(),I=V.inv=V.inv||{},done=L.filter(x=>inv80Set(I,x)).length,tys=[...new Set(L.map(x=>x.ty))];
 return `<div class="wcard inv80h"><h2>${ic('list')}جرد المخزن</h2><div class="pgw"><div class="pg"><i id="inv80p" style="width:${L.length?Math.round(100*done/L.length):0}%"></i></div><small id="inv80n">${done}/${L.length} صنف اتعدّ</small></div><label class="chk"><input type="checkbox" id="invo"${V.invo?' checked':''}> اللي ما اتعدّش فقط</label><small class="sub">الأصناف متقسمة بالنوع. افتح النوع وعدّه، والعدّ بيتحفظ حتى لو قفلته.</small></div>
 ${tys.map(ty=>{const k=inv80Key(ty),op=!!V.op[k];return `<details class="wcard inv80" data-id="${esc(k)}" data-inv80="${esc(ty)}"${op?' open':''}><summary><b>${esc(ty)}</b><small id="invg_${tys.indexOf(ty)}">${inv80Sum(ty)}</small></summary>${op?inv80Tab(ty):''}</details>`}).join('')}
 <div class="wcard"><div class="tt"><button class="pr big" data-invok="1">${ic('check')}اعتماد الجرد</button><button data-invx="1">إلغاء الجرد</button></div></div>`};
document.addEventListener('toggle',e=>{const d=e.target;if(!d||!d.matches||!d.matches('details.inv80'))return;V.op[d.dataset.id]=d.open;if(d.open&&!d.querySelector('table,.em'))d.insertAdjacentHTML('beforeend',inv80Tab(d.dataset.inv80))},true);
const _whChange80=whChange;whChange=function(x){if(V.v=='inv'&&x&&x.dataset&&x.dataset.invc){V.inv=V.inv||{};const id=x.dataset.invc;V.inv[id]=x.value;
  try{const w=WU().find(y=>String(y.id)==id),b=document.getElementById('invd_'+id);if(w&&b){const c=x.value,df=c===''?null:wq(+c-w.qty);b.className=df==null?'':df<0?'c-exp':df>0?'c-rem':'';b.textContent=df==null?'—':(df>0?'+':'')+df}
   const L=WU(),done=L.filter(y=>inv80Set(V.inv,y)).length,pb=document.getElementById('inv80p'),pn=document.getElementById('inv80n');if(pb)pb.style.width=(L.length?Math.round(100*done/L.length):0)+'%';if(pn)pn.textContent=done+'/'+L.length+' صنف اتعدّ';
   const tys=[...new Set(inv80L().map(y=>y.ty))];if(w){const g=document.getElementById('invg_'+tys.indexOf(w.ty));if(g)g.innerHTML=inv80Sum(w.ty)}}catch(e){render()}
  return 1}return _whChange80.apply(this,arguments)};
const WL80=60;
const _wlogHtml80=wlogHtml;wlogHtml=function(){const full=DB.wlog||[],n=Math.min(V.wl80||WL80,full.length);DB.wlog=full.slice(0,n);let h;try{h=_wlogHtml80.apply(this,arguments)}finally{DB.wlog=full}
 if(full.length>n)h=h.replace(/<\/div>\s*$/,`<div class="tt"><button data-wl80="1">اعرض ${Math.min(WL80,full.length-n)} حركة كمان (معروض ${n} من ${full.length})</button></div></div>`);return h};

// ---------- (8) «الباقي فقط» (view only) ----------
const REM80={};
const _tkHtml80=tkHtml;tkHtml=function(p,k){let h=_tkHtml80.apply(this,arguments);try{const on=!!REM80[k],d=document.createElement('div');d.innerHTML=h;
  const tt=d.querySelector('.tt.np')||d.querySelector('.pgw');const btn=`<button class="np${on?' pr':''}" data-rem80="${k}">${on?'👁 اعرض الكل':'👁 الباقي فقط'}</button>`;
  if(tt&&tt.classList.contains('tt'))tt.insertAdjacentHTML('beforeend',btn);else if(tt)tt.insertAdjacentHTML('afterend',`<div class="tt np">${btn}</div>`);
  if(on){let hid=0;d.querySelectorAll('h3.tkh').forEach(h3=>{const m=/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/.exec((h3.querySelector('small')||{}).textContent||''),sc=h3.nextElementSibling;
    if(m&&+m[1]>=+m[2]){hid+=sc?sc.querySelectorAll('tr.tk-ok').length:0;h3.remove();if(sc&&sc.classList.contains('sc'))sc.remove();return}
    if(sc)sc.querySelectorAll('tr.tk-ok').forEach(tr=>{hid++;tr.remove()})});
   const nt=`<p class="sub rem80n">👁 معروض الباقي فقط${hid?` · مخفي ${hid} بند خلصان`:''}. الأرقام ما اتغيرتش.</p>`;const pg=d.querySelector('.pgw');if(pg)pg.insertAdjacentHTML('afterend',nt)}
  h=d.innerHTML}catch(e){console.warn(e)}return h};

// ---------- (3)(9) jump bar ----------
function j80Prog(p){const G={};if(!p)return G;try{ckRows(p).forEach(x=>{if(x.t.id=='eg'&&egAO(x.r,x.s))return;const g=G[x.t.id]=G[x.t.id]||{v:0,q:0};const q=qn(x.r);g.q+=q;g.v+=x.r.cx?q:Math.min(q,+x.r.x||0)})}catch(e){}return G}
const tyByName=n=>T.find(t=>t.n==String(n||'').trim());
function j80Items(){const m=document.querySelector('#app main');if(!m)return null;const v=V.v,out=[];let p=null;try{p=curP()}catch(e){}
 const add=(el,lab,v_,q,ex)=>out.push(Object.assign({el,lab,v:v_,q},ex||{}));
 if(v=='ph'&&p){const G=j80Prog(p);m.querySelectorAll('details[data-id]').forEach(d=>{const t=T.find(x=>x.id==d.dataset.id);if(!t||!(p.rows[t.id]||[]).length)return;const g=G[t.id]||{v:0,q:0};add(d,t.n,g.v,g.q)})}
 else if(v=='exec'||(v=='sum'&&V.sm=='ck')){m.querySelectorAll('h3.tkh').forEach(h=>{const s=(h.querySelector('span')||{}).textContent||'',mm=/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/.exec((h.querySelector('small')||{}).textContent||'');add(h,s,mm?+mm[1]:null,mm?+mm[2]:null)})}
 else if(v=='rev'||v=='sum'){if(v=='rev'){try{p=DB.ph.find(x=>x.id==V.rv.ids[V.rv.i])}catch(e){}}const G=j80Prog(p);m.querySelectorAll('h3').forEach(h=>{const t=tyByName(h.textContent);if(!t)return;const g=G[t.id];add(h,t.n,g?g.v:null,g?g.q:null)})}
 else if(v=='inv'){m.querySelectorAll('details.inv80').forEach(d=>{const s=(d.querySelector('summary small')||{}).textContent||'',mm=/(\d+)\/(\d+)/.exec(s);add(d,d.dataset.inv80,mm?+mm[1]:null,mm?+mm[2]:null)})}
 else if(v=='sh78'){m.querySelectorAll('h3').forEach(h=>{const s=h.textContent.replace(/^[^·]*·\s*/,'').trim();if(s)add(h,s.slice(0,28),null,null)})}
 else if(v=='dmg77'){const s=D77(),sel=$('#d77t');if(!sel)return null;const o=[...sel.options].map(x=>x.value).filter(Boolean);if(o.length<2)return null;
  return [{lab:'الكل',flt:'',on:!s.ty},...o.map(t=>({lab:t,flt:t,on:s.ty==t}))]}
 else return null;
 return out}
function j80Build(){try{document.querySelectorAll('.j80').forEach(x=>x.remove());const L=j80Items();if(!L||L.length<2)return;const m=document.querySelector('#app main');
 const B=L.map((x,i)=>{if(x.flt!=null)return `<button class="${x.on?'pr':''}" data-j80f="${esc(x.flt)}">${esc(x.lab)}</button>`;const id=x.el.id||(x.el.id='j80_'+i);const done=x.q>0&&x.v>=x.q;
   return `<button data-j80="${id}"${done?' class="j80ok"':''}>${done?'✓ ':''}${esc(x.lab)}${x.q>0&&!done?` <small>${wq(x.v)}/${wq(x.q)}</small>`:''}</button>`}).join('');
 m.insertAdjacentHTML('afterbegin',`<div class="j73 j80">${L[0].flt!=null?'':'<button data-j80="top" aria-label="لأول الصفحة">⬆</button>'}<small>انتقل لـ:</small>${B}</div>`);
 const j=m.querySelector('.j80'),hd=document.querySelector('header');j.style.top=(hd?Math.ceil(hd.getBoundingClientRect().height):0)+'px'}catch(e){console.warn('j80',e)}}
function j80Go(id){if(id=='top'){scrollTo(0,0);return}const el=document.getElementById(id);if(!el)return;const d=el.tagName=='DETAILS'?el:el.closest('details');if(d&&!d.open){d.open=true;if(d.dataset.id)V.op[d.dataset.id]=true}
 let pd=d&&d.parentElement&&d.parentElement.closest('details');while(pd){if(!pd.open)pd.open=true;pd=pd.parentElement&&pd.parentElement.closest('details')}
 requestAnimationFrame(()=>{const hd=document.querySelector('header'),j=document.querySelector('.j80'),off=(hd?hd.getBoundingClientRect().height:0)+(j?j.offsetHeight:0)+8;scrollTo(0,el.getBoundingClientRect().top+scrollY-off)})}

// ---------- (10) open maintenance on the home screen ----------
function mo80List(){const t=TD();return DB.ph.filter(p=>isMnt(p)&&p.st!='مكتملة'&&String(p.de||p.ds||'')<t&&(p.de||p.ds)).sort((a,b)=>String(a.ds).localeCompare(String(b.ds)))}
function mo80Html(){const L=mo80List();if(!L.length)return '';const G=L.map(p=>{const g=Object.values(j80Prog(p)).reduce((a,x)=>({v:a.v+x.v,q:a.q+x.q}),{v:0,q:0});return `<button class="np" data-mo80="${p.id}">${esc(p.no)} <small>من ${esc(ddmm(p.ds))} · ${wq(g.v)}/${wq(g.q)}</small></button>`}).join(' ');
 return `<div class="ph mo80"><small>🔧 صيانة تاريخها عدّى ولسه مش مكتملة:</small> ${G}</div>`}

// ---------- render + clicks ----------
const _render80=render;render=function(){const r=_render80.apply(this,arguments);
 try{if(V.v=='home'){const m=document.querySelector('#app main');if(m&&!m.querySelector('.mo80')){const h=mo80Html();if(h)m.insertAdjacentHTML('afterbegin',h)}}}catch(e){}
 j80Build();return r};
const _v24Click80=v24Click;v24Click=function(d,b){
 if(d.j80){j80Go(d.j80);return 1}
 if(d.j80f!=null){const s=D77();s.ty=d.j80f;s.sel=null;render();return 1}
 if(d.rem80){REM80[d.rem80]=!REM80[d.rem80];tkRe();return 1}
 if(d.ld80){ld80Go(d.ld80);return 1}
 if(d.wl80){V.wl80=(V.wl80||WL80)+WL80;const y=scrollY;render();scrollTo(0,y);return 1}
 if(d.mo80){const p=DB.ph.find(x=>String(x.id)==d.mo80);if(p)goV({v:'ph',p:p.id,op:{},dr:{},q:''});return 1}
 return _v24Click80(d,b)};
