// ================= 0.7.2 =================
// (1) material badge on every checklist line + grouping by material; End gandola = one line per gondola, header / side underneath, in PIECES
// (2) more than asked («زيادة») is a mark only: counters go above the target, and items not on the list can be added (p.px72, mark only)
// (3) «Body care» → «Baby Care» in the Baby gondola names (rows, warehouse, warehouse log, old backups)

// ---------- (3) rename
const BC72=[['Baby (Small) · Body care · نهتم بطفلك','Baby (Small) · Baby Care · نهتم بطفلك'],['Baby (Big) · Body care · نهتم بطفلك','Baby (Big) · Baby Care · نهتم بطفلك']];
const bc72Has=o=>JSON.stringify(o||'').includes('Body care · نهتم بطفلك');
function bc72Walk(o){if(!o||typeof o!='object')return 0;let n=0;for(const k of Object.keys(o)){const v=o[k];
 if(typeof v=='string'){if(v.includes('Body care · نهتم بطفلك')){let s=v;BC72.forEach(([a,b])=>{s=s.split(a).join(b)});if(s!=v){o[k]=s;n++}}}else if(v&&typeof v=='object')n+=bc72Walk(v)}return n}
function bc72All(){let n=0;(DB.ph||[]).forEach(p=>{const k=bc72Walk(p);if(k){n+=k}});n+=bc72Walk(DB.wh||[]);n+=bc72Walk(DB.wlog||[]);if(DB.uw)n+=bc72Walk(DB.uw);if(DB.trash)n+=bc72Walk(DB.trash);return n}
const _mig72=mig;mig=function(p){const r=_mig72.apply(this,arguments);try{if(bc72Has(p))bc72Walk(p)}catch(e){}return r};
const _WU72=WU;WU=function(){const W=_WU72();try{if((DB.wh||[]).some(x=>String(x.nm||'').includes('Body care · نهتم بطفلك'))||(DB.wlog||[]).some(x=>String(x.nm||'').includes('Body care · نهتم بطفلك'))){bc72Walk(DB.wh);bc72Walk(DB.wlog||[])}}catch(e){}return DB.wh};
setTimeout(()=>{try{if(bc72Has(DB.ph)||bc72Has(DB.wh)||bc72Has(DB.wlog)||bc72Has(DB.uw)){try{snap('قبل تغيير Body care لـ Baby Care')}catch(e){}const n=bc72All();(DB.ph||[]).forEach(p=>{if(JSON.stringify(p).includes('Baby Care · نهتم بطفلك'))p.modAt=p.modAt||nowIso()});sv();if(n)toastT('✓ اسم جندولة الأطفال بقى «Baby Care» ('+n+' مكان)');render()}}catch(e){console.error(e)}},400);

// ---------- (1) material
const MT72=[['باك لايت','bl'],['ستيكر','st'],['فوم بورد','fm'],['فوم','fm'],['أكريليك','ac'],['اكريليك','ac'],['ماجنت','mg'],['Magnetic','mg'],['كانفس','cv'],['فليكس','fx'],['بانر','fx']];
function mt72(z){const s=String(z||'');let best=null,at=-1;MT72.forEach(([w,c])=>{const i=s.lastIndexOf(w);if(i>at){at=i;best=[w,c]}});return best}
let mtB72=m=>m?`<small class="mt72 mt-${m[1]}">${esc(m[0])}</small>`:'';
// part of an End gandola row text: name · هيدر 61×22 · باك لايت
function egPart72(z,ep){const s=String(z||''),nm=s.replace(/\s·\sHeader\s[\s\S]*$/,'').replace(/\s·\s*$/,''),W={h:'Header',s:'Side',a:'Side Acrylic'}[ep]||'',re=new RegExp(W+'\\s+([\\d.]+×[\\d.]+)(?:\\s*سم)?\\s*(?:\\(([^)]*)\\))?'),m=s.match(re);
 return {nm,size:m?m[1]:'',mat:m&&m[2]?m[2].trim():(ep=='a'?'أكريليك':'')}}
egZ70=function(z,ep,size){const q=egPart72(z,ep),sf=(String(z).match(/ · (يوناني|أوكراني|تركي قديم)$/)||[''])[0];return q.nm+' · '+(EGPN[ep]||ep)+' '+(size||q.size)+(q.mat?' · '+q.mat:'')+sf};

// old marks on End gandola parts were in gondolas → pieces (keeps the progress)
function pj72Conv(p){(p.rows.eg||[]).forEach(r=>{if(r.pjv==2||!(r.pj||r.pjr))return;const ks=Object.keys(Object.assign({},r.pj,r.pjr)).filter(k=>k);if(!ks.length){r.pjv=2;return}
 let P=[];try{P=whParts(T.find(t=>t.id=="eg")||{id:"eg"},r,p.sh)||[]}catch(e){}const f=ep=>{const y=P.find(y=>y.ep==ep);return y&&y.f?y.f:(ep=='h'?1:2)};
 ['pj','pjr'].forEach(K=>{if(!r[K])return;const o=Object.assign({},r[K]);ks.forEach(ep=>{if(o[ep])o[ep]=Math.round(o[ep]*f(ep))});r[K]=o});r.pjv=2;p.modAt=nowIso()})}
const _prep70Lines72=prep70Lines;prep70Lines=function(mo,src){let ch=0;p70Ph(mo).forEach(p=>{if((p.rows.eg||[]).some(r=>r.pjv!=2&&(r.pj||r.pjr))){pj72Conv(p);ch=1}});if(ch)sv();
 const L=_prep70Lines72(mo,src);L.forEach(x=>{x.mt=mt72(x.z);x.extra=Math.max(0,pjG(x.r,x.ep)-x.tgt)});return L};

// ---------- (2) over the target = «زيادة» (mark only)
prep70Set=function(id,dv){const[pid,tid,i,ep0]=id.split(':'),ep=ep0=='-'?'':ep0,p=DB.ph.find(x=>String(x.id)==pid);if(!p)return;const r=(p.rows[tid]||[])[+i];if(!r)return;
 const src=V.pq||'wh',x=prep70Lines(p.mo,src).find(y=>y.p.id==p.id&&y.tid==tid&&String(y.i)==String(i)&&(y.ep||'')==ep);if(!x)return;
 const lo=src=='wh'?pjrG(r,ep):(+r.r||0),cur=Math.max(x.done,pjG(r,ep));let v=dv=='all'?Math.max(cur,x.tgt):dv&&dv[0]=='='?+dv.slice(1):cur+(+dv);if(!isFinite(v))return;v=Math.max(lo,Math.min(x.tgt+999,Math.round(v)));
 r.pj=Object.assign({},r.pj||{});r.pj[ep]=v;p.modAt=nowIso();sv();snd(dv=='-1'?'tick':'ok');render()};
grp70Set=function(j,dv){const g=PG70[+j];if(!g)return;const src=V.pq||'wh',lo=x=>src=='wh'?pjrG(x.r,x.ep):Math.min(x.tgt,+x.r.r||0),LO=g.L.reduce((a,x)=>a+lo(x),0),cur=g.L.reduce((a,x)=>a+Math.max(x.done,pjG(x.r,x.ep)),0);
 let v=dv=='all'?Math.max(cur,g.tgt):dv&&dv[0]=='='?+dv.slice(1):cur+(+dv);if(!isFinite(v))return;v=Math.max(LO,Math.min(g.tgt+999,Math.round(v)));let left=v-LO;const ch=new Set();
 g.L.forEach((x,k)=>{const a=lo(x),add=Math.min(Math.max(0,x.tgt-a),left);left-=add;x._nv=a+add});
 if(left>0)g.L[0]._nv+=left; // more than asked: kept on the first pharmacy as «زيادة»
 g.L.forEach(x=>{x.r.pj=Object.assign({},x.r.pj||{});if(x.r.pj[x.ep||'']!==x._nv){x.r.pj[x.ep||'']=x._nv;ch.add(x.p)}});
 ch.forEach(p=>p.modAt=nowIso());sv();snd(dv=='-1'?'tick':'ok');render()};
// registering never goes above what the pharmacy asked
const _prep70Plan72=prep70Plan;prep70Plan=function(pids){return _prep70Plan72(pids).map(x=>Object.assign(x,{d:Math.min(x.d,Math.max(0,x.tgt-pjrG(x.r,x.ep)))})).filter(x=>x.d>0)};
// End gandola parts are pieces now: L.ex = pieces
prep70Reg=function(key){const mo=V.pm||V.xm||MN(),P=key=='*'?s70Sel('prep',p70Ph(mo)):p70Ph(mo).filter(p=>String(p.id)==key),O=prep70Plan(P.map(p=>p.id));
 if(!O.length)return toastT('مفيش حاجة متجهزة لسه ما اتسجلتش');const by={};O.forEach(x=>{by[x.p.no]=(by[x.p.no]||0)+x.d});
 if(!confirm('تسجيل اللي جهزته كمستلم؟\n\n'+Object.keys(by).map(n=>'صيدلية '+n+': '+by[n]+' قطعة').join('\n')+'\n\nهيتسجل مستلم في الصيدلية ويتخصم من المخزن دلوقتي (زي «من المخزن» في الاستلام). الزيادة ما بتتسجلش. البرنامج هياخد نقطة استرجاع قبلها.'))return;
 snap('قبل تسجيل المتجهز كمستلم');let n=0,miss=0;const note='تجهيز — اتسجل مستلم من المخزن',G=new Map();O.forEach(x=>{const k=x.p.id+':'+x.tid+':'+x.i;if(!G.has(k))G.set(k,[]);G.get(k).push(x)});
 G.forEach(A=>{const x0=A[0],p=x0.p,t=x0.t,r=x0.r,L=whRowPlan(t,r,p.sh);if(!L){A.forEach(x=>miss+=x.d);return}L.np=0;L.nps={};r.pjr=Object.assign({},r.pjr||{});
  if(!A.some(x=>x.ep)){const d=A[0].d;L.nm=Math.min(L.nm,d);L.ex={};if(!(L.nm>0)){miss+=d;return}whTake(p,t,r,L,note);r.pjr['']=pjrG(r)+L.nm;n+=L.nm;miss+=d-L.nm}
  else{L.nm=0;const ex={},b4={},pcs=y=>egX(r,y.ep)+Math.max(+r.r||0,+r.wf||0)*y.f;A.forEach(x=>{const y=L.M.find(z=>z.ep==x.ep);if(!y)return;ex[x.ep]=Math.min((L.ex||{})[x.ep]||0,x.d);b4[x.ep]=pcs(y)});L.ex=ex;whTake(p,t,r,L,note);
   A.forEach(x=>{const y=L.M.find(z=>z.ep==x.ep);if(!y)return;const got=Math.max(0,Math.round(pcs(y)-(b4[x.ep]||0)));r.pjr[x.ep]=pjrG(r,x.ep)+got;n+=got;miss+=x.d-got})}
  p.modAt=nowIso()});
 sv();render();toastT('✓ اتسجل '+n+' قطعة مستلم واتخصم من المخزن'+(miss>0?' · ⚠ '+miss+' ما اتسجلش (مفيش رصيد كفاية)':''))};

// ---------- grouping: same item + same material; End gandola = one gondola card, parts in pieces
const SECO72=['Baby','Personal','Beauty','Health'];
grp70=function(L,P){const ord=new Map(P.map((p,j)=>[p.id,j])),G=new Map();
 L.forEach(x=>{let k,g;
  if(x.tid=='eg'&&x.ep){const q=egPart72(x.rz||x.z0||x.z,x.ep);k='eg¦'+x.z;g=G.get(k);if(!g){g={t:x.t,sec:x.sec||secOf70(x),z:x.z,eg:1,ep:x.ep,nm:q.nm,size:q.size,mat:q.mat,L:[]};G.set(k,g)}}
  else{k=x.t.n+'¦'+x.sec+'¦'+x.z;g=G.get(k);if(!g){g={t:x.t,sec:x.sec,z:x.z,L:[]};G.set(k,g)}}g.L.push(x)});
 const o=[...G.values()];o.forEach(g=>{g.L.sort((a,b)=>ord.get(a.p.id)-ord.get(b.p.id));g.tgt=wq(g.L.reduce((a,x)=>a+x.tgt,0));g.done=wq(g.L.reduce((a,x)=>a+x.done,0));g.extra=wq(g.L.reduce((a,x)=>a+Math.max(0,pjG(x.r,x.ep)-x.tgt),0));g.mt=mt72(g.eg?g.mat:g.z)});return o};
// gondolas: header backlight first, then the rest (old Turkish sticker headers) — by section, then name; header before side
function eg72Order(G){const C=[];
 G.filter(g=>g.eg).forEach(g=>{let c=C.find(c=>c.nm==g.nm&&g.L.some(x=>c.rows.has(x.p.id+':'+x.i)));if(!c){c={nm:g.nm,sec:g.sec,parts:[],rows:new Set()};C.push(c)}c.parts.push(g);g.L.forEach(x=>c.rows.add(x.p.id+':'+x.i))});
 const si=s=>{const i=SECO72.indexOf(s);return i<0?9:i};
 C.forEach(c=>{c.parts.sort((a,b)=>'hsa'.indexOf(a.ep)-'hsa'.indexOf(b.ep));const h=c.parts.find(g=>g.ep=='h');c.hmat=h?h.mat:'';c.sec=c.sec||String(c.nm).split(' · ')[0].replace(/\s*\(.*\)\s*/,'')});
 C.sort((a,b)=>(a.hmat=='باك لايت'?0:1)-(b.hmat=='باك لايت'?0:1)||si(a.sec)-si(b.sec)||String(a.nm).localeCompare(String(b.nm)));return C}
function cnt72(g,j,src,lo){const st=g.done>=g.tgt?'ok':g.done>0?'pt':'no',show=g.done+g.extra;
 return `<span class="pps"><button class="np" data-pg70="${j}:-1"${show<=lo?' disabled':''} aria-label="ناقص">−</button><input class="g70n" type="number" inputmode="decimal" step="any" min="${lo}" value="${show}" data-pg70n="${j}"><small>/${g.tgt}${g.t&&g.t.id=='rl'?' م':''}</small><button class="np" data-pg70="${j}:1" aria-label="زائد">+</button><button class="np tkf" data-pg70="${j}:all"${g.done>=g.tgt?' disabled':''}>✓</button></span>`}
function chips72(g){const by={};g.L.forEach(x=>{const kn=x.p.no+((String(x.z).match(/ · (يوناني|أوكراني|تركي قديم)$/)||[])[1]?' '+String(x.z).match(/ · (يوناني|أوكراني|تركي قديم)$/)[1]:''),b=(by[kn]=by[kn]||[0,0,0]);b[0]=wq(b[0]+x.tgt);b[1]=wq(b[1]+x.done);b[2]=wq(b[2]+Math.max(0,pjG(x.r,x.ep)-x.tgt))});
 return `<span class="g70p">${Object.keys(by).map(n=>`<small class="${by[n][1]>=by[n][0]?'ok':''}"><bdi>${esc(n)}</bdi>: <bdi>${by[n][1]}/${by[n][0]}</bdi>${by[n][2]?` <b class="x72">+${by[n][2]}</b>`:''}</small>`).join('')}</span>`}
grp70Html=function(L,P,src,hide){const G=grp70(L,P);PG70=G;let h='';const TY=[...new Set(G.map(g=>g.t.n))],lo=g=>g.L.reduce((a,x)=>a+(src=='wh'?pjrG(x.r,x.ep):Math.min(x.tgt,+x.r.r||0)),0);
 TY.forEach(tn=>{const B=G.filter(g=>g.t.n==tn),bt=wq(B.reduce((a,g)=>a+g.tgt,0)),bd=wq(B.reduce((a,g)=>a+g.done,0)),bx=B.reduce((a,g)=>a+g.extra,0);
  h+=`<div class="wcard"><div class="ty70"><b>${esc(tn)}</b>${bar70(bd,bt)}<small>${bd}/${bt} ${tn=='🧻 الرولات'?'م':'قطعة'}${bx?` · <b class="x72">زيادة +${bx}</b>`:''}</small></div>`;
  const egs=B.filter(g=>g.eg),rest=B.filter(g=>!g.eg);
  if(egs.length){h+=`<p class="hint">كل جندولة كارت: عدد الجندولات لكل صيدلية، وتحتها الهيدر والسايد <b>بالقطعة</b> (سايد الجندولة الواحدة = قطعتين). الأول الهيدر الباك لايت، وبعدين التركي القديم.</p>`;
   eg72Order(egs).forEach(c=>{const col=COL[c.sec]||'',gn={};c.parts[0].L.forEach(x=>{gn[x.p.no]=(gn[x.p.no]||0)+Math.max(0,qn(x.r)-Math.max(+x.r.r||0,+x.r.wf||0))});const tg=Object.values(gn).reduce((a,b)=>a+b,0),vis=c.parts.filter(g=>!hide||g.done<g.tgt);if(!vis.length&&hide)return;
    h+=`<div class="eg72"><div class="eg72h"><small class="ppt" style="${col?bgc(col):''}">${esc(c.sec||'End gandola')}</small><span class="ppx">${esc(c.nm)}</span><small class="eg72n">الجندولات المطلوبة: <b>${tg}</b> (${Object.keys(gn).map(n=>`<bdi>${esc(n)}</bdi>: ${gn[n]}`).join(' · ')})</small></div>`+
     vis.map(g=>{const j=G.indexOf(g),need=g.L.reduce((a,x)=>a+(x.np72||0),0);return `<div class="ppr g70 eg72p tk-${g.done>=g.tgt?'ok':g.done>0?'pt':'no'}"><span class="ppn"><b>${esc(EGPN[g.ep]||g.ep)}</b> <span class="ppx">${esc(g.size)}</span> ${mtB72(g.mt)} <small>من المخزن ${g.tgt} قطعة${need>g.tgt?' · الباقي '+(need-g.tgt)+' من الطباعة':''}</small>${chips72(g)}</span>${cnt72(g,j,src,lo(g))}</div>`}).join('')+'</div>'})}
  const V2=rest.filter(g=>!hide||g.done<g.tgt);
  h+=V2.map(g=>{const j=G.indexOf(g),sc=g.sec,c=sc&&COL[sc]?COL[sc]:'',dt=sc?String(g.z).replace(sc+' · ',''):g.z;
   return `<div class="ppr g70 tk-${g.done>=g.tgt?'ok':g.done>0?'pt':'no'}"><span class="ppn"><small class="ppt" style="${c?bgc(c):''}">${esc(sc||g.t.n)}</small>${mtB72(g.mt)}<span class="ppx">${esc(dt)}</span>${chips72(g)}</span>${cnt72(g,j,src,lo(g))}</div>`}).join('');
  if(!egs.length&&!V2.length)h+='<p class="em">✓ اتجهز</p>';h+='</div>'});
 return h};
// End gandola: pieces asked by the pharmacy (for «الباقي من الطباعة»)
const _prep70Lines72b=prep70Lines;prep70Lines=function(mo,src){const L=_prep70Lines72b(mo,src);if(src=='wh'){const D=avlData(mo);const m=new Map();D.forEach(o=>o.R.forEach(x=>{if(x.ep&&x.tid=='eg')m.set(o.p.id+':'+x.i+':'+x.ep,{n:x.need,z:x.z})}));
  L.forEach(x=>{if(x.tid=='eg'&&x.ep){const q=m.get(x.p.id+':'+x.i+':'+x.ep);if(q){x.np72=q.n+pjrG(x.r,x.ep);x.rz=q.z}}})}return L};

// ---------- (2) extras that are not on the list (mark only): stored on the first pharmacy of the month (p.px72) so they sync
let px72All=mo=>p70Ph(mo).flatMap(p=>(p.px72||[]).map(e=>Object.assign({p},e)));
function px72Html(mo){const E=px72All(mo),W=(DB.wh||[]).map((w,i)=>({w,i})).filter(o=>(+o.w.qty||0)>0),ty=[...new Set(W.map(o=>o.w.ty))];
 let h=`<div class="wcard"><h3>➕ زيادة مش في اللستة (علامة فقط)</h3><p class="sub">صنف خدته معاك زيادة ومش مطلوب لأي صيدلية (مثال: هيدر غسول الفم). <b>علامة فقط</b>: مش بيتخصم من المخزن ومش بيتسجل لصيدلية. ولو خدت من صنف موجود في اللستة أكتر من المطلوب، زوّد عداده فوق المطلوب وهيتكتب «زيادة».</p>`;
 if(E.length)h+=E.map(e=>`<div class="ppr tk-ok"><span class="ppn">${mtB72(mt72(e.nm))}<span class="ppx">${esc(e.ty)} · ${esc(e.nm)}${e.sz?' · '+esc(e.sz):''}</span><small class="hint">${fd(e.at)}</small></span><span class="pps"><button class="np" data-px72="${e.p.id}:${e.k}:-1">−</button><b>${e.q}</b><button class="np" data-px72="${e.p.id}:${e.k}:1">+</button><button class="np" data-px72="${e.p.id}:${e.k}:x" aria-label="امسح">🗑</button></span></div>`).join('');
 h+=`<label>النوع<select id="px72t"><option value="">— اختار —</option>${ty.map(t=>`<option${t==V.px72t?' selected':''}>${esc(t)}</option>`).join('')}</select></label>`;
 if(V.px72t){const L=W.filter(o=>o.w.ty==V.px72t);h+=`<label>الصنف (من المخزن)<select id="px72i">${L.map(o=>`<option value="${o.i}">${esc(o.w.nm||'')}${o.w.sz||o.w.size?' · '+esc(o.w.sz||o.w.size):''} · ${esc(SH[o.w.sh]||'')} (في المخزن ${o.w.qty})</option>`).join('')}</select></label><label>العدد<input id="px72q" type="number" inputmode="numeric" min="1" value="1"></label><div class="tt"><button class="pr" data-px72a="1">➕ أضف كزيادة</button></div>`}
 return h+'</div>'}
function px72Add(){const mo=V.pm||V.xm||MN(),P=p70Ph(mo);if(!P.length)return;const i=+($('#px72i')||{}).value,w=(DB.wh||[])[i],q=Math.max(1,+(($('#px72q')||{}).value)||1);if(!w)return;
 const p=P[0];p.px72=(p.px72||[]).slice();p.px72.push({k:Date.now().toString(36),ty:w.ty||'',nm:w.nm||'',sz:w.sz||w.size||'',sh:w.sh,q,at:nowIso()});p.modAt=nowIso();sv();snd('ok');render()}
function px72Set(a){const[pid,k,dv]=a.split(':'),p=DB.ph.find(x=>String(x.id)==pid);if(!p||!p.px72)return;const L=p.px72.slice(),j=L.findIndex(e=>e.k==k);if(j<0)return;
 if(dv=='x'){if(!confirm('تمسح الزيادة دي؟'))return;L.splice(j,1)}else L[j]=Object.assign({},L[j],{q:Math.max(1,L[j].q+(+dv))});p.px72=L;p.modAt=nowIso();sv();render()}
const _prepHtml72=prepHtml;prepHtml=function(){let h=_prepHtml72();const mo=V.pm||V.xm||MN();
 h=h.replace('<p class="sub">علّم اللي جهزته','<p class="sub"><b>إزاي تستخدمها:</b> «مجمّع» = البند الواحد من كل الصيدليات في سطر، والعدد اللي تكتبه بيتوزع على الصيدليات بالترتيب. الشارة الملونة = الخامة. لو خدت أكتر من المطلوب اكتب العدد كله، والزيادة بتتكتب «+». <br>علّم اللي جهزته');
 return h+px72Html(mo)};
const _v24Click72=v24Click;v24Click=function(d,b){
 if(d.px72a){px72Add();return 1}
 if(d.px72){px72Set(d.px72);return 1}
 return _v24Click72(d,b)};
document.addEventListener('change',e=>{const x=e.target;if(x&&x.id=='px72t'){V.px72t=x.value;render()}},true);
