// ================= 1.0.3 (Abdullah 2026-12-28) =================
// (1) coloured numbers keep their colour in dark (app.css)
// (2) an execution file never takes from the warehouse unless it is ticked in its preview; «خلصت الصيدلية» asks once for all rows, not for the last one only
// (3) files are shared without text, with a list to send any of them again, alone or as ZIP; a clear message after the handover
// (4) a no-paper invoice needs an attachment; original PDFs are kept and joined as pages (never as pictures); attachments from a Claude file

// ---------- (3) sharing ----------
let SH103=null;
const zip103=async F=>zipBlob(await Promise.all(F.map(async f=>({n:f.name,d:new Uint8Array(await f.arrayBuffer())}))),'application/zip');
// 'ok' · 'cancel' · 'tap' (the browser wants a new press) · 'dl' (no sharing here) · 'fail: …'
async function send103(F,ttl){
 if(CAPN()){const U=[];for(const f of F){if(!f.__uri){try{f.__uri=(await nWrite(NDIR+'/'+f.name,f)).uri}catch(e){return 'fail: '+(e.message||e)}}U.push(f.__uri)}
  let er='';const P=CP('PdfTools');if(P&&P.share){try{await P.share({files:U,title:ttl||'966Ph'});return 'ok'}catch(e){er=String(e&&e.message||e);console.warn('share103',e)}}
  if(CP('Share')){try{await CP('Share').share({files:U,dialogTitle:ttl||'966Ph'});return 'ok'}catch(e){const m=String(e&&e.message||e);if(/cancel/i.test(m))return 'cancel';er=m}}return 'fail: '+er}
 if(!(navigator.canShare&&navigator.canShare({files:F})))return 'dl';
 try{await navigator.share({files:F});return 'ok'}catch(e){return e&&e.name=='AbortError'?'cancel':e&&e.name=='NotAllowedError'?'tap':'fail: '+(e&&e.message||e)}}
function draw103(){document.querySelectorAll('.sh103').forEach(x=>x.remove());const o=SH103;if(!o)return;const el=document.createElement('div');el.className='csh sh103';const bad=/^fail/.test(o.st);
 el.innerHTML=`<div class="cshb"><b>📤 ${o.F.length==1?'الملف جاهز':o.F.length==2?'ملفين جاهزين':o.F.length<11?o.F.length+' ملفات جاهزة':o.F.length+' ملف جاهز'}</b>${bad?`<div class="alr"><small>⚠ المشاركة ما اشتغلتش. ابعت الملفات واحد واحد أو ZIP. <bdi dir="ltr">${esc(o.st.slice(6,120))}</bdi></small></div>`:o.st=='tap'?'<small>اضغط «شارك الكل» علشان تختار واتساب.</small>':'<small>لو ملف ما وصلش، ابعته لوحده من هنا.</small>'}${o.note?`<div class="alr"><small>${esc(o.note)}</small></div>`:''}
 <div class="l103">${o.F.map((f,i)=>`<div class="f103"><span><bdi dir="ltr">${esc(f.name)}</bdi><small>${fsz(f.size)}${o.sent[i]?' · ✓ اتفتحت المشاركة':''}</small></span><button class="pr" data-s103="${i}">${ic('share')}ابعته</button></div>`).join('')}</div>
 <div class="cshr c3"><button class="pr" data-s103="all">${ic('share')}شارك الكل</button><button data-s103="zip">ZIP واحد</button><button data-s103="x">قفل</button></div>${CAPN()?`<small>الملفات محفوظة كمان في Documents/${NDIR}</small>`:''}</div>`;document.body.appendChild(el)}
async function go103(a){const o=SH103;if(!o||o.b)return;if(a=='x'){SH103=null;draw103();return}o.b=1;let F=o.F,ix=o.F.map((_,i)=>i);
 try{if(a=='zip'){if(!o.zip)o.zip=new File([await zip103(o.F)],o.F[0].name.replace(/\.\w+$/,'')+'-files.zip',{type:'application/zip'});F=[o.zip];ix=[]}else if(a!='all'){F=[o.F[+a]];ix=[+a]}
  const st=await send103(F,o.ttl);if(st=='dl')F.forEach(f=>dl(f.name,f,f.type));o.st=st;if(st=='ok')ix.forEach(i=>o.sent[i]=1)}catch(e){o.st='fail: '+(e.message||e)}finally{o.b=0}if(SH103===o)draw103()}
shareFiles=async function(F,ttl,note){F=(F||[]).filter(Boolean).map(f=>fnEn(f.name)!=f.name?new File([f],fnEn(f.name),{type:f.type}):f);if(!F.length)return;
 {const u={};F=F.map(f=>{const n=f.name;if(!u[n]){u[n]=1;return f}u[n]++;return new File([f],n.replace(/(\.\w+)?$/,'-'+u[n]+'$1'),{type:f.type})})}
 const o=SH103={F,ttl:ttl||'966Ph',note:note||'',sent:{},st:''};o.b=1;let st;try{st=await send103(F,o.ttl)}finally{o.b=0}o.st=st;
 if(st=='dl'){SH103=null;for(const f of F){dl(f.name,f,f.type);await new Promise(r=>setTimeout(r,350))}toastT('✓ اتنزّل '+F.length+' ملف. ابعتهم من واتساب');if(note)alert('⚠ '+note);return}
 if(st=='ok')F.forEach((_,i)=>o.sent[i]=1);if(F.length==1&&(st=='ok'||st=='cancel')&&!note){SH103=null;return}if(SH103===o)draw103()};

// ---------- (4) attachments ----------
const nF103=(n,a)=>n==1?(a?'فاتورة':'فاتورة واحدة'):n==2?'فاتورتين':n<11?n+' فواتير':n+' فاتورة';
const RULE103='2026-12-28';// the rule starts here: custody months delivered before it are not chased
const np103=x=>!!x&&!x.qt&&cNp(x)&&!(x.imgs||[]).length;
function miss103(k){const M=CU().m[k];return M?(M.items||[]).filter(x=>!x.qt).map((x,i)=>({k,x,i:i+1})).filter(y=>np103(y.x)):[]}
function missAll103(){if(!DB||!DB.cust||!DB.cust.m)return [];return Object.keys(DB.cust.m).sort().filter(k=>{const M=DB.cust.m[k];return !(M.dl&&String(M.dl.at||'')<RULE103)}).flatMap(miss103)}
const it103=(k,id)=>{const M=CU().m[k];return M&&(M.items||[]).find(x=>String(x.id)==String(id))||null};
const no103=(k,x)=>CU().m[k].items.filter(y=>!y.qt).indexOf(x)+1;
const li103=x=>`${esc(ddmm(x.dt))} · ${esc(x.desc)} · ${esc(x.comp)} · <b>${f2(x.amt)}</b>`;
function pick103(cb){const i=document.createElement('input');i.type='file';i.accept='image/*,application/pdf,.pdf';i.multiple=true;i.hidden=true;i.className='pk103';document.querySelectorAll('.pk103').forEach(x=>x.remove());i.onchange=()=>{const L=[...i.files];i.remove();if(L.length)cb(L)};document.body.appendChild(i);i.click()}
// keeps a PDF byte for byte; pictures as from the invoice screen
async function put103(x,files){const ks=[],bad=[];for(const f of files){let k=null;try{k=isPdfF(f)?(f.size>CPMAX?null:await cPdfPut(x,f)):await cImgPut(x.id,f)}catch(e){console.warn('put103',e)}if(k)ks.push(k);else bad.push(f.name+(f.size>CPMAX&&isPdfF(f)?' (أكبر من 5 ميجا)':''))}
 if(ks.length){x.imgs=(x.imgs||[]).concat(ks);x.aa=nowIso()}return {n:ks.length,bad}}
async function add103(k,x,files){const M=CU().m[k],same=M.dl&&M.dl.sig&&cSig(M)==M.dl.sig,r=await put103(x,files);if(r.n){if(same)M.dl.sig=cSig(M);sv();snd('ok')}if(r.bad.length)alert('⚠ ما اترفعش: '+r.bad.join('، '));return r.n}
function up103(k,id,then){if(uStoreRO())return toastT('👁 للعرض فقط');const x=it103(k,id);if(!x)return;pick103(async L=>{const n=await add103(k,x,L);if(n)toastT('✓ اترفع المرفق');if(then)then(n);else render()})}
// the attachments of one invoice: open, share, add (works in a delivered month too)
function at103(k,id){const x=it103(k,id);if(!x)return;const ks=x.imgs||[];
 const el=sh83(`<b>📎 مرفقات الفاتورة م ${no103(k,x)||'—'}</b><small>${li103(x)} · عهدة شهر ${cMoLab(k)}</small><div class="l103">${ks.map((q,i)=>`<div class="f103">${isPdfK(q)?`<span>📄 ${esc(((x.fn||{})[q]||{}).n||'PDF')}<small>${fsz(((x.fn||{})[q]||{}).sz||0)}</small></span><button data-cpdfo="${q}">فتح</button>`:`<span><img data-cimg="${q}" alt=""></span><button data-cimgz="${q}">فتح</button>`}<button class="pr" data-t103="${k}|${x.id}|${i}">${ic('share')}مشاركة</button></div>`).join('')||`<p class="em">مفيش مرفق للفاتورة دي.</p>`}</div><div class="cshr"><button class="${ks.length?'':'pr'}" data-u103="${k}|${x.id}|at">📎 ضيف مرفق</button><button data-csx83="1">قفل</button></div>`);el.classList.add('at103');cImgFill()}
async function shr103(k,id,i){const x=it103(k,id),q=x&&(x.imgs||[])[i];if(!q)return;const b=await idbGet(q);if(!b)return alert('الملف مش موجود على الجهاز ده. انقله بـ "نسخة كاملة مع الصور والمرفقات".');const pdf=isPdfK(q);
 await shareFiles([new File([b],['Invoice',x.dt,String(x.ref||'').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,30),(+x.amt).toFixed(2),(x.imgs.length>1?String(i+1):'')].filter(Boolean).join('_')+(pdf?'.pdf':'.jpg'),{type:pdf?'application/pdf':b.type||'image/jpeg'})],'فاتورة')}
// list of the no-paper invoices without an attachment. dl = it stands before the handover
let LM103=null;
function list103(o){LM103=o||{};const L=o.k?miss103(o.k):missAll103();if(!L.length){const z=LM103;LM103=null;cShClose();if(z.dl!=null){_cDlOpen103(z.dl);return}render();return}
 const el=sh83(`<b>📎 ${nF103(L.length)} بدون ورقي ناقصها مرفق</b><small>أي فاتورة عليها «لا توجد فاتورة ورقية» لازم معاها صورة أو PDF للمحاسب.</small><div class="l103">${L.map(y=>`<div class="f103 no"><span><b>م ${y.i}</b> · ${li103(y.x)}${o.k?'':`<small>عهدة شهر ${cMoLab(y.k)}</small>`}</span><button class="pr" data-u103="${y.k}|${y.x.id}|ls">📎 ارفع</button></div>`).join('')}</div><div class="cshr">${o.dl!=null?'<button data-l103="go">كمّل التسليم من غيرهم</button>':''}<button data-l103="x">${o.dl!=null?'إلغاء':'بعدين'}</button></div>`);el.classList.add('ls103')}
// saving
const _cSave103=cSave;cSave=function(){const d=V.ce;if(!d)return _cSave103.apply(this,arguments);const old=(cMo().items||[]).find(x=>x.id==d.id);if(JSON.stringify((old||{}).imgs||[])!=JSON.stringify(d.imgs||[]))d.aa=nowIso();
 const ok=parseFloat(String(d.amt).replace(/,/g,''))>0&&/^\d{4}-\d{2}-\d{2}$/.test(d.dt||'')&&String(d.desc||'').trim()&&String(d.comp||'').trim();
 if(ok&&np103(d)&&d._l103!=1){sh83('<b>📎 الفاتورة دي ناقصها مرفق</b><small>عليها «لا توجد فاتورة ورقية»، فلازم معاها صورة أو PDF للمحاسب.</small><div class="cshr c3"><button class="pr" data-v103="up">📎 ارفع دلوقتي</button><button data-v103="later">بعدين</button><button data-csx83="1">رجوع</button></div>');return}
 delete d._l103;return _cSave103.apply(this,arguments)};
const _custHtml103=custHtml;custHtml=function(){let h='';const C=CU(),d=C.dn103,k=C.cur,n=miss103(k).length,o=missAll103().filter(y=>y.k!=k).length;
 if(d&&C.m[d.k])h+=`<div class="dn103"><b>✓ اتسلمت عهدة ${cMoLab(d.k)}، ودلوقتي انت في ${cMoLab(d.nk)}</b><div class="tt"><button data-d103="go">افتح عهدة ${cMoLab(d.k)}</button><button data-d103="send">${ic('share')}ابعت ملفاتها تاني</button><button data-d103="x">✕ تمام</button></div></div>`;
 if(n)h+=`<button class="alr ms103" data-m103="${k}"><b>📎 ${nF103(n)} ناقصها مرفق</b><small>بدون ورقي ومن غير صورة ولا PDF. اضغط علشان ترفع ›</small></button>`;
 if(o)h+=`<button class="alr ms103" data-m103="all"><b>📎 ${nF103(o)} في شهور تانية ناقصها مرفق</b><small>اضغط علشان ترفع ›</small></button>`;return h+_custHtml103.apply(this,arguments)};
const _homeHtml103=homeHtml;homeHtml=function(){let b='';try{const n=missAll103().length;if(n)b=`<button class="alr ms103" data-m103="all"><b>📎 العهدة: ${nF103(n)} ناقصها مرفق</b><small>بدون ورقي ومن غير صورة ولا PDF. اضغط علشان ترفع ›</small></button>`}catch(e){console.warn('ms103',e)}return b+_homeHtml103.apply(this,arguments)};
// handover
const _cDlOpen103=cDlOpen;cDlOpen=function(re){const k=CU().cur,M=CU().m[k];if(!M.items.some(x=>!x.qt)&&!confirm(`⚠ عهدة شهر ${cMoLab(k)} مفيهاش ولا فاتورة.\nمتأكد إنك عايز تسلّمها؟`))return;if(miss103(k).length)return list103({k,dl:!!re});return _cDlOpen103.apply(this,arguments)};
const _cDlGo103=cDlGo;cDlGo=async function(){const C=CU(),k=C.cur,r=await _cDlGo103.apply(this,arguments);if(C.cur!=k&&C.m[k]&&C.m[k].dl){C.dn103={k,nk:C.cur};sv();if(V.v=='cust')render();scrollTo(0,0)}return r};

// ---------- (4) one PDF: index, pictures and the original PDF pages, in the order of «م» ----------
async function pack103(k,ids,ttl){const C=CU(),P=window.PDFLib,S=C.m[k].items.filter(x=>!x.qt).map((x,i)=>({x,i:i+1})).filter(y=>ids.has(y.x.id)),R=[],sep=[],lost=[],none=[];
 for(const y of S){const x=y.x,ks=x.imgs||[];if(!ks.length){none.push(y.i);continue}const o={y,docs:[],n:0},pic=[];
  for(const q of ks){const b=await idbGet(q);if(!b){lost.push(y.i);continue}if(isPdfK(q)){try{if(!P)throw new Error('pdf-lib');const d=await P.PDFDocument.load(await b.arrayBuffer(),{updateMetadata:false});if(!d.getPageCount())throw new Error('no pages');{const z=await P.PDFDocument.create();(await z.copyPages(d,d.getPageIndices())).forEach(g=>z.addPage(g));await z.save()}o.docs.push(d);o.n+=d.getPageCount()}catch(e){console.warn('merge103',y.i,e);sep.push({y,b,j:sep.filter(z=>z.y===y).length})}}else pic.push(b)}
  if(pic.length){const el=document.createElement('div');let h='';for(const b of pic){const u=URL.createObjectURL(b),d=await shrink(u,1600);URL.revokeObjectURL(u);if(d)h+=`<div class="cax"><div class="caxh"><b class="caxn">م ${y.i}</b><span>${x.dt.split('-').reverse().join('-')} · ${esc(x.desc)} · ${esc(x.comp)} · <b>${f2(x.amt)}</b></span></div><img src="${d}" alt=""></div>`}
   if(h){el.innerHTML=h;const d=await P.PDFDocument.load(await (await buildPdf(el,ttl)).arrayBuffer(),{updateMetadata:false});o.docs.unshift(d);o.n+=d.getPageCount()}}
  R.push(o)}
 const F=[];if(R.some(o=>o.n)){const cover=async c=>{let p=c+1;const el=document.createElement('div');el.innerHTML=`<div class="cpt cy"><b>${esc(ttl)}</b></div><div class="cpsub">${esc(C.cfg.region)} · المشرف: ${esc(C.cfg.sup)}</div><table class="cpdf"><tr><th>م</th><th>التاريخ</th><th>البيان</th><th>الشركة</th><th>رقم الفاتورة</th><th>المبلغ</th><th>الصفحة</th></tr>${S.map(y=>{const o=R.find(r=>r.y===y),n=o?o.n:0,a=p;p+=n;return `<tr><td>${y.i}</td><td>${y.x.dt.split('-').reverse().join('-')}</td><td>${esc(y.x.desc)}</td><td>${esc(y.x.comp)}</td><td>${esc(y.x.ref||'')}</td><td>${f2(y.x.amt)}</td><td>${n?(n>1?a+' إلى '+(a+n-1):a):sep.some(z=>z.y===y)?'ملف لوحده':lost.includes(y.i)?'مش على الجهاز':'من غير مرفق'}</td></tr>`}).join('')}<tr class="tot"><td colspan="5">الإجمالي</td><td>${f2(S.reduce((a,y)=>a+(+y.x.amt||0),0))}</td><td>${S.length} فاتورة</td></tr></table>`;return P.PDFDocument.load(await (await buildPdf(el,ttl)).arrayBuffer(),{updateMetadata:false})};
  let c=await cover(1);if(c.getPageCount()!=1)c=await cover(c.getPageCount());const out=await P.PDFDocument.create();out.setTitle(ttl);
  for(const d of [c,...R.flatMap(o=>o.docs)])(await out.copyPages(d,d.getPageIndices())).forEach(p=>out.addPage(p));F.push(new Blob([await out.save({useObjectStreams:false})],{type:'application/pdf'}))}
 return {pdf:F[0]||null,sep,lost:[...new Set(lost)],none}}
cFiles=async function(mode,kind,ids,k){const F=[],er=[],nt=[],ap=kind=='app',ttl=(kind=='all'?'عهدة شهر ':ap?'مرفقات فواتير العهدة — شهر ':'فواتير بدون فاتورة ورقية — شهر ')+cMoLab(k),t=toast('جاري تجهيز الملفات…');
 try{if(kind=='all'){try{const bl=custXlsx(k);F.push(new File([bl],cName(k,'xlsx'),{type:bl.type}))}catch(e){console.error(e);er.push('Excel')}
   try{F.push(new File([await buildPdf(custPdfEl(k),'كشف مصروفات العهدة — شهر '+cMoLab(k))],cName(k,'pdf'),{type:'application/pdf'}))}catch(e){console.error(e);er.push('PDF العهدة')}}
  if(ids.size){try{const o=await pack103(k,ids,(ap?'مرفقات فواتير العهدة — شهر ':'فواتير بدون فاتورة ورقية — شهر ')+cMoLab(k));
    if(o.pdf)F.push(new File([o.pdf],cName(k,'pdf').replace(/^عهدة/,ap?'صور فواتير عهدة':'فواتير بدون ورقي عهدة'),{type:'application/pdf'}));
    o.sep.forEach(z=>F.push(new File([z.b],cSafe('فاتورة م '+z.y.i+(z.j?'-'+(z.j+1):'')+' - '+z.y.x.desc+' - '+z.y.x.comp)+'.pdf',{type:'application/pdf'})));
    if(o.sep.length)nt.push('فواتير PDF ما اندمجتش، فملفها الأصلي لوحده: '+[...new Set(o.sep.map(z=>'م '+z.y.i))].join('، '));if(o.lost.length)nt.push('مرفقها مش موجود على الجهاز ده: '+o.lost.map(n=>'م '+n).join('، '));if(o.none.length&&!ap)nt.push('من غير مرفق: '+o.none.map(n=>'م '+n).join('، '))}catch(e){console.error(e);er.push('فواتير بدون ورقي')}}}
 finally{t.remove()}
 if(er.length)nt.unshift('ما قدرتش أجهز: '+er.join('، '));if(!F.length){alert('ما قدرتش أجهز الملفات'+(nt.length?'\n'+nt.join('\n'):''));return 0}
 if(mode=='share'){await shareFiles(F,ttl,nt.join(' · '));return F.length}
 for(const f of F){if(CAPN())await nativeSave(f.name,f,f.type,false);else{dl(f.name,f,f.type);await new Promise(r=>setTimeout(r,350))}}toastT('✓ اتحفظ '+F.length+' ملف');if(nt.length)alert('⚠ '+nt.join('\n'));return F.length};
cNpGo=async function(){const{mode,kind,sel}=CNP,k=CU().cur,M=CU().m[k],S=M.items.filter(x=>!x.qt).map((x,i)=>({x,i:i+1})).filter(y=>sel.has(y.x.id));if(kind=='np'&&!S.length)return alert('ما اخترتش أي فاتورة');
 const ms=S.filter(y=>!(y.x.imgs||[]).length).map(y=>'م '+y.i);if(ms.length&&!confirm(`⚠ الفواتير دي من غير صورة ولا PDF: ${ms.join('، ')}\nمش هتطلع في الملف. تكمل؟`))return;
 cShClose();CNP=null;if(!cQtOk())return;M.xat=nowIso();svq();return cFiles(mode,kind,new Set(S.map(y=>y.x.id)),k)};
cAppx=async function(mode){if(!cQtOk())return;const k=CU().cur,S=CU().m[k].items.filter(x=>!x.qt&&(x.imgs||[]).length);if(!S.length)return alert('مفيش صور ولا ملفات PDF فواتير في الشهر ده على الجهاز ده');return cFiles(mode,'app',new Set(S.map(x=>x.id)),k)};

// ---------- (4) attachments inside a Claude file ----------
// {kind:'966cust',items:[{…,att:[{n,type,b64}]}]} · {kind:'966cust-att',items:[{match:{dt,amt,ref},att:[…]}]}
function file103(a){try{const u=Uint8Array.from(atob(String(a.b64||'').replace(/^data:[^,]*,/,'').replace(/\s+/g,'')),c=>c.charCodeAt(0));if(u.length<50)return null;const s=String.fromCharCode(...u.slice(0,1024)),pdf=s.includes('%PDF-'),ty=pdf?'application/pdf':u[0]==0xFF&&u[1]==0xD8?'image/jpeg':u[0]==0x89&&u[1]==0x50?'image/png':s.slice(8,12)=='WEBP'?'image/webp':'';if(!ty||pdf&&u.length>CPMAX)return null;
  let n=String(a.n||'Invoice').slice(0,120);if(pdf&&!/\.pdf$/i.test(n))n+='.pdf';return new File([u],n,{type:ty})}catch(e){return null}}
const rf103=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
function find103(m){const r=rf103(m.ref),A=Object.keys(CU().m).flatMap(k=>(CU().m[k].items||[]).filter(x=>!x.qt).map(x=>({k,x}))).filter(({x})=>x.dt==m.dt&&Math.abs((+x.amt||0)-(+m.amt||0))<.005),E=r?A.filter(({x})=>{const q=rf103(x.ref);return q&&(q.includes(r)||r.includes(q))}):[];return E.length?E:A.filter(({x})=>!r||!rf103(x.ref))}
const has103=(x,f)=>Object.keys(x.fn||{}).some(q=>(x.imgs||[]).includes(q)&&x.fn[q].sz==f.size&&x.fn[q].n==f.name);
let A103=null;
function a103Open(o,fn){const L=(o.items||[]).map(z=>{const m=z.match||z,H=find103(m),F=(z.att||[]).map(file103),r={m,F:F.filter(Boolean),bad:F.filter(f=>!f).length+(F.length?0:1)};if(H.length==1){r.k=H[0].k;r.x=H[0].x;r.dup=r.F.length&&r.F.every(f=>has103(r.x,f))}r.e=H.length>1?`فيه ${H.length} فواتير بنفس التاريخ والمبلغ`:!H.length?'مش موجودة في العهدة':!r.F.length?'الملف جواه مرفق مش سليم':r.dup?'المرفق ده متضاف قبل كده':'';return r});A103={L,fn};const ok=L.filter(r=>!r.e).length;
 sh83(`<b>📎 مرفقات لفواتير العهدة · ${esc(fn||'')}</b><small>${ok?nF103(ok)+' هيتضاف لها مرفق':'مفيش حاجة هتتضاف'}${L.length-ok&&ok?` · ⚠ ${L.length-ok} مش هتتضاف`:''}. بيانات الفواتير مش هتتغير.</small><div class="l103">${L.map((r,i)=>`<div class="f103${r.e?' no':''}"><span>${r.x?`<b>م ${no103(r.k,r.x)}</b> · ${li103(r.x)}<small>عهدة شهر ${cMoLab(r.k)}${cLk(CU().m[r.k])?' · 🔒 متسلمة':''}${(r.x.imgs||[]).length?' · فيها '+r.x.imgs.length+' مرفق':''}</small>`:`${esc(ddmm(r.m.dt))} · <b>${f2(r.m.amt)}</b> · ${esc(r.m.ref||'')}`}${r.F.map((f,j)=>`<button class="lnk" data-p103="${i}|${j}">${f.type=='application/pdf'?'📄':'🖼'} <bdi dir="ltr">${esc(f.name)}</bdi> · ${fsz(f.size)} ›</button>`).join('')}${r.e?`<small class="w103">⚠ ${r.e}</small>`:''}</span></div>`).join('')}</div><div class="cshr">${ok?`<button class="pr" data-a103="1">✓ ضيف المرفقات</button>`:''}<button data-csx83="1">إلغاء</button></div>`)}
async function a103Go(){const o=A103;A103=null;cShClose();if(!o)return;if(uStoreRO())return toastT('👁 للعرض فقط');try{snap('قبل إضافة مرفقات · '+(o.fn||''))}catch(e){}let n=0;for(const r of o.L){if(r.e)continue;const x=it103(r.k,r.x.id);if(x&&await add103(r.k,x,r.F.filter(f=>!has103(x,f))))n++}render();toastT('✓ اتضاف المرفق لـ '+nF103(n))}
async function p103(i,j){const f=A103&&A103.L[i]&&A103.L[i].F[j];if(!f)return;if(f.type=='application/pdf'){const P=CP('PdfTools'),FS=CP('Filesystem');if(P&&FS){try{const w=await FS.writeFile({path:'open-'+Date.now()+'.pdf',data:await b64of(f),directory:'CACHE'});await P.open({path:w.uri,mime:'application/pdf'});return}catch(e){console.warn(e)}}const u=URL.createObjectURL(f);if(CAPN()||!window.open(u,'_blank'))dl(f.name,f,f.type);return}
 const z=document.createElement('div');z.className='ovl pov';z.innerHTML='<button class="pr" data-ovlx="1">✕ إغلاق</button><img src="'+URL.createObjectURL(f)+'">';document.body.appendChild(z)}
cImport=async function(f){let o;try{o=JSON.parse(await f.text())}catch(e){return alert('الملف ده مش ملف فواتير')}if(o&&o.kind=='966cust-att')return a103Open(o,f.name);const L=Array.isArray(o)?o:o&&o.items;if(!L||!L.length)return alert('مفيش فواتير في الملف');
 if(o&&/^\d{4}-\d{2}$/.test(o.month||'')){const C=CU();if(!C.m[o.month])C.m[o.month]={open:o.open!=null?+o.open:C.cfg.base,why:'',items:[]};C.cur=o.month}
 const k=CU().cur,M=cMo(),NW=[];let n=0,s=0,at=0,bad=0;for(const y0 of L){const y=Object.assign({},y0,{src:'import'}),F0=y.att||[];delete y.att;const F=F0.map(file103).filter(Boolean);bad+=F0.length-F.length;const x=cDraft(y);x.amt=Math.round((+x.amt||0)*100)/100;if(!(x.amt>0)||!/^\d{4}-\d{2}-\d{2}$/.test(x.dt||'')){s++;continue}const du=cDup(x);
  if(du){s++;if(F.length&&!(du.imgs||[]).length&&await add103(k,du,F))at++;continue}while(M.items.some(z=>z.id==x.id))x.id++;x.at=nowIso();if(F.length&&(await put103(x,F)).n)at++;M.items.push(x);NW.push(x);CU().mem[cnk(x.comp)]={desc:x.desc,kind:x.kind};n++}
 cSort(M.items);sv();render();alert(`✓ اتضاف ${n} فاتورة${s?` · اتجاهل ${s} (مكررة أو ناقصة)`:''}${at?` · 📎 ${at} مرفق`:''}${bad?` · ⚠ ${bad} مرفق مش سليم`:''}`);if(NW.some(np103))setTimeout(()=>list103({k}),250)};
// sync: an attachment added on one device is not lost under an older copy of the invoice
const _gdIM103=gdItemMerge;gdItemMerge=function(k,L,I,nw){const S={};if(k=='cust')[L,I].forEach(z=>Object.values(z&&z.m||{}).forEach(M=>(M.items||[]).forEach(x=>{if(x.aa&&!(S[x.id]&&S[x.id].aa>=x.aa))S[x.id]={aa:x.aa,imgs:x.imgs,fn:x.fn}})));const o=_gdIM103.apply(this,arguments);
 if(k=='cust')Object.values(L.m||{}).forEach(M=>(M.items||[]).forEach(x=>{const s=S[x.id];if(s&&s.aa>(x.aa||'')){x.aa=s.aa;x.imgs=(s.imgs||[]).slice();if(s.fn)x.fn=Object.assign({},s.fn)}}));return o};

// ---------- (2) execution files and the warehouse ----------
let XRB=null;const _rcvXr103=rcvXr;rcvXr=function(p,L){if(XRB){XRB.push({p,L});return}return _rcvXr103.apply(this,arguments)};
const xrAll103=B=>{const m=new Map();B.forEach(z=>m.set(z.p,(m.get(z.p)||[]).concat(z.L)));return m};
function xfStock103(pl){const A=pl.P.flatMap(o=>o.p&&uEditP(o.p)?o.L.filter(x=>!x.bad&&!x.same).map(x=>({p:o.p,x})):[]);let out=wq(pl.W.reduce((a,w)=>a+(w.bad?0:+w.n||0),0)),more=0;A.forEach(({p,x})=>{if(x.k=='e'&&x.src=='wh')out+=x.n;if(x.k=='x'&&!abIO(x.t,x.r)){const ex=A.filter(z=>z.x.k=='e'&&z.x.r===x.r).reduce((a,z)=>a+z.x.n,0),d=x.v-(+x.r.r||0)-ex;if(d>0)more+=Math.min(d,whAv(p,x.t,x.r,''))}});
 return `<div class="st103"><b>📦 المخزن: ${out?`الملف هيخصم ${out} قطعة من المخزن`:'الملف ده مش هيخصم حاجة من المخزن'}</b>${more>0?`<label class="chk"><input type="checkbox" id="xf103"> اخصم كمان ${more} قطعة (اللي زاد عن المستلم وموجود في المخزن)</label><small>سيبها فاضية لو ليهم ملف خصم لوحده، أو جايين من الطباعة أو العربية.</small>`:''}</div>`}
const _xf95Go103=xf95Go;xf95Go=function(){const on=!!($('#xf103')||{}).checked;XRB=[];let B;try{_xf95Go103.apply(this,arguments)}finally{B=XRB;XRB=null}if(on)xrAll103(B).forEach((L,p)=>{const C=L.filter(o=>o.d>0&&o.t&&o.e&&o.e.n>0&&whAv(p,o.t,o.r,o.sd)>0);if(C.length)rcvXw({_rx:{pid:p.id,C:C.map(o=>({tid:o.t.id,rid:o.r._i,sd:o.sd,d:o.e.n,src:o.e.src}))},remove(){}})})};
const _fin95Go103=fin95Go;fin95Go=function(){XRB=[];let B;try{return _fin95Go103.apply(this,arguments)}finally{B=XRB;XRB=null;xrAll103(B).forEach((L,p)=>_rcvXr103(p,L))}};

// ---------- clicks (before the other listeners) ----------
window.addEventListener('click',e=>{const t=e.target;if(!t||!t.closest)return;const b=t.closest('button'),d=b?b.dataset:{},stop=()=>{e.preventDefault();e.stopImmediatePropagation()};
 if(d.s103){stop();go103(d.s103);return}
 if(d.u103){stop();const[k,id,w]=d.u103.split('|');up103(k,id,w=='ls'?()=>list103(LM103||{k}):w=='at'?()=>{at103(k,id);if(V.v=='cust')render()}:null);return}
 if(d.t103){stop();const[k,id,i]=d.t103.split('|');shr103(k,id,+i);return}
 if(d.m103){stop();list103(d.m103=='all'?{}:{k:d.m103});return}
 if(d.l103){stop();const o=LM103;LM103=null;cShClose();if(d.l103=='go'&&o)_cDlOpen103(o.dl);else render();return}
 if(d.v103){stop();const c=V.ce;if(!c)return cShClose();if(d.v103=='later'){cShClose();c._l103=1;cSave();return}pick103(async L=>{const r=await put103(c,L);cShClose();if(r.bad.length)alert('⚠ ما اترفعش: '+r.bad.join('، '));if(r.n)cSave();else render()});return}
 if(d.a103){stop();a103Go();return}if(d.p103){stop();const[i,j]=d.p103.split('|');p103(+i,+j);return}
 if(d.d103){stop();const C=CU(),z=C.dn103;if(!z)return;if(d.d103=='send'){const M=C.m[z.k];cFiles('share','all',new Set(M.items.filter(x=>!x.qt&&cNp(x)).map(x=>x.id)),z.k);return}delete C.dn103;if(d.d103=='go')C.cur=z.k;sv();render();return}
 const r=t.closest('[data-ced]');if(r&&V.v=='cust'&&cLk(cMo())){stop();at103(CU().cur,r.dataset.ced)}},true);
