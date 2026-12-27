// ================= 0.9.0 (Abdullah 2026-12-25 «نفذ تحديث للتطبيق 9.0») =================
// (1) «🗑 حذف الكل» on the «⏸ تحت الانتظار» line: all of them go to the trash (30 days), after a restore point
// (2) «❗ ناقص» on a row: pieces recorded as received that were not found go back to the shortages;
//     a piece that never left the warehouse returns to the stock, so the next pull deducts it once
// (3) statement of the custody invoices «تابعة لـ»: transfers (CU().tr90), remaining, PDF (A5) and Excel

// ---------- (1) delete every pharmacy on hold ----------
function hold90Del(id){const L=HOLDL().filter(p=>(id=='__holdm'?isMnt(p):isBr(p))&&uEditP(p));if(!L.length)return;const got=L.filter(p=>rcvRows(p).some(([,r])=>+r.r||+r.x||+r.wf)).length;
 if(!confirm('حذف '+L.length+' صيدلية تحت الانتظار؟\n'+L.map(p=>p.no).join('، ')+(got?'\n\n⚠ منهم '+got+' فيها استلام أو تنفيذ أو سحب من المخزن. اللي اتسحب ما بيرجعش المخزن لوحده.':'')+'\n\nهيروحوا سلة المحذوفات 30 يوم، والبرنامج بياخد نقطة استرجاع الأول.'))return;
 snap('قبل حذف «تحت الانتظار» · '+L.length+' صيدلية');const at=nowIso(),S=new Set(L.map(p=>p.id));DB.del=DB.del||{};DB.trash=DB.trash||[];
 L.forEach(p=>{DB.del[p.id]=at;DB.trash.unshift({at,p})});DB.ph=DB.ph.filter(p=>!S.has(p.id));if(HIDDB===DB)HID=HID.filter(p=>!S.has(p.id));sv();render();
 undoT('اتحذف '+L.length+' صيدلية',()=>{const B=DB.trash.filter(t=>S.has(t.p.id));DB.trash=DB.trash.filter(t=>!S.has(t.p.id));const n=nowIso();B.forEach(t=>{delete DB.del[t.p.id];t.p.modAt=n;DB.ph.push(t.p)});sv();uApply();render();toastT('↶ رجع '+B.length+' صيدلية تحت الانتظار')})}
const _holdBlock90=holdBlock;holdBlock=function(L,id){const h=_holdBlock90.apply(this,arguments);return h.replace(/(<button data-hldall="[^"]*">[^<]*<\/button>)/,`$1<button class="dng90" data-hld90="${id}">🗑 حذف الكل (${L.length})</button>`)};
// a restored pharmacy that was on hold goes back under «تحت الانتظار»
const _trRestore90=trRestore;trRestore=function(id){const o=_trRestore90.apply(this,arguments);try{if(DB.ph.some(isHold)){uApply();render()}}catch(e){}return o};

// ---------- (2) «ناقص» ----------
RCS.ns='ناقص (ما اتلقاش)';
const ns90Ok=(t,r)=>t&&r&&!t.auto&&!r.cx&&!mv89(r)&&!pf85(r)&&!(t.id=='ab'&&(stD(r.stt)=='تركيب فقط'||isNl84(r)));
// what can be reported missing: received and not installed, part by part for End gandola
function ns90Parts(p,t,r){if(!ns90Ok(t,r))return [];const R=+r.r||0,X=+r.x||0,W=Math.min(+r.wf||0,R),o=[];
 if(t.id=='eg'){const P=whParts(t,r,p.sh)||[];
  if(!egAO(r,p.sh)){if(R-X>0&&P.filter(y=>y.ep&&y.f>0).length>1)o.push({k:'',lab:'جندولة كاملة',mx:R-X,wh:W,pr:R-W});
   P.filter(y=>y.ep&&y.f>0).forEach(y=>{const g=egRd(y.f*R+egX(r,y.ep)),d=egRd(y.f*X+egXk(r,y.ep,'x')),mx=egRd(g-d);if(mx>0)o.push({k:y.ep,lab:EGPN[y.ep]||y.ep,mx,wh:egRd(Math.min(g,y.f*W+egX(r,y.ep))),pr:egX(r,y.ep)>0?mx:egRd(y.f*(R-W))})})}
  if(egSub(r,p.sh))SDS.forEach(([sd,n])=>{const g=pkv(r,'r',sd),mx=g-pkv(r,'x',sd);if(mx>0)o.push({k:'p'+sd,lab:'جيب '+n,mx,wh:Math.min(g,+r['wfp'+sd]||0),pr:Math.max(0,g-(+r['wfp'+sd]||0))})});return o}
 if(R-X>0)o.push({k:'',lab:'',mx:R-X,wh:W,pr:R-W});return o}
const ns90Cap=(a,how)=>Math.floor(Math.min(a.mx,how=='pr'?a.pr:a.wh)+1e-9);
// the stock line the piece was pulled from (it can be another shelf type of the same size)
function ns90Back(p,y,n){let left=wq(n);const nt='❗ ناقص: ما خرجتش من المخزن · صيدلية '+p.no,src='ph:'+p.no,D=v=>String(v||'').split('×').map(parseFloat),near=(a,b)=>{const A=D(sz85(a)),B=D(sz85(b));return A.length==2&&B.length==2&&A.every((v,i)=>Math.abs(v-B[i])<=4)};
 const E=(DB.wlog||[]).filter(e=>e.src==src&&e.typ=='out'&&e.ty==y.ty&&nk(e.nm)==nk(y.nm));LD78OFF=1;
 try{[e=>sz85(e.size)==sz85(y.size),e=>sz85(e.size)!=sz85(y.size)&&near(e.size,y.size)].forEach(ok=>E.filter(ok).forEach(e=>{if(left<=0)return;const x=WU().find(z=>z.id==e.id);if(!x||(y.sec&&x.sec&&nk(x.sec)!=nk(y.sec)))return;const k=Math.min(left,-(+e.qty));if(!(k>0))return;whAdd(x,k,'in',src,nt);left=wq(left-k)}));
  if(left>0)whAdd({sh:y.sh,ty:y.ty,nm:y.nm||'',sec:y.sec||'',mat:y.mat||'',size:y.size||''},left,'in',src,nt)}finally{LD78OFF=0}return n}
function ns90Do(p,t,r,k,n,how){const a=ns90Parts(p,t,r).find(x=>x.k==k);if(!a)return 0;n=Math.min(a.mx,Math.max(0,Math.round(+n||0)));n=Math.min(n,ns90Cap(a,how));if(!(n>0))return 0;
 const P=whParts(t,r,p.sh)||[],m=rcvSnap(p,[r]),wh=how!='pr',PC=k[0]=='p'?P.filter(y=>y.pk==k[1]).map(y=>[y,n]):k?P.filter(y=>y.ep==k).map(y=>[y,n]):P.filter(y=>!y.pk&&y.f>0).map(y=>[y,wq(n*y.f)]);
 if(how=='wh')PC.forEach(([y,c])=>ns90Back(p,y,c));
 if(k[0]=='p'){r['rp'+k[1]]=pkv(r,'r',k[1])-n;if(wh)r['wfp'+k[1]]=Math.max(0,(+r['wfp'+k[1]]||0)-n)}
 else if(k){const E=P.filter(y=>y.ep&&y.f>0);let left=n;const c=Math.min(left,egX(r,k));r['wx'+k]=egRd(egX(r,k)-c);left=egRd(left-c);
  while(left>0&&(+r.r||0)>0){const w=(+r.wf||0)>=(+r.r||0);r.r=(+r.r||0)-1;if(w)r.wf=(+r.wf||0)-1;E.forEach(y=>{r['wx'+y.ep]=egRd(egX(r,y.ep)+y.f)});const d=Math.min(left,egX(r,k));r['wx'+k]=egRd(egX(r,k)-d);left=egRd(left-d)}
  if((+r.wf||0)>(+r.r||0))r.wf=+r.r||0;['h','s','a'].forEach(z=>{if(!(egX(r,z)>0))delete r['wx'+z]})}
 else{r.r=wq((+r.r||0)-n);if(wh&&r.wf!=null)r.wf=Math.max(0,wq((+r.wf||0)-n));if((+r.wf||0)>r.r)r.wf=r.r}
 // the loading list («حطهم في العربية») loses the piece too, also when it was ticked
 if(wh&&p.ld78){PC.forEach(([y,c])=>{let l=c;p.ld78.slice().sort((a,b)=>(a.ok?1:0)-(b.ok?1:0)).forEach(e=>{if(l<=0||e.y.ty!=y.ty||nk(e.y.nm)!=nk(y.nm)||(y.sec&&e.y.sec&&nk(e.y.sec)!=nk(y.sec)))return;const d=Math.min(l,e.n);e.n=wq(e.n-d);l=wq(l-d)})});p.ld78=p.ld78.filter(e=>e.n>0)}
 rcvDiff(p,m,'ns',TD());r.ns90=(r.ns90||[]).concat([{at:nowIso(),n,k,how}]).slice(-6);p.modAt=nowIso();return n}
let NS90=null;
function ns90Open(tid,i){const p=curP();if(!p||!uEditP(p))return;const t=T.find(x=>x.id==tid),r=(p.rows[tid]||[])[+i],L=ns90Parts(p,t,r);if(!L.length)return alert('مفيش عدد مستلم ولسه ما اتركبش في البند ده.');
 NS90={pid:p.id,tid,rid:r._i,i:+i,k:L[0].k,n:1,how:''};ns90Draw()}
function ns90Row(){if(!NS90)return null;const p=DB.ph.find(x=>x.id==NS90.pid),t=T.find(x=>x.id==NS90.tid),L=p&&p.rows[NS90.tid]||[],r=L.find(x=>NS90.rid&&x._i==NS90.rid)||L[NS90.i];return p&&t&&r?{p,t,r}:null}
function ns90Draw(){const z=ns90Row();if(!z){NS90=null;cShClose();return}const{p,t,r}=z,L=ns90Parts(p,t,r),a=L.find(x=>x.k==NS90.k)||L[0];if(!a){NS90=null;cShClose();return}NS90.k=a.k;NS90.n=Math.max(1,Math.min(a.mx,NS90.n));const w=Math.floor(a.wh+1e-9),n=NS90.n;
 const H=[];if(w>0){H.push(['wh','🏬 لسه في المخزن (ما خرجتش)','بترجع للرصيد، ولما تسحبها تتخصم مرة واحدة']);H.push(['lost','❌ خرجت من المخزن ومش لاقيها','الرصيد زي ما هو (مخصومة)، ومحتاج قطعة غيرها'])}if(ns90Cap(a,'pr')>0)H.push(['pr','🖨 كانت من الطباعة وما وصلتش','ترجع لنواقص الطباعة، من غير أي تغيير في المخزن']);
 if(!H.some(h=>h[0]==NS90.how))NS90.how=H.length==1?H[0][0]:'';const cap=NS90.how?ns90Cap(a,NS90.how):a.mx,bad=n>cap;
 sh83(`<b>❗ ناقص</b><small>${esc(t.n)} · ${esc(t.z(r,p.sh))}</small>${L.length>1?`<b>إيه الناقص؟</b><div class="tt">${L.map(x=>`<button class="${x.k==a.k?'pr':''}" data-ns90k="${x.k||'-'}">${esc(x.lab)}</button>`).join('')}</div>`:''}
 <b>العدد اللي ما لقيتوش</b><div class="tkv ns90n"><button data-ns90d="-1" aria-label="ناقص">−</button><input id="ns90n" type="number" inputmode="numeric" min="1" max="${a.mx}" value="${n}"><button data-ns90d="1" aria-label="زائد">+</button><small>من ${a.mx} مستلم ولسه ما اتركبش</small></div>
 <b>القطعة فين؟</b><div class="ns90h">${H.map(h=>`<button class="${NS90.how==h[0]?'pr':''}" data-ns90h="${h[0]}"><b>${h[1]}</b><small>${h[2]}</small></button>`).join('')}</div>${bad?`<small class="c-exp">⚠ ${NS90.how=='pr'?'اللي من الطباعة':'المسحوب من المخزن'} ${cap} فقط</small>`:''}${t.id=='md'?'<small class="hint">Medicated بيتحسب طقم (هيدر + سايد). لو جزء واحد ناقص، افصل البند سطرين الأول.</small>':''}
 <div class="cshr"><button class="pr" data-ns90go="1"${!NS90.how||bad?' disabled':''}>✓ سجّل الناقص</button><button data-csx83="1">إلغاء</button></div>`)}
function ns90Go(){const z=ns90Row();if(!z||!NS90.how)return;const{p,t,r}=z,S={r:JSON.stringify(r),rcv:JSON.stringify(p.rcv||[]),ld:JSON.stringify(p.ld78||null)},w0=new Map(WU().map(x=>[x.id,+x.qty])),how=NS90.how;
 const n=ns90Do(p,t,r,NS90.k,NS90.n,how);if(!n){toastT('⚠ مفيش عدد يتسجل');return}const w1=WU().filter(x=>(+x.qty)!=(w0.get(x.id)||0)).map(x=>[x.id,wq(+x.qty-(w0.get(x.id)||0))]);NS90=null;cShClose();sv();snd('ok');tkRe();
 undoT('❗ '+n+' رجعوا للنواقص'+(how=='wh'?' · واترجعوا لرصيد المخزن':''),()=>{Object.keys(r).forEach(k=>delete r[k]);Object.assign(r,JSON.parse(S.r));p.rcv=JSON.parse(S.rcv);const l=JSON.parse(S.ld);if(l)p.ld78=l;else delete p.ld78;w1.forEach(([id,d])=>{const x=WU().find(y=>y.id==id);if(x){x.qty=wq(+x.qty-d);whLog('adj',x,-d,'undo','↶ تراجع عن «ناقص» · صيدلية '+p.no)}});p.modAt=nowIso();sv();tkRe()})}
const ns90Tag=r=>{const L=(r&&r.ns90||[]);if(!L.length||r.cx||(+r.r||0)>=qn(r))return '';const e=L[L.length-1];return `<small class="rshc ns90t">❗ اتسجل ناقص ${e.n} · ${esc(String(e.at).slice(5,10).split('-').reverse().join('-'))}</small>`};
const _cxTag90=cxTag;cxTag=function(x,k){let h=_cxTag90.apply(this,arguments);try{const p=curP();if(k=='x'&&p){h+=ns90Tag(x.r);if(uEditP(p)&&!uStoreRO()&&ns90Parts(p,x.t,x.r).length)h+=`<button class="np ns90b" data-ns90="${x.t.id}:${x.i}">❗ ناقص</button>`}}catch(e){}return h};
try{KEEP25.push('ns90')}catch(e){}

// ---------- (3) statement of «تابعة لـ» invoices ----------
const own90T=own=>(CU().tr90||[]).filter(x=>x.own==own);
function own90S(own){const ALL=Object.entries(CU().m).flatMap(([k,M])=>(M.items||[]).filter(x=>!x.qt&&x.own==own).map(x=>({k,x}))).sort((a,b)=>(a.x.dt+(a.x.tm||'')).localeCompare(b.x.dt+(b.x.tm||'')));
 const L=ALL.filter(z=>!z.x.opd),D=ALL.filter(z=>z.x.opd),TR=own90T(own).filter(x=>!x.cl).sort((a,b)=>String(a.dt).localeCompare(String(b.dt))),s=A=>wq(A.reduce((a,x)=>a+(+x.amt||0),0)),tot=s(L.map(z=>z.x)),tr=s(TR);return {own,L,D,TR,tot,tr,rem:wq(tot-tr)}}
const co90=s=>String(s||'').split('|')[0].trim(),lt90=s=>`<bdi dir="ltr">${s}</bdi>`;
const own90Rem=own=>own90S(own).rem;
const d90=s=>String(s||'').slice(5).split('-').reverse().join('-'),nm90=o=>'Statement-'+(o=='سعيد'?'Saeed':'Custody')+'-'+TD();
own86Open=function(){const own=V.own86||OWN86[0],S=own90S(own);
 sh83(`<b>👤 كشف فواتير ${esc(own)}</b><div class="ckpi o90k"><div><small>الإجمالي (${S.L.length} فاتورة)</small><b>${f2(S.tot)}</b></div><div><small>اتحوّل له</small><b class="c-exp">${f2(S.tr)}</b></div><div><small>${S.rem<0?'زيادة عنده':'الباقي له'}</small><b class="c-rem">${f2(Math.abs(S.rem))}</b></div></div>
 <div class="tt"><button class="pr" data-o90x="p"${S.L.length?'':' disabled'}>📄 PDF</button><button data-o90x="x"${S.L.length?'':' disabled'}>📊 Excel</button></div>
 <details class="o90d"${S.TR.length?'':' open'}><summary><b>💸 التحويلات</b> <small>${S.TR.length?S.TR.length+' · '+f2(S.tr):'لسه مفيش'}</small></summary>${S.TR.map(x=>`<div class="rw o90r"><span><b>${f2(x.amt)}</b> <small>${esc(x.dt.split('-').reverse().join('-'))}${x.note?' · '+esc(x.note):''}</small></span><div class="bt"><button data-o90d="${x.id}" aria-label="مسح">✕</button></div></div>`).join('')}
 <div class="o90f"><label>المبلغ المحوّل<input id="o90a" type="number" inputmode="decimal" min="0" step="any" placeholder="مثال: 100"></label><label>تاريخ التحويل<input id="o90t" type="date" value="${TD()}"></label><button class="pr" data-o90a="1">➕ سجّل التحويل</button></div></details>
 ${S.L.length?`<div class="sc"><table class="o86t"><tr><th>التاريخ</th><th>البيان</th><th>المبلغ</th><th>اتحاسب</th></tr>${S.L.map(({x})=>`<tr><td>${d90(x.dt)}</td><td>${esc(x.desc)}<small>${esc(co90(x.comp))}</small></td><td><b>${f2(x.amt)}</b></td><td><input type="checkbox" data-o86pd="${esc(String(x.id))}" aria-label="اتحاسب"></td></tr>`).join('')}</table></div><small class="hint">المحوّل بيتخصم من الباقي لوحده. «اتحاسب» بيخرّج الفاتورة من الكشف، وتستخدمها لو دفعتها لوحدها.</small>`:'<p class="em">مفيش فواتير مفتوحة. افتح أي فاتورة في العهدة واختار «تابعة لـ».</p>'}
 ${S.D.length?`<details class="o90d"><summary><b>✓ اتحاسبت قبل كده</b> <small>${S.D.length} فاتورة</small></summary>${S.D.map(({x})=>`<label class="o90c"><input type="checkbox" checked data-o86pd="${esc(String(x.id))}"> ${d90(x.dt)} · ${esc(x.desc)} · <b>${f2(x.amt)}</b> <small>(${d90(x.opd)})</small></label>`).join('')}</details>`:''}
 <div class="cshr">${S.L.length?'<button data-o90c="1">🔒 قفل الكشف</button>':''}<button data-csx83="1">إغلاق</button></div>`)};
function own90Add(){const own=V.own86||OWN86[0],a=wq(+($('#o90a')||{}).value||0),dt=($('#o90t')||{}).value||TD();if(!(a>0))return alert('اكتب المبلغ المحوّل');const C=CU(),S=own90S(own);if(S.TR.some(x=>x.dt==dt&&+x.amt==a)&&!confirm('فيه تحويل بنفس المبلغ والتاريخ متسجل. تسجله تاني؟'))return;
 (C.tr90=C.tr90||[]).push({id:rid(),own,dt,amt:a,note:'',at:nowIso()});sv();snd('ok');own86Open();toastT('✓ اتسجل تحويل '+f2(a))}
function own90Del(id){const C=CU(),x=(C.tr90||[]).find(y=>y.id==id);if(!x||!confirm('تمسح تحويل '+f2(x.amt)+'؟'))return;C.tr90=C.tr90.filter(y=>y!==x);(C.trx90=C.trx90||{})[id]=nowIso();sv();own86Open()}
function own90Close(){const own=V.own86||OWN86[0],S=own90S(own);if(!S.L.length)return;
 if(!confirm('🔒 قفل كشف '+own+'؟\n\nالإجمالي '+f2(S.tot)+' · المحوّل '+f2(S.tr)+'\n'+(S.rem>0?'الباقي '+f2(S.rem)+' هيتسجل تحويل بتاريخ النهارده (يعني اتدفع له).':S.rem<0?'الزيادة '+f2(-S.rem)+' هتترحّل للكشف الجاي.':'الباقي صفر.')+'\n\nالفواتير هتتعلّم «اتحاسب»، والكشف الجاي يبدأ من جديد. ابعت له الـ PDF قبل القفل.'))return;
 snap('قبل قفل كشف '+own);const C=CU(),t=TD(),at=nowIso();C.tr90=C.tr90||[];if(S.rem>0)C.tr90.push({id:rid(),own,dt:t,amt:S.rem,note:'قفل الكشف',at});own90T(own).forEach(x=>{if(!x.cl){x.cl=t;x.at=at}});if(S.rem<0)C.tr90.push({id:rid(),own,dt:t,amt:wq(-S.rem),note:'مرحّل من الكشف اللي فات',at});S.L.forEach(({x})=>x.opd=t);sv();snd('ok');own86Open();toastT('🔒 اتقفل الكشف')}
// «اتحاسب» on one invoice while there are open transfers: it leaves the total, the transfers stay
document.addEventListener('change',e=>{const x=e.target;if(!x||!x.dataset||x.dataset.o86pd==null||!x.checked)return;const own=V.own86||OWN86[0];if(own90S(own).TR.length&&!confirm('الفاتورة دي اتدفعت لوحدها، غير التحويلات المتسجلة؟\n\nلو اتدفعت من التحويل، اختار «إلغاء»: التحويل مخصوم من الباقي خلاص.')){x.checked=false;e.stopImmediatePropagation()}},true);
function own90Pdf(own){const S=own90S(own),el=document.createElement('div');el.dataset.a5='1';const ds=S.L.map(z=>z.x.dt),D=s=>lt90(String(s||'').split('-').reverse().join('-'));
 el.innerHTML=`<div class="cpt cy o90p"><b>كشف فواتير ${esc(own)}</b></div><div class="cpsub o90s">${lt90('966 Motors')} · من ${D(ds[0])} إلى ${D(ds[ds.length-1])} · تاريخ الكشف ${D(TD())}</div>
 <table class="o90t"><tr><th>م</th><th>التاريخ</th><th>المكان</th><th>البيان</th><th>المبلغ</th></tr>${S.L.map(({x},i)=>`<tr><td>${i+1}</td><td class="nw">${d90(x.dt)}${x.tm?' <small>'+esc(x.tm)+'</small>':''}</td><td>${esc(co90(x.comp)||'—')}</td><td>${esc(x.desc||'')}</td><td class="nw"><b>${f2(x.amt)}</b></td></tr>`).join('')}</table>
 <table class="o90z"><tr><td>الإجمالي (${S.L.length} فاتورة)</td><td><b>${f2(S.tot)}</b></td></tr>${S.TR.map(x=>`<tr><td>اتحوّل يوم ${D(x.dt)}${x.note?' · '+esc(x.note):''}</td><td><b>${lt90('− '+f2(x.amt))}</b></td></tr>`).join('')}<tr class="o90e"><td>${S.rem<0?'زيادة عنده':'الباقي له'} (ريال)</td><td><b>${f2(Math.abs(S.rem))}</b></td></tr></table>`;
 // one A5 page: the biggest text size that fits (very long statements go on to a second page at the smallest size)
 const pg=document.createElement('div');pg.className='pdfpg';pg.style.cssText='position:fixed;left:-30000px;top:0;height:auto';const bd=document.createElement('div');bd.className='pdfbd';bd.appendChild(el);el.style.cssText='display:grid;gap:8px';pg.appendChild(bd);document.body.appendChild(pg);for(const z of ['','o90b','o90m','o90n']){el.dataset.z=z;el.querySelectorAll('table').forEach(t=>{t.classList.remove('o90b','o90m','o90n');if(z)t.classList.add(z)});if(el.offsetHeight<=1045)break}pg.remove();el.style.cssText='';return el}
function own90Xl(own){const S=own90S(own),W=xlW(),NAVY='0B1B33',D=s=>String(s||'').split('-').reverse().join('-');W.put(1,0,'كشف فواتير '+own,{sz:14,b:1,c:'FFFF00',bg:NAVY,nb:1});W.merge('A1:G1');W.ht(1,26);W.put(2,0,'966 Motors · تاريخ الكشف '+D(TD()),{nb:1,c:'50164A'});W.merge('A2:G2');
 ['م','التاريخ','الوقت','المكان','البيان','رقم الفاتورة','المبلغ'].forEach((h,i)=>W.put(3,i,h,{b:1,c:'FFFFFF',bg:NAVY}));W.ht(3,20);const f=4;S.L.forEach(({x},i)=>{const r=f+i,z=i%2?'F5F7FA':null;[i+1,xlDate(x.dt),x.tm||'',co90(x.comp),x.desc||'',x.ref||'',+x.amt||0].forEach((v,c)=>W.put(r,c,v,{bg:z,b:c==6,n:c==1?164:c==6?4:0}));W.ht(r,Math.max(20,13*Math.ceil(String(x.comp||'').length/30)+8))});
 const l=f+S.L.length-1,t=l+1,row=(r,lab,v,fx,o)=>{for(let c=0;c<6;c++)W.put(r,c,c?'':lab,o);W.put(r,6,v,Object.assign({n:4},o),fx);W.merge(`A${r}:F${r}`);W.ht(r,22)};row(t,'الإجمالي ('+S.L.length+' فاتورة)',S.tot,`SUM(G${f}:G${l})`,{b:1,sz:11,bg:'F2B705'});
 S.TR.forEach((x,i)=>row(t+1+i,'اتحوّل يوم '+D(x.dt)+(x.note?' · '+x.note:''),+x.amt,null,{b:1,c:'8B0000'}));const e=t+1+S.TR.length;row(e,'الباقي له (ريال)',S.rem,S.TR.length?`G${t}-SUM(G${t+1}:G${e-1})`:`G${t}`,{b:1,sz:12,c:'1E7B45',bg:'E4F4EA'});
 return xlBook([['الكشف',W.sheet({cols:[5,12,8,32,24,18,13],freeze:3,print:1})]],W,{print:'الكشف',rows:'$3:$3'})}
async function own90Out(k){const own=V.own86||OWN86[0],n=nm90(own);if(k=='p')return sharePdf({src:own90Pdf(own),name:n,title:'كشف فواتير '+own});let b;try{b=own90Xl(own)}catch(e){console.error(e);return alert('تعذّر إنشاء ملف Excel')}return shr(n+'.xlsx',b,b.type)}
// phone + laptop: the transfers of both sides are kept
const _gdIM90=gdItemMerge;gdItemMerge=function(k,L,I,nw){let tr=null;if(k=='cust'&&L&&I&&(L.tr90||I.tr90||L.trx90||I.trx90)){const x=Object.assign({},I.trx90||{},L.trx90||{}),m=new Map();[...(I.tr90||[]),...(L.tr90||[])].forEach(y=>{const o=m.get(y.id);if(!o||String(y.at||'')>String(o.at||''))m.set(y.id,y)});tr={x,l:[...m.values()].filter(y=>!x[y.id])}}const o=_gdIM90.apply(this,arguments);if(tr){L.tr90=tr.l;L.trx90=tr.x}return o};

// ---------- clicks ----------
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.hld90){e.preventDefault();hold90Del(d.hld90);return}
 if(d.ns90){const[t,i]=d.ns90.split(':');ns90Open(t,i);return}
 if(d.ns90k&&NS90){NS90.k=d.ns90k=='-'?'':d.ns90k;NS90.n=1;ns90Draw();return}if(d.ns90d&&NS90){NS90.n+=+d.ns90d;ns90Draw();return}if(d.ns90h&&NS90){NS90.how=d.ns90h;ns90Draw();return}if(d.ns90go){ns90Go();return}
 if(d.o90x){own90Out(d.o90x);return}if(d.o90a){own90Add();return}if(d.o90d){own90Del(d.o90d);return}if(d.o90c){own90Close();return}});
document.addEventListener('change',e=>{if(e.target&&e.target.id=='ns90n'&&NS90){NS90.n=Math.round(+e.target.value||1);ns90Draw()}});
const _render90=render;render=function(){const o=_render90.apply(this,arguments);try{const p=curP();if(V.v=='ph'&&p&&!uStoreRO()&&uEditP(p))document.querySelectorAll('.rw .bt button[data-ed]').forEach(b=>{const[tid,i]=b.dataset.ed.split(':'),r=(p.rows[tid]||[])[+i],t=T.find(x=>x.id==tid);if(!r||!t)return;const sp=b.closest('.rw').querySelector('span'),g=ns90Tag(r);if(g&&sp&&!sp.querySelector('.ns90t'))sp.insertAdjacentHTML('beforeend',g);
  if(!b.parentElement.querySelector('[data-ns90]')&&ns90Parts(p,t,r).length)b.insertAdjacentHTML('beforebegin',`<button data-ns90="${tid}:${i}" title="مستلم على الورق وما لقيتوش">❗ ناقص</button>`)})}catch(e){console.warn('n9.0',e)}return o};
