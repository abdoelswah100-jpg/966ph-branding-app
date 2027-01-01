// ================= 1.0.4 (Abdullah 2026-12-29 «نفذ 1.0.4») =================
// (1) «إزالة وتركيب» in every report (isRI, v2.2.js); (2) management report without item names; (3) two maintenance sheets, quarter choice, month colours
// (4) warehouse: where are the pieces of a deleted row, what was already deducted, file base, transfer after install only, double return
// (5) pharmacy reconciliation, one bundle file, hand-over of cancelled names, review before sending; (6) measuring from a photo
const RI104='إزالة وتركيب',BL104='باك لايت';

// ---------- (1,2) management report: one line per size + material + work, never a name ----------
let NOZ104=0;
T.forEach(t=>{if(!t.z)return;const z0=t.z;t.z=function(r){const z=z0.apply(this,arguments);return !NOZ104&&r&&r.mw==RI104&&!String(z).includes(RI104)?z+' · '+(t.id=='eg'?ripT83(r):RI104):z}});
{const t=T.find(x=>x.id=='eg'),f=t&&t.f.find(x=>x.k=='rip');if(f)f.hide=d=>!isRI(d)||!(isMnt(curP())||ri78Ok(t,d,curP()))}
const ripHas=(r,ep)=>isRI(r)&&rip83(r).includes(ep=='h'?'هيدر':'سايد');
function nm104(R){const o=[],m={},add=(k,x)=>{const e=m[k];if(!e){m[k]=x;o.push(x);return}['q','a','lm','header','side','sw'].forEach(f=>{if(x[f]!=null)e[f]=wq((+e[f]||0)+(+x[f]||0))});if(x.rid&&!String(e.rid).split(',').includes(String(x.rid)))e.rid+=','+x.rid};
 const tal=(T.find(t=>t.id=='al')||{}).n,sd=['saw','saf'].map(i=>(T.find(t=>t.id==i)||{}).n);
 const bn=x=>{const ri=String(x.n).includes(RI104);let n=String(x.n).split(' · '+RI104)[0];const ty=x.ty||n;if(ty==tal||n.startsWith(tal+' · '))n=/قطع 30×30/.test(n)?tal+' · قطع 30×30':tal;else{const s=sd.find(y=>y&&(ty==y||n.startsWith(y+' · ')));if(s&&!n.includes(MV89))n=s;else if(n.startsWith(GAN+' - '))n=n.split(' · ')[0]}return [n+(ri?' · '+RI104:''),ri]};
 R.forEach(x=>{
  if(x.kind=='cap'){o.push(x);return}
  if(x.kind=='eg'){const a=String(x._key||'').split('|'),S=egSz({sz:a[1]},x.shelf)||{},rt=(String(x.sz).split(RI104+' لل')[1]||''),P=[['h','Header',x.header,S.h,S.hm,'هيدر'],['s','Side',x.side,S.sd,S.sm,'سايد']];
   P.forEach(([ep,lab,q,sz,mat,w])=>{if(!(q>0))return;const ri=rt.includes(w);add(['eg',ep,sz,mat,ri].join('|'),{kind:'eg',part:ep,n:'End gandola - '+lab,sz:sz||'—',mat:mat||'—',q,ri:ri?1:0,header:ep=='h'?q:0,side:ep=='s'?q:0,shelf:x.shelf})});return}
  const[n,ri]=bn(x),y=Object.assign({},x,{n,ri:ri?1:0});add([x.kind||'',x.pid||'',n,x.sz,x.mat,x.st||'',x.ty||'',x.kind=='xi'?x.xn+'|'+x.tn:''].join('|'),y)});
 // parts of the gondola together: headers first
 const eg=o.filter(x=>x.kind=='eg');if(eg.length>1){const i=o.indexOf(eg[0]),L=o.filter(x=>x.kind!='eg');L.splice(i,0,...eg.sort((a,b)=>a.part.localeCompare(b.part)));return L}return o}
const _mrr104=managementReportRows;managementReportRows=function(){const R=_mrr104.apply(this,arguments);try{return nm104(R)}catch(e){console.error('nm104',e);return R}};
const egTd104=x=>`<td>${x.part=='s'?'سايد (Side)':'هيدر (Header)'}</td><td>${esc(x.sz)}</td><td>${esc(x.mat)}</td><td>${x.q}</td><td>${x.ri?`<b>${RI104}</b>`:'تركيب'}</td>`;
const _egTot104=egTot;egTot=L=>{const r=L.filter(x=>x.ri);return _egTot104(L)+(r.length?' · منهم '+RI104+': '+_egTot104(r).split(' · ').filter(s=>!/ 0$/.test(s)).join(' · '):'')};
const _gTot104=gTot;gTot=function(ty,L){const a=_gTot104.apply(this,arguments),r=L.filter(x=>x.ri);return r.length?a+' · منهم '+RI104+' '+_gTot104.call(this,ty,r):a};
function cxZ104(t,r,p){let z='';try{z=t.z(r,p.sh)}catch(e){}if(t.id=='eg'){const S=egSz(r,p.sh)||{};return 'هيدر '+(S.h||'—')+' + سايد '+(S.sd||'—')}if(t.id=='al')return (r.lh||'—')+'×'+(r.w||'—');if(t.id=='ab')return abNm(r)+' · '+abSz78(r);const s=szOf(z),m=mtOf(z);return [s,m].filter(x=>x&&x!='—').join(' · ')||'—'}
// extra items: the gondola part marks its own work
const _xiList104=xiList;xiList=function(P){const o=_xiList104.apply(this,arguments);o.forEach(x=>{const ep=x.n=='End gandola - Header'?'h':x.n=='End gandola - Side'?'s':'';if(!ep)return;const p=(P||[]).find(q=>q.id==x.pid),r=p&&((p.rows||{}).eg||[]).find(y=>y._i==x.rid);if(r&&ripHas(r,ep))x.n+=' · '+RI104});return o};
// every gondola = 1 header + 2 sides of its own section
const egBad104=p=>{const o=[];((p.rows||{}).eg||[]).forEach(r=>{if(r.cx||!egHS(r,p.sh))return;const q=qn(r),h=egRd(egFh(r)*q),s=egRd((egFs(r)+egFa(r))*q);if(h>0&&s!=2*h)o.push({r,h,s})});return o};
const _alerts104=alerts;alerts=function(p){const a=_alerts104.apply(this,arguments);try{egBad104(p).forEach(x=>a.push(`⚠ End gandola · ${x.r.nm||'—'}: ${x.h} هيدر و${x.s} سايد. كل جندولة ليها 2 سايد من نفس القسم، راجع خانة «عدد السايد»`))}catch(e){console.warn(e)}return a};

// ---------- (3) maintenance lines: header and sides apart (both are counted) ----------
function egLn104(p,r,x){const S=egSz(r,p.sh)||{},o=[],b='ph:'+p.id+':'+r._i,w=ep=>r.mw==RI104&&!ripHas(r,ep)?'تركيب':r.mw||MWD;
 [['h','Header',egFh(r),S.h,r.nm],['s','Side',egFs(r),S.sd,egSd89(r)||r.nm],['a','Side Acrylic',egFa(r),S.sd,egSd89(r)||r.nm]].forEach(([ep,n,f,sz,nm])=>{const q=egRd(f*x);if(q>0)o.push({ad:'End gandola - '+n,det:nm||'',sz:sz||'',q,work:w(ep),src:o.length?b+':g'+ep:b})});return o}
const _mntLines104=mntLines;mntLines=function(){NOZ104=1;try{return _mntLines104.apply(this,arguments)}finally{NOZ104=0}};
function fix104(){const M=DB&&DB.mnt;if(!M||!M.items||uStoreRO())return;
 const S=new Map(),X=[];M.items.forEach(x=>{if(!x.src)return;const o=S.get(x.src);if(!o)S.set(x.src,x);else{const k=String(x.at||'')>String(o.at||'')?x:o;X.push(k==x?o:x);S.set(x.src,k)}});
 if(X.length){M.items=M.items.filter(x=>!X.includes(x));svq()}
 DB.ph.forEach(p=>{if(!isMnt(p)||p.st!='مكتملة'||!((p.rows||{}).eg||[]).length)return;const L=mntLines(p).filter(n=>/:g[sa]$/.test(n.src));if(L.some(n=>!S.has(n.src))&&!M.items.some(x=>mIn(x)&&String(x.src||'').startsWith('ph:'+p.id+':'))){if((mntSync(p)||{}).ch)svq()}})}
const _render104=render;render=function(){try{fix104()}catch(e){console.error('fix104',e)}return _render104.apply(this,arguments)};

// ---------- (3) which sheet: automatic / quarter of the date / the next one ----------
const mqOpt104=dt=>{const q=mQ(dt||TD());let a=q;while(mLk(a))a=mQn(a);return [['','تلقائي',mQS(a)],['o','ربع التاريخ',mQS(q)],['n','الربع اللي بعده',mQS(mQn(q))]]};
function mqHtml104(v,dt,attr,lock){if(lock)return `<div class="mq104"><b>📅 يدخل في كشف</b><small>🔒 اتسلم في كشف ${mQS(lock)}، وبيفضل فيه.</small></div>`;
 return `<div class="mq104"><b>📅 يدخل في كشف</b><div class="mq104b">${mqOpt104(dt).map(([k,t,s])=>`<button type="button" class="${v==k?'pr':''}" data-${attr}="${k||'a'}">${t}<small>${s}</small></button>`).join('')}</div><small class="hint">تاريخ الشغل بيفضل زي ما هو. النقل لربع اتسلم ما بيغيرش الشغل المتسلم، والمضاف بيتعلّم «أُضيف بعد التسليم».</small></div>`}
const mIt104=p=>((DB.mnt||{}).items||[]).filter(x=>String(x.src||'').startsWith('ph:'+p.id+':'));
function mv104List(){const q=MU().cur,G=new Map();mWith104(()=>mList(q)).forEach(x=>{if(mIn(x))return;const m=/^ph:([^:]+):/.exec(x.src||''),k=m?'p'+m[1]:'i'+x.ph;let g=G.get(k);if(!g){g={k,no:x.ph,L:[]};G.set(k,g)}g.L.push(x)});return [...G.values()]}
function mv104Open(){const G=mv104List();if(!G.length)return toastT('مفيش شغل ينفع يتنقل من الكشف ده');V.mv104=V.mv104||'o';
 sh83(`<b>📅 نقل لكشف تاني</b><small>علّم الصيدليات واختار الكشف. الشغل اللي اتسلم للإدارة مش بيظهر هنا لأنه مش بيتحرك.</small><div class="cnpl">${G.map((g,j)=>`<label class="cnpi"><input type="checkbox" data-mv104i="${j}"><b>${esc(g.no)}</b><span>${g.L.length} عمل · ${mPcs(g.L)} قطعة<small>${g.L.map(x=>x.dt).filter((d,i,a)=>a.indexOf(d)==i).map(dR102).join('، ')}${g.L.some(x=>x.pend)?' · لم تنفذ بعد':''}</small></span></label>`).join('')}</div>
 <label>ينقل لـ<select id="mv104t"><option value="o">ربع التاريخ (${mQS(mQ(G[0].L[0].dt))})</option><option value="n">الربع اللي بعده (${mQS(mQn(mQ(G[0].L[0].dt)))})</option><option value="a">تلقائي</option></select></label>
 <div class="cshr"><button class="pr" data-mv104go="1">📅 نقل</button><button data-csx83="1">إلغاء</button></div>`)}
function mv104Set(g,v){if(g.k[0]=='p'){const p=DB.ph.find(x=>'p'+x.id==g.k);if(!p)return;if(v)p.mq=v;else delete p.mq;p.modAt=nowIso()}else g.L.forEach(x=>{if(v)x.mq=v;else delete x.mq;x.at=nowIso()})}
const mvGet104=g=>g.k[0]=='p'?(DB.ph.find(x=>'p'+x.id==g.k)||{}).mq||'':g.L[0].mq||'';
function mv104Go(){const G=mv104List(),S=[...document.querySelectorAll('[data-mv104i]:checked')].map(c=>G[+c.dataset.mv104i]).filter(Boolean),v0=$('#mv104t').value,v=v0=='a'?'':v0;if(!S.length)return toastT('علّم صيدلية الأول');
 const x=S[0].L[0],tq=v=='o'?mQ(x.dt):v=='n'?mQn(mQ(x.dt)):'',L=S.flatMap(g=>g.L);if(!confirm(`نقل ${S.map(g=>g.no).join('، ')} (${L.length} عمل · ${mPcs(L)} قطعة) لـ ${tq?mQS(tq):'الكشف التلقائي'}؟${tq&&mLk(tq)?'\n\nالكشف ده اتسلم للإدارة: الشغل المتسلم مش هيتغير، والمضاف هيتعلّم «أُضيف بعد التسليم».':''}`))return;
 const old=S.map(g=>[g,mvGet104(g)]);S.forEach(g=>mv104Set(g,v));cShClose();sv();snd('ok');render();undoT('📅 اتنقل '+S.map(g=>esc(g.no)).join('، '),()=>{old.forEach(([g,o])=>mv104Set(g,o));sv();render()})}
// addendum: only the jobs added after the delivery
let ADD104=0;const _mList104=mList;mList=function(q){const L=_mList104.apply(this,arguments);return ADD104?L.filter(x=>mAdd(x,q)):L};
const withAdd104=async(v,f)=>{ADD104=v;try{return await f()}finally{ADD104=0}};
let AK104=null;
function askAdd104(f){const q=MU().cur,A=mLk(q)?mWith104(()=>mList(q)).filter(x=>mAdd(x,q)):[];if(!A.length)return f();AK104=f;
 sh83(`<b>${mQS(q)} اتسلم قبل كده</b><small>اتضاف له بعد التسليم: ${mSum(A)}. تبعت إيه؟</small><div class="ns90h"><button data-ak104="all"><b>📄 الكشف كامل محدّث</b><small>المتسلم + المضاف، والمضاف متعلّم</small></button><button data-ak104="add"><b>➕ ملحق بالمضاف فقط</b><small>لو الإدارة عملت فاتورة بالكشف الأول</small></button></div><div class="cshr"><button data-csx83="1">إلغاء</button></div>`)}

// ---------- (3) the short sheet for the management ----------
const AR_SH104=s=>s>=0&&SHA78[s]||'—';
function mat104(ad,det,sh){ad=String(ad||'');const s=ad+' '+(det||'');if(/Floor Header/.test(ad))return sh==2?'ستيكر + تصنيع أكريليك':BL104;if(/^(End cap|Medicated|End gandola - Header)/.test(ad))return BL104;if(/^End gandola - Side$/.test(ad))return [].concat(SZ('mt.egs')||[])[Math.max(0,sh)]||'ستيكر';if(/Laminate|outdoor/i.test(s)||/ستيكر خارجي/.test(ad))return 'Sticker outdoor + Laminate';if(/Acrylic|أكريليك/i.test(ad))return 'أكريليك';if(/sticker|ستيكر|Die Cut|Wall Header/i.test(s))return 'ستيكر';if(/Acrylic|أكريليك/i.test(s))return 'أكريليك';return '—'}
const isStk104=m=>/ستيكر|sticker/i.test(m)&&!m.includes(BL104),sz104=(ad,s)=>{D67RX.lastIndex=0;const r=d67rule(ad)||'as';return String(s||'').replace(D67RX,(m,a,b)=>d67fmt(a,b,/Medicated/.test(ad)?(m==String(s).split(' + ')[0]?'min':'max'):r).replace(/[⁦-⁩‎]/g,''))};
function mg104One(x){const m=/^ph:([^:]+):([^:]+)(?::(.+))?$/.exec(x.src||'');let p=m&&DB.ph.find(y=>String(y.id)==m[1]),t=null,r=null;if(p)TY(p).some(y=>{r=(p.rows[y.id]||[]).find(z=>String(z._i)==m[2]);if(r)t=y;return !!r});const pp=p||mPh(x.ph),dt0=String(x.det||''),sh=r?rsh(r,p.sh):pp?+pp.sh:/تركي قديم/.test(dt0)?2:/تركي جديد/.test(dt0)?1:/تركي عادي/.test(dt0)?0:/أوكراني/.test(dt0)?3:/يوناني/.test(dt0)?4:-1;
 const o={x,dt:x.dt,ph:String(x.ph),ct:pp&&pp.ct||x.ct||'',sh,ad:x.ad||'',mat:'',sz:x.sz||'',q:+x.q||0,pend:!!x.pend,st:''};
 if(o.ad=='أخرى'||!o.ad)o.ad=x.det||'أخرى';
 if(r&&!/^End gandola|Pocket/.test(x.ad||'')){const c=Object.assign({},r,{q:1});['ri','mw','rlm','cx'].forEach(k=>delete c[k]);if(c.pf85)c.stt='تركيب فقط';let R=[];NOZ104=1;try{R=_mrr104s(p,t,c)}catch(e){console.warn(e)}finally{NOZ104=0}
  if(t.id=='al'){o.ad=t.n;o.sz=(r.lh||'—')+'×'+(r.w||'—');o.mat=mm4(r)?AL88G:AL88W}
  else if(t.id=='md'){o.sz=R.map(y=>y.sz).join(' + ');o.mat=(R[0]||{}).mat||BL104}
  else if(t.id=='ab'){o.ad=(R[0]||{}).n||o.ad;o.sz=(R[0]||{}).sz||'';o.mat=(R[0]||{}).mat||'أكريليك';o.st=(R[0]||{}).st||''}
  else if(R[0]){o.mat=R[0].mat;if(!o.sz||o.sz=='—')o.sz=t.id=='ws'?'':R[0].sz}}
 if(!o.mat||o.mat=='—')o.mat=/Pocket/.test(x.ad||'')?'أكريليك':mat104(x.ad,x.det,sh);
 const w=x.work,tw=(MU().cfg.tw104||{})[mKey(x)],stk=isStk104(o.mat),ac=!stk&&/أكريليك/.test(o.mat);o.rec=w;
 if(o.st)o.work=/تصنيع/.test(o.st)?'تصنيع وتركيب':'تركيب';
 else if(w==RI104)o.work=stk?RI104:'تركيب';
 else if(w=='تغيير'){if(!stk&&!ac)o.work='تركيب';else{o.work=tw||w;o.ask=[stk?RI104:'تصنيع وتركيب','تركيب']}}else o.work=w;
 return o}
const _mrr104s=(p,t,c)=>sizeRows([Object.assign({},p,{rows:{[t.id]:[c]}})]);
function mg104Rows(q){const G=new Map(),A=mWith104(()=>mList(q)).map(mg104One);
 // caps installed with the side acrylic: counted once, in the sheet that holds the pharmacy's work
 const done=new Set();A.slice().forEach(o=>{const m=/^ph:([^:]+):/.exec(o.x.src||'');if(!m||done.has(m[1]))return;done.add(m[1]);const p=DB.ph.find(y=>String(y.id)==m[1]);let n=0;try{n=p&&!mIn(o.x)?Math.round(capN(p,o.pend?'q':'x'))||0:0}catch(e){}if(n>0)A.push(Object.assign({},o,{x:Object.assign({},o.x,{src:'',id:'cap'+m[1]}),ad:CPNM,mat:'—',sz:'—',q:n,work:'تركيب',rec:'تركيب',st:'',ask:null}))});
 A.forEach(o=>{const n=[mTag(o.x,q),o.pend?'لم تنفذ بعد':''].filter(Boolean).join(' · '),k=[o.dt,o.ph,o.work,o.ad,o.mat,o.sz,o.sh,n].join('|');const g=G.get(k);if(g){g.q=wq(g.q+o.q);g.S.push(o)}else G.set(k,Object.assign({},o,{note:n,S:[o]}))});return {A,R:[...G.values()].sort((a,b)=>a.dt.localeCompare(b.dt)||a.ph.localeCompare(b.ph))}}
const mg104H=['م','التاريخ','رقم الصيدلية','المدينة','نوع الرف','نوع العمل','نوع الدعاية','الخامة','ارتفاع × عرض (سم)','العدد','ملاحظات'];
const mg104T=q=>`كشف صيانات ${MU().cfg.region} — ${mQLab(q)}${ADD104?' — ملحق بالمضاف بعد التسليم':''}`;
function mg104Pdf(q){const C=MU(),L=mg104Rows(q).R,pcs=mPcs(L),nph=mPhN(L),el=document.createElement('div');let k=0;
 el.innerHTML=`<div class="cpt"><b>${esc(mg104T(q))}</b><small>المشرف: ${esc(C.cfg.sup)} · 966 Motors — صيدليات الدواء · تاريخ الكشف: ${dR102(TD())}</small></div>
 <div class="ckpi"><div><small>عدد الأعمال</small><b>${L.length}</b></div><div><small>عدد القطع</small><b>${pcs}</b></div><div><small>عدد الصيدليات</small><b>${nph}</b></div><div><small>الشهور</small><b style="font-size:12px">${mQm(q).map(m=>MMON[m]).join(' + ')}</b></div></div>
 <table class="cpdf" data-split="1"><tr>${mg104H.map(h=>`<th>${h}</th>`).join('')}</tr>
 ${mGrp(q,L).filter(g=>g.R.length).map(({t,R})=>`<tr class="copen"><td colspan="11">${t} — ${R.length} عمل · ${mPcs(R)} قطعة</td></tr>`+R.map(x=>`<tr><td>${++k}</td><td class="cdn" style="background:#${MCOL[+x.dt.slice(5,7)]}">${dR102(x.dt)}</td><td><b>${esc(x.ph)}</b></td><td>${esc(x.ct)}</td><td>${AR_SH104(x.sh)}</td><td style="background:#${MWC[x.work]||'EFEFEF'}"><b>${esc(x.work)}</b></td><td>${esc(x.ad)}</td><td>${esc(x.mat)}</td><td><span class="sz104" dir="ltr" style="unicode-bidi:isolate;white-space:nowrap">${esc(sz104(x.ad,x.sz)||'—')}</span></td><td><b>${x.q}</b></td><td>${esc(x.note)}</td></tr>`).join('')).join('')}
 <tr class="ctot"><td colspan="9">الإجمالي</td><td>${pcs}</td><td>${L.length} عمل في ${nph} صيدلية</td></tr></table>
 <div class="csig"><span>توقيع المشرف: ..............</span><span>مراجعة: ..............</span><span>اعتماد المدير: ..............</span></div>`;return el}
function mg104Xlsx(q){const C=MU(),L=mg104Rows(q).R,M=mQm(q),W=xlW(),NAVY='0B1B33',GOLD='F2B705',ZEB='F5F7FA',MUTE='5B6B80',CARD='EEF2F7',pcs=mPcs(L),nph=mPhN(L);
 W.put(1,0,mg104T(q),{sz:15,b:1,c:'FFFFFF',bg:NAVY,nb:1});W.merge('A1:K1');W.put(2,0,`المشرف: ${C.cfg.sup}  ·  966 Motors — صيدليات الدواء  ·  تاريخ الكشف: ${dR102(TD())}`,{c:MUTE,nb:1});W.merge('A2:K2');
 [[0,2,'عدد الأعمال',L.length],[3,5,'عدد القطع',pcs],[6,6,'عدد الصيدليات',nph],[7,10,'الشهور',M.map(m=>MMON[m]).join(' + ')]].forEach(([a,b,l,v])=>{for(let i=a;i<=b;i++){W.put(4,i,i==a?l:'',{sz:9,b:1,c:MUTE,bg:CARD});W.put(5,i,i==a?v:'',{sz:14,b:1,c:NAVY,bg:CARD})}if(b>a){W.merge(`${colL(a)}4:${colL(b)}4`);W.merge(`${colL(a)}5:${colL(b)}5`)}});
 mg104H.forEach((h,i)=>W.put(7,i,h,{b:1,c:'FFFFFF',bg:NAVY}));let r=8,k=0;const first=8;
 mGrp(q,L).filter(g=>g.R.length).forEach(({t,R})=>{for(let i=0;i<11;i++)W.put(r,i,i?'':`${t} — ${R.length} عمل · ${mPcs(R)} قطعة`,{b:1,sz:11,c:NAVY,bg:'FFF6D6'});W.merge(`A${r}:K${r}`);W.ht(r,24);r++;
  R.forEach(x=>{k++;const z=k%2?null:ZEB;[k,xlDate(x.dt),isNaN(+x.ph)?x.ph:+x.ph,x.ct,AR_SH104(x.sh),x.work,x.ad,x.mat,sz104(x.ad,x.sz)||'—',x.q,x.note].forEach((v,i)=>W.put(r,i,v,{bg:i==5?(MWC[x.work]||'EFEFEF'):i==1?MCOL[+x.dt.slice(5,7)]:z,b:i==2||i==9,sz:i==5?9:10,n:i==1?164:0}));W.ht(r,22);r++})});
 for(let i=0;i<11;i++)W.put(r,i,i==0?'الإجمالي':i==9?pcs:i==10?`${L.length} عمل في ${nph} صيدلية`:'',{b:1,sz:12,c:NAVY,bg:GOLD},i==9?`SUM(J${first}:J${r-1})`:null);W.merge(`A${r}:I${r}`);W.ht(r,28);
 const s=r+2;[['A','D','توقيع المشرف: ....................'],['E','H','مراجعة: ....................'],['I','K','اعتماد المدير: ....................']].forEach(([a,b,t])=>{W.put(s,a.charCodeAt(0)-65,t,{c:MUTE,nb:1});W.merge(`${a}${s}:${b}${s}`)});[1,2,4,5,7].forEach(x=>W.ht(x,{1:34,2:20,4:18,5:26,7:30}[x]));
 return xlBook([['الصيانة',W.sheet({cols:[5,12,11,12,12,15,26,24,20,8,24],freeze:7,print:1})]],W,{print:'الصيانة',rows:'$7:$7'})}
async function mg104Export(kind,mode){const q=MU().cur,nm=`Maintenance report ${q} - Management${ADD104?' - Addendum':''}`,ttl=mg104T(q);
 if(kind=='x'){let bl;try{bl=mg104Xlsx(q)}catch(e){console.error(e);return alert('تعذّر إنشاء ملف Excel')}const n=nm+'.xlsx';if(CAPN())return nativeSave(n,bl,bl.type,mode=='share');return mode=='share'?shr(n,bl,bl.type):out(n,bl,bl.type)}
 const el=mg104Pdf(q);if(mode=='share')return sharePdf({src:el,name:nm,title:ttl});const t=toast('جاري تجهيز ملف PDF…');try{const b=await buildPdf(el,ttl);t.remove();if(CAPN())return nativeSave(nm+'.pdf',b,'application/pdf',false);return out(nm+'.pdf',b,'application/pdf')}catch(e){t.remove();console.error(e);alert('تعذّر تجهيز ملف PDF')}}
const mOut104=q=>{const B=(a,b)=>`<div class="cshare"><button class="${a}" ${b}="p:share">${ic('share')}مشاركة PDF</button><button class="${a}" ${b}="x:share">${ic('sheet')}مشاركة Excel</button></div>`,n=mv104List().length;
 return `${n?`<div class="tt"><button data-mv104="1">📅 نقل لكشف…</button></div>`:''}<div class="mo104 a"><b>📤 كشف الإدارة (مختصر)</b><small>أعداد فقط: من غير مسميات ولا ملاحظات داخلية.</small>${B('pr','data-mg104')}</div>
 <div class="mo104"><b>📋 كشف المراجعة (ليك)</b><small>التفصيلي بالمسميات والملاحظات. لا يُرسل للإدارة.</small><div class="cshare"><button data-mpdf="share">${ic('share')}مشاركة PDF</button><button data-mxl="share">${ic('sheet')}مشاركة Excel</button></div></div>
 <details class="pinfo" data-id="__msv"${V.op.__msv?' open':''}><summary>${ic('download')} حفظ على الجهاز</summary><div class="cshare"><button data-mg104="p:save">الإدارة PDF</button><button data-mg104="x:save">الإدارة Excel</button><button data-mpdf="save">المراجعة PDF</button><button data-mxl="save">المراجعة Excel</button></div></details>`};

// ---------- (5د) short review before anything goes to the management ----------
let RV104=null;
function rv104(t,L,W,go){RV104=go;sh83(`<b>${t}</b><div class="rvl104">${L.map(([a,b,c])=>`<div${c?' class="k"':''}><span>${a}</span><b>${b}</b></div>`).join('')}</div>${W.length?`<div class="alr rvw104">${W.map(x=>`<small>⚠ ${x}</small>`).join('')}</div>`:''}<div class="cshr"><button class="pr" data-rv104="1">✓ تمام، ابعت</button><button data-csx83="1">رجوع</button></div>`)}
function mg104Ask(kind,mode,add){const q=MU().cur;withAdd104(add,()=>{const{A,R}=mg104Rows(q);if(!R.length)return toastT('الكشف ده مفيهوش شغل');
 const U=A.filter(o=>o.ask&&o.work=='تغيير');
 if(U.length){sh83(`<b>«تغيير» يتكتب إيه في كشف الإدارة؟</b><small>الإدارة بتحسب «${RI104}» مرتين، فلازم نوع العمل يكون واضح. (${U.length} بند)</small>${U.some(o=>o.ask[0]==RI104)?`<div class="tt"><button data-tw104all="1">كل الستيكر ← ${RI104}</button></div>`:''}<div class="cnpl">${U.map((o,j)=>`<div class="tw104"><span><b>${esc(o.ph)}</b> ${esc(o.ad)}<small>${dR102(o.dt)} · ${esc(sz104(o.ad,o.sz)||'—')} · ${esc(o.mat)} · ×${o.q}</small></span><div class="tt">${o.ask.map(w=>`<button data-tw104="${esc(mKey(o.x))}|${w}">${w}</button>`).join('')}</div></div>`).join('')}</div><div class="cshr"><button data-csx83="1">إلغاء</button></div>`);TW104={kind,mode,add,U};return}
 const s=f=>mPcs(R.filter(f)),ri=R.filter(x=>x.work==RI104),bk=A.filter(o=>o.rec==RI104&&o.work!=RI104),pd=R.filter(x=>x.pend),sh=[...new Set(R.map(x=>AR_SH104(x.sh)))],W=[];
 if(bk.length)W.push(`${bk.length} بند متسجل «${RI104}» وهو ${[...new Set(bk.map(o=>o.mat))].map(esc).join('، ')}، فاتكتب «تركيب» (${[...new Set(bk.map(o=>o.ph))].join('، ')})`);if(sh.includes('—'))W.push('فيه صيدلية نوع رفها مش متسجل: '+[...new Set(R.filter(x=>AR_SH104(x.sh)=='—').map(x=>x.ph))].join('، '));if(pd.length)W.push(`${pd.length} سطر لسه ما اتنفذش: ${[...new Set(pd.map(x=>x.ph))].join('، ')}`);
 const D=R.map(x=>x.dt).sort();rv104('📤 مراجعة قبل الإرسال للإدارة',[['الكشف',mQS(q)+(add?' · ملحق':'')],['الأعمال / القطع',R.length+' / '+mPcs(R)],['الصيدليات',mPhN(R)],[RI104,ri.length?`${ri.length} سطر · ${mPcs(ri)} قطعة`:'مفيش',1],['هيدر / سايد الجندولة',s(x=>/gandola - Header/.test(x.ad))+' / '+s(x=>/gandola - Side/.test(x.ad))],['من / إلى',`<bdi dir="ltr">${dR102(D[0])}</bdi> ← <bdi dir="ltr">${dR102(D[D.length-1])}</bdi>`],['نوع الرف',sh.join('، ')]],W,()=>withAdd104(add,()=>mg104Export(kind,mode)))})}
let TW104=null;const tw104Set=(k,w)=>{const c=MU().cfg;(c.tw104=c.tw104||{})[k]=w};
const isMg104=()=>{const h=document.querySelector('#rp .rhd');return !!h&&/تقرير تنفيذ للإدارة/.test(h.textContent)};
function mr104Open(P,go){P=P.filter(p=>!isHold(p));let ri=0,rp=0,h=0,s=0,un=0;const W=[],D=[];P.forEach(p=>{const bl=[];TY(p).forEach(t=>(p.rows[t.id]||[]).forEach(r=>{if(!r||r.cx)return;const q=qn(r);if(isRI(r)){ri++;rp=wq(rp+q);if(isMnt(p)&&['fh','ec','md'].includes(t.id)&&!(t.id=='fh'&&rsh(r,p.sh)==2))bl.push(t.n)}else if(isMnt(p)&&r.mw=='تغيير'&&['wh','ds','c4','dc','so','fr'].includes(t.id))bl.push(t.n+' («تغيير»)')}));
   if(bl.length)W.push(`${esc(p.no)}: راجع نوع العمل في ${[...new Set(bl)].join('، ')}. «${RI104}» للستيكر فقط`);ckRows(p).forEach(x=>{if(!x.r.cx&&qn(x.r)>(+x.r.x||0))un++});if(egBad104(p).length)W.push(`${esc(p.no)}: عدد السايد في الجندولة مش 2 لكل هيدر`);if(!p.de)W.push(`${esc(p.no)}: تاريخ الانتهاء فاضي`);[p.ds,p.de].filter(Boolean).forEach(d=>D.push(d))});
 managementReportRows(P).filter(x=>x.kind=='eg').forEach(x=>{h+=x.header;s+=x.side});D.sort();if(un)W.push(`${un} بند لسه ما اتنفذش كله`);
 rv104('📤 مراجعة قبل الإرسال للإدارة',[[P.length==1?'الصيدلية':'الصيدليات',P.length==1?esc(P[0].no):P.length],[RI104,ri?`هيطلع في التقرير: ${ri} بند · ${rp} قطعة`:'مفيش',1],['هيدر / سايد الجندولة',h+' / '+s],['من / إلى',D.length?`<bdi dir="ltr">${dR102(D[0])}</bdi> ← <bdi dir="ltr">${dR102(D[D.length-1])}</bdi>`:'—'],['نوع الرف',[...new Set(P.map(p=>AR_SH104(p.sh)))].join('، ')]],W.slice(0,12),go)}
let OK104=0;
window.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b||OK104)return;const id=b.id,mb=b.dataset.mrbgo!=null&&V.mrk!='pho';if(!mb&&!(['spdf','xls','shr','wa'].includes(id)&&isMg104()))return;
 let P;if(mb)P=[...document.querySelectorAll('[data-mrbp]:checked')].map(c=>DB.ph.find(p=>String(p.id)==c.dataset.mrbp)).filter(Boolean);else P=V.v=='all'&&V.am!='ph'?PF():[curP()].filter(Boolean);if(!P.length)return;e.preventDefault();e.stopImmediatePropagation();
 mr104Open(P,()=>{const x=mb?document.querySelector('[data-mrbgo]'):document.getElementById(id);if(!x)return;OK104=1;try{x.click()}finally{OK104=0}})},true);

document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.rv104){const f=RV104;RV104=null;cShClose();if(f)f();return}
 if(d.ak104){const f=AK104,a=d.ak104=='add'?1:0;AK104=null;cShClose();if(f)withAdd104(a,()=>f(a));return}
 if(d.mg104){const[k,m]=d.mg104.split(':');askAdd104(a=>mg104Ask(k,m,a||0));return}
 if(d.tw104||d.tw104all){const z=TW104;if(!z)return;if(d.tw104all)z.U.filter(o=>o.ask[0]==RI104).forEach(o=>tw104Set(mKey(o.x),RI104));else{const i=d.tw104.lastIndexOf('|');tw104Set(d.tw104.slice(0,i),d.tw104.slice(i+1))}sv();cShClose();mg104Ask(z.kind,z.mode,z.add);return}
 if(d.mv104){mv104Open();return}if(d.mv104go){mv104Go();return}
 if(d.mq104i&&V.me){const v=d.mq104i;if(v=='a')delete V.me.mq;else V.me.mq=v;render();return}
 if(d.mq104p){const p=curP();if(!p||!uEditP(p))return;const v=d.mq104p;if(v=='a')delete p.mq;else p.mq=v;p.modAt=nowIso();sv();snd('ok');render();toastT('📅 '+esc(p.no)+' في كشف '+mQS(mQx({dt:p.de||TD(),src:'ph:'+p.id+':-'})));return}});

// ---------- pharmacy page (maintenance): which sheet ----------
const _render104b=render;render=function(){const r=_render104b.apply(this,arguments);try{const p=V.v=='ph'&&curP(),m=document.querySelector('#app main');if(p&&m&&isMnt(p)&&!m.querySelector('.mq104')){const L=mIt104(p),k=L.length&&L.every(mIn)?mIn(L[0]):'',f=m.querySelector('details[data-id]');const h='<div class="wcard">'+mqHtml104(p.mq||'',p.de||TD(),'mq104p',k)+'</div>';if(f)f.insertAdjacentHTML('beforebegin',h);else m.insertAdjacentHTML('beforeend',h)}}catch(e){console.warn('mq104',e)}return r};

// ---------- (4أ) pieces of a deleted / lowered row: ask where they are ----------
let QP104=null;
const _cfr104=car78FromRow;car78FromRow=function(p,t,r,n,pk,why,rid0){if(!/^(بند اتحذف|تقليل العدد)$/.test(why||''))return _cfr104.apply(this,arguments);
 const tmp=Object.assign({},p,{car78:[]}),c=_cfr104(tmp,t,r,n,pk,why,rid0);if(!c)return 0;const lost=+n||0,x=Math.min(+r.x||0,lost),wf=Math.min(+r.wf||0,lost);
 QP104={pid:p.id,no:p.no,L:tmp.car78,c,why,rid:rid0||'',x,k:lost>0?wf/lost:0};const s=(()=>{try{return nl95(t,r,p.sh)}catch(e){return t.n}})();setTimeout(()=>qp104Draw(s),30);return 0};
function qp104Draw(s){const z=QP104;if(!z)return;const wh=wq(z.L.reduce((a,e)=>a+e.q*z.k,0)),df=z.x>0?'in':'car';
 const H=[['in','🏪 راكبة في الصيدلية','مفيش أي حركة'],['car','🚚 معايا في العربية','تتسجل «فائض في العربية» وترجع المخزن مع القفل'],['wh','📦 رجعت المخزن','تتضاف للرصيد دلوقتي'],['bad','✏️ كانت غلط تسجيل',wh>0?wh+' قطعة اتخصمت من المخزن هترجع للرصيد':'مفيش أي حركة']];
 sh83(`<b>القطع دي فين؟</b><small>${esc(s)} · ${esc(z.why)} · <b>${z.c}</b> قطعة${z.x>0?' · كان متعلّم متنفذ '+z.x:''}</small><div class="ns90h">${H.map(h=>`<button class="${h[0]==df?'pr':''}" data-qp104="${h[0]}"><b>${h[1]}</b><small>${h[2]}</small></button>`).join('')}</div>`)}
function qp104Go(a){const z=QP104;QP104=null;cShClose();const p=z&&DB.ph.find(x=>x.id==z.pid);if(!p)return;const mv=[];
 if(a=='car')z.L.forEach(e=>car78Add(p,e.y,e.q,z.why,z.rid));
 if(a=='wh'||a=='bad')z.L.forEach(e=>{const q=wq(a=='wh'?e.q:e.q*z.k);if(q>0){whAdd(Object.assign({},e.y),q,'in','ph:'+p.no,(a=='wh'?'رجعت المخزن: ':'تصحيح غلط تسجيل: ')+z.why);mv.push({y:e.y,q})}});
 if(mv.length&&z.rid)p.del104=(p.del104||[]).concat([{rid:z.rid,mv}]).slice(-20);p.modAt=nowIso();sv();render();const n=wq(mv.reduce((s,e)=>s+e.q,0));toastT(a=='car'?'🚚 '+z.c+' قطعة راحت «فائض في العربية»':n?'📦 '+n+' قطعة رجعت المخزن':'✓ من غير حركة مخزن')}
// the deleted row came back (undo): what was returned to the warehouse leaves again
function del104Sync(p){if(!p||!(p.del104||[]).length)return;const ids=new Set();rcvRows(p).forEach(([t,r])=>{if(r._i)ids.add(r._i)});const B=p.del104.filter(d=>ids.has(d.rid));if(!B.length)return;B.forEach(d=>d.mv.forEach(e=>whAdd(Object.assign({},e.y),-e.q,'out','ph:'+p.no,'البند رجع بعد الحذف')));p.del104=p.del104.filter(d=>!ids.has(d.rid));svq()}

// ---------- (4ب) what the warehouse already gave this pharmacy ----------
const phLog104=(p,k0)=>{const t0=p.mo&&DB.ph.some(q=>q!==p&&String(q.no)==String(p.no)&&String(q.mo||'')<p.mo)?p.mo+'-01':'',S=new Set(WU().filter(x=>whKey0(x)==k0).map(x=>String(x.id)));return (DB.wlog||[]).filter(e=>S.has(String(e.id))&&(e.ph!=null?String(e.ph)==String(p.no):e.src=='ph:'+p.no)&&(e.pid==null||String(e.pid)==String(p.id))&&String(e.at||'').slice(0,10)>=t0)};
const partsN104=(p,t,r)=>(whParts(t,r,p.sh)||[]).filter(y=>!y.pk&&y.f>0);
function ded104(p,t,r){const P=partsN104(p,t,r);if(!P.length)return {n:0,x:0,at:''};let n=Infinity,x=0,at='';P.forEach(y=>{const k=whKey0(y),L=phLog104(p,k);n=Math.min(n,Math.max(0,Math.floor((-L.reduce((a,e)=>a+(+e.qty||0),0)+1e-9)/y.f)));L.forEach(e=>{if(e.qty<0&&e.at>at)at=e.at})});
 const k=whKey0(P[0]);TY(p).forEach(u=>{if(u.auto||u.id!=t.id)return;(p.rows[u.id]||[]).forEach(q=>{if(q.cx)return;const y=partsN104(p,u,q)[0];if(y&&whKey0(y)==k)x=wq(x+(+q.x||0))})});return {n:isFinite(n)?n:0,x,at}}
const dedT104=(p,D)=>D.n?`<small class="${D.n>D.x?'c-exp':''}">${D.n>D.x?'⚠ ':'📦 '}اتخصم لـ${esc(p.no)} قبل كده: ${D.n} (${fd(D.at)}) · المتنفذ ${D.x}${D.n>D.x?'. المخصوم أكتر من المتنفذ، فغالباً الزيادة دي اتخصمت خلاص':''}</small>`:'';
// executed more than received: no second deduction when the warehouse already gave enough
const _rcvXr104=rcvXr;rcvXr=function(p,L){try{let n=0;L=(L||[]).filter(o=>{if(!(o.d>0)||!o.t||o.sd||!o.e||o.e.src!='xr')return true;const D=ded104(p,o.t,o.r);if(!D.n||D.n<D.x)return true;o.r.wf=Math.min(+o.r.r||0,wq((+o.r.wf||0)+o.d));o.e.src='wh';n+=o.d;return false});if(n){sv();toastT('✓ '+n+' اتخصمت من المخزن قبل كده، فمفيش خصم تاني')}}catch(e){console.warn('xr104',e)}return _rcvXr104.call(this,p,L)};
// warehouse files carry the pharmacy: the movement and the row know each other
function adjPh104(x){const e=(DB.wlog||[])[0],p=DB.ph.filter(y=>String(y.no)==x.ph&&(!x.mo||y.mo==x.mo)).sort((a,b)=>String(b.mo||'').localeCompare(String(a.mo||'')))[0];if(e){e.ph=x.ph;if(p)e.pid=p.id}if(!p||!(x.s<0))return;let left=-x.s;const k=whKey0(x.n);
 TY(p).forEach(t=>{if(t.auto)return;(p.rows[t.id]||[]).forEach(r=>{if(left<=0||r.cx)return;const P=partsN104(p,t,r),y=P.find(y=>whKey0(y)==k);if(!y||y!==P[0])return;const c=Math.min(Math.max(0,(+r.r||0)-(+r.wf||0)),Math.floor((left+1e-9)/y.f));if(c>0){r.wf=wq((+r.wf||0)+c);left=wq(left-c*y.f)}})});p.modAt=nowIso()}

// ---------- (4هـ) transfer after the lock: pieces the pharmacy supplied are not ours ----------
function io104(p){const I=new Set(),O=new Set();TY(p).forEach(t=>{if(t.auto)return;(p.rows[t.id]||[]).forEach(r=>{const io=(r.pf85||(t.id=='ab'&&r.stt=='تركيب فقط'))&&!(+r.wf>0);const c=io?Object.assign({},r,t.id=='ab'?{stt:'تصنيع وتركيب'}:{}):r;if(io)delete c.pf85;(whParts(t,c,p.sh)||[]).forEach(y=>(io?I:O).add(whKey(y)))})});return new Set([...I].filter(k=>!O.has(k)))}
const _whPlan104=whPlan;whPlan=function(p){const L=_whPlan104.apply(this,arguments);try{const S=io104(p);return S.size?L.filter(x=>!S.has(x.k)):L}catch(e){return L}};
const _whApply104=whApply;whApply=function(){const p=curP();if(p){const off=(V.w29||{off:{}}).off||{},N=whPlan(p).filter(x=>x.dl<0&&!off[x.k]);if(N.length&&!confirm(`الصيدلية اتعدّلت بعد ترحيل سابق. هيتخصم من المخزن:\n${N.slice(0,15).map(x=>'• '+[x.ty,x.nm,x.size].filter(Boolean).join(' · ')+': '+x.dl).join('\n')}${N.length>15?'\n… و'+(N.length-15)+' كمان':''}\n\nتكمل؟`))return}return _whApply104.apply(this,arguments)};

// ---------- (5أ) reconciliation: executed = warehouse + print + car ----------
function rc104(p){const G=new Map(),T0=p.whT||{};const g=y=>{const k=whKey0(y);let o=G.get(k);if(!o){o={k,y,ex:0,rc:0,wf:0,car:0,dm:0,rt:0};G.set(k,o)}return o};rcvIds(p);
 TY(p).forEach(t=>{if(t.auto)return;(p.rows[t.id]||[]).forEach((r,i)=>{if(r.pf85||(t.id=='ab'&&r.stt=='تركيب فقط'&&!(+r.wf>0)))return;const car=(p.rcv||[]).filter(e=>e.rid==r._i&&e.src=='car'&&!e.sd).reduce((a,e)=>a+(+e.n||0),0);
   partsN104(p,t,r).forEach(y=>{const o=g(y),R=+r.r||(t.id=='ab'&&/nail/i.test(r.it||'')?+r.x||0:0),X=Math.min(R,+r.x||0);o.ex=wq(o.ex+y.f*X+(y.ep?egXk(r,y.ep,'x'):0));o.rc=wq(o.rc+y.f*R+(y.ep?egX(r,y.ep):0));o.wf=wq(o.wf+y.f*Math.min(R,+r.wf||0));o.car=wq(o.car+y.f*car);
    (p.dmg77||[]).forEach(d=>{if(d.tid==t.id&&+d.i==i&&(!d.ep||d.ep==y.ep))o.dm=wq(o.dm+(d.ep?1:y.f)*(+d.n||0))})})})});
 Object.values(T0).forEach(e=>{if(e&&+e.q){const o=G.get(whKey0(e));if(o)o.rt=wq(o.rt+(+e.q||0))}});
 // «من الطباعة» is what the row says did not come from the warehouse; it gives way when the movements show the warehouse gave it
 const L=[...G.values()].map(o=>{o.wh=wq(-phLog104(p,o.k).reduce((a,e)=>a+(+e.qty||0),0));const need=wq(o.rc-o.rt+o.dm),cl=(v,m)=>wq(Math.max(0,Math.min(v,m)));o.pr=cl(need-o.wh,wq(Math.max(0,o.rc-o.wf-o.car)+Math.max(0,-o.wh)));o.cu=cl(need-o.wh-o.pr,o.car);o.left=wq(Math.max(0,o.rc-o.rt-o.ex));o.d=wq(o.wh+o.pr+o.cu-need);return o}).filter(o=>o.rc||o.wh||o.ex);
 return L.sort((a,b)=>Math.abs(b.d)-Math.abs(a.d)||a.y.ty.localeCompare(b.y.ty))}
function rc104Open(pid){const p=DB.ph.find(x=>String(x.id)==String(pid));if(!p)return;const L=rc104(p),B=L.filter(o=>o.d),s=f=>wq(L.reduce((a,o)=>a+o[f],0)),row=o=>`<tr class="${o.d?'bad104':''}"><td><b>${esc(yLab78(o.y))}</b><small>${esc(o.y.size||'—')}</small></td><td>${o.ex}</td><td>${o.wh}</td><td>${o.pr}</td><td>${o.cu}</td><td>${o.d?`<b>${o.d>0?'+':''}${o.d}</b>`:'✓'}</td></tr>`;
 const tb=(A,t)=>`<div class="sc"><table class="ctab rct104"><tr><th>الصنف</th><th>متنفذ</th><th>مخزن</th><th>طباعة</th><th>عربية</th><th>فرق</th></tr>${A.map(row).join('')}${t?`<tr class="tot"><td>الإجمالي</td><td>${s('ex')}</td><td>${s('wh')}</td><td>${s('pr')}</td><td>${s('cu')}</td><td>${B.length?B.length+' صنف':'✓'}</td></tr>`:''}</table></div>`;
 sh83(`<b>🧮 مطابقة صيدلية ${esc(p.no)}</b><small>المتنفذ = من المخزن + من الطباعة + من العربية. «مخزن» = المخصوم فعلاً في سجل الحركات.</small>${B.length?`<div class="alr"><small>⚠ ${B.length} صنف فيهم فرق. <b>+</b> اتخصم أكتر من المستلم، <b>−</b> متسجل من المخزن ومش مخصوم.</small></div>${tb(B)}`:'<div class="okall">✓ كله مطابق</div>'}<details class="pinfo"><summary>كل الأصناف (${L.length})</summary>${tb(L,1)}</details><small class="hint">المستلم اللي ما اتركّبش داخل في الحساب: ${s('left')} قطعة. «تركيب فقط» والجيوب مش هنا. الشاشة للقراءة فقط، والفرق القديم ممكن يكون من تغيير اسم أو مقاس بعد السحب.</small><div class="cshr"><button data-csx83="1">قفل</button></div>`)}

// ---------- (5ب) one bundle from Claude: {kind:'966-bundle',title,steps:[{name,note,data:{…}}]} ----------
let BD104=null;
function bdKind104(q){return !q?'':q.kind=='966-warehouse'&&q.mode=='adjust'?'adj':q.kind=='966-exec'?'ex':q.kind=='966cust-own'?'own':['966cust','966cust-att'].includes(q.kind)?'cu':!q.kind&&Array.isArray(q.ph)||q.kind=='966-ph'?'ph':''}
const BDN104={adj:'⚖️ تعديل رصيد المخزن',ex:'📥 تنفيذ وهالك',own:'👤 علامة فواتير',cu:'🧾 العهدة',ph:'🏥 بيانات صيدلية'};
function bdRun104(b){const O=[],K={toastT,undoT,snap,render,cf:window.confirm,al:window.alert};let msg=[];toastT=()=>{};undoT=()=>{};snap=()=>{};render=()=>{};window.confirm=m=>{msg.push(String(m));return true};window.alert=m=>{msg.push(String(m))};
 try{(b.steps||[]).forEach((s,i)=>{const q=JSON.parse(JSON.stringify(s.data||null)),k=bdKind104(q),fn=(b.title||'حزمة')+' · '+(s.name||i+1),o={i,k,n:s.name||BDN104[k]||'؟',L:[],bad:[]};O.push(o);msg=[];
   if(!k){o.bad.push('نوع الملف مش مدعوم في الحزمة');return}if(k=='cu'){o.L.push('هيتفتح بمعاينته بعد باقي الخطوات');return}
   try{if(k=='adj'){adj84Open(q,fn);if(!ADJ84)throw Error('مفيش أصناف صالحة');ADJ84.L.forEach(x=>{const z=[x.n.ty,x.n.nm,x.n.size].filter(Boolean).join(' · ')+': '+(x.s>0?'+':'')+x.s;if(x.s<0&&x.cur==null)o.bad.push(z+' (الصنف مش موجود)');else if(x.s<0&&-x.s>x.cur)o.bad.push(z+' (الرصيد '+x.cur+')');else o.L.push(z)});adj84Go()}
    else if(k=='ex'){const pl=plan95(q);pl.P.forEach(z=>{if(!z.p)o.bad.push('صيدلية '+z.z.no+' مش متسجلة');z.L.forEach(x=>(x.bad?o.bad:o.L).push(z.z.no+' · '+x.s))});pl.W.forEach(x=>(x.bad?o.bad:o.L).push(x.s));xf95Open(q,fn);xf95Go()}
    else if(k=='ph'){const nw=impNewer(q);if(nw)o.bad.push(nw.trim().replace(/^⚠ /,''));im83Diff(q).forEach(x=>{o.L.push(x.h+(x.L.length?'':': مفيش تغيير'));x.L.forEach(l=>o.L.push(l))});q.__ok83=1;phImpGo(q,fn)}
    else{o86Open(q,fn);const z=window.O86;o.L.push((z&&z.hit||[]).length+' فاتورة');o86Go()}}catch(e){console.warn('bundle',e);o.bad.push('الخطوة ما اشتغلتش: '+e.message)}
   msg.filter(m=>/اتدخل قبل كده|اتسجل قبل كده/.test(m)).forEach(m=>o.bad.push(m.split('\n')[0]))})}
 finally{toastT=K.toastT;undoT=K.undoT;snap=K.snap;render=K.render;window.confirm=K.cf;window.alert=K.al;cShClose()}return O}
function bdBack104(j){DB=JSON.parse(j);norm()}
function bd104Open(b,fn){if(uStoreRO())return alert('للعرض فقط');if(!Array.isArray(b.steps)||!b.steps.length)return alert('الحزمة فاضية');const h=fHash(JSON.stringify(b.steps)),dup=(DB.cfg.bd104||[]).find(x=>x.h==h),j=JSON.stringify(dbOut());let O;window.DRY104=1;try{O=bdRun104(b)}finally{bdBack104(j);window.DRY104=0}render();
 const bad=O.reduce((a,o)=>a+o.bad.length,0);BD104={b,fn,h};
 sh83(`<b>📦 حزمة من Claude · ${esc(b.title||fn||'')}</b><small>${O.length} خطوة بالترتيب، تأكيد واحد وتراجع واحد.${b.note?' '+esc(b.note):''}</small>${dup?`<div class="alr"><small>⚠ الحزمة دي اتنفذت قبل كده يوم ${fd(dup.at)}. تنفيذها تاني هيكرر الأعداد.</small></div>`:''}${bad?`<div class="alr"><small>⚠ ${bad} ملاحظة محتاجة مراجعة قبل التنفيذ</small></div>`:''}
 <div class="cnpl im83">${O.map(o=>`<details${o.bad.length||O.length<3?' open':''}><summary><b>${o.i+1}. ${esc(o.n)}</b> <small>${BDN104[o.k]||''} · ${o.L.length} سطر</small></summary>${o.bad.map(l=>`<small class="im83d">⚠ ${esc(l)}</small>`).join('')}${o.L.slice(0,80).map(l=>`<small>${esc(l)}</small>`).join('')}${o.L.length>80?`<small>… و${o.L.length-80} كمان</small>`:''}</details>`).join('')}</div><div class="cshr"><button class="pr" data-bd104="1">✓ نفّذ الكل</button><button data-csx83="1">إلغاء</button></div>`)}
function bd104Go(){const z=BD104;BD104=null;cShClose();if(!z)return;const j=JSON.stringify(dbOut());try{snap('قبل حزمة · '+(z.b.title||z.fn||''))}catch(e){}const O=bdRun104(z.b);DB.cfg.bd104=[{h:z.h,at:nowIso(),fn:z.fn||''}].concat(DB.cfg.bd104||[]).slice(0,20);sv();render();snd('ok');
 undoT(`✓ اتنفذت الحزمة (${O.length} خطوة)`,()=>{bdBack104(j);sv();render()});z.b.steps.forEach(s=>{if(bdKind104(s.data)=='cu')si84Feed({name:(s.name||'custody')+'.json',text:JSON.stringify(s.data)})})}

// ---------- (5ج) hand-over of the cancelled names ----------
const hoItems104=()=>WU().filter(x=>cncIs65(x)&&+x.qty>0).sort((a,b)=>String(a.sec).localeCompare(b.sec)||String(a.nm).localeCompare(b.nm)||a.ty.localeCompare(b.ty)||a.sh-b.sh);
const hoList104=()=>{const L=DB.cfg.ho104||[];return L.length?`<div class="ho104l">${L.map(h=>`<div class="ph"><small style="flex:1">🤝 ${dR102(h.dt)} · ${esc(h.to)} · <b>${wq(h.L.reduce((a,x)=>a+x.n,0))}</b> قطعة</small><button data-ho104p="${h.id}">${ic('share')}المحضر PDF</button></div>`).join('')}</div>`:''};
function ho104Open(){const L=hoItems104();if(!L.length)return toastT('مفيش مسميات ملغية في المخزن');
 sh83(`<b>🤝 تسليم المسميات الملغية</b><small>اكتب العدد الفعلي اللي سلّمته لكل صنف. الفاضي مش هيتخصم. مفيش خصم غير بعد التأكيد.</small><div class="c2"><label>المستلم<input id="ho104to" value="${esc(DB.cfg.ho104n||'')}" placeholder="اسم الفريق أو الشخص"></label><label>التاريخ<input type="date" id="ho104d" value="${TD()}"></label></div><div class="tt"><button data-ho104all="1">املا الكل بالرصيد المتسجل</button></div>
 <div class="cnpl">${L.map(x=>`<label class="ho104r"><span><b>${esc(x.nm)}</b><small>${esc([x.sec,x.ty,x.sh>=0?SHA78[x.sh]:'',x.mat].filter(Boolean).join(' · '))} · <bdi dir="ltr">${esc(sz104(x.ty,x.size))}</bdi> · المتسجل ${wq(x.qty)}</small></span><input type="number" inputmode="numeric" min="0" data-ho104i="${x.id}" data-q="${wq(x.qty)}" placeholder="—" aria-label="العدد الفعلي"></label>`).join('')}</div><div class="cshr"><button class="pr" data-ho104go="1">🤝 سجّل التسليم</button><button data-csx83="1">إلغاء</button></div>`)}
function ho104Go(){const to=$('#ho104to').value.trim(),dt=$('#ho104d').value||TD();if(!to)return alert('اكتب اسم المستلم');const L=[...document.querySelectorAll('[data-ho104i]')].map(i=>({x:WU().find(y=>String(y.id)==i.dataset.ho104i),n:Math.round(+i.value||0)})).filter(o=>o.x&&o.n>0);if(!L.length)return alert('اكتب العدد الفعلي لصنف واحد على الأقل');
 const df=L.filter(o=>o.n!=+o.x.qty),t=wq(L.reduce((a,o)=>a+o.n,0));if(!confirm(`تسليم ${t} قطعة (${L.length} صنف) لـ ${to}؟${df.length?'\n\nالعدد مختلف عن المتسجل في:\n'+df.slice(0,12).map(o=>'• '+o.x.nm+' '+o.x.size+': '+o.n+' والمتسجل '+wq(o.x.qty)).join('\n'):''}\n\nهيتخصموا من المخزن مرة واحدة.`))return;
 try{snap('قبل تسليم المسميات الملغية')}catch(e){}const h={id:rid(),dt,to,at:nowIso(),L:L.map(({x,n})=>({iid:x.id,nm:x.nm,sec:x.sec,ty:x.ty,sh:x.sh,size:x.size,mat:x.mat,n,was:wq(x.qty)}))};
 L.forEach(({x,n})=>{const q=Math.min(n,+x.qty||0);if(q>0)whAdd(x,-q,'out','ho','🤝 تسليم مسميات ملغية · '+to)});DB.cfg.ho104=[h].concat(DB.cfg.ho104||[]);DB.cfg.ho104n=to;V.op.__cnc=1;cShClose();sv();snd('ok');render();
 undoT('🤝 اتسجل تسليم '+t+' قطعة',()=>{h.L.forEach(y=>{const x=WU().find(z=>z.id==y.iid),q=Math.min(y.n,y.was);if(x&&q>0)whAdd(x,q,'in','ho','تراجع عن التسليم')});DB.cfg.ho104=(DB.cfg.ho104||[]).filter(z=>z.id!=h.id);sv();render()})}
function ho104El(h){const el=document.createElement('div'),t=wq(h.L.reduce((a,x)=>a+x.n,0)),M=h.L.filter(x=>x.n!=x.was).length;
 el.innerHTML=`<div class="cpt"><b>محضر تسليم المسميات الملغية</b><small>التاريخ: ${dR102(h.dt)} · المسلِّم: ${esc(MU().cfg.sup)} · المستلم: ${esc(h.to)} · 966 Motors — صيدليات الدواء</small></div><table class="cpdf" data-split="1"><tr><th>م</th><th>القسم</th><th>المسمى</th><th>نوع الدعاية</th><th>نوع الرف</th><th>الخامة</th><th>ارتفاع × عرض (سم)</th><th>العدد المستلم</th></tr>${h.L.map((x,i)=>`<tr><td>${i+1}</td><td>${esc(x.sec||'')}</td><td>${esc(x.nm)}</td><td>${esc(x.ty)}</td><td>${AR_SH104(x.sh)}</td><td>${esc(x.mat||'—')}</td><td><span class="sz104" dir="ltr" style="unicode-bidi:isolate;white-space:nowrap">${esc(sz104(x.ty,x.size)||'—')}</span></td><td><b>${x.n}</b></td></tr>`).join('')}<tr class="ctot"><td colspan="7">الإجمالي</td><td>${t}</td></tr></table><div class="csig"><span>توقيع المسلِّم: ..............</span><span>توقيع المستلم: ..............</span><span>الاسم والتاريخ: ..............</span></div>`;return el}

document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.qp104){qp104Go(d.qp104);return}if(d.rc104){rc104Open(d.rc104);return}if(d.bd104){bd104Go();return}
 if(d.ho104){ho104Open();return}if(d.ho104go){ho104Go();return}if(d.ho104all){document.querySelectorAll('[data-ho104i]').forEach(i=>i.value=i.dataset.q);return}
 if(d.ho104p){const h=(DB.cfg.ho104||[]).find(x=>x.id==d.ho104p);if(h)sharePdf({src:ho104El(h),name:'Cancelled names handover '+h.dt,title:'محضر تسليم المسميات الملغية'})}});
const _render104c=render;render=function(){try{del104Sync(curP())}catch(e){}const r=_render104c.apply(this,arguments);try{const p=V.v=='ph'&&curP(),c=p&&isMnt(p)&&document.querySelector('#app main .mq104');if(c&&!document.querySelector('[data-rc104]'))c.insertAdjacentHTML('beforeend',`<div class="tt"><button data-rc104="${p.id}">🧮 مطابقة الصيدلية</button></div>`)}catch(e){}return r};
