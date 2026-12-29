// ================= 1.0.2 (Abdullah 2026-12-28): the quarter maintenance sheet is locked once it is delivered to the management =================
// DB.mnt.lk={'YYYY-Qn':{at:delivery date,ts:when it was changed,k:[keys of the delivered jobs],n:jobs,p:pieces}}; off:1 = opened again. The counting rule itself is mQx (maintenance.js).
const mPcs=L=>L.reduce((a,x)=>a+(+x.q||0),0),mPhN=L=>new Set(L.map(x=>String(x.ph))).size,dR102=d=>d.split('-').reverse().join('-');
const mSum=L=>`${L.length} عمل · ${mPcs(L)} قطعة · ${mPhN(L)} صيدلية`;
function mLock(q,at,ts){const C=MU(),L=mList(q).filter(x=>x.dt<=at);(C.lk=C.lk||{})[q]={at,ts:ts||nowIso(),k:L.map(mKey),n:L.length,p:mPcs(L)};return L}
function mLkHtml(q){const k=mLk(q),L0=mList(q),L=k?L0.filter(x=>mIn(x)==q):L0;
 if(k){const A=L0.filter(x=>mAdd(x,q)),df=L.length!=k.n||mPcs(L)!=k.p;return `<div class="mlk102 on"><b>🔒 اتسلم للإدارة يوم <bdi dir="ltr">${dR102(k.at)}</bdi></b><small>أي صيانة تتسجل بعد كده بتاريخ من الربع ده بتتحسب على ${mQS(mQx({dt:mQFirst(q),id:'-'}))}، وتاريخها بيفضل زي ما هو.</small>${df?`<small class="w">⚠ الكشف هنا اختلف عن اللي اتسلم: كان ${k.n} عمل · ${k.p} قطعة</small>`:''}${A.length?`<small class="w">➕ أُضيف بعد التسليم: ${mSum(A)}</small>`:''}<button data-lk102="open">🔓 فتح القفل</button></div>`}
 if(!L.length)return '';
 if(V.lk102!=q)return `<div class="mlk102"><button data-lk102="ask">🔒 اتسلم للإدارة</button></div>`;
 const at=V.lkd102||TD(),A=L.filter(x=>x.dt<=at),B=L.length-A.length;
 return `<div class="mlk102 ask"><label>تاريخ التسليم للإدارة<input type="date" id="lkd102" max="${TD()}" value="${at}"></label><small>هيتقفل على: <b>${mSum(A)}</b></small>${B?`<small class="w">${B} عمل بعد التاريخ ده، هيتحسبوا على ${mQS(mQn(q))}</small>`:''}<div class="tt"><button class="pr" data-lk102="do"${A.length?'':' disabled'}>🔒 اقفل الكشف</button><button data-lk102="no">إلغاء</button></div></div>`}
const mQFirst=q=>q.slice(0,4)+'-'+z2(mQm(q)[0])+'-01';
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-lk102]');if(!b)return;const a=b.dataset.lk102,C=MU(),q=C.cur;
 if(a=='ask'){V.lk102=q;V.lkd102=TD()}else if(a=='no')V.lk102=null;
 else if(a=='do'){const at=V.lkd102||TD();if(!/^\d{4}-\d{2}-\d{2}$/.test(at)||at>TD())return alert('اختار تاريخ التسليم');const L=mLock(q,at);V.lk102=null;sv();snd('ok');toastT(`🔒 ${mQS(q)} اتقفل على ${mSum(L)}`)}
 else if(a=='open'){if(!confirm(`تفتح قفل ${mQS(q)}؟\nالصيانات اللي بتاريخ منه واتحسبت على الربع اللي بعده هترجع له، والكشف هيختلف عن اللي اتسلم للإدارة.`))return;C.lk[q]={off:1,ts:nowIso()};sv()}
 render()});
document.addEventListener('change',e=>{if(e.target.id=='lkd102'){V.lkd102=e.target.value||TD();render()}});
// the pharmacy was changed after its jobs were delivered: say it once, the sheet stays as delivered
const FZ102={};
function mFzNote(p,fz,L){const ch=fz.some(x=>{const n=L.find(y=>y.src==x.src);return !n||+n.q!=+x.q||n.work!=x.work});if(!ch||FZ102[p.id])return;FZ102[p.id]=1;setTimeout(()=>toastT(`🔒 بنود الصيدلية ${p.no} في كشف ${mQS(mIn(fz[0]))} اللي اتسلم للإدارة. الكشف فضل زي ما اتسلم`),80)}
// sync: the newest change of each quarter's lock wins, on both devices
const _gdIM102=gdItemMerge;gdItemMerge=function(k,L,I,nw){let lk=null;if(k=='mnt'&&L&&I&&(L.lk||I.lk)){lk=Object.assign({},L.lk||{});Object.keys(I.lk||{}).forEach(q=>{if(!lk[q]||String(I.lk[q].ts||'')>String(lk[q].ts||''))lk[q]=I.lk[q]})}const o=_gdIM102.apply(this,arguments);if(lk)L.lk=lk;return o};
// first use: the sheet of 2026-Q4 was delivered on 15-12-2026 with 25 jobs / 36 pieces; lock it only where the same sheet is on the device
function lkFix102(){const M=DB&&DB.mnt,q='2026-Q4',at='2026-12-15';if(!M||!M.items||M.lk&&M.lk[q])return;const L=M.items.filter(x=>mQ(x.dt)==q&&x.dt<=at);if(L.length!=25||mPcs(L)!=36)return;mLock(q,at,'2026-12-28T12:00:00.000Z');M.cur=mQn(q);svq()}
const _render102=render;render=function(){try{lkFix102()}catch(e){console.error(e)}return _render102.apply(this,arguments)};
