// ---------- 3.5 (file n3.5.js) ----------
// 📤 «تصنيع الأكريليك» and 📤 «قسم الطباعة» PDFs: a real table per pharmacy instead of one long text cell
//  - white page, dark text, the section cell in its colour; one column per value (letters height, sentence width, layout, max width, size, arrangement, material, count, notes)
//  - a heading per pharmacy (number · district · shelf type), a total per pharmacy, a month summary when there are several, received-by / date lines
//  - print shop: section, kind, written size, net / with allowance, print size, count, notes (+ the month's rolls as before)
const X35='#12305C';
const x35L=c=>{const m=String(c).match(/^#?([0-9a-f]{6})$/i);if(!m)return 1;const n=parseInt(m[1],16),f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(n>>16&255)+.7152*f(n>>8&255)+.0722*f(n&255)};
const x35c=s=>{const c=COL[s]||'';return c?`style="background:${c};color:${x35L(c)<.28?'#fff':'#111'};font-weight:800"`:'style="font-weight:800"'};
const x35ph=p=>`<h3 class="x35h"><b>صيدلية ${esc(p.no)}</b>${p.name?` · ${esc(p.name)}`:''}${SH[p.sh]?` · ${esc(SH[p.sh])}`:''}${p.mod?` · ${esc(p.mod)}`:''}</h3>`;
function x35A(p){return (p.rows.al||[]).filter(r=>!r.cx).map(r=>{const pc=!!r.pc,tw=r.tw||'',n=[];
 if(pc)n.push('لوحات 30×30');if(r.tmp)n.push('<span class="x35t">⏳ مؤقت (لسه هيتراجع على المخطط)</span>');const t=ntx(r);if(t)n.push(esc(t));
 return {sec:r.sec,lh:pc?'—':(r.lh||'—'),w:pc?'30×30':(r.w||'—'),ly:r.h&&tw?`${esc(r.h)}×${esc(tw)}`:(r.h?`ارتفاع ${esc(r.h)}`:'—'),mx:pc||!alWarn(r)?'—':alMax(r),sz:r.sz||'—',ar:r.ar||'—',mat:mm4(r)?'أخضر 4 مم':'8 مم',q:r.q==null?1:+r.q||0,nt:n.join(' · '),pc}})}
function x35P(p){const R=p.rows||{},o=[];
 (R.ws||[]).forEach(r=>{if(r.cx||!pxNeed('ws',r))return;const[h,w]=prSz33('ws',r),nt=String(r.nt||'');o.push({sec:r.sec,kd:r.kd||'—',net:`${r.h||'—'}×${r.w||'—'}`,px:pxSet(r)?r.px:'',pr:`${h}×${w}`,q:+r.q||0,nt})});
 (R.so||[]).forEach(r=>{if(r.cx||r.km=='ثلجي')return;const[h,w]=prSz33('so',r),need=pxNeed('so',r);o.push({sec:'',kd:'ستيكر خارجي · '+soNm31(r),net:`${r.h||'—'}×${r.w||'—'}`,px:need?(pxSet(r)?r.px:''):'—',pr:`${h}×${w}`,q:+r.q||0,nt:String(r.nt||'')})});return o}
function x35Head(k,mo,P){return `<div class="x35top"><b>${k=='a'?'طلب تصنيع الأكريليك — الحروف + Side Acrylic Pocket':'طلب قسم الطباعة — بالمقاس'}</b><span>شهر ${esc(mo)} · ${P.length} صيدلية · ${TD().split('-').reverse().join('-')}${DB.cfg.dsup?' · '+esc(DB.cfg.dsup):''}</span></div>`}
const x35Sig=()=>`<div class="x35sig"><span>استلم: ....................................</span><span>التاريخ: ....................</span><span>التوقيع: ....................</span></div>`;
ex33El=function(k,P,mo){const el=document.createElement('div');el.className='x35';const rows=[];let h=x35Head(k,mo,P)+`<small class="x35k">${k=='a'?'المقاسات بالسنتيمتر. «أقصى عرض للجملة» = عرض التخطيط − 10، وبيتكتب فقط للجدار اللي عرضه 3 م أو أقل.':`المقاسات بالسنتيمتر. «صافي» = بيتطبع بالمقاس + ${pxA('logo')} سم للوجو و+ ${pxA('door')} سم للباب. «بزيادة القص» = بيتطبع زي ما هو.`}</small>`+x35Sig()+'<!--x35s-->';const S=[];
 if(k=='a'){P.forEach(p=>{const L=x35A(p);if(!L.length)return;L.forEach(x=>rows.push(Object.assign({no:p.no},x)));const nL=L.filter(x=>!x.pc&&!x.pk).reduce((a,x)=>a+x.q,0),nP=L.filter(x=>x.pc).reduce((a,x)=>a+x.q,0),nK=L.filter(x=>x.pk).reduce((a,x)=>a+x.q,0);S.push([p,nL,nP,nK]);
   h+=x35ph(p)+`<table class="x35g"><tr><th>م</th><th>القسم</th><th>ارتفاع الحروف</th><th>عرض الجملة</th><th>التخطيط<br>ارتفاع×عرض</th><th>أقصى عرض للجملة</th><th>الحجم</th><th>الترتيب</th><th>الخامة</th><th>العدد</th><th>ملاحظات</th></tr>`+
    L.map((x,i)=>`<tr${x.nt.includes('x35t')?' class="x35tmp"':''}><td>${i+1}</td><td ${x35c(x.sec)}>${esc(x.sec)}</td><td class="x35n">${esc(x.lh)}</td><td class="x35n">${esc(x.w)}</td><td>${x.ly}</td><td class="x35m">${esc(x.mx)}</td><td>${esc(x.sz)}</td><td>${esc(x.ar)}</td><td>${x.mat}</td><td class="x35n">${x.q}</td><td class="x35nt">${x.nt}</td></tr>`).join('')+
    `<tr class="x35tot"><td colspan="9">إجمالي صيدلية ${esc(p.no)}</td><td colspan="2">${nL} جملة${nP?` + ${nP} لوحة 30×30`:''}${nK?` + ${nK} Side Acrylic Pocket`:''}</td></tr></table>`});
  if(S.length>1)h=h.replace('<!--x35s-->',`<h3 class="x35h">ملخص الشهر</h3><table class="x35g"><tr><th>الصيدلية</th><th>جمل الحروف</th><th>لوحات 30×30</th><th>Side Acrylic Pocket</th></tr>${S.map(([p,a,b,k])=>`<tr><td><b>${esc(p.no)}</b>${p.name?' · '+esc(p.name):''}</td><td class="x35n">${a}</td><td class="x35n">${b||'—'}</td><td class="x35n">${k||'—'}</td></tr>`).join('')}<tr class="x35tot"><td>الإجمالي</td><td>${S.reduce((a,x)=>a+x[1],0)}</td><td>${S.reduce((a,x)=>a+x[2],0)||'—'}</td><td>${S.reduce((a,x)=>a+x[3],0)||'—'}</td></tr></table>`);
  }
 else{P.forEach(p=>{const L=x35P(p);if(!L.length)return;L.forEach(x=>rows.push(Object.assign({no:p.no},x)));S.push([p,L.reduce((a,x)=>a+x.q,0)]);
   h+=x35ph(p)+`<table class="x35g"><tr><th>م</th><th>القسم</th><th>النوع</th><th>المقاس المكتوب</th><th>المكتوب</th><th>مقاس الطباعة</th><th>العدد</th><th>ملاحظات</th></tr>`+
    L.map((x,i)=>`<tr${x.px===''?' class="x35tmp"':''}><td>${i+1}</td><td ${x35c(x.sec)}>${esc(x.sec||'—')}</td><td>${esc(x.kd)}</td><td>${esc(x.net)}</td><td>${x.px===''?'<span class="x35t">⚠ مش محدد</span>':esc(x.px)}</td><td class="x35n">${esc(x.pr)}</td><td class="x35n">${x.q}</td><td class="x35nt">${esc(x.nt)}</td></tr>`).join('')+
    `<tr class="x35tot"><td colspan="6">إجمالي صيدلية ${esc(p.no)}</td><td colspan="2">${L.reduce((a,x)=>a+x.q,0)} قطعة</td></tr></table>`});
  h+=''+mRollsHtml33(mo,1).replace('<h3>','<h3 class="x35r3">').replace('class="ctab"','class="ctab x35r"')}
 el.innerHTML=h;return {el,rows}};
