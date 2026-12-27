// ================= 0.7.0 =================
// (1) «قائمة التجهيز» = a checklist: «جهزت» is a mark only (r.pj), from the warehouse only or everything,
//     pick the pharmacies, % per type / pharmacy / all, «سجّل المتجهز كمستلم» (warehouse mode: received + taken out of stock), PDF / Excel.
// (2) «السحب من المخزن»: month combined or pharmacy by pharmacy, pick the pharmacies.
// (3) print shop files: each pharmacy on a new page (pdfLayout, data-pgph). (4) WhatsApp sizes in words.

// ---- picking pharmacies (shared by the two screens): V['s70_'+key] = ids, undefined = all
const s70Sel=(key,P)=>{const S=V['s70_'+key];return S?P.filter(p=>S.includes(p.id)):P};
function s70Html(key,P){const S=V['s70_'+key],on=p=>!S||S.includes(p.id);if(P.length<2)return '';
 return `<div class="s70"><small>الصيدليات (بالترتيب بتاريخ البدء):</small><div class="s70l">${P.map(p=>`<label class="chk s70c${on(p)?' on':''}"><input type="checkbox" data-s70="${key}:${p.id}"${on(p)?' checked':''}> ${esc(p.no)}</label>`).join('')}</div><div class="tt"><button data-s70a="${key}:1">الكل</button><button data-s70a="${key}:0">ولا حاجة</button></div></div>`}
// same order as the warehouse sharing (start date, then the pharmacy order); completed pharmacies out
const p70Ph=mo=>DB.ph.filter(p=>p.mo==mo&&p.st!='مكتملة').sort((a,b)=>String(a.ds||'9999').localeCompare(String(b.ds||'9999'))||pSort(a,b));
const pjG=(r,k)=>+((r.pj||{})[k||''])||0,pjrG=(r,k)=>+((r.pjr||{})[k||''])||0;
const secOf70=x=>x.sec||String(x.z||'').split(' · ')[0].replace(/\s*\(.*\)\s*/,'').trim();

// ---- checklist lines: {p,t,r,tid,i,ep,z,sec,tgt,done}
function prep70Lines(mo,src){const out=[];
 if(src=='all'){p70Ph(mo).forEach(p=>prepRows(p).forEach(x=>{const r=x.r;if(r.cx)return;const q=qn(r);if(!q)return;
   out.push({p,t:x.t,r,tid:x.t.id,i:x.i,ep:'',z:x.t.z(r,x.s)+sh76(rsh(r,x.s)),sec:r.sec||'',tgt:q,done:Math.min(q,Math.max(pjG(r),+r.r||0))})}));return out}
 const D=avlData(mo),seen=new Set();
 D.forEach(o=>{const G=new Map();o.R.forEach(x=>{if(!x.r)return;const k=x.tid+':'+x.i+':'+(x.ep||'');let g=G.get(k);
   if(!g){g={p:o.p,t:x.t,r:x.r,tid:x.tid,i:x.i,ep:x.ep||'',z:x.ep?egZ70(x.z,x.ep,x.size):x.z,sec:x.sec,have:x.have};G.set(k,g)}else g.have=Math.min(g.have,x.have)});
  G.forEach((g,k)=>{seen.add(o.p.id+':'+k);const reg=pjrG(g.r,g.ep);g.tgt=g.have+reg;if(g.tgt>0){g.done=Math.min(g.tgt,pjG(g.r,g.ep));out.push(g)}})});
 // rows already registered from here and fully covered (no longer in the warehouse plan) stay in the list as done
 p70Ph(mo).forEach(p=>prepRows(p).forEach(x=>{const r=x.r;Object.keys(r.pjr||{}).forEach(ep=>{const reg=pjrG(r,ep);if(!reg||seen.has(p.id+':'+x.t.id+':'+x.i+':'+ep))return;
  const z0=x.t.z(r,x.s)+sh76(rsh(r,x.s)),z=ep?egZ70(z0,ep,''):z0;out.push({p,t:x.t,r,tid:x.t.id,i:x.i,ep,z,sec:r.sec||'',tgt:reg,done:Math.min(reg,pjG(r,ep))})})}));
 const ord=new Map(p70Ph(mo).map((p,j)=>[p.id,j]));out.sort((a,b)=>(ord.get(a.p.id)-ord.get(b.p.id)));return out}
// End gandola part line: «name · هيدر 61×22» instead of the whole gondola text
let egZ70=(z,ep,size)=>String(z).replace(/\s·\sHeader\s[\s\S]*$/,'')+' · '+(EGPN[ep]||ep)+(size?' '+size:'');
const pc70=(d,t)=>t?Math.round(100*d/t):100;
const bar70=(d,t)=>`<span class="pg70"><span class="pg"><i style="width:${pc70(d,t)}%"></i></span><b>${pc70(d,t)}%</b></span>`;

prepHtml=function(){const ms=months().reverse(),mo=V.pm||V.xm||MN(),src=V.pq||'wh',grp=V.pg70!='ph',F=V.pf||'',hide=V.p0===true,P0=p70Ph(mo),P=s70Sel('prep',P0),ids=new Set(P.map(p=>p.id));
 const all=prep70Lines(mo,src).filter(x=>ids.has(x.p.id)),tys=[...new Set(all.map(x=>x.t.n))],L=all.filter(x=>!F||x.t.n==F),Lp=L.filter(x=>!x.rl),Lr=L.filter(x=>x.rl),T=Lp.reduce((a,x)=>a+x.tgt,0),Dn=Lp.reduce((a,x)=>a+x.done,0),RT=wq(Lr.reduce((a,x)=>a+x.tgt,0)),RD=wq(Lr.reduce((a,x)=>a+x.done,0));
 const canReg=src=='wh'&&L.some(x=>pjG(x.r,x.ep)>pjrG(x.r,x.ep));
 let h=`<div class="wcard"><h2>${ic('check')}قائمة التجهيز</h2><p class="sub">علّم اللي جهزته (− + ✓). العلامة <b>مش بتسجل مستلم</b> ومش بتغيّر التقارير ولا المخزن. لما تخلص دوس «سجّل المتجهز كمستلم» (في «من المخزن فقط») ويتسجل مستلم ويتخصم من المخزن.</p>
 <label>الشهر<select id="ppm">${ms.map(m=>`<option${m==mo?' selected':''}>${m}</option>`).join('')}</select></label>
 <div class="rtchips"><button class="${src=='wh'?'pr':''}" data-pq="wh">من المخزن فقط</button><button class="${src=='all'?'pr':''}" data-pq="all">الكل (مخزن + طباعة)</button></div>
 <div class="rtchips"><button class="${grp?'pr':''}" data-pg70v="grp">مجمّع (البند الواحد لكل الصيدليات)</button><button class="${grp?'':'pr'}" data-pg70v="ph">صيدلية صيدلية</button></div>
 ${s70Html('prep',P0)}
 <div class="rtchips">${['',...tys].map(n=>`<button class="${n==F?'pr':''}" data-ppf="${esc(n)||'*'}">${n?esc(n):'الكل'}</button>`).join('')}</div>
 <label class="chk"><input type="checkbox" id="pph"${hide?' checked':''}> الباقي فقط (اخفي اللي اتجهز)</label>
 <div class="pgw">${bar70(Dn,T)}<small>جهزت <b>${Dn}</b> من ${T} قطعة · فاضل ${T-Dn}${RT?` · 🧻 الرولات: ${RD} من ${RT} م`:''}</small></div>
 <div class="tt">${canReg?`<button class="pr" data-pp70r="*">📥 سجّل المتجهز كمستلم (${P.length==P0.length?'كل الصيدليات':P.length+' صيدلية'})</button>`:''}<button data-pp70x="p">${ic('share')}PDF</button><button data-pp70x="x">Excel</button></div>${src=='all'?'<small class="hint">التسجيل كمستلم من «من المخزن فقط».</small>':''}</div>`;
 if(grp){h+=grp70Html(L,P,src,hide);if(!all.length)h+=`<p class="em">${src=='wh'?'مفيش حاجة تتجهز من المخزن للصيدليات دي.':'مفيش بنود في الشهر ده.'}</p>`;return h}
 P.forEach(p=>{const A=L.filter(x=>x.p.id==p.id);if(!A.length)return;const t=A.filter(x=>!x.rl).reduce((a,x)=>a+x.tgt,0),d=A.filter(x=>!x.rl).reduce((a,x)=>a+x.done,0),reg=src=='wh'&&A.some(x=>pjG(x.r,x.ep)>pjrG(x.r,x.ep)),open=V.op['p70_'+p.id]!=null?V.op['p70_'+p.id]:P.length<4;
  h+=`<details class="wcard ppw" data-id="p70_${p.id}"${open?' open':''}><summary><b>${PL(p)}</b>${bar70(d,t)}<small>${d>=t?'✓ كله اتجهز':'فاضل '+(t-d)+' من '+t}</small></summary>`;
  const TY=[...new Set(A.map(x=>x.t.n))];
  TY.forEach(tn=>{const B=A.filter(x=>x.t.n==tn),bt=wq(B.reduce((a,x)=>a+x.tgt,0)),bd=wq(B.reduce((a,x)=>a+x.done,0)),V2=B.filter(x=>!hide||x.done<x.tgt);
   h+=`<div class="ty70"><b>${esc(tn)}</b>${bar70(bd,bt)}<small>${bd}/${bt}</small></div>`+(V2.length?V2.map(x=>{const r=x.r,sc=x.sec,c=sc&&COL[sc]?COL[sc]:'',dt=sc?String(x.z).replace(sc+' · ',''):x.z,id=`${p.id}:${x.tid}:${x.i}:${x.ep||'-'}`,st=x.done>=x.tgt?'ok':x.done>0?'pt':'no',rg=src=='wh'?pjrG(r,x.ep):0;
    return `<div class="ppr tk-${st}"><span class="ppn"><small class="ppt" style="${c?bgc(c):''}">${esc(sc||x.t.n)}</small>${typeof mtB72=='function'?mtB72(mt72(x.z)):''}<span class="ppx">${esc(dt)}${wh66LocOf(x.t,r,p.sh)}</span>${pjG(r,x.ep)>x.tgt?`<b class="x72">زيادة +${pjG(r,x.ep)-x.tgt}</b>`:''}${rg?`<small class="hint">✓ اتسجل مستلم ${rg}</small>`:''}</span><span class="pps"><button class="np" data-pp70="${id}:-1"${x.done<=Math.max(rg,src=='all'?+r.r||0:0)?' disabled':''} aria-label="ناقص">−</button><b>${Math.max(x.done,pjG(r,x.ep))}<small>/${x.tgt}</small></b><button class="np" data-pp70="${id}:1" aria-label="زائد">+</button><button class="np tkf" data-pp70="${id}:all"${x.done>=x.tgt?' disabled':''}>✓</button></span></div>`}).join(''):'<p class="em">✓ اتجهز</p>')});
  if(reg)h+=`<div class="tt"><button data-pp70r="${p.id}">📥 سجّل المتجهز كمستلم — صيدلية ${esc(p.no)}</button></div>`;
  h+='</details>'});
 if(!all.length)h+=`<p class="em">${src=='wh'?'مفيش حاجة تتجهز من المخزن للصيدليات دي.':'مفيش بنود في الشهر ده.'}</p>`;return h};

// one mark: id = pid:tid:i:ep, dv = -1 / 1 / all
function prep70Set(id,dv){const[pid,tid,i,ep0]=id.split(':'),ep=ep0=='-'?'':ep0,p=DB.ph.find(x=>String(x.id)==pid);if(!p)return;const r=(p.rows[tid]||[])[+i];if(!r)return;
 const src=V.pq||'wh',x=prep70Lines(p.mo,src).find(y=>y.p.id==p.id&&y.tid==tid&&String(y.i)==String(i)&&(y.ep||'')==ep);if(!x)return;
 const lo=src=='wh'?pjrG(r,ep):(+r.r||0);let v=dv=='all'?x.tgt:x.done+(+dv);v=Math.max(lo,Math.min(x.tgt,v));
 r.pj=Object.assign({},r.pj||{});r.pj[ep]=v;p.modAt=nowIso();sv();snd(dv=='-1'?'tick':'ok');render()}

// «سجّل المتجهز كمستلم»: what is marked and not registered yet → received + out of the warehouse (same as receiving «من المخزن»)
function prep70Plan(pids){const mo=V.pm||V.xm||MN(),L=prep70Lines(mo,'wh').filter(x=>pids.includes(x.p.id)),o=[];
 L.forEach(x=>{const d=pjG(x.r,x.ep)-pjrG(x.r,x.ep);if(d>0)o.push(Object.assign({d},x))});return o}
function prep70Reg(key){const mo=V.pm||V.xm||MN(),P=key=='*'?s70Sel('prep',p70Ph(mo)):p70Ph(mo).filter(p=>String(p.id)==key),O=prep70Plan(P.map(p=>p.id));
 if(!O.length)return toastT('مفيش حاجة متجهزة لسه ما اتسجلتش');
 const by={};O.forEach(x=>{by[x.p.no]=(by[x.p.no]||0)+x.d});
 if(!confirm('تسجيل اللي جهزته كمستلم؟\n\n'+Object.keys(by).map(n=>'صيدلية '+n+': '+by[n]+' قطعة').join('\n')+'\n\nهيتسجل مستلم في الصيدلية ويتخصم من المخزن دلوقتي (زي «من المخزن» في الاستلام). البرنامج هياخد نقطة استرجاع قبلها.'))return;
 snap('قبل تسجيل المتجهز كمستلم');let n=0,miss=0;const note='تجهيز — اتسجل مستلم من المخزن';
 const G=new Map();O.forEach(x=>{const k=x.p.id+':'+x.tid+':'+x.i;if(!G.has(k))G.set(k,[]);G.get(k).push(x)});
 G.forEach(A=>{const x0=A[0],p=x0.p,t=x0.t,r=x0.r,L=whRowPlan(t,r,p.sh);if(!L){A.forEach(x=>miss+=x.d);return}
  L.np=0;L.nps={};const pe=A.some(x=>x.ep);r.pjr=Object.assign({},r.pjr||{});
  if(!pe){const d=A[0].d;L.nm=Math.min(L.nm,d);L.ex={};if(!(L.nm>0)){miss+=d;return}const k=whTake(p,t,r,L,note);r.pjr['']=pjrG(r)+L.nm;n+=L.nm;miss+=d-L.nm;if(!k)miss+=0}
  else{L.nm=0;const ex={},b4={},pcs=y=>egX(r,y.ep)+Math.max(+r.r||0,+r.wf||0)*y.f;A.forEach(x=>{const y=L.M.find(z=>z.ep==x.ep);if(!y)return;ex[x.ep]=Math.min((L.ex||{})[x.ep]||0,Math.round(x.d*y.f));b4[x.ep]=pcs(y)});L.ex=ex;whTake(p,t,r,L,note);
   A.forEach(x=>{const y=L.M.find(z=>z.ep==x.ep);if(!y)return;const got=Math.max(0,Math.floor((pcs(y)-(b4[x.ep]||0))/y.f+1e-9));r.pjr[x.ep]=pjrG(r,x.ep)+got;n+=got;miss+=x.d-got})}
  p.modAt=nowIso()});
 sv();render();toastT('✓ اتسجل '+n+' مستلم واتخصم من المخزن'+(miss>0?' · ⚠ '+miss+' ما اتسجلش (مفيش رصيد كفاية)':''))}

// PDF / Excel of the checklist
function prep70El(){const mo=V.pm||V.xm||MN(),src=V.pq||'wh',F=V.pf||'',P=s70Sel('prep',p70Ph(mo)),ids=new Set(P.map(p=>p.id)),L=prep70Lines(mo,src).filter(x=>ids.has(x.p.id)&&(!F||x.t.n==F)),e2=s=>esc(String(s==null?'':s));
 const T=L.filter(x=>!x.rl).reduce((a,x)=>a+x.tgt,0),D=L.filter(x=>!x.rl).reduce((a,x)=>a+x.done,0);
 let h=`<div class="ph"><b>قائمة التجهيز · شهر ${e2(mo)} · ${src=='wh'?'من المخزن':'الكل'}</b><small>${P.map(p=>p.no).join(' ← ')} · ${fd(nowIso())} · جهزت ${D} من ${T} (${pc70(D,T)}%)</small></div>`;
 P.forEach(p=>{const A=L.filter(x=>x.p.id==p.id);if(!A.length)return;const t=A.reduce((a,x)=>a+x.tgt,0),d=A.reduce((a,x)=>a+x.done,0);
  h+=`<h3 class="nqp">صيدلية ${e2(p.no)} · ${e2(SH[p.sh]||'')}${p.name?' · '+e2(p.name):''} — ${pc70(d,t)}%</h3>`;
  [...new Set(A.map(x=>x.t.n))].forEach(tn=>{const B=A.filter(x=>x.t.n==tn);h+=`<h4>${e2(tn)}</h4><div class="sc"><table><tr><th>القسم</th><th>البند</th><th>المطلوب</th><th>جهزت</th><th>باقي</th></tr>`+
   B.map(x=>{const sc=secOf70(x);return `<tr><td style="${bgc(colK(sc))};font-weight:700">${e2(sc||'—')}</td><td>${e2(sc?String(x.z).replace(sc+' · ',''):x.z)}</td><td>${x.tgt}</td><td><b>${x.done}</b></td><td>${x.tgt-x.done||''}</td></tr>`}).join('')+
   `<tr class="tot"><td colspan="2"><b>الإجمالي</b></td><td><b>${B.reduce((a,x)=>a+x.tgt,0)}</b></td><td><b>${B.reduce((a,x)=>a+x.done,0)}</b></td><td><b>${B.reduce((a,x)=>a+x.tgt-x.done,0)}</b></td></tr></table></div>`})});
 if(!L.length)h+='<p class="em">مفيش بنود.</p>';const el=document.createElement('div');el.innerHTML=h;d67walk(el);return el}
async function prep70Exp(k){const mo=V.pm||V.xm||MN(),el=prep70El(),nm='Preparation checklist '+mo;if(k=='p')return sharePdf({src:el,name:nm,title:'قائمة التجهيز · '+mo});const b=po66Xlsx(el,{first:'ملخص'}),n=nm+'.xlsx';if(CAPN())return nativeSave(n,b,b.type,true);return shr(n,b,b.type)}

// ---- «السحب من المخزن» pharmacy by pharmacy
const _pull67El70=pull67El;pull67El=function(mo){if(V.pullM!='ph')return _pull67El70(mo);
 const D=avlData(mo),S=V.s70_pull,e2=s=>esc(String(s==null?'':s)),L=D.filter(o=>!S||S.includes(o.p.id));
 let h=`<div class="ph"><b>السحب من المخزن · شهر ${e2(mo)} · صيدلية صيدلية</b><small>${L.map(o=>o.p.no).join(' ← ')} · بالترتيب بتاريخ البدء · ${fd(nowIso())}</small></div><div class="x66k">لكل صيدلية اللي هيتسحب لها من المخزن. المخزن متوزع على كل صيدليات الشهر بالترتيب (حتى اللي مش مختارة)، ومفيش قطعة محسوبة مرتين. حساب بس، مفيش سحب.</div>`;
 let any=0;L.forEach(o=>{const R=o.R.filter(x=>x.have);if(!R.length)return;any=1;h+=`<h3 class="nqp">صيدلية ${e2(o.p.no)} · ${e2(SH[o.p.sh]||'')}${o.p.name?' · '+e2(o.p.name):''} — من المخزن ${R.reduce((a,x)=>a+x.have,0)} قطعة</h3>`;
  [...new Set(R.map(x=>x.t.n))].forEach(tn=>{const B=R.filter(x=>x.t.n==tn);h+=`<h4>${e2(tn)}</h4><div class="sc"><table><tr><th>القسم</th><th>البند</th><th>العدد</th></tr>`+
   B.map(x=>{const sc=secOf70(x),z=x.z+(x.lab?' · '+x.lab:'');return `<tr><td style="${bgc(colK(sc))};font-weight:700">${e2(sc||'—')}</td><td>${e2(sc?z.replace(sc+' · ',''):z)}</td><td><b>${x.have}</b></td></tr>`}).join('')+
   `<tr class="tot"><td colspan="2"><b>الإجمالي</b></td><td><b>${B.reduce((a,x)=>a+x.have,0)}</b></td></tr></table></div>`})});
 if(!any)h+='<p class="em">مفيش حاجة تتسحب من المخزن للصيدليات دي.</p>';const el=document.createElement('div');el.innerHTML=h;d67walk(el);return el};
pull67Html=function(){const ms=months().reverse(),mo=V.am2||V.pm||MN(),m=V.pullM||'mo',P0=avlData(mo).map(o=>o.p);
 return `<div class="wcard"><h2>${ic('layers')}السحب من المخزن</h2><p class="sub">اللي هيتسحب من المخزن لكل صيدلية، بالترتيب بتاريخ البدء.</p>
 <label>الشهر<select id="avlm">${ms.map(x=>`<option${x==mo?' selected':''}>${x}</option>`).join('')}</select></label>
 <div class="rtchips"><button class="${m=='mo'?'pr':''}" data-pullm="mo">الشهر مجمّع</button><button class="${m=='ph'?'pr':''}" data-pullm="ph">صيدلية صيدلية</button></div>${s70Html('pull',P0)}
 <div class="tt"><button class="pr" data-pull67="p">${ic('share')}PDF</button><button data-pull67="x">Excel</button></div></div><div id="rp" class="pull67">${pull67El(mo).innerHTML}</div>`};

// ---- clicks / changes
const _v24Click70=v24Click;v24Click=function(d,b){
 if(d.pq){V.pq=d.pq;render();return 1}
 if(d.pp70){const a=d.pp70.split(':');prep70Set(a.slice(0,4).join(':'),a[4]);return 1}
 if(d.pp70r){prep70Reg(d.pp70r);return 1}
 if(d.pp70x){prep70Exp(d.pp70x);return 1}
 if(d.pullm){V.pullM=d.pullm;render();return 1}
 if(d.s70a){const[k,v]=d.s70a.split(':');V['s70_'+k]=v=='1'?undefined:[];render();return 1}
 return _v24Click70(d,b)};
document.addEventListener('change',e=>{const x=e.target;if(!x||!x.dataset||!x.dataset.s70)return;const[k,id]=x.dataset.s70.split(':'),mo=k=='prep'?(V.pm||V.xm||MN()):(V.am2||V.pm||MN()),all=(k=='prep'?p70Ph(mo):avlData(mo).map(o=>o.p)).map(p=>p.id);
 let S=V['s70_'+k]?V['s70_'+k].slice():all.slice();const n=+id;S=x.checked?[...new Set(S.concat(n))]:S.filter(y=>y!=n);V['s70_'+k]=S.length==all.length&&all.every(y=>S.includes(y))?undefined:S;render()},true);

// ---- (3) print shop files: a pharmacy never shares a page (marker read by pdfLayout)
const PGPH='<i data-pgph="1" hidden></i>';
const _x66el70=x66el;x66el=function(mo){const d=_x66el70.apply(this,arguments);try{d.insertAdjacentHTML('afterbegin',PGPH)}catch(e){}return d};
const _nqHtml70=nqHtml;nqHtml=function(){const h=_nqHtml70.apply(this,arguments);return (V.nk=='r'&&V.ns=='mo')?PGPH+h:h};

// ---- (4) WhatsApp / text: sizes in words «ارتفاع h × عرض w»
function d67txt(t){return String(t==null?'':t).split('\n').map(line=>{const marked=/‎\d/.test(line);
 return line.replace(/‎?(\d+(?:\.\d+)?)‎?\s*[×x]\s*‎?(\d+(?:\.\d+)?)‎?/g,(m0,a,b,off)=>{let h=a,w=b;if(!marked||!/‎/.test(m0)){const r=d67rule(line.slice(0,off))||d67rule(line)||'as';const f=d67fmt(a,b,r).replace(/[⁦-⁩‎]/g,'').split(' × ');h=f[0];w=f[1]}return 'ارتفاع '+h+' × عرض '+w})}).join('\n').replace(/[⁦-⁩]/g,'')}
const _shareText70=shareText;shareText=function(t){return _shareText70.call(this,d67txt(t))};
const _shareTxt70=shareTxt;shareTxt=function(t){return _shareTxt70.call(this,d67txt(t))};
const _rpText70=rpText;rpText=function(){return d67txt(_rpText70.apply(this,arguments))};

// ---- 0.7.1: «مجمّع» — the same item of every picked pharmacy on one line (same type, section, name, size, material; any shelf type with the same size)
let PG70=[];
function grp70(L,P){const ord=new Map(P.map((p,j)=>[p.id,j])),G=new Map();
 L.forEach(x=>{const k=x.t.n+'¦'+x.sec+'¦'+x.z;let g=G.get(k);if(!g){g={t:x.t,sec:x.sec,z:x.z,L:[]};G.set(k,g)}g.L.push(x)});
 const o=[...G.values()];o.forEach(g=>{g.L.sort((a,b)=>ord.get(a.p.id)-ord.get(b.p.id));g.tgt=g.L.reduce((a,x)=>a+x.tgt,0);g.done=g.L.reduce((a,x)=>a+x.done,0)});return o}
function grp70Html(L,P,src,hide){const G=grp70(L,P);PG70=G;let h='';const TY=[...new Set(G.map(g=>g.t.n))];
 TY.forEach(tn=>{const B=G.filter(g=>g.t.n==tn),bt=wq(B.reduce((a,g)=>a+g.tgt,0)),bd=wq(B.reduce((a,g)=>a+g.done,0)),V2=B.filter(g=>!hide||g.done<g.tgt);
  h+=`<div class="wcard"><div class="ty70"><b>${esc(tn)}</b>${bar70(bd,bt)}<small>${bd}/${bt}</small></div>`+(V2.length?V2.map(g=>{const j=G.indexOf(g),sc=g.sec,c=sc&&COL[sc]?COL[sc]:'',dt=sc?String(g.z).replace(sc+' · ',''):g.z,st=g.done>=g.tgt?'ok':g.done>0?'pt':'no',
    lo=g.L.reduce((a,x)=>a+(src=='wh'?pjrG(x.r,x.ep):(+x.r.r||0)),0),by={};g.L.forEach(x=>{by[x.p.no]=(by[x.p.no]||[0,0]);by[x.p.no][0]+=x.tgt;by[x.p.no][1]+=x.done});
    return `<div class="ppr g70 tk-${st}"><span class="ppn"><small class="ppt" style="${c?bgc(c):''}">${esc(sc||g.t.n)}</small><span class="ppx">${esc(dt)}</span><span class="g70p">${Object.keys(by).map(n=>`<small class="${by[n][1]>=by[n][0]?'ok':''}"><bdi>${esc(n)}</bdi>: <bdi>${by[n][1]}/${by[n][0]}</bdi></small>`).join('')}</span></span><span class="pps"><button class="np" data-pg70="${j}:-1"${g.done<=lo?' disabled':''} aria-label="ناقص">−</button><input class="g70n" type="number" inputmode="numeric" min="${lo}" max="${g.tgt}" value="${g.done}" data-pg70n="${j}"><small>/${g.tgt}</small><button class="np" data-pg70="${j}:1"${g.done>=g.tgt?' disabled':''} aria-label="زائد">+</button><button class="np tkf" data-pg70="${j}:all"${g.done>=g.tgt?' disabled':''}>✓</button></span></div>`}).join(''):'<p class="em">✓ اتجهز</p>')+'</div>'});
 return h}
// set a group total: spread over the pharmacies in start-date order (the first pharmacy is filled first); registered pieces never go back
function grp70Set(j,dv){const g=PG70[+j];if(!g)return;const src=V.pq||'wh',lo=x=>src=='wh'?pjrG(x.r,x.ep):Math.min(x.tgt,+x.r.r||0),LO=g.L.reduce((a,x)=>a+lo(x),0);
 let v=dv=='all'?g.tgt:dv&&dv[0]=='='?+dv.slice(1):g.done+(+dv);if(!isFinite(v))return;v=Math.max(LO,Math.min(g.tgt,Math.round(v)));let left=v-LO;const ch=new Set();
 g.L.forEach(x=>{const a=lo(x),add=Math.min(Math.max(0,x.tgt-a),left);left-=add;const nv=a+add;x.r.pj=Object.assign({},x.r.pj||{});if(x.r.pj[x.ep||'']!==nv){x.r.pj[x.ep||'']=nv;ch.add(x.p)}});
 ch.forEach(p=>p.modAt=nowIso());sv();snd(dv=='-1'?'tick':'ok');render()}
const _v24Click71=v24Click;v24Click=function(d,b){
 if(d.pg70v){V.pg70=d.pg70v;render();return 1}
 if(d.pg70){const a=d.pg70.split(':');grp70Set(a[0],a[1]);return 1}
 return _v24Click71(d,b)};
document.addEventListener('change',e=>{const x=e.target;if(!x||!x.dataset||x.dataset.pg70n==null)return;e.stopPropagation();grp70Set(x.dataset.pg70n,'='+x.value)},true);
// PDF / Excel in the grouped view: one table per ad type, a column per pharmacy, total, prepared, left
const _prep70El71=prep70El;prep70El=function(){if(V.pg70=='ph')return _prep70El71();const mo=V.pm||V.xm||MN(),src=V.pq||'wh',F=V.pf||'',P=s70Sel('prep',p70Ph(mo)),ids=new Set(P.map(p=>p.id)),L=prep70Lines(mo,src).filter(x=>ids.has(x.p.id)&&(!F||x.t.n==F)),G=grp70(L,P),e2=s=>esc(String(s==null?'':s));
 const T=G.reduce((a,g)=>a+g.tgt,0),D=G.reduce((a,g)=>a+g.done,0);
 let h=`<div class="ph"><b>قائمة التجهيز (مجمّع) · شهر ${e2(mo)} · ${src=='wh'?'من المخزن':'الكل'}</b><small>${P.map(p=>p.no).join(' ← ')} · ${fd(nowIso())} · جهزت ${D} من ${T} (${pc70(D,T)}%)</small></div>`;
 [...new Set(G.map(g=>g.t.n))].forEach(tn=>{const B=G.filter(g=>g.t.n==tn),nos=P.filter(p=>B.some(g=>g.L.some(x=>x.p.id==p.id)));
  h+=`<h3 class="nqp">${e2(tn)} — ${B.reduce((a,g)=>a+g.done,0)} من ${B.reduce((a,g)=>a+g.tgt,0)}</h3><div class="sc"><table><tr><th>القسم</th><th>البند</th>${nos.map(p=>`<th><small>${e2(SH[p.sh]||'')}</small><br>${e2(p.no)}</th>`).join('')}<th>الإجمالي</th><th>جهزت</th><th>باقي</th></tr>`+
   B.map(g=>{const sc=secOf70(g);return `<tr><td style="${bgc(colK(sc))};font-weight:700">${e2(sc||'—')}</td><td>${e2(sc?String(g.z).replace(sc+' · ',''):g.z)}</td>${nos.map(p=>{const n=g.L.filter(x=>x.p.id==p.id).reduce((a,x)=>a+x.tgt,0);return `<td>${n||''}</td>`}).join('')}<td><b>${g.tgt}</b></td><td><b>${g.done}</b></td><td>${g.tgt-g.done||''}</td></tr>`}).join('')+
   `<tr class="tot"><td colspan="2"><b>الإجمالي</b></td>${nos.map(p=>`<td><b>${B.reduce((a,g)=>a+g.L.filter(x=>x.p.id==p.id).reduce((b,x)=>b+x.tgt,0),0)}</b></td>`).join('')}<td><b>${B.reduce((a,g)=>a+g.tgt,0)}</b></td><td><b>${B.reduce((a,g)=>a+g.done,0)}</b></td><td><b>${B.reduce((a,g)=>a+g.tgt-g.done,0)}</b></td></tr></table></div>`});
 if(!G.length)h+='<p class="em">مفيش بنود.</p>';const el=document.createElement('div');el.innerHTML=h;d67walk(el);return el};
