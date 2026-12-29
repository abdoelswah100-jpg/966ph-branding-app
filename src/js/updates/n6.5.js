// ---------- 0.6.5 (file n6.5.js) ----------
// 1) print summary for the whole month in one file (same coloured tables), with the option to leave out what is in the warehouse
// 5) the warehouse is taken pharmacy after pharmacy (shared stock: what one pharmacy takes is gone for the next)
// 2) sync badge on the home screen   3) acrylic order includes Side Acrylic Pocket   4) pocket alert
// 6/7/8) «ملغي — مستني قرار الإدارة» names in the warehouse, report, alert   9) acrylic-only pockets follow the count

// ---- 1 + 5) month print summary
const monPh65=mo=>DB.ph.filter(p=>p.mo==mo&&p.st!='مكتملة'&&!isHold(p)&&isBr(p)).sort((a,b)=>String(a.ds||'9999').localeCompare(String(b.ds||'9999'))||pSort(a,b));
const monMo65=()=>{const p=curP(),ms=months();return V.smm&&ms.includes(V.smm)?V.smm:(p&&p.mo)||(ms.includes(MN())?MN():ms[ms.length-1])};
function monTog65(){const m=!!V.sma;return `<div class="opt nqo"><button data-sma="0" class="${m?'':'on'}">صيدلية لوحدها</button><button data-sma="1" class="${m?'on':''}">كل صيدليات الشهر</button></div>`}
function monChk65(){const ms=months().reverse(),mo=monMo65();return `<div class="sxw np"><label>الشهر<select id="smm">${ms.map(x=>`<option${x==mo?' selected':''}>${x}</option>`).join('')}</select></label><label class="chk"><input type="checkbox" id="sxw"${V.sxw?' checked':''}> اطبع الناقص فقط (اخصم الموجود في المخزن)</label>${V.sxw?'<small class="hint">المخزن بيتخصم صيدلية بعد صيدلية بالترتيب (تاريخ البدء ثم الرقم): اللي تاخده صيدلية مش بيتحسب للي بعدها. ده حساب بس، مفيش حاجة بتتسحب من المخزن فعلاً.</small>':''}</div>`}
function monNet65(P){const st={},o=[];P.forEach(p=>{const N=V.sxw?whNet(p,st):null;o.push({p,c:N?N.p:p,wh:N?N.used.reduce((a,u)=>a+u.n+u.np,0):0})});return o}
function monSum65(){const mo=monMo65(),P=monPh65(mo);if(!P.length)return '<p class="em">مفيش صيدليات في الشهر ده.</p>';
 let h=`<div class="ph">${logoChip(22)}<b>ملخص الطباعة — شهر ${esc(mo)}</b><small>${P.length} صيدلية · ${fd(nowIso())}${V.sxw?' · بعد خصم المخزن':''}</small></div>`;
 monNet65(P).forEach(x=>{h+=`<h3 class="nqp">▪ صيدلية ${esc(x.p.no)} · ${SH[x.p.sh]}${x.p.name?' · '+esc(x.p.name):''}</h3>`+(V.sxw?`<div class="sxn">📦 ${x.wh?'من المخزن ومش هيتطبع: '+x.wh+' قطعة':'مفيش حاجة من المخزن'}</div>`:'')+sumHtml(x.c)});return h}
function monText65(){const mo=monMo65(),P=monPh65(mo),o=[`*ملخص الطباعة — شهر ${mo}*${V.sxw?' (بعد خصم المخزن)':''}`,''];monNet65(P).forEach(x=>{o.push('════════',sumText(x.c),'')});return o.join('\n')}
const _x15Change65=x15Change;x15Change=function(x){if(x.id=='smm'){V.smm=x.value;render();return 1}return _x15Change65(x)};
const _v24Click65=v24Click;v24Click=function(d,b){
 if(d.sma!==undefined){V.sma=d.sma=='1'?1:0;if(V.sma)V.sm='print';render();return 1}
 return _v24Click65(d,b)};

// ---- 3 + 4) acrylic order = letters + Side Acrylic Pocket (exRows33 in n3.3.js); remember what was sent; alert when pockets grow after that
const pkSnap65=p=>{rcvIds(p);const o={};((p.rows||{}).eg||[]).forEach(r=>{if(r.cx||!egSub(r,p.sh))return;o[r._i]={R:egN(r,p.sh,'R'),L:egN(r,p.sh,'L')}});return o};
const _ex33Go65=ex33Go;ex33Go=async function(){const k=EX33&&EX33.k,ids=[...document.querySelectorAll('[data-ex33p]')].filter(x=>x.checked).map(x=>x.dataset.ex33p);
 const r=await _ex33Go65.apply(this,arguments);
 try{if(k=='a'&&!document.querySelector('.csh')){let n=0;DB.ph.filter(p=>ids.includes(String(p.id))).forEach(p=>{p.pkSent=pkSnap65(p);n++});if(n)sv()}}catch(e){console.warn(e)}return r};
const pkNew65=p=>{if(!p||!p.pkSent)return [];const o=[];((p.rows||{}).eg||[]).forEach(r=>{if(r.cx||!egSub(r,p.sh))return;const s=p.pkSent[r._i]||{R:0,L:0},a=Math.max(0,egN(r,p.sh,'R')-s.R),b=Math.max(0,egN(r,p.sh,'L')-s.L);if(a||b)o.push(`${r.nm} (يمين +${a} ويسار +${b})`)});return o};
const _alerts65=alerts;alerts=function(p){const a=_alerts65.apply(this,arguments);try{if(p&&p.st!='مكتملة'){const n=pkNew65(p);if(n.length)a.push('🧩 Side Acrylic Pocket زاد بعد طلب التصنيع: '+n.join('، ')+' ← اطلبه من «📤 تصنيع الأكريليك»')}}catch(e){console.warn(e)}return a};

// ---- 6 + 7 + 8) «ملغي — مستني قرار الإدارة»: Floor Header / Wall Header names the management cancelled
// kept in DB.cfg.cnc as 'section|name' (both header types); never pulled for a pharmacy; own box in the warehouse; report; alert in a pharmacy
const CNC65=['Personal|Antiseptic Body Wash','Personal|Antiseptic Hand Wash','Baby|Premium Baby Diaper',"Baby|Toddler's Growth",'Health|Hair & Skin Vitamins','Health|Kids Vitamins',"Health|Women's Care Vitamins",'Health|Deep Sleep Aids','Health|Men Healthcare','Health|Strong Healthy Heart'];
const cncIs65=x=>!!x&&(x.ty=='Floor Header'||x.ty=='Wall Header')&&((DB&&DB.cfg&&DB.cfg.cnc)||[]).includes(x.sec+'|'+x.nm);
function cncInit65(){if(DB&&DB.cfg&&!DB.cfg.cnc65){DB.cfg.cnc=[...new Set([...(DB.cfg.cnc||[]),...CNC65])];DB.cfg.cnc65=1;try{svq()}catch(e){}}}
const _render0_65=render0;render0=function(){try{cncInit65()}catch(e){console.warn(e)}return _render0_65.apply(this,arguments)};
function cncRows65(){const m={};WU().filter(cncIs65).forEach(x=>{const k=x.sec+'|'+x.nm,o=m[k]=m[k]||{k,sec:x.sec,nm:x.nm,F:0,W:0};if(x.ty=='Floor Header')o.F+=+x.qty||0;else o.W+=+x.qty||0});
 ((DB.cfg.cnc)||[]).forEach(k=>{if(!m[k]){const i=k.indexOf('|');m[k]={k,sec:k.slice(0,i),nm:k.slice(i+1),F:0,W:0}}});return Object.values(m).sort((a,b)=>String(a.sec).localeCompare(b.sec)||String(a.nm).localeCompare(b.nm))}
function cncBox65(){const R=cncRows65(),F=R.reduce((a,x)=>a+x.F,0),W=R.reduce((a,x)=>a+x.W,0),have=new Set(R.map(x=>x.k)),
 C=[...new Map(WU().filter(x=>(x.ty=='Floor Header'||x.ty=='Wall Header')&&!have.has(x.sec+'|'+x.nm)).map(x=>[x.sec+'|'+x.nm,x])).values()].sort((a,b)=>String(a.sec).localeCompare(b.sec)||String(a.nm).localeCompare(b.nm));
 return `<div class="wcard cncb"><details data-id="__cnc"${V.op.__cnc?' open':''}><summary>🚫 ملغي — مستني قرار الإدارة (${R.length} اسم · ${wq(F+W)} قطعة)</summary><small class="hint">أسماء Floor Header و Wall Header اللي الإدارة لغتها. بتفضل في المخزن لكن مش بتتسحب لأي صيدلية ومش بتتحسب في خصم المخزن. لو الإدارة رجّعتها شيلها من هنا.</small>
 <div class="sc"><table><tr><th>القسم</th><th>الاسم</th><th>Floor</th><th>Wall</th><th>الإجمالي</th><th></th></tr>${R.map(x=>`<tr><td>${esc(x.sec)}</td><td>${esc(x.nm)}</td><td>${wq(x.F)}</td><td>${wq(x.W)}</td><td><b>${wq(x.F+x.W)}</b></td><td><button data-cncdel="${esc(x.k)}">شيل</button></td></tr>`).join('')||'<tr><td colspan="6">مفيش أسماء ملغية.</td></tr>'}<tr class="tot"><td colspan="2">الإجمالي</td><td>${wq(F)}</td><td>${wq(W)}</td><td><b>${wq(F+W)}</b></td><td></td></tr></table></div>
 <div class="c2"><label>إضافة اسم للملغي<select id="cncsel"><option value="">اختار اسم…</option>${C.map(x=>`<option value="${esc(x.sec+'|'+x.nm)}">${esc(x.sec)} · ${esc(x.nm)}</option>`).join('')}</select></label><button class="pr" data-cncadd="1">🚫 ضيفه للملغي</button></div>
 <div class="tt"><button class="pr" data-ho104="1">🤝 تسليم المسميات الملغية</button></div>${hoList104()}
 <div class="cshare"><button data-cncx="x">${ic('sheet')}مشاركة Excel</button><button data-cncx="p">${ic('share')}مشاركة PDF</button></div></details></div>`}
const _whHtml65=whHtml;whHtml=function(){const h=_whHtml65.apply(this,arguments);try{const i=h.indexOf('<div class="wcard"><input class="sf" id="whq"');return i<0?h:h.slice(0,i)+cncBox65()+h.slice(i)}catch(e){console.warn(e);return h}};
function cncEl65(){const R=cncRows65(),F=R.reduce((a,x)=>a+x.F,0),W=R.reduce((a,x)=>a+x.W,0),el=document.createElement('div');
 const L=WU().filter(cncIs65).sort((a,b)=>String(a.sec).localeCompare(b.sec)||String(a.nm).localeCompare(b.nm)||a.ty.localeCompare(b.ty)||a.sh-b.sh||String(a.size).localeCompare(b.size));
 el.innerHTML=`<div class="cpt"><b>الملغي من الإدارة — مستني القرار (إعدام أو رجوع للشركة)</b><small>${TD().split('-').reverse().join('-')} · ${esc(DB.cfg.dsup||'')}</small></div><table class="cpdf"><tr><th>القسم</th><th>الاسم</th><th>Floor Header</th><th>Wall Header</th><th>الإجمالي</th></tr>${R.map(x=>`<tr><td>${esc(x.sec)}</td><td>${esc(x.nm)}</td><td>${wq(x.F)}</td><td>${wq(x.W)}</td><td><b>${wq(x.F+x.W)}</b></td></tr>`).join('')}<tr class="tot"><td colspan="2">الإجمالي</td><td>${wq(F)}</td><td>${wq(W)}</td><td><b>${wq(F+W)}</b></td></tr></table>`+
 `<h3>التفصيل بالمقاس والخامة</h3><table class="cpdf"><tr><th>القسم</th><th>الاسم</th><th>النوع</th><th>نوع الرفوف</th><th>المقاس</th><th>الخامة</th><th>العدد</th></tr>${L.map(x=>`<tr><td>${esc(x.sec)}</td><td>${esc(x.nm)}</td><td>${esc(x.ty)}</td><td>${x.sh>=0?SH[x.sh]:'—'}</td><td>${esc(x.size||'—')}</td><td>${esc(x.mat||'—')}</td><td><b>${wq(x.qty)}</b></td></tr>`).join('')}</table>`;return el}
async function cncExp65(kind){const el=cncEl65(),nm='Cancelled names stock '+TD();if(kind=='p')return sharePdf({src:el,name:nm,title:'الملغي — مستني قرار الإدارة'});const b=rpXlsx(el),n=nm+'.xlsx';if(CAPN())return nativeSave(n,b,b.type,true);return shr(n,b,b.type)}
const cncAl65=p=>{const o=[];['fh','wh'].forEach(t=>((p.rows||{})[t]||[]).forEach(r=>{if(!r.cx&&r.nm&&((DB.cfg&&DB.cfg.cnc)||[]).includes(r.sec+'|'+r.nm))o.push(r.nm+' ('+(t=='fh'?'Floor':'Wall')+')')}));return [...new Set(o)]};
const _alerts65b=alerts;alerts=function(p){const a=_alerts65b.apply(this,arguments);try{if(p&&p.st!='مكتملة'){const n=cncAl65(p);if(n.length)a.push('🚫 اسم ملغي من الإدارة في الصيدلية دي: '+n.join('، ')+' ← ما تطلبوش من الطباعة وما يتسحبش من المخزن')}}catch(e){console.warn(e)}return a};
const _v24Click65b=v24Click;v24Click=function(d,b){
 if(d.cncadd){const s=document.getElementById('cncsel'),v=s&&s.value;if(!v)return toastT('اختار اسم الأول'),1;DB.cfg.cnc=[...new Set([...(DB.cfg.cnc||[]),v])];V.op.__cnc=1;sv();render();toastT('✓ اتضاف للملغي');return 1}
 if(d.cncdel){DB.cfg.cnc=(DB.cfg.cnc||[]).filter(x=>x!=d.cncdel);V.op.__cnc=1;sv();render();toastT('✓ اتشال من الملغي');return 1}
 if(d.cncx){cncExp65(d.cncx);return 1}
 return _v24Click65b(d,b)};

// ---- 2) sync badge on the home screen: one small icon (✓ / ⚠), tap = times + which device edited last
const _gdList65=gdList;gdList=async function(){const L=await _gdList65.apply(this,arguments);try{const re=GWEB()?/^966-day-.*\.json$/:/^966-laptop-.*\.json$/,A=L.filter(f=>re.test(f.name)).sort((a,b)=>String(b.modifiedTime||'').localeCompare(String(a.modifiedTime||'')));
 gdU(o=>{o.rm=A[0]?A[0].modifiedTime:'';o.rn=A[0]?A[0].name:'';o.rc=nowIso()})}catch(e){}return L};
function syncSt65(){if(!DA())return null;const o=gdS();if(!o.on)return null;const oth=GWEB()?'الموبايل':'اللاب توب';
 let ok=true,why='';if(o.need){ok=false;why='جوجل محتاج تسجيل دخول تاني'}
 else if(o.rm&&String(o.rm)>String(o.pm||o.pt||'')){ok=false;why='في تعديلات أحدث من '+oth+' لسه ما اتقرتش'}
 else if(GDE||(o.ed||0)>0||(o.pend&&(o.pend.day||o.pend.full))){ok=false;why='في تعديلات على الجهاز ده لسه ما اترفعتش'}
 return {o,ok,why,oth}}
function syncIc65(){const s=syncSt65();if(!s)return '';return `<button class="syb ${s.ok?'syg':'syy'}" data-syb="1" aria-label="حالة المزامنة">${s.ok?'☁✓':'☁⚠'}</button>`}
const _gdStat65=gdStat;gdStat=function(){return ''};
gdStat0=function(){const e=document.getElementById('gdst');if(e)e.innerHTML=syncIc65()};
const _homeHtml65=homeHtml;homeHtml=function(){return _homeHtml65.apply(this,arguments).replace(/<small id="gdst">[\s\S]*?<\/small>/,'<span id="gdst">'+syncIc65()+'</span>')};
function syncInfo65(){const s=syncSt65();if(!s)return;const o=s.o,f=x=>x?fd(x):'—',me=GWEB()?'اللاب توب':'الموبايل',last=o.pm&&o.rm&&String(o.rm)>=String(o.pm)?o.rm:(o.pm||'');
 const m=(s.ok?'✅ كل البيانات متزامنة':'⚠ '+s.why)+'\n\nآخر رفع من الجهاز ده: '+f(o.last)+'\nآخر قراءة من '+s.oth+': '+f(o.pt)+'\nآخر تعديل على '+s.oth+': '+f(o.rm||o.pm)+(o.rc?'\n(اتشيك عليه: '+f(o.rc)+')':'');
 alert(m)}
const _v24Click65c=v24Click;v24Click=function(d,b){if(d.syb){syncInfo65();return 1}return _v24Click65c(d,b)};

// ---- 3b) the real export is x35A (n3.5.js): add the Side Acrylic Pocket rows (right / left) of Old Turkish gandolas
const _x35A65=x35A;x35A=function(p){const L=_x35A65.apply(this,arguments);try{(p.rows.eg||[]).forEach(r=>{if(r.cx||!egSub(r,p.sh))return;SDS.forEach(([sd,n])=>{const c=egN(r,p.sh,sd),d=c-Math.min(c,pkv(r,'r',sd));if(d>0)L.push({sec:/^(Baby|Personal|Beauty|Health)/.test(r.nm)?r.nm.split(' ')[0]:'',lh:'—',w:'—',ly:'—',mx:'—',sz:'Side Acrylic Pocket',ar:n,mat:'أكريليك',q:d,nt:esc(r.nm.replace(/^[^·]*·\s*/,'')),pc:false,pk:1})})})}catch(e){console.warn(e)}return L};
