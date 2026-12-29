// ================= 0.6.7 =================
// (1) Sizes: everywhere «height × width» with the numbers only, kept left-to-right.
//     Rule per type (Abdullah 09-12): height = the SMALLER number for headers / strips, the BIGGER for sides / end caps / boards; Wall Sticker family as typed (h×w).
const D67MIN=/Floor Header|Wall Header|End gandola - Header|\bHeader\b|هيدر|Die Cut|Door sticker|ستيكر باب|care 4 life|Care for Life|Fridge|ثلاجة/i;
const D67MAX=/End cap|اندكاب|\bSide(?![a-z])|سايد|Side Acrylic|Acrylic board|لوحة|ضفها للسلة - سايد/i;
const D67AS=/Wall Sticker|تخطيط|لوجو|سي ثرو|غرفة الصحة|Health Room|نشكركم|Thank you|ستيكر خارجي|Sticker outdoor|الباب الخارجي|عيش الصحة|لون فقط|ستيكر الجدار/i;
const D67RX=/(\d+(?:\.\d+)?)\s*[×x]\s*(\d+(?:\.\d+)?)/g,LRI='⁦',PDI='⁩';
const d67rule=t=>{t=String(t||'');const m=[[D67AS,'as'],[D67MIN,'min'],[D67MAX,'max']].map(([r,k])=>{let i=-1,mm;const g=new RegExp(r.source,'gi');while(mm=g.exec(t))i=mm.index;return [i,k]}).filter(x=>x[0]>=0).sort((a,b)=>b[0]-a[0]);return m.length?m[0][1]:null};
function d67fmt(a,b,rule){const A=+a,B=+b;let h=a,w=b;if(rule=='min'&&A>B){h=b;w=a}else if(rule=='max'&&A<B){h=b;w=a}return LRI+'\u200E'+h+'\u200E × \u200E'+w+'\u200E'+PDI}
function d67ctx(n){const el=n.parentElement;if(!el)return '';const tr=el.closest('tr'),card=el.closest('.whc,.icard,.ppr,.wcard li,.rw,li,.it26,.ldr');let hd='';
 for(let p=el;p&&p!==document.body&&!hd;p=p.parentElement){let s=p.previousElementSibling;while(s&&!hd){if(/^H[1-4]$/.test(s.tagName)||s.classList&&s.classList.contains('tyh'))hd=s.textContent;else{const h=s.querySelector&&s.querySelector('h3,h2');if(h&&s.tagName=='DETAILS')hd=h.textContent}s=s.previousElementSibling}
  if(p.tagName=='DETAILS'){const sm=p.querySelector('summary');if(sm&&!hd)hd=sm.textContent}}
 return [tr?tr.textContent:'',card?card.textContent:'',hd]}
function d67walk(root){if(!root||!root.ownerDocument)return;const W=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||/^(SCRIPT|STYLE|TEXTAREA|OPTION|INPUT|SELECT)$/.test(p.tagName))return 2;if(n.nodeValue.indexOf(LRI)>=0||p.closest('.d67'))return 2;D67RX.lastIndex=0;return D67RX.test(n.nodeValue)?1:2}});const L=[];let n;while(n=W.nextNode())L.push(n);
 L.forEach(n=>{let C=null;const v=n.nodeValue,fr=document.createDocumentFragment();let last=0,m;D67RX.lastIndex=0;
  while(m=D67RX.exec(v)){let r=d67rule(v.slice(0,m.index));if(!r){C=C||d67ctx(n);r=d67rule(C[0])||d67rule(C[1])||d67rule(C[2])||'as'}
   fr.appendChild(document.createTextNode(v.slice(last,m.index)));const sp=document.createElement('span');sp.className='d67';sp.dir='ltr';sp.style.unicodeBidi='isolate';const hw=d67fmt(m[1],m[2],r).replace(/[\u2066-\u2069\u200E]/g,'').split(' × ');sp.dataset.h=hw[0];sp.dataset.w=hw[1];sp.textContent='\u200E'+hw[0]+'\u200E × \u200E'+hw[1]+'\u200E';fr.appendChild(sp);last=m.index+m[0].length}
  fr.appendChild(document.createTextNode(v.slice(last)));n.parentNode.replaceChild(fr,n)});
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
   const z=x.t.z(r,x.s)+sh76(rsh(r,x.s)),ref={r,tid:x.t.id,i:x.i};if(!P2.length){R.push(Object.assign({t:x.t,z,lab:'',need,have:0,sec:r.sec||'',ep:''},ref));return}
   P2.forEach(y=>{let nd=need,pcs=need*y.f;
    // 0.7.0: an End gandola part already taken alone (wx) is not counted again
    if(y.ep&&x.t.id=='eg'){const rem=Math.max(0,qn(r)-Math.max(+r.r||0,+r.wf||0));pcs=Math.max(0,Math.round(y.f*rem-egX(r,y.ep)+1e-9));nd=Math.ceil(pcs/y.f-1e-9)}
    if(!nd)return;
    // 0.7.2: End gandola parts are counted in PIECES (a side of one gondola = 2 pieces), so the warehouse odd piece is not lost
    if(y.ep&&x.t.id=='eg'){const hp=Math.min(pcs,Math.floor(whStQ(st,y)+1e-9));if(hp)take(y,hp);R.push(Object.assign({t:x.t,z,lab:P2.length>1?y.ty+(y.nm?' · '+y.nm:''):'',size:y.size,need:pcs,have:hp,pc:1,sec:r.sec||'',ep:y.ep,f:y.f},ref));return}
    const have=Math.min(nd,Math.floor((whStQ(st,y)+1e-9)/y.f));if(have)take(y,Math.min(pcs,have*y.f));R.push(Object.assign({t:x.t,z,lab:P2.length>1?y.ty+(y.nm?' · '+y.nm:''):'',size:y.size,need:nd,have,sec:r.sec||'',ep:y.ep||'',f:y.f},ref))})});
  if(R.length)out.push({p,R,need:R.reduce((a,x)=>a+x.need,0),have:R.reduce((a,x)=>a+x.have,0)})});
 return out};

// (3) «السحب من المخزن»: per ad type, a table per pharmacy (start-date order) of what comes from the warehouse + totals per name
function pull67El(mo){const D=avlData(mo).filter(o=>!V.s70_pull||V.s70_pull.includes(o.p.id)),P=D.map(o=>o.p),T={},order=[],e2=s=>esc(String(s==null?'':s));
 const secOf=x=>x.sec||String(x.z||'').split(' · ')[0].replace(/\s*\(.*\)\s*/,'').trim();
 D.forEach(o=>o.R.forEach(x=>{if(!x.have)return;const tn=x.t.n;if(!T[tn]){T[tn]=[];order.push(tn)}T[tn].push(Object.assign({no:o.p.no,sec2:secOf(x)},x))}));
 let h=`<div class="ph"><b>السحب من المخزن · شهر ${e2(mo)}</b><small>${P.map(p=>p.no).join(' ← ')} · بالترتيب بتاريخ البدء · ${fd(nowIso())}</small></div><div class="x66k">لكل نوع دعاية جدول واحد: كل مسمى وعدده لكل صيدلية من المخزن والإجمالي، ونوع الرف فوق رقم الصيدلية. المخزن متوزع بالترتيب ومفيش قطعة محسوبة مرتين. حساب بس، مفيش سحب.</div>`;
 if(!order.length)h+='<p class="em">مفيش حاجة تتسحب من المخزن للشهر ده.</p>';
 order.forEach(tn=>{const L=T[tn],nos=P.filter(p=>L.some(x=>x.no==p.no)),G={};
  L.forEach(x=>{const z=x.z+(x.lab?' · '+x.lab:''),k=x.sec2+'¦'+z;(G[k]=G[k]||{sec:x.sec2,z,by:{},t:0});G[k].by[x.no]=(G[k].by[x.no]||0)+x.have;G[k].t+=x.have});
  h+=`<h3 class="nqp">${e2(tn)} — من المخزن ${L.reduce((a,x)=>a+x.have,0)} قطعة</h3><div class="sc"><table><tr><th>القسم</th><th>البند</th>${nos.map(p=>`<th><small>${e2(SH[p.sh]||'')}</small><br>${e2(p.no)}</th>`).join('')}<th>الإجمالي</th></tr>`+
   Object.values(G).map(g=>`<tr><td style="${bgc(colK(g.sec))};font-weight:700">${e2(g.sec||'—')}</td><td>${e2(g.z)}</td>${nos.map(p=>`<td>${g.by[p.no]||''}</td>`).join('')}<td><b>${g.t}</b></td></tr>`).join('')+
   `<tr class="tot"><td colspan="2"><b>الإجمالي</b></td>${nos.map(p=>`<td><b>${L.filter(x=>x.no==p.no).reduce((a,x)=>a+x.have,0)}</b></td>`).join('')}<td><b>${L.reduce((a,x)=>a+x.have,0)}</b></td></tr></table></div>`});
 const el=document.createElement('div');el.innerHTML=h;d67walk(el);return el}
function pull67Html(){const ms=months().reverse(),mo=V.am2||V.pm||MN();return `<div class="wcard"><h2>${ic('layers')}السحب من المخزن</h2><p class="sub">جدول لكل نوع دعاية: كل مسمى وعدده من المخزن لكل صيدلية (بالترتيب بتاريخ البدء، ونوع الرف فوق الرقم) والإجمالي.</p>
 <label>الشهر<select id="avlm">${ms.map(m=>`<option${m==mo?' selected':''}>${m}</option>`).join('')}</select></label><div class="tt"><button class="pr" data-pull67="p">${ic('share')}PDF</button><button data-pull67="x">Excel</button></div></div><div id="rp" class="pull67">${pull67El(mo).innerHTML}</div>`}
async function pull67Exp(k){const mo=V.am2||V.pm||MN(),el=pull67El(mo),nm='Warehouse pull list '+mo;if(k=='p')return sharePdf({src:el,name:nm,title:'السحب من المخزن · '+mo});const b=po66Xlsx(el,{first:'ملخص'}),n=nm+'.xlsx';if(CAPN())return nativeSave(n,b,b.type,true);return shr(n,b,b.type)}
CHIPS[0].splice(3,0,['pull','السحب من المخزن']);TABOF.pull='';
const _render0_67=render0;render0=function(){if(V.v=='pull'){cfg26();const a=$('#app');a.innerHTML=hdr(backBtn(),'📦 تجهيز الشغل')+`<main>${chipBar()}${pull67Html()}</main>`;return}return _render0_67.apply(this,arguments)};
const _v24Click67=v24Click;v24Click=function(d,b){if(d.pull67){pull67Exp(d.pull67);return 1}return _v24Click67(d,b)};

// PDF and Excel: the PDF image renderer and Excel do not keep the left-to-right numbers, so there every size is written with words
function d67words(root){if(!root||!root.querySelectorAll)return root;root.querySelectorAll('.d67').forEach(s=>{if(!s.dataset.h)return;s.textContent='ارتفاع '+s.dataset.h+' × عرض '+s.dataset.w;s.removeAttribute('dir');s.style.unicodeBidi='normal';s.classList.remove('d67');s.classList.add('d67w')});return root}
const _po66X67=po66Xlsx;po66Xlsx=function(root,O){return _po66X67.call(this,d67words(d67cols(root.cloneNode(true))),O)};
const _rpX67=rpXlsx;rpXlsx=function(el){const src=el||document.querySelector('#rp');return _rpX67.call(this,src?d67words(d67cols(src.cloneNode(true))):el)};
// PDF / Excel (Abdullah 09-12, option ب): sizes in 3 fixed narrow columns «ارتفاع | × | عرض»; each number in its own cell so nothing can flip.
// A cell with 2 sizes (gandola header + side) gets the numbers stacked in the same order as the text (Header first, then Side).
function d67cols(root){if(!root||!root.querySelectorAll)return root;
 root.querySelectorAll('table').forEach(tb=>{for(let pass=0;pass<3;pass++){const R=[...tb.rows];
  // logical column of every cell (colspans only; tables here have no rowspans)
  const pos=r=>{let x=0;return [...r.cells].map(c=>{const a=x;x+=c.colSpan||1;return [c,a,x-1]})};
  const cnt={};R.forEach(r=>pos(r).forEach(([c,a,b])=>{if(a==b&&c.tagName=='TD'&&c.querySelector('.d67'))cnt[a]=(cnt[a]||0)+1}));
  const ks=Object.keys(cnt);if(!ks.length)break;const col=+ks.sort((p,q)=>cnt[q]-cnt[p]||p-q)[0];
  // replace the column when it held the size only, otherwise add the 3 columns after it
  const body=R.filter(r=>r.cells[0]&&r.cells[0].tagName=='TD');let only=true;
  const mk=(tag,html,st)=>{const c=document.createElement(tag);c.innerHTML=html;c.style.cssText='width:30px;min-width:30px;text-align:center;white-space:nowrap;padding:3px 2px;'+(st||'');return c};
  const vals=[];
  body.forEach(r=>{const m=pos(r).find(([c,a,b])=>a<=col&&col<=b);if(!m||m[1]!=m[2])return;const c=m[0],S=[...c.querySelectorAll('.d67')];vals.push([r,S.map(s=>[s.dataset.h,s.dataset.w])]);
   S.forEach(s=>{const t=s.previousSibling;s.remove();if(t&&t.nodeType==3)t.nodeValue=t.nodeValue.replace(/\s+$/,' ')});
   c.innerHTML=c.innerHTML.replace(/(^|\s)سم(?=\s|$|<|·)/g,'$1').replace(/\s*·\s*·\s*/g,' · ').replace(/^\s*·\s*|\s*·\s*$/g,'').trim();
   if(c.textContent.replace(/[\s·×\-—]/g,''))only=false});
  const V=new Map(vals);
  R.forEach(r=>{const P=pos(r),m=P.find(([c,a,b])=>a<=col&&col<=b);if(!m)return;const [c,a,b]=m;
   if(c.tagName=='TH'){const lab=c.textContent.replace(/\(.*?\)/g,'').replace(/^المقاس\s*/,'').trim();const H=mk('th',(lab&&only?'<small>'+esc(lab)+'</small><br>':'')+'ارتفاع'),X=mk('th','×'),W=mk('th','عرض');
    if(only&&a==b){c.replaceWith(H);H.after(X,W)}else if(a==b){c.innerHTML=c.innerHTML.replace(/\s*\([^)]*ارتفاع[^)]*\)/g,'').replace(/^\s*المقاس\s*و\s*/,'');c.after(H,X,W)}else c.colSpan+=3;return}
   if(a!=b){c.colSpan+=(only?2:3);return}
   const v=V.get(r)||[],j=k=>v.map(x=>esc(x[k])).join('<br>'),H=mk('td',j(0),'font-weight:700'),X=mk('td',v.map(()=>'×').join('<br>'),'color:#8A93A3'),W=mk('td',j(1),'font-weight:700');
   if(only){c.replaceWith(H);H.after(X,W)}else c.after(H,X,W)})}});
 d67split(root);return root}

// 0.6.8 (Abdullah, «حل 2»): a gandola / Medicated row with a Header and a Side size becomes two rows:
// المسمى | الجزء | ارتفاع | × | عرض | العدد — Header row with its count, Side row with its count (name shown once)
function d67split(root){root.querySelectorAll('table').forEach(tb=>{const R=[...tb.rows],hr=R.find(r=>r.cells[0]&&r.cells[0].tagName=='TH'&&[...r.cells].some(c=>c.textContent.trim()=='ارتفاع'));if(!hr)return;
 const T=[...hr.cells].map(c=>c.textContent.trim()),iH=T.findIndex(t=>/^Header/.test(t)),iS=T.findIndex(t=>/^Side/.test(t)),iA=T.indexOf('ارتفاع');if(iH<0||iS<0||iA<1||[...hr.cells].some(c=>c.colSpan>1))return;
 const iM=iA-1,pos=r=>{let x=0;return [...r.cells].map(c=>{const a=x;x+=c.colSpan||1;return [c,a,x-1]})},n=t=>+String(t).replace(/[^\d.]/g,'')||0;
 hr.cells[iM].textContent='الجزء';hr.cells[iH].textContent='العدد';const sTh=hr.cells[iS];
 R.forEach(r=>{if(r==hr||!r.cells.length)return;const P=pos(r),simple=P.every(([c,a,b])=>a==b)&&r.cells.length==T.length;
  if(!simple){// totals row: Header n · Side n in one cell
   const h=P.find(([c,a,b])=>a<=iH&&iH<=b),s=P.find(([c,a,b])=>a<=iS&&iS<=b);if(h&&s&&h[0]!=s[0]&&h[1]==h[2]&&s[1]==s[2]){const hv=h[0].textContent.trim(),sv=s[0].textContent.trim();h[0].textContent=[hv&&'Header '+hv,sv&&'Side '+sv].filter(Boolean).join(' · ');s[0].remove()}
   else if(h&&s&&h[0]==s[0])h[0].colSpan-=1;return}
  const C=[...r.cells],hc=C[iH],sc=C[iS],v=k=>C[iA+k].innerHTML.split(/<br\s*\/?>/i),vh=v(0);
  if(vh.length<2){// one size: one count
   const ht=hc.textContent.trim(),st=sc.textContent.trim();if(!ht&&st)hc.innerHTML=sc.innerHTML;sc.remove();return}
  const r2=r.cloneNode(true),C2=[...r2.cells];
  [0,1,2].forEach(k=>{const p=v(k);C[iA+k].innerHTML=p[0];C2[iA+k].innerHTML=p.slice(1).join('<br>')});
  const m=C[iM].innerHTML,mp=m.split(/<br\s*\/?>/i);
  if(mp.length>1){C[iM].innerHTML=mp[0];C2[iM].innerHTML=mp.slice(1).join('<br>')}else{C[iM].innerHTML=m.replace(/Header\s*\/\s*Side/,'Header');C2[iM].innerHTML=m.replace(/Header\s*\/\s*Side/,'Side')}
  r2.classList.add('d67p2');C2[iH].innerHTML=sc.innerHTML;C2[iS].remove();sc.remove();
  C2.forEach((c,i)=>{if(i!=iM&&!(i>=iA&&i<=iA+2)&&i!=iH&&i!=iS){c.innerHTML='';c.style.borderTop='none'}});C.forEach((c,i)=>{if(i!=iM&&!(i>=iA&&i<=iA+2)&&i!=iH)c.style.borderBottom='none'});
  r.after(r2)});
 sTh.remove()});return root}
