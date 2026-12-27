// ---------- 0.6.6 (file n6.6.js) ----------
// The month print order (the file that goes to the print shop) = ONLY what the shop prints:
//  - no Wall Sticker planning (it comes from rolls: the rolls table says how many), no acrylic letters / acrylic meters, no acrylic boards, no per-type totals, no supervisor panel
//  - health room (inner walls + outside door) in ONE table; logos and «نشكركم» in another table
//  - Side Acrylic Pocket gets a note: check it with the acrylic workshop
//  - rolls table (how many planning rolls, which section) comes first
const x66nm=x=>{const s=String(x.nt||'');if(x.sec=='Health Room'){const side=/^R\b/.test(s)?'يمين':/^L\b/.test(s)?'يسار':'';return {kd:'جدار داخلي'+(side?' — '+side:''),nt:s.replace(/^[RL]\s*·\s*/,'').replace(/\s*·\s*غرفة الصحة\s*$/,'')}}
 if(/غرفة الصحة/.test(x.kd))return {kd:'الباب الخارجي',nt:s};
 if(/Thank you|نشكركم/.test(x.sec))return {kd:'نشكركم (فوق باب الصيدلية)',nt:s};
 return {kd:x.kd=='لوجو'?'لوجو فوق التخطيط على الجدار':x.kd,nt:s}};
function x66tbl(title,L){if(!L.length)return '';const q=L.reduce((a,x)=>a+x.q,0);
 return `<h3>${title}</h3><div class="sc"><table><tr><th>القسم</th><th>البند</th><th>المقاس المكتوب (سم)</th><th>نوع المقاس</th><th>مقاس الطباعة (سم)</th><th>العدد</th><th>ملاحظات</th></tr>`+
 L.map(x=>{const n=x66nm(x),sc=x.hr?'Health Room':x.sec,c=colK(sc);return `<tr><td style="${bgc(c)};font-weight:700">${esc(sc)}</td><td>${esc(n.kd)}</td><td>${esc(x.net)}</td><td>${x.px===''?'⚠ غير محدد':esc(x.px)}</td><td><b>${esc(x.pr)}</b></td><td>${x.q}</td><td>${esc(n.nt)}</td></tr>`}).join('')+
 `<tr class="tot"><td colspan="5"><b>الإجمالي</b></td><td><b>${q}</b></td><td></td></tr></table></div>`}
function x66one(c,p0){const rows=Object.assign({},c.rows,{ws:[],al:[],ab:[],so:[]}),c2=Object.assign({},c,{rows}),d=document.createElement('div');d.innerHTML=sumHtml(c2);
 const f=d.firstElementChild;if(f&&f.classList.contains('ph'))f.remove();
 d.querySelectorAll('.meta-panel').forEach(e=>e.remove());
 d.querySelectorAll('h3').forEach(e=>{if(e.textContent.trim()=='إجمالي كل نوع دعاية'){const n=e.nextElementSibling;if(n&&n.classList.contains('sc'))n.remove();e.remove()}});
 x66eg(d,c,p0);
 // stock alerts never go to the print shop (they could send less than needed)
 [...d.children].forEach(e=>{if(e.tagName!='H3'&&!e.classList.contains('sc')&&/في المخزن|وفّرها/.test(e.textContent))e.remove()});
 const L=x35P(c),hr=[],lg=[];L.forEach(x=>{if(x.sec=='Health Room'||/غرفة الصحة/.test(x.kd))hr.push(Object.assign({hr:1},x));else lg.push(x)});
 const h=d.innerHTML+x66tbl('لوجو ونشكركم (طباعة)',lg)+x66tbl('غرفة الصحة (الجدران الداخلية + الباب الخارجي)',hr);
 return h.replace(/\s/g,'')?h:'<div class="sxn">✓ لا يوجد مطلوب طباعة لهذه الصيدلية.</div>'}
function x66el(mo){const P=monPh65(mo),root=document.createElement('div');if(!P.length){root.innerHTML='<p class="em">لا توجد صيدليات في هذا الشهر.</p>';return root}
 let h=`<div class="ph">${logoChip(22)}<b>طلب قسم الطباعة — شهر ${esc(mo)}</b><small>${P.length} صيدلية · ${fd(nowIso())}${V.sxw?' · بعد خصم المخزن':''}</small></div>`+
 `<small class="x66k">المقاسات بالسنتيمتر. يشمل هذا الطلب المطبوعات فقط، أما التخطيط (Wall Sticker) فيؤخذ من الرولات وعددها موضح في جدول الرولات. «صافي» = يُطبع بالمقاس + ${pxA('logo')} سم للوجو و+ ${pxA('door')} سم للباب. «بزيادة القص» = يُطبع بالمقاس كما هو.</small>`+mRollsHtml33(mo,1);
 monNet65(P).forEach(x=>{h+=`<h3 class="nqp">▪ صيدلية ${esc(x.p.no)} · ${SH[x.p.sh]}${x.p.name?' · '+esc(x.p.name):''}</h3>`+x66one(x.c,x.p)});
 root.innerHTML=h;return root}
// End gandola + Side Acrylic Pocket in ONE table.
// Rule (0.6.6): header / side = what the warehouse does NOT cover (the net rows when «اخصم المخزن» is on); Side Acrylic Pocket is always made (gross).
function x66eg(d,c,p0){p0=p0||c;const H=[...d.querySelectorAll('h3')],eh=H.find(e=>e.textContent.trim()=='End gandola'),ph=H.find(e=>/^Side Acrylic Pocket/.test(e.textContent.trim()));
 const drop=e=>{if(!e)return;let n=e.nextElementSibling;while(n&&n.tagName!='H3'&&!n.classList.contains('nqp')){const m=n.nextElementSibling;if(n.classList.contains('sc')||n.classList.contains('ttot')||/Side Acrylic Pocket/.test(n.textContent))n.remove();else break;n=m}e.remove()};
 const G=(p0.rows.eg||[]).filter(r=>qn(r)>0),sh=p0.sh,N=(c.rows.eg||[]).slice(),used=new Set();
 const net=g=>{const i=N.findIndex((r,k)=>!used.has(k)&&r.nm==g.nm&&(r.nt||'')==(g.nt||''));if(i<0)return null;used.add(i);return N[i]};
 const L=G.map(g=>{const n=net(g),m=egAO(g,sh)?null:egSz(g,sh),q=n?qn(n):0,ao=!n||n.egp==EGPO[2];return {r:g,m,h:m&&!ao?egRd(egFh(n)*q):0,s:m&&!ao?egRd(egFs(n)*q):0,pR:egN(g,sh,'R')||0,pL:egN(g,sh,'L')||0}}).filter(x=>x.h||x.s||x.pR||x.pL);
 const at=eh||ph;if(!L.length){drop(eh);drop(ph);return}
 const one=k=>{const v=[...new Set(L.filter(x=>x.m).map(x=>x.m[k]))];return v.length==1?v[0]:''},hs=one('h'),hm=one('hm'),ss=one('sd'),sm=one('sm');
 const pk=x=>x.pR||x.pL?`${x.pR} يمين + ${x.pL} يسار`:'';
 const tH=L.reduce((a,x)=>a+x.h,0),tS=L.reduce((a,x)=>a+x.s,0),tR=L.reduce((a,x)=>a+x.pR,0),tL=L.reduce((a,x)=>a+x.pL,0);
 const html=`<h3>End gandola + Side Acrylic Pocket</h3><div class="sc"><table><tr><th>المسمى</th><th>Header${hm?' '+esc(hm):''}${hs?' '+esc(hs)+' سم':''} (العدد)</th><th>Side${sm?' '+esc(sm):''}${ss?' '+esc(ss)+' سم':''} (العدد)</th><th>Side Acrylic Pocket</th><th>ملاحظات</th></tr>`+
  L.map(x=>{const sc=String(x.r.nm||'').split(' · ')[0].replace(/\s*\(.*\)\s*/,''),col=colK(sc),sz=!hs&&x.m?` <small>(${esc(x.m.h)} / ${esc(x.m.sd)})</small>`:'';return `<tr><td style="${bgc(col)};font-weight:700">${esc((x.r.nm||'')+egSdT89(x.r))}${sz}</td><td>${x.h||''}</td><td>${x.s||''}</td><td>${pk(x)}</td><td>${esc(x.r.nt||'')}</td></tr>`}).join('')+
  `<tr class="tot"><td><b>الإجمالي</b></td><td><b>${tH}</b></td><td><b>${tS}</b></td><td><b>${tR||tL?tR+' يمين + '+tL+' يسار':''}</b></td><td></td></tr></table></div>`+
  (tR||tL?'<div class="sxn">⚠ يُراجَع الـ Side Acrylic Pocket مع قسم تصنيع الأكريليك قبل التنفيذ.</div>':'');
 if(at)at.insertAdjacentHTML('beforebegin','<i id="x66egm"></i>');drop(eh);drop(ph);const mk=d.querySelector('#x66egm');if(mk)mk.outerHTML=html;else{const s2=d.querySelector('h3');if(s2)s2.insertAdjacentHTML('beforebegin',html);else d.insertAdjacentHTML('beforeend',html)}}
// official wording: «بس» → «فقط» in the print order
const x66fm=h=>h.replace(/(^|[\s(>·+])بس(?=$|[\s)<.،:·])/g,'$1فقط');
monSum65=function(){return x66fm(x66el(monMo65()).innerHTML)};

// ---------- 0.6.6 (2): Old Turkish End gandola header from the old stock named by section ----------
// اطفال → Baby (Small/Big) · جمال → Beauty care · عناية → Personal Care · صحة → Health care. Premium Deo keeps its own header only (its sides come from عناية as before).
const EG66OK=y=>{const a=EGSEC[y.sec];if(!a||!y.nm||y.nm==a)return false;if(y.sec=='Baby')return /^Baby \((Small|Big)\)/.test(y.nm);return y.nm==SIDE39[y.sec]};
const eg66Fb=y=>y&&y.ty=='End gandola - Header'&&y.sh==2&&EG66OK(y)?{sh:y.sh,ty:y.ty,nm:EGSEC[y.sec],sec:'',mat:y.mat,size:y.size}:null;
const _whStQ66=whStQ;whStQ=function(st,y){let n=_whStQ66(st,y);const f=eg66Fb(y);if(f)n+=_whStQ66(st,f);return n};
function wh66Use(st,y,n){if(!(n>0))return;const a=Math.min(n,Math.max(0,_whStQ66(st,y)));st[whKey(y)]=wq((st[whKey(y)]||0)-a);const f=eg66Fb(y);if(f&&n-a>0)st[whKey(f)]=wq((st[whKey(f)]||0)-(n-a));else if(n-a>0)st[whKey(y)]=wq((st[whKey(y)]||0)-(n-a))}
egNet=function(r,L,st,used,t,i,c,q){if(!L||!L.M.some(y=>y.ep))return q;const F={h:egFh(r),s:egFs(r),a:egFa(r)},left={};let any=0;
 L.M.forEach(y=>{if(!y.ep)return;const n=(L.ex||{})[y.ep]||0;if(n)wh66Use(st,y,n);left[y.ep]=Math.max(0,Math.round(F[y.ep]*q-egX(r,y.ep)-n+1e-9));if(left[y.ep])any=1});
 if(egExN(L.ex))used.push({tid:t.id,i,n:0,np:0,tx:egExT(L.ex),xw:egExXT(L),t:t.n,z:t.z(r,c.sh)});
 if(!any)return 0;r.eh=left.h||0;r.es=left.s||0;if(F.a>0)r.ea=left.a||0;return q};
const _whPool66=whPool;whPool=function(y){const B=_whPool66.apply(this,arguments);try{if(y&&y.ty=='End gandola - Header'&&y.sh==2){const a=EGSEC[y.sec];if(a&&y.nm!=a&&!EG66OK(y))return B.filter(x=>x.nm!=a)}}catch(e){console.warn(e)}return B};

// ---------- 0.6.6 (3): print order Excel = the PDF layout (sheet «الرولات» + one sheet per pharmacy, section colours, name pictures, totals) ----------
function po66Model(root){const out=[],imgs=[],ik=s=>{let k=imgs.indexOf(s);if(k<0){imgs.push(s);k=imgs.length-1}return k};
 const sty=(e,p)=>{const m=(e.getAttribute('style')||'').match(new RegExp(p+':\\s*(#[0-9a-fA-F]{6})'));return m?m[1].toUpperCase():null};
 const tx=e=>{const c=e.cloneNode(true);c.querySelectorAll('br').forEach(b=>b.replaceWith('\n'));return c.textContent.replace(/[ \t]+/g,' ').replace(/\s*\n\s*/g,'\n').trim()};
 [...root.children].forEach(c=>{if(c.classList.contains('sc')){const t=c.querySelector('table');if(!t)return;out.push({t:'table',rows:[...t.rows].map(r=>({tot:r.classList.contains('tot'),cells:[...r.cells].map(d=>{const im=d.querySelector('img'),sm=d.querySelector('small');return {th:d.tagName=='TH',txt:im&&sm?tx(sm):tx(d),bg:sty(d,'background'),fg:sty(d,'color'),img:im?ik(im.getAttribute('src')):null,span:d.colSpan||1}})}))})}
  else if(c.tagName=='H3')out.push({t:c.classList.contains('nqp')?'ph':'h',txt:tx(c)});else if(c.classList.contains('ttot'))out.push({t:'tot',txt:[...c.children].map(tx).join(' : ')});
  else if(c.classList.contains('ph'))out.push({t:'title',txt:tx(c)});else{const t=tx(c);if(t)out.push({t:'note',txt:t,cls:c.className||''})}});return {out,imgs}}
function po66Xlsx(root,O){O=O||{};const {out,imgs}=po66Model(root),W=[28,22,34,18,14,14,30],NS='http://schemas.openxmlformats.org';
 const lum=h=>{const n=parseInt(h,16),f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(n>>16&255)+.7152*f(n>>8&255)+.0722*f(n&255)};
 const SS=[],sk={},st=(font,fill,al,bd)=>{const k=[font,fill,al,bd].join('~');if(sk[k]==null){sk[k]=SS.length;SS.push({font,fill,al,bd})}return sk[k]};
 const FONTS=[],fk={},font=(b,sz,c)=>{const k=[b,sz,c].join('|');if(fk[k]==null){fk[k]=FONTS.length;FONTS.push(`<font>${b?'<b/>':''}<sz val="${sz}"/><color rgb="FF${c}"/><name val="Arial"/></font>`)}return fk[k]};
 const FILLS=['<fill><patternFill patternType="none"/></fill>','<fill><patternFill patternType="gray125"/></fill>'],flk={},fill=c=>{if(!c)return 0;if(flk[c]==null){flk[c]=FILLS.length;FILLS.push(`<fill><patternFill patternType="solid"><fgColor rgb="FF${c}"/><bgColor indexed="64"/></patternFill></fill>`)}return flk[c]};
 const al=(h,v,w)=>`<alignment horizontal="${h}" vertical="${v}"${w?' wrapText="1"':''} readingOrder="2"${h=='right'?' indent="1"':''}/>`;
 st(font(0,11,'111111'),0,al('right','center',1),0);
 const S={band:st(font(1,14,'FFFFFF'),fill('12305C'),al('right','center',1),0),head:st(font(1,13,'12305C'),0,al('right','center',0),0),intro:st(font(0,10.5,'3C4658'),fill('F1F4F9'),al('right','center',1),0),
  note:st(font(0,10.5,'5A4300'),fill('FFF8E1'),al('right','center',1),0),alr:st(font(0,10.5,'8A1F1F'),fill('FDE8E8'),al('right','center',1),0),totn:st(font(0,10.5,'3A2A08'),fill('FFF4DE'),al('right','center',1),0),
  th:st(font(1,10.5,'FFFFFF'),fill('12305C'),al('center','center',1),1),td:st(font(0,11,'111111'),0,al('right','center',1),1),tdn:st(font(1,11,'111111'),0,al('center','center',1),1),tdi:st(font(0,11,'111111'),0,al('center','bottom',1),1),
  tot:st(font(1,11,'3A2A08'),fill('FFF4DE'),al('center','center',1),1),totl:st(font(1,11,'3A2A08'),fill('FFF4DE'),al('right','center',1),1)};
 const isn=t=>/^\d+(\.\d+)?$/.test(t||'');
 const sheets=[];let cur=null,r=0,seenph=false,last=null;
 const ns=n=>{cur={n,rows:[],mg:[],ht:{},im:[]};sheets.push(cur);r=0};
 const set=(rr,cc,v,s,f)=>{(cur.rows[rr]=cur.rows[rr]||[])[cc]={v,s,f}};
 const merge=(rr,c1,c2)=>{if(c2>c1)cur.mg.push([rr,c1,rr,c2])};
 const band=(t,s,h)=>{set(r,0,t,s);for(let k=1;k<7;k++)set(r,k,'',s);merge(r,0,6);cur.ht[r]=h;r++};
 const note=(t,s)=>{band(t,s,Math.max(20,16*Math.ceil(t.length/130)+6))};
 ns(O.first||'الرولات');
 out.forEach((b,bi)=>{const nx=(out[bi+1]||{t:'end'}).t;
  if(b.t=='title'){band(b.txt.replace(/\n/g,' · '),S.band,30)}
  else if(b.t=='note'&&!seenph){note(b.txt,S.intro);r++}
  else if(b.t=='ph'){seenph=true;const m=b.txt.match(/صيدلية\s*(\S+)/);ns(m?'صيدلية '+m[1]:b.txt.split(' — ')[0].trim().slice(0,31));band(b.txt.replace('▪','').trim(),S.band,30);r++}
  else if(b.t=='h'){band(b.txt,S.head,26)}
  else if(b.t=='table'){const hd=b.rows[0]&&b.rows[0].cells[0].th?b.rows[0].cells.map(c=>c.txt.trim()):[],cc=hd.indexOf('العدد');if(hd.length){let ci=0;cur.cw=cur.cw||[];b.rows[0].cells.forEach(c=>{const t=c.txt.trim();for(let k=0;k<c.span;k++){const w=t=='×'?4:/ارتفاع$/.test(t)||t=='عرض'?9:/^(العدد|المطلوب|جهزت|باقي|الإجمالي|في المخزن|الناقص|تطلب)$/.test(t)?10:(ci<7?W[ci]:12);cur.cw[ci]=Math.max(cur.cw[ci]||0,w);ci++}})}let first=null,lst=null;
   b.rows.forEach(row=>{let col=0;const hasImg=row.cells.some(c=>c.img!=null);let lines=1;
    row.cells.forEach(c=>{const t=c.txt;let s,v=t;if(c.th)s=S.th;else{if(isn(t))v=+t;if(row.tot)s=S.tot;else if(c.bg){const fg=c.fg?c.fg.slice(1):(lum(c.bg.slice(1))<.28?'FFFFFF':'111111');s=st(font(1,11,fg),fill(c.bg.slice(1)),al('center','center',1),1)}else s=c.img!=null?S.tdi:isn(t)?S.tdn:S.td}
     set(r,col,v,s);for(let k=1;k<c.span;k++)set(r,col+k,'',s);merge(r,col,col+c.span-1);
     if(c.img!=null)cur.im.push({r,c:col,i:c.img});
     const w=((cur.cw&&cur.cw[col])||W[Math.min(col,6)])*c.span;lines=Math.max(lines,String(t).split('\n').reduce((a,l)=>a+Math.ceil(Math.max(1,l.length)/Math.max(1,w*0.95)),0));col+=c.span});
    if(row.cells[0]&&row.cells[0].th)cur.ht[r]=34;else{cur.ht[r]=hasImg?62:Math.max(22,15*lines+6);if(!row.tot){if(first==null)first=r;lst=r}}
    if(row.tot&&cc>=0&&first!=null){const x=(cur.rows[r]||[])[cc];if(x&&typeof x.v=='number')x.f=`SUM(${colL(cc)}${first+1}:${colL(cc)}${lst+1})`}
    r++});
   last={first,lst,cc};if(['h','ph','end'].includes(nx))r++}
  else if(b.t=='tot'){const t=b.txt.replace(/\n/g,' '),m=t.match(/^(.+?) : (\d+) قطعة$/);
   if(m&&last&&last.first!=null&&last.cc>=0){const cc=last.cc;set(r,0,m[1],S.totl);for(let k=1;k<cc;k++)set(r,k,'',S.totl);merge(r,0,cc-1);set(r,cc,+m[2]+' قطعة',S.tot);set(r,cc,+m[2],S.tot,`SUM(${colL(cc)}${last.first+1}:${colL(cc)}${last.lst+1})`);cur.rows[r][cc].nf=1;for(let k=cc+1;k<7;k++)set(r,k,'',S.tot);merge(r,cc+1,6);cur.ht[r]=22;r++}
   else note(t,S.totn);r++}
  else if(b.t=='note'){note(b.txt,/alr/.test(b.cls)?S.alr:S.note);r++}});
 // pictures
 const jd=b=>{let i=2;while(i<b.length-9){if(b[i]!=0xFF){i++;continue}const m=b[i+1],L=b[i+2]<<8|b[i+3];if(m>=0xC0&&m<=0xCF&&m!=0xC4&&m!=0xC8&&m!=0xCC)return {h:b[i+5]<<8|b[i+6],w:b[i+7]<<8|b[i+8]};i+=2+L}return null};
 const bin=imgs.map(u=>{try{const png=/^data:image\/png/.test(u),jpg=/^data:image\/jpe?g/.test(u);if(!png&&!jpg)return null;const a=atob(String(u).split(',')[1]||''),b=new Uint8Array(a.length);for(let i=0;i<a.length;i++)b[i]=a.charCodeAt(i);
  const d=png?{w:(b[16]<<24|b[17]<<16|b[18]<<8|b[19])>>>0,h:(b[20]<<24|b[21]<<16|b[22]<<8|b[23])>>>0}:jd(b);return d&&d.w&&d.h?{b,w:d.w,h:d.h,x:png?'png':'jpeg'}:null}catch(e){return null}});
 const E=9525,files=[],ctPng=bin.some(x=>x&&x.x=='png'),ctJpg=bin.some(x=>x&&x.x=='jpeg');
 const xmlSheet=(sh,si)=>{const R=sh.rows.map((row,ri)=>{if(!row)return `<row r="${ri+1}"${sh.ht[ri]?` ht="${sh.ht[ri]}" customHeight="1"`:''}/>`;return `<row r="${ri+1}"${sh.ht[ri]?` ht="${sh.ht[ri]}" customHeight="1"`:''}>${row.map((x,ci)=>{if(!x)return '';const ref=colL(ci)+(ri+1),s=` s="${x.s}"`;
    if(x.f)return `<c r="${ref}"${s}><f>${x.f}</f><v>${+x.v||0}</v></c>`;if(typeof x.v=='number'&&isFinite(x.v))return `<c r="${ref}"${s}><v>${x.v}</v></c>`;if(x.v==='')return `<c r="${ref}"${s}/>`;return `<c r="${ref}" t="inlineStr"${s}><is><t xml:space="preserve">${xe(tr(String(x.v)))}</t></is></c>`}).join('')}</row>`}).join('');
  const ims=sh.im.filter(x=>bin[x.i]);
  return {x:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="${NS}/spreadsheetml/2006/main" xmlns:r="${NS}/officeDocument/2006/relationships"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView rightToLeft="1" showGridLines="0" workbookViewId="0"/></sheetViews><sheetFormatPr defaultRowHeight="15"/><cols>${(sh.cw||W).map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${R}</sheetData>${sh.mg.length?`<mergeCells count="${sh.mg.length}">${sh.mg.map(m=>`<mergeCell ref="${colL(m[1])}${m[0]+1}:${colL(m[3])}${m[2]+1}"/>`).join('')}</mergeCells>`:''}<printOptions horizontalCentered="1"/><pageMargins left="0.4" right="0.4" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="portrait" fitToWidth="1" fitToHeight="0"/>${ims.length?'<drawing r:id="rId1"/>':''}</worksheet>`,
   d:ims.length?`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><xdr:wsDr xmlns:xdr="${NS}/drawingml/2006/spreadsheetDrawing" xmlns:a="${NS}/drawingml/2006/main" xmlns:r="${NS}/officeDocument/2006/relationships">${ims.map((x,k)=>{const im=bin[x.i],w=190,h=Math.round(190*im.h/im.w);return `<xdr:oneCellAnchor><xdr:from><xdr:col>${x.c}</xdr:col><xdr:colOff>${4*E}</xdr:colOff><xdr:row>${x.r}</xdr:row><xdr:rowOff>${4*E}</xdr:rowOff></xdr:from><xdr:ext cx="${w*E}" cy="${h*E}"/><xdr:pic><xdr:nvPicPr><xdr:cNvPr id="${k+2}" name="Picture ${k+1}"/><xdr:cNvPicPr><a:picLocks noChangeAspect="1"/></xdr:cNvPicPr></xdr:nvPicPr><xdr:blipFill><a:blip r:embed="rId${k+1}"/><a:stretch><a:fillRect/></a:stretch></xdr:blipFill><xdr:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${w*E}" cy="${h*E}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></xdr:spPr></xdr:pic><xdr:clientData/></xdr:oneCellAnchor>`}).join('')}</xdr:wsDr>`:null,
   dr:ims.length?`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${NS}/package/2006/relationships">${ims.map((x,k)=>`<Relationship Id="rId${k+1}" Type="${NS}/officeDocument/2006/relationships/image" Target="../media/image${x.i+1}.${bin[x.i].x}"/>`).join('')}</Relationships>`:null}};
 const X=sheets.map(xmlSheet);
 const bd=`<border><left style="thin"><color rgb="FFC9D2E0"/></left><right style="thin"><color rgb="FFC9D2E0"/></right><top style="thin"><color rgb="FFC9D2E0"/></top><bottom style="thin"><color rgb="FFC9D2E0"/></bottom><diagonal/></border>`;
 const styles=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="${NS}/spreadsheetml/2006/main"><numFmts count="1"><numFmt numFmtId="164" formatCode="0 &quot;قطعة&quot;"/></numFmts><fonts count="${FONTS.length}">${FONTS.join('')}</fonts><fills count="${FILLS.length}">${FILLS.join('')}</fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border>${bd}</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${SS.length}">${SS.map(x=>`<xf numFmtId="0" fontId="${x.font}" fillId="${x.fill}" borderId="${x.bd}" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1">${x.al}</xf>`).join('')}</cellXfs></styleSheet>`;
 const names=[];const sn=n=>{let b=xe(tr(n).replace(/[\[\]:*?\/\\]/g,' ').slice(0,31)),k=b,i=2;while(names.includes(k))k=b.slice(0,28)+' '+(i++);names.push(k);return k};
 files.push({n:'[Content_Types].xml',d:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="${NS}/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>${ctPng?'<Default Extension="png" ContentType="image/png"/>':''}${ctJpg?'<Default Extension="jpeg" ContentType="image/jpeg"/>':''}<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${X.map((x,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>${x.d?`<Override PartName="/xl/drawings/drawing${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/>`:''}`).join('')}</Types>`},
  {n:'_rels/.rels',d:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${NS}/package/2006/relationships"><Relationship Id="rId1" Type="${NS}/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`},
  {n:'xl/workbook.xml',d:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="${NS}/spreadsheetml/2006/main" xmlns:r="${NS}/officeDocument/2006/relationships"><workbookPr/><bookViews><workbookView/></bookViews><sheets>${sheets.map((x,i)=>`<sheet name="${sn(x.n)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets><calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>`},
  {n:'xl/_rels/workbook.xml.rels',d:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${NS}/package/2006/relationships">${sheets.map((_,i)=>`<Relationship Id="rId${i+1}" Type="${NS}/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="rId${sheets.length+1}" Type="${NS}/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`},
  {n:'xl/styles.xml',d:styles});
 X.forEach((x,i)=>{files.push({n:`xl/worksheets/sheet${i+1}.xml`,d:x.x});if(x.d){files.push({n:`xl/worksheets/_rels/sheet${i+1}.xml.rels`,d:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${NS}/package/2006/relationships"><Relationship Id="rId1" Type="${NS}/officeDocument/2006/relationships/drawing" Target="../drawings/drawing${i+1}.xml"/></Relationships>`},{n:`xl/drawings/drawing${i+1}.xml`,d:x.d},{n:`xl/drawings/_rels/drawing${i+1}.xml.rels`,d:x.dr})}});
 bin.forEach((b,i)=>{if(b)files.push({n:`xl/media/image${i+1}.${b.x}`,d:b.b})});
 return zipBlob(files,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')}
const _rpXlsx66=rpXlsx;rpXlsx=function(el){try{if(V.v=='sum'&&V.sm=='print'&&V.sma){const root=x66el(monMo65());root.innerHTML=x66fm(root.innerHTML);return po66Xlsx(root)}}catch(e){console.error(e)}return _rpXlsx66.apply(this,arguments)};

// ---------- 0.6.6 (4): last stock-take file imported (warehouse screen + sync info) ----------
const _whImpGo66=whImpGo;whImpGo=function(){const w=WIMP?{fn:WIMP.fn||'',n:(WIMP.L||[]).length}:null;const out=_whImpGo66.apply(this,arguments);try{if(w&&!WIMP){DB.cfg.inv66={at:nowIso(),fn:w.fn,n:w.n,dev:DB.cfg.dev||(CAPN()?'موبايل':'لاب توب')};sv();setTimeout(()=>alert('✓ اتستورد الجرد في المخزن\n'+w.fn+'\n'+w.n+' بند اتضاف\n\nارفع لجوجل درايف علشان الجهاز التاني ياخده.'),200)}}catch(e){console.warn(e)}return out};
const inv66Txt=()=>{const a=DB.cfg.inv66;return a?`📥 آخر جرد اتستورد: ${esc(String(a.fn).replace(/\.json$/i,''))} · ${fd(a.at)} · ${a.n} بند${a.dev?' · '+esc(a.dev):''}`:'📥 لسه ما اتستوردش ملف جرد على الجهاز ده'};
const _syncInfo66=syncInfo65;syncInfo65=function(){const a=window.alert;window.alert=m=>{window.alert=a;const x=DB.cfg.inv66;a(m+'\n\n'+(x?'آخر جرد اتستورد: '+String(x.fn).replace(/\.json$/i,'')+' · '+fd(x.at)+' · '+x.n+' بند':'لسه ما اتستوردش ملف جرد على الجهاز ده'))};try{return _syncInfo66.apply(this,arguments)}finally{window.alert=a}};

// ---------- 0.6.6 (5): laptop — newer phone data in the Drive folder not read yet ----------
let GD66=null;
async function gdl66Check(){try{if(CAPN()||!GDH)return;let p='';try{p=await GDH.queryPermission({mode:'readwrite'})}catch(e){}if(p!='granted')return;const L=await gdlFiles(/^966-day-.*\.json$/),f=L[0],o=gdS();
 const nw=f&&!(o.lrf==f.name&&o.lrm==f.lm)&&(!o.lrm||f.lm>o.lrm)?{name:f.name,lm:f.lm}:null;const ch=JSON.stringify(nw)!=JSON.stringify(GD66);GD66=nw;if(ch)render()}catch(e){console.warn(e)}}
const gd66Bar=()=>GD66?`<div class="alr gd66"><b>☁ فيه بيانات أحدث من الموبايل ما اتقرتش</b><small>${esc(GD66.name)} · ${fd(new Date(GD66.lm).toISOString())}</small><div class="tt"><button class="pr" data-gdlr="1">اقرا دلوقتي</button></div></div>`:'';
setTimeout(()=>{if(!CAPN()){gdl66Check();setInterval(gdl66Check,3*60e3);window.addEventListener('focus',()=>gdl66Check())}},4000);
const _gdlRead66=gdlRead;gdlRead=async function(){const r=await _gdlRead66.apply(this,arguments);GD66=null;setTimeout(gdl66Check,500);return r};
const _homeHtml66=homeHtml;homeHtml=function(){const h=_homeHtml66.apply(this,arguments);return GD66?gd66Bar()+h:h};

// ---------- 0.6.6 (6): warehouse search — words in any order, «14 × 59» = «14×59», all shelf types ----------
const wh66N=s=>String(s||'').toLowerCase().replace(/\s*[×x*]\s*(?=\d)/g,'×').replace(/\s+/g,' ').trim();
function wh66Match(x,q){const hay=wh66N([x.ty,x.nm,x.sec,x.size,x.mat,x.wloc?'📍'+x.wloc+' '+x.wloc:'',x.sh>=0?SH[x.sh]:''].join(' '));return wh66N(q).split(' ').filter(Boolean).every(w=>hay.includes(w))}
const _whGroups66=whGroups;whGroups=function(L,F){if(F&&String(F.t||'').trim())return _whGroups66.call(this,L,Object.assign({},F,{sh:''}));return _whGroups66.apply(this,arguments)};

// ---------- 0.6.6 (7): storage place (label codes of the warehouse room) ----------
const WL66=['A','B1','B2','B3','B4','B5','B6','B7','B8','B9','B10','B11','B12','C','D1','D2','D3','E1','E2','F','G','H1','H2','H3','H4','I','J','K','L','M','N'];
function wl66Sug(x){const t=x.ty,sh=+x.sh,sec=x.sec,m=String(x.mat||'');
 if(t=='Floor Header'){if(x.rol)return sh==1&&sec=='Health'?'B10':'';if(sh==4)return sec=='Baby'?'B1':sec=='Beauty'?'B2':sec=='Health'?'B4':sec=='Personal'?(/deodor|premium deo/i.test(x.nm||'')?'B5':'B3'):'';
  if(sh==1)return sec=='Health'?'B8':sec=='Baby'?'B9':sec=='Beauty'?'B11':sec=='Personal'?'B12':'';if(sh==3)return 'B7';if(sh==2)return 'J';return ''}
 if(t=='End cap')return sh==4?'H2':sh==3?'H4':sh==0||sh==1?'H1':'';
 if(t=='End gandola - Header')return sh==2?'F':(sh==0||sh==1||sh==4)?'M':'';
 if(t=='End gandola - Side')return sh==2?'':(sh==0||sh==1)?'D3':sh==3?'I':sh==4?'K':'';
 if(x.old&&/End gandola - Side/.test(t))return 'L';
 if(t=='Wall Header')return /ماجنت|magnet/i.test(m+' '+(x.nm||''))?'D2':'D1';
 if(t=='Die Cut')return 'C';if(t=='Door sticker')return 'E1';if(t=='Medicated - Header')return 'E2';if(t=='Fridge sticker')return 'N';if(t==RLTY)return 'G';return ''}
const wl66Chip=c=>c?` <small class="rshc wl66">📍${esc(c)}</small>`:'';
function wh66LocY(y){try{const x=whPool(y).find(z=>z.wloc);return x?x.wloc:''}catch(e){return ''}}
function wh66LocOf(t,r,s){try{const P=(whParts(t,r,s)||[]).filter(y=>!y.pk),A=[...new Set(P.map(wh66LocY).filter(Boolean))];return A.map(wl66Chip).join('')}catch(e){return ''}}
const _whCard66=whCard;whCard=function(x){const h=_whCard66.apply(this,arguments);return x&&x.wloc?h.replace('<small class="mu">',`<small class="wl66l">📍 مكان التخزين: <b>${esc(x.wloc)}</b></small><small class="mu">`):h};
const _wheHtml66=wheHtml;wheHtml=function(){const h=_wheHtml66.apply(this,arguments),d=V.we;if(!d)return h;const sg=d.wloc?'':wl66Sug(d);
 return h.replace('<label>ملاحظات',`<label>📍 مكان التخزين (كود اللابل)<input list="wl66" data-wef="wloc" value="${esc(d.wloc||'')}" placeholder="${sg?'مقترح: '+sg:'مثلًا B8'}"></label><datalist id="wl66">${WL66.map(c=>`<option value="${c}">`).join('')}</datalist>${sg?`<button class="lnk" data-wl66s="${sg}">استخدم المقترح ${sg}</button>`:''}<label>ملاحظات`)};
const _whSave66=whSave;whSave=function(){const d=V.we;if(!d)return _whSave66.apply(this,arguments);const loc=String(d.wloc||'').trim().toUpperCase(),old=d._old,o={sh:+d.sh,ty:d.ty,nm:String(d.nm||'').trim(),sec:d.sec||'',mat:String(d.mat||'').trim(),size:String(d.size||'').trim()};
 const r=_whSave66.apply(this,arguments);try{if(!V.we){const x=WU().find(y=>old&&y.id==old)||WU().find(y=>whKey(y)==whKey(o));if(x){if(loc)x.wloc=loc;else delete x.wloc;sv();render()}}}catch(e){console.warn(e)}return r};
const _whHtml66=whHtml;whHtml=function(){let h=_whHtml66.apply(this,arguments);try{const F=V.wf||{},W=WU(),q=String(F.t||'').trim(),n0=W.filter(x=>!x.wloc&&wl66Sug(x)).length;
 h=h.replace('<div class="c2"><label>نوع الدعاية<select data-whf="ty">',`<div class="c2"><label>📍 مكان التخزين<select data-whf="wloc"><option value="">الكل</option><option value="—"${F.wloc=='—'?' selected':''}>من غير مكان</option>${WL66.map(c=>`<option${F.wloc==c?' selected':''}>${c}</option>`).join('')}</select></label></div><div class="c2"><label>نوع الدعاية<select data-whf="ty">`);
 const i=h.indexOf('<div class="cbtn">');if(i>=0)h=h.slice(0,i)+`<small class="inv66">${inv66Txt()}</small>`+gd66Bar()+h.slice(i);
 const k=h.indexOf('<div class="cbtn">');if(k>=0&&n0)h=h.slice(0,k)+`<div class="tt"><button data-wl66="1">📍 اقترح أماكن التخزين (${n0} صنف)</button></div>`+h.slice(k);
 if(q){const c={};W.filter(x=>wh66Match(x,q)).forEach(x=>{const l=whShLab(x.sh);c[l]=(c[l]||0)+1});const t=Object.keys(c).map(l=>`${esc(l)} ${c[l]}`).join(' · ');const j=h.indexOf('id="whq"');const e=j>=0?h.indexOf('>',j)+1:-1;if(e>0)h=h.slice(0,e)+`<small class="hint wh66r">🔎 البحث في كل أنواع الرفوف: ${t||'مفيش نتايج'}</small>`+h.slice(e)}}catch(e){console.warn(e)}return h};
function wl66Open(){cShClose();const W=WU().filter(x=>!x.wloc&&wl66Sug(x)),G={};W.forEach(x=>{const c=wl66Sug(x);(G[c]=G[c]||[]).push(x)});const el=document.createElement('div');el.className='csh';
 el.innerHTML=`<div class="cshb wl66b"><b>📍 اقتراح أماكن التخزين (${W.length} صنف)</b><small class="hint">من نوع الدعاية ونوع الرف والقسم حسب ترتيب المخزن. شيل علامة أي كود مش صح، وعدّل الصنف لوحده من «⋮». الأصناف اللي مالهاش اقتراح بتفضل فاضية.</small>
 <div class="wl66g">${WL66.filter(c=>G[c]).map(c=>`<label class="chk wl66r"><input type="checkbox" data-wl66c="${c}" checked> <b>📍${c}</b> <small>${G[c].length} صنف: ${esc([...new Set(G[c].map(x=>(x.ty+(x.sec?' · '+x.sec:'')+(x.sh>=0?' · '+SH[x.sh]:''))))].slice(0,4).join(' / '))}${new Set(G[c].map(x=>x.ty+x.sec+x.sh)).size>4?' …':''}</small></label>`).join('')}</div>
 <div class="tt"><button class="pr" data-wl66ok="1">${ic('check')}طبّق المختار</button><button data-wl66x="1">إلغاء</button></div></div>`;document.body.appendChild(el)}
function wl66Apply(){const on=[...document.querySelectorAll('[data-wl66c]')].filter(i=>i.checked).map(i=>i.dataset.wl66c);let n=0;WU().forEach(x=>{if(x.wloc)return;const c=wl66Sug(x);if(c&&on.includes(c)){x.wloc=c;n++}});cShClose();sv();render();toastT('✓ اتسجل مكان التخزين لـ '+n+' صنف')}
const _v24Click66=v24Click;v24Click=function(d,b){if(d.wl66){wl66Open();return 1}if(d.wl66ok){wl66Apply();return 1}if(d.wl66x){cShClose();return 1}if(d.wl66s&&V.we){V.we.wloc=d.wl66s;render();return 1}return _v24Click66(d,b)};
