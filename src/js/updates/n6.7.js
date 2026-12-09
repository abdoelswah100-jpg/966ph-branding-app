// ================= 0.6.7 =================
// (1) Sizes: everywhere «height × width» with the numbers only, kept left-to-right.
//     Rule per type (Abdullah 09-12): height = the SMALLER number for headers / strips, the BIGGER for sides / end caps / boards; Wall Sticker family as typed (h×w).
const D67MIN=/Floor Header|Wall Header|End gandola - Header|\bHeader\b|هيدر|Die Cut|Door sticker|ستيكر باب|care 4 life|Care for Life|Fridge|ثلاجة/i;
const D67MAX=/End cap|اندكاب|\bSide\b|سايد|Side Acrylic|Acrylic board|لوحة|ضفها للسلة - سايد/i;
const D67AS=/Wall Sticker|تخطيط|لوجو|سي ثرو|غرفة الصحة|Health Room|نشكركم|Thank you|ستيكر خارجي|Sticker outdoor|الباب الخارجي|عيش الصحة|لون فقط|ستيكر الجدار/i;
const D67RX=/(\d+(?:\.\d+)?)\s*[×x]\s*(\d+(?:\.\d+)?)/g,LRI='⁦',PDI='⁩';
const d67rule=t=>{t=String(t||'');const m=[[D67AS,'as'],[D67MIN,'min'],[D67MAX,'max']].map(([r,k])=>{let i=-1,mm;const g=new RegExp(r.source,'gi');while(mm=g.exec(t))i=mm.index;return [i,k]}).filter(x=>x[0]>=0).sort((a,b)=>b[0]-a[0]);return m.length?m[0][1]:null};
function d67fmt(a,b,rule){const A=+a,B=+b;let h=a,w=b;if(rule=='min'&&A>B){h=b;w=a}else if(rule=='max'&&A<B){h=b;w=a}return LRI+h+' × '+w+PDI}
function d67ctx(n){const el=n.parentElement;if(!el)return '';const tr=el.closest('tr'),card=el.closest('.whc,.icard,.ppr,.wcard li,.rw,li,.it26,.ldr');let hd='';
 for(let p=el;p&&p!==document.body&&!hd;p=p.parentElement){let s=p.previousElementSibling;while(s&&!hd){if(/^H[1-4]$/.test(s.tagName)||s.classList&&s.classList.contains('tyh'))hd=s.textContent;else{const h=s.querySelector&&s.querySelector('h3,h2');if(h&&s.tagName=='DETAILS')hd=h.textContent}s=s.previousElementSibling}
  if(p.tagName=='DETAILS'){const sm=p.querySelector('summary');if(sm&&!hd)hd=sm.textContent}}
 return [tr?tr.textContent:'',card?card.textContent:'',hd]}
function d67walk(root){if(!root||!root.ownerDocument)return;const W=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||/^(SCRIPT|STYLE|TEXTAREA|OPTION|INPUT|SELECT)$/.test(p.tagName))return 2;if(n.nodeValue.indexOf(LRI)>=0)return 2;D67RX.lastIndex=0;return D67RX.test(n.nodeValue)?1:2}});const L=[];let n;while(n=W.nextNode())L.push(n);
 L.forEach(n=>{let C=null;n.nodeValue=n.nodeValue.replace(D67RX,(m,a,b,off,str)=>{let r=d67rule(str.slice(0,off));if(!r){C=C||d67ctx(n);r=d67rule(C[0])||d67rule(C[1])||d67rule(C[2])||'as'}return d67fmt(a,b,r)})});
 root.querySelectorAll&&root.querySelectorAll('th').forEach(th=>{const t=th.textContent.trim();if(/^(المقاس|مقاس الطباعة|المقاس المكتوب)/.test(t)&&!/ارتفاع/.test(t))th.textContent=t.replace(/\s*\(سم\)/,'').replace(/^المقاس$/,'المقاس')+' (ارتفاع × عرض · سم)'})}
const _render67=render;render=function(){const r=_render67.apply(this,arguments);try{const m=document.querySelector('#app main');if(m)d67walk(m)}catch(e){console.warn(e)}return r};
const _x66el67=x66el;x66el=function(mo){const d=_x66el67.apply(this,arguments);try{d67walk(d);const k=d.querySelector('.x66k');if(k)k.insertAdjacentHTML('afterbegin','<b>كل المقاسات: الارتفاع × العرض بالسنتيمتر (الارتفاع = من تحت لفوق).</b> ')}catch(e){console.warn(e)}return d};
// isolate marks never go into Excel: stripped inside xe (core/17)

// (2) «الموجود والناقص»: start-date order (like the print order), cancelled names out, Old Turkish header from the section stock without counting a piece twice
avlData=function(mo){const st={};WU().forEach(x=>{if(cncIs65(x))return;const k=x.id+'|'+whKey0(x);st[k]=(st[k]||0)+(+x.qty||0)});
 const take1=(k0,n)=>{let left=n;Object.keys(st).forEach(k=>{if(left<=1e-9||k.split('|').slice(1).join('|')!=k0)return;const u=Math.min(left,Math.max(0,st[k]));st[k]-=u;left-=u});return left};
 const take=(y,n)=>{const l=take1(whKey0(y),n),f=eg66Fb(y);if(l>1e-9&&f)take1(whKey0(f),l)};
 const P=DB.ph.filter(p=>p.mo==mo&&p.st!='مكتملة').sort((a,b)=>String(a.ds||'9999').localeCompare(String(b.ds||'9999'))||pSort(a,b)),out=[];
 P.forEach(p=>{const R=[];prepRows(p).forEach(x=>{const r=x.r,need=r.cx?0:Math.max(0,qn(r)-(+r.r||0));if(!need)return;const P2=(whParts(x.t,r,p.sh)||[]).filter(y=>!y.pk&&y.f>0);
   const z=x.t.z(r,x.s);if(!P2.length){R.push({t:x.t,z,lab:'',need,have:0,sec:r.sec||''});return}
   P2.forEach(y=>{const have=Math.min(need,Math.floor((whStQ(st,y)+1e-9)/y.f));if(have)take(y,have*y.f);R.push({t:x.t,z,lab:P2.length>1?y.ty+(y.nm?' · '+y.nm:''):'',size:y.size,need,have,sec:r.sec||''})})});
  if(R.length)out.push({p,R,need:R.reduce((a,x)=>a+x.need,0),have:R.reduce((a,x)=>a+x.have,0)})});
 return out};

// (3) «السحب من المخزن»: per ad type, a table per pharmacy (start-date order) of what comes from the warehouse + totals per name
function pull67El(mo){const D=avlData(mo),T={},order=[];D.forEach(o=>o.R.forEach(x=>{if(!x.have)return;const tn=x.t.n;if(!T[tn]){T[tn]=[];order.push(tn)}T[tn].push(Object.assign({no:o.p.no},x))}));
 const P=D.map(o=>o.p),e2=s=>esc(String(s==null?'':s));
 let h=`<div class="ph"><b>السحب من المخزن · شهر ${e2(mo)}</b><small>${P.map(p=>p.no).join(' ← ')} · بالترتيب بتاريخ البدء · ${fd(nowIso())}</small></div><div class="x66k">لكل نوع دعاية: جدول لكل صيدلية بالترتيب فيه اللي يتسحب من المخزن، وفي الآخر إجمالي كل مسمى. المخزن متوزع بالترتيب ومفيش قطعة محسوبة مرتين. حساب بس، مفيش سحب.</div>`;
 if(!order.length)h+='<p class="em">مفيش حاجة تتسحب من المخزن للشهر ده.</p>';
 order.forEach(tn=>{const L=T[tn];h+=`<h3 class="nqp">${e2(tn)} — من المخزن ${L.reduce((a,x)=>a+x.have,0)} قطعة</h3>`;
  P.forEach(p=>{const R=L.filter(x=>x.no==p.no);if(!R.length)return;h+=`<h3>▪ صيدلية ${e2(p.no)} · ${e2(SH[p.sh]||'')}${p.name?' · '+e2(p.name):''}</h3><div class="sc"><table><tr><th>القسم</th><th>البند</th><th>المطلوب</th><th>من المخزن</th><th>الباقي</th></tr>`+
   R.map(x=>`<tr><td style="${bgc(colK(x.sec))};font-weight:700">${e2(x.sec||'—')}</td><td>${e2(x.z)}${x.lab?'<br><small>'+e2(x.lab)+'</small>':''}</td><td>${x.need}</td><td><b>${x.have}</b></td><td>${x.need-x.have||'✓'}</td></tr>`).join('')+
   `<tr class="tot"><td colspan="3"><b>الإجمالي</b></td><td><b>${R.reduce((a,x)=>a+x.have,0)}</b></td><td></td></tr></table></div>`});
  const G={};L.forEach(x=>{const z=x.z+(x.lab?' · '+x.lab:''),k=x.sec+'¦'+z+'¦'+(x.size||'');(G[k]=G[k]||{sec:x.sec,z,by:{},t:0});G[k].by[x.no]=(G[k].by[x.no]||0)+x.have;G[k].t+=x.have});const nos=P.map(p=>p.no).filter(n=>L.some(x=>x.no==n));
  h+=`<h3>إجمالي ${e2(tn)} لكل مسمى</h3><div class="sc"><table><tr><th>القسم</th><th>البند</th>${nos.map(n=>`<th>${e2(n)}</th>`).join('')}<th>الإجمالي</th></tr>`+Object.values(G).map(g=>`<tr><td style="${bgc(colK(g.sec))};font-weight:700">${e2(g.sec||'—')}</td><td>${e2(g.z)}</td>${nos.map(n=>`<td>${g.by[n]||''}</td>`).join('')}<td><b>${g.t}</b></td></tr>`).join('')+
   `<tr class="tot"><td colspan="2"><b>الإجمالي</b></td>${nos.map(n=>`<td><b>${L.filter(x=>x.no==n).reduce((a,x)=>a+x.have,0)}</b></td>`).join('')}<td><b>${L.reduce((a,x)=>a+x.have,0)}</b></td></tr></table></div>`});
 const el=document.createElement('div');el.innerHTML=h;d67walk(el);return el}
function pull67Html(){const ms=months().reverse(),mo=V.am2||V.pm||MN();return `<div class="wcard"><h2>${ic('layers')}السحب من المخزن</h2><p class="sub">جدول لكل نوع دعاية ولكل صيدلية بالترتيب بتاريخ البدء: اللي يتجهز من المخزن، وإجمالي كل مسمى في الآخر.</p>
 <label>الشهر<select id="avlm">${ms.map(m=>`<option${m==mo?' selected':''}>${m}</option>`).join('')}</select></label><div class="tt"><button class="pr" data-pull67="p">${ic('share')}PDF</button><button data-pull67="x">Excel</button></div></div><div id="rp" class="pull67">${pull67El(mo).innerHTML}</div>`}
async function pull67Exp(k){const mo=V.am2||V.pm||MN(),el=pull67El(mo),nm='Warehouse pull list '+mo;if(k=='p')return sharePdf({src:el,name:nm,title:'السحب من المخزن · '+mo});const b=po66Xlsx(el,{first:'ملخص'}),n=nm+'.xlsx';if(CAPN())return nativeSave(n,b,b.type,true);return shr(n,b,b.type)}
CHIPS[0].splice(3,0,['pull','السحب من المخزن']);TABOF.pull='';
const _render0_67=render0;render0=function(){if(V.v=='pull'){cfg26();const a=$('#app');a.innerHTML=hdr(backBtn(),'📦 تجهيز الشغل')+`<main>${chipBar()}${pull67Html()}</main>`;return}return _render0_67.apply(this,arguments)};
const _v24Click67=v24Click;v24Click=function(d,b){if(d.pull67){pull67Exp(d.pull67);return 1}return _v24Click67(d,b)};
