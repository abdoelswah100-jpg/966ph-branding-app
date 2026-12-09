// ---------- users, permissions and collecting the supervisors' files ----------
// Organisational separation only: the data stays readable on the device (no encryption, no server).
const USEED=[['u1','عماد المزين','مدير عام',[],'all','none','own',0],['u2','هيثم أمان','مدير ومحاسب الشركة',[],'all','none','all',0],['u3','محمد ثابت','مدير ومشرف المنطقة الشرقية',['الشرقية'],'all','region','own',0],['u4','عبدالله السواح','مشرف المنطقة الوسطى ومسؤول البرنامج',['الوسطى (الرياض)'],'all','all','all',1],['u5','مجدي عواد','مشرف المنطقة الغربية',['الغربية'],'own','region','own',0],['u6','سعيد المحمدي','مشرف المنطقة الجنوبية',['الجنوبية'],'own','region','own',0],['u7','محمد المحمدي','مشرف المنطقة الشمالية',['الشمالية'],'own','region','own',0]];
const UST=['cust','mnt','wh','wlog','invs','qi','rcvq','req'],UKEY='u966';
let HID=[],HIDDB=null,STO=null,UBASE=null;
const uSess=()=>{try{return JSON.parse(localStorage.getItem(UKEY)||'{}')}catch(e){return{}}},uSessSet=o=>{try{localStorage.setItem(UKEY,JSON.stringify(Object.assign(uSess(),o)))}catch(e){}};
const UL=()=>DB.users||[],UBY=id=>UL().find(u=>u.id==id),U=()=>UBY(uSess().cur)||UL().find(u=>u.admin)||UL()[0]||{id:'',nm:'',regions:[],view:'all',edit:'all',docs:'all',admin:1};
const uAdmin=()=>!!U().admin,uAll=()=>U().view=='all';
const uOwnP=(p,u)=>{u=u||U();return p.uid==u.id||(u.regions||[]).includes(p.rg)||(p.ex||[]).includes(u.id)};
const uSeeP=p=>uAll()||uOwnP(p);
const uEditP=p=>{const u=U();return u.edit=='all'||(u.edit=='region'&&uOwnP(p,u))};
const uRegOwner=rg=>{const L=UL().filter(u=>(u.regions||[]).includes(rg));return (L.find(u=>u.edit=='region')||L[0]||UL().find(u=>u.admin)||{}).id};
const uName=id=>(UBY(id)||{}).nm||'';
const uRegTitle=()=>{const r=(U().regions||[])[0];return r?'المنطقة '+r:'كل المناطق'};
function uSetOwner(p){if(p.uid)return;p.uid=uRegOwner(p.rg)||U().id;const c=U();if(p.uid!=c.id&&c.edit=='region'&&!(p.ex||[]).includes(c.id))p.ex=(p.ex||[]).concat(c.id)}
function uInit(){if(!DB)return;if(!Array.isArray(DB.users)||!DB.users.length){DB.users=USEED.map(([id,nm,title,regions,view,edit,docs,admin])=>({id,nm,title,regions,view,edit,docs,admin:!!admin,hide:false,pin:null,ov:{}}))}
 DB.uw=DB.uw||{};const ad=(UL().find(u=>u.admin)||UL()[0]).id;
 UST.forEach(k=>{if(DB[k]!==undefined&&!(DB.uw[ad]||{}).hasOwnProperty(k)&&!DB._uwm){DB.uw[ad]=DB.uw[ad]||{};DB.uw[ad][k]=DB[k]}});DB._uwm=1;
 if(!UBY(uSess().cur))uSessSet({cur:ad});uApply()}
function uApply(){const u=U();if(HIDDB===DB&&HID.length){DB.ph=DB.ph.concat(HID)}HID=[];HIDDB=DB;(DB.ph||[]).forEach(uSetOwner);
 const V0=[],H0=[];(DB.ph||[]).forEach(p=>(uSeeP(p)?V0:H0).push(p));DB.ph=V0;HID=H0;
 uLoadStore(u.id);
 // personal settings: the user works on base + his own changes; the admin edits the base
 if(UBASE&&UBASE.db===DB){DB.cfg.sz=UBASE.sz;DB.pl=UBASE.pl}
 UBASE={db:DB,sz:DB.cfg.sz||{},pl:DB.pl||{}};if(!u.admin){const o=u.ov||{};DB.cfg.sz=Object.assign({},UBASE.sz,o.sz||{});DB.pl=Object.assign({},UBASE.pl,o.pl||{})}}
function uLoadStore(id){if(STO===id){if(!DB.qi)DB.qi={quotes:[],invoices:[]};return}if(STO&&STO!==id){const w=DB.uw[STO]=DB.uw[STO]||{};UST.forEach(k=>{if(DB[k]!==undefined)w[k]=DB[k]})}STO=id;const w=DB.uw[id]=DB.uw[id]||{};UST.forEach(k=>{DB[k]=w[k]});if(!DB.qi)DB.qi={quotes:[],invoices:[]};DB.qi.quotes=DB.qi.quotes||[];DB.qi.invoices=DB.qi.invoices||[]}
const uDiff=(a,b)=>{const o={};Object.keys(a||{}).forEach(k=>{if(JSON.stringify(a[k])!==JSON.stringify((b||{})[k]))o[k]=a[k]});return o};
// the object that gets saved: every pharmacy, every user's stores, the base settings
function dbOut(){if(!DB.users)return DB;const o=Object.assign({},DB),u=U();o.ph=DB.ph.concat(HIDDB===DB?HID:[]);o.ph.forEach(uSetOwner);const uw=Object.assign({},DB.uw);if(STO){uw[STO]=Object.assign({},uw[STO]);UST.forEach(k=>{if(DB[k]!==undefined)uw[STO][k]=DB[k]})}o.uw=uw;UST.forEach(k=>delete o[k]);
 if(UBASE&&UBASE.db===DB&&!u.admin){const me=DB.users.find(x=>x.id==u.id);if(me)me.ov={sz:uDiff(DB.cfg.sz,UBASE.sz),pl:uDiff(DB.pl,UBASE.pl)};o.users=DB.users;o.cfg=Object.assign({},DB.cfg,{sz:UBASE.sz});o.pl=UBASE.pl}else if(UBASE&&UBASE.db===DB){UBASE.sz=DB.cfg.sz;UBASE.pl=DB.pl}
 return o}
const uStoreRO=()=>STO&&STO!==U().id&&!uAdmin();
function uOvN(u){const o=u.ov||{};return Object.keys(o.sz||{}).length+Object.keys(o.pl||{}).length}
// ---- login
async function uHash(salt,pin){return hsh(salt,'u|'+pin)}
const uPinMode=()=>UL().some(u=>u.pin);
function uNeedLogin(){const s=uSess(),u=UBY(s.cur);if(!u)return uPinMode();if(!u.pin)return false;return !s.ok||s.ok!==u.pin.h.slice(0,12)||(u.lockOpen!==false&&!LOGGED)}
let LOGGED=false;
function uLoginHtml(sel,msg){const L=UL().filter(u=>!u.hide),s=UBY(sel);return `<img src="${LOGO}" alt="" class="lklogo"><b class="lkt">966Ph Branding</b>${s?`<p class="lks">${esc(s.nm)}<small>${esc(s.title||'')}</small></p><input id="ulpin" type="password" inputmode="numeric" maxlength="6" placeholder="الرقم السري" autocomplete="off"><p id="lkm" class="lkm">${esc(msg||'')}</p><button class="pr big" data-ulgo="${s.id}">دخول</button>${CAPN()&&uSess().bio==s.id?'<button data-ulbio="1">فتح بالبصمة</button>':''}<button class="lnk" data-ulsel="">‹ مستخدم تاني</button>`:`<p class="lks">اختار اسمك</p><div class="ulst">${L.map(u=>`<button data-ulsel="${u.id}"><i>${esc(u.nm.trim()[0]||'?')}</i><span>${esc(u.nm)}<small>${esc(u.title||'')}</small></span></button>`).join('')}</div>${UL().some(u=>u.hide)?'<input id="ulnm" placeholder="أو اكتب اسمك"><button data-ulfind="1">متابعة</button>':''}`}`}
function uShowLogin(sel,msg){let o=document.getElementById('ulog');if(!o){o=document.createElement('div');o.id='ulog';o.className='lock';document.body.appendChild(o)}o.innerHTML='<div class="lkb">'+uLoginHtml(sel,msg)+'</div>';const i=o.querySelector('#ulpin');if(i)setTimeout(()=>i.focus(),50)}
async function uLogin(id,pin){const u=UBY(id);if(!u)return;if(u.pin){if(lkWait())return uShowLogin(id,'استنى '+lkWait()+' ثانية');const h=await uHash(u.pin.s,pin);if(h!==u.pin.h){lkFail();snd('err');return uShowLogin(id,'الرقم السري غلط')}}
 const L=lkGet();L.f=0;lkSet(L);uDone(u)}
function uDone(u){svq();uSessSet({cur:u.id,ok:u.pin?u.pin.h.slice(0,12):'',bio:CAPN()?u.id:''});LOGGED=true;const o=document.getElementById('ulog');if(o)o.remove();uApply();V={v:'home',op:{},dr:{},q:{t:'',st:'',mo:''}};render();toastT('أهلًا '+u.nm)}
function uStart(){if(uNeedLogin()){uShowLogin(uSess().cur&&UBY(uSess().cur)&&UBY(uSess().cur).pin?uSess().cur:'');if(CAPN()&&uSess().bio&&UBY(uSess().bio))setTimeout(async()=>{if(document.getElementById('ulog')&&await bioAuth())uDone(UBY(uSess().bio))},1200)}else LOGGED=true}
function uLogout(){svq();uSessSet({ok:''});LOGGED=false;uShowLogin('')}
// ---- users screen (admin) and performance table
function usrHtml(){const A=uAdmin(),L=UL(),P=DB.ph.concat(HIDDB===DB?HID:[]);
 const perf=L.filter(u=>u.edit!='none').map(u=>{const my=P.filter(p=>uOwnP(p,u)),n=my.length,c=my.filter(p=>p.st=='مكتملة').length,it=my.reduce((a,p)=>a+cntRows(p),0),x=my.reduce((a,p)=>{const t=tkProg(p,'x');return [a[0]+t.d,a[1]+t.n]},[0,0]);return `<tr><td><b>${esc(u.nm)}</b><small>${esc((u.regions||[]).join('، ')||'—')}</small></td><td>${n}</td><td>${c}</td><td>${it}</td><td>${x[1]?Math.round(100*x[0]/x[1]):0}%</td></tr>`}).join('');
 return `${A?`<div class="wcard"><h2>${ic('lock')}المستخدمين والصلاحيات</h2><p class="sub">الفصل ده تنظيمي: كل مستخدم بيشوف شغله، لكن البيانات نفسها على الجهاز مش مشفّرة.</p>
 ${L.map(u=>`<div class="usr"><div><b>${esc(u.nm)}</b>${u.admin?'<i class="pill" style="background:#12305C">مسؤول البرنامج</i>':''}${u.hide?'<i class="pill" style="background:#7A8699">مخفي من الدخول</i>':''}<small>${esc(u.title||'')}</small><small>${esc((u.regions||[]).join('، ')||'من غير منطقة')} · يشوف: ${u.view=='all'?'كل المناطق':'شغله'} · يعدّل: ${{all:'الكل',region:'منطقته',none:'لا'}[u.edit]} · العروض والفواتير: ${u.docs=='all'?'كل المناطق':'بتوعه'}</small><small>${u.pin?'🔒 له رقم سري':'⚠ من غير رقم سري'}${uOvN(u)?` · <b>${uOvN(u)} تعديل في الإعدادات</b> <button class="lnk" data-uova="${u.id}">اعتماد للكل</button> <button class="lnk" data-uovx="${u.id}">مسح</button>`:''}</small></div><div class="bt"><button data-uedit="${u.id}">${ic('edit')}تعديل</button><button data-usetup="${u.id}">${ic('download')}ملف إعداد جهاز</button></div></div>`).join('')}
 <button class="pr" data-uedit="new">${ic('add')}إضافة مستخدم</button></div>`:''}
 <div class="wcard"><h2>${ic('bars')}أداء المشرفين</h2><div class="sc"><table class="ctab"><tr><th>المشرف</th><th>الصيدليات</th><th>مكتملة</th><th>البنود</th><th>التنفيذ</th></tr>${perf}</table></div><p class="sub">بعد استيراد ملفات المشرفين، الأرقام بتشمل شغلهم كله.</p></div>
 <div class="wcard"><h2>${ic('db')}ملفات المشرفين</h2><p class="sub">المشرف يبعت «ملف شغلي»، واللي بيشوف كل المناطق يستورده هنا. التطبيق بياخد نسخة احتياطية قبل الدمج، والأحدث يكسب.</p><div class="cbtn"><button class="pr" data-uexp="1">${ic('upload')}تصدير ملف شغلي</button>${uAll()?`<button data-pick="usupin">${ic('download')}استيراد ملفات المشرفين</button>`:''}<button data-pick="usetin">${ic('download')}استيراد ملف إعداد جهاز</button></div><input type="file" id="usupin" accept=".json,.966sup,application/json" multiple hidden><input type="file" id="usetin" accept=".json,application/json" hidden></div>`}
function uedHtml(){const d=V.ue;if(!d)return '';return `<div class="wcard ced"><div class="fm"><label>الاسم<input data-uf="nm" value="${esc(d.nm)}"></label><label>الوظيفة<input data-uf="title" value="${esc(d.title||'')}"></label>
 <label>المناطق</label><div class="mwk">${RG.map(r=>`<button class="${(d.regions||[]).includes(r)?'on':''}" style="--wc:#DCEBFA" data-ureg="${esc(r)}">${esc(r)}</button>`).join('')}</div>
 <div class="c2"><label>يشوف<select data-uf="view"><option value="own"${d.view=='own'?' selected':''}>شغله ومنطقته</option><option value="all"${d.view=='all'?' selected':''}>كل المناطق</option></select></label><label>يعدّل<select data-uf="edit"><option value="region"${d.edit=='region'?' selected':''}>منطقته وشغله</option><option value="all"${d.edit=='all'?' selected':''}>الكل</option><option value="none"${d.edit=='none'?' selected':''}>لا (عرض وتصدير)</option></select></label></div>
 <label>العروض والفواتير<select data-uf="docs"><option value="own"${d.docs!='all'?' selected':''}>بتوعه فقط</option><option value="all"${d.docs=='all'?' selected':''}>كل المناطق (يعدّل)</option></select></label>
 <label class="chk"><input type="checkbox" data-uck="admin"${d.admin?' checked':''}> مسؤول البرنامج (المستخدمين والإعدادات الأساسية)</label><label class="chk"><input type="checkbox" data-uck="hide"${d.hide?' checked':''}> مخفي من شاشة الدخول</label><label class="chk"><input type="checkbox" data-uck="lockOpen"${d.lockOpen!==false?' checked':''}> يطلب الرقم السري كل ما التطبيق يتفتح</label>
 <div class="c2"><label>رقم سري جديد<input type="password" inputmode="numeric" maxlength="6" id="upin1" autocomplete="off"></label><label>تأكيد الرقم<input type="password" inputmode="numeric" maxlength="6" id="upin2" autocomplete="off"></label></div>${d.pin?'<label class="chk"><input type="checkbox" id="upinx"> مسح الرقم السري</label>':''}</div>
 <div class="tt"><button class="pr big" data-usave="1">${ic('check')}حفظ</button><button data-tab="usr">إلغاء</button></div></div>`}
async function uSave(){const d=V.ue,p1=($('#upin1')||{}).value||'',p2=($('#upin2')||{}).value||'';if(!String(d.nm||'').trim())return alert('اكتب الاسم');if(p1||p2){if(!/^\d{4,6}$/.test(p1))return alert('الرقم السري من 4 لـ 6 أرقام');if(p1!==p2)return alert('الرقمين مش زي بعض')}
 const L=DB.users;let u=L.find(x=>x.id==d.id);if(!u){u={id:'u'+Date.now(),ov:{}};L.push(u)}Object.assign(u,{nm:d.nm.trim(),title:d.title||'',regions:d.regions||[],view:d.view||'own',edit:d.edit||'region',docs:d.docs||'own',admin:!!d.admin,hide:!!d.hide,lockOpen:d.lockOpen!==false});
 if(!L.some(x=>x.admin)){u.admin=true;alert('لازم يفضل مستخدم واحد على الأقل مسؤول البرنامج')}
 if(($('#upinx')||{}).checked)u.pin=null;if(p1){const s=mkSalt();u.pin={s,h:await uHash(s,p1)};if(u.id==U().id)uSessSet({ok:u.pin.h.slice(0,12)})}
 sv();uApply();V.ue=null;goV({v:'usr',op:{},dr:{},q:V.q});toastT('✓ اتحفظ المستخدم')}
// ---- files: my work (supervisor -> manager), device setup (admin -> device)
function uMyFile(){const u=U(),o=dbOut();return {kind:'966sup',v:1,ver:VER,at:nowIso(),uid:u.id,unm:u.nm,device:DB.cfg.dev||'',ph:o.ph.filter(p=>uOwnP(p,u)),del:DB.del||{},st:Object.assign({_at:nowIso()},(o.uw||{})[u.id]||{})}}
async function uImport(files){const R=[];snap('قبل استيراد ملفات المشرفين');for(const f of files){let o;try{o=JSON.parse(await f.text())}catch(e){R.push(f.name+': مش ملف صالح');continue}
  if(!o||o.kind!='966sup'){R.push(f.name+': مش ملف شغل مشرف');continue}if(!UBY(o.uid)){R.push(f.name+': المستخدم '+(o.unm||o.uid)+' مش موجود هنا');continue}
  const r=mergeSync({ph:o.ph||[],del:o.del||{}});const cur=(DB.uw[o.uid]||{})._at||'';if(o.uid==STO){uLoadStore(U().id)}if(!cur||o.st._at>cur){DB.uw[o.uid]=o.st;if(STO==o.uid){STO=null;uLoadStore(o.uid)}}
  R.push(`${o.unm}: ${r.added} جديدة · ${r.updated} اتحدثت · ${r.same} زي ما هي${r.conflicts.length?' · '+r.conflicts.length+' متعارضة (اتسابت النسخة اللي هنا)':''}`)}
 sv();uApply();render();alert('نتيجة الاستيراد:\n'+R.join('\n'))}
function uSetupFile(id){const o=dbOut();return {kind:'966setup',v:1,ver:VER,at:nowIso(),forUser:id,users:o.users,cfg:{sz:o.cfg.sz||{},modTypes:o.cfg.modTypes,adTypes:o.cfg.adTypes,dsup:uName(id)},pl:o.pl||{}}}
async function uSetupImport(f){let o;try{o=JSON.parse(await f.text())}catch(e){return alert('الملف ده مش ملف إعداد')}if(!o||o.kind!='966setup')return alert('الملف ده مش ملف إعداد جهاز');
 const u=(o.users||[]).find(x=>x.id==o.forUser);if(!confirm(`ملف إعداد الجهاز ده للمستخدم «${u?u.nm:o.forUser}». هيتحدّث المستخدمين والمقاسات والأسعار، والصيدليات والعهدة اللي على الجهاز هتفضل زي ما هي. تكمل؟`))return;
 snap('قبل ملف إعداد جهاز');const keep=dbOut();DB=keep;DB.users=o.users;DB.cfg=Object.assign(DB.cfg||{},o.cfg||{});DB.pl=o.pl||DB.pl||{};HID=[];HIDDB=null;STO=null;UBASE=null;norm();uSessSet({cur:o.forUser,ok:''});LOGGED=false;sv();render();uStart()}
function usrClick(d,b){
 if(d.ulsel!==undefined){uShowLogin(d.ulsel);return 1}
 if(d.ulgo){uLogin(d.ulgo,($('#ulpin')||{}).value||'');return 1}
 if(d.ulbio){(async()=>{if(await bioAuth())uDone(UBY(uSess().bio))})();return 1}
 if(d.ulfind){const n=anorm(($('#ulnm')||{}).value),u=UL().find(x=>anorm(x.nm)==n);if(u)uShowLogin(u.id);else alert('الاسم ده مش موجود');return 1}
 if(d.ulogout){uLogout();return 1}
 if(d.uedit){if(!uAdmin())return 1;const u=d.uedit=='new'?{id:'',nm:'',title:'',regions:[],view:'own',edit:'region',docs:'own'}:JSON.parse(JSON.stringify(UBY(d.uedit)));V.ue=u;goV(Object.assign(V,{v:'ued'}));return 1}
 if(d.ureg){const r=V.ue.regions=V.ue.regions||[],i=r.indexOf(d.ureg);if(i>=0)r.splice(i,1);else r.push(d.ureg);render();return 1}
 if(d.usave){uSave();return 1}
 if(d.uova||d.uovx){const u=UBY(d.uova||d.uovx);if(!u)return 1;if(d.uova){if(!confirm('اعتماد تعديلات '+u.nm+' في الإعدادات للكل؟'))return 1;Object.assign(UBASE.sz,(u.ov||{}).sz||{});Object.assign(UBASE.pl,(u.ov||{}).pl||{});DB.cfg.sz=UBASE.sz;DB.pl=UBASE.pl}u.ov={};sv();uApply();render();toastT('✓ تم');return 1}
 if(d.usetup){const o=uSetupFile(d.usetup),n='966-setup-'+uName(d.usetup).replace(/\s+/g,'-')+'.json';sav(n,JSON.stringify(o),'application/json');return 1}
 if(d.uexp){const o=uMyFile(),n='966-work-'+U().nm.replace(/\s+/g,'-')+'-'+TD()+'.966sup.json';sav(n,JSON.stringify(o),'application/json');return 1}
 if(d.uex){const p=curP();if(!p||!uEditP(p))return 1;const L=p.ex=p.ex||[],i=L.indexOf(d.uex);if(i>=0)L.splice(i,1);else L.push(d.uex);sv();render();return 1}
 if(d.ust){if(!uAll())return 1;uLoadStore(d.ust||U().id);render();return 1}
 return 0}
function usrChange(x){
 if(x.id=='ulpin'&&x.value.length>=4){}
 if(x.id=='usupin'){const L=[...x.files];x.value='';if(L.length)uImport(L);return 1}
 if(x.id=='usetin'){const f=x.files[0];x.value='';if(f)uSetupImport(f);return 1}
 if(x.id=='ustsel'){uLoadStore(x.value);render();return 1}
 if(x.dataset.uf&&V.ue){V.ue[x.dataset.uf]=x.value;return 1}
 if(x.dataset.uck&&V.ue){V.ue[x.dataset.uck]=x.checked;return 1}
 return 0}
document.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target&&e.target.id=='ulpin'){const b=document.querySelector('[data-ulgo]');if(b)b.click()}});
// whose custody / maintenance / warehouse / quotes are shown (managers can look at the others)
const uStoreBar=()=>uAll()&&UL().length>1?`<div class="ustb"><label>بيانات<select id="ustsel">${UL().map(u=>`<option value="${u.id}"${u.id==STO?' selected':''}>${esc(u.nm)}${u.id==U().id?' (أنا)':''}</option>`).join('')}</select></label>${uStoreRO()?'<small>👁 للعرض فقط</small>':''}</div>`:'';
// edits that a user without the right cannot do
const PHEDIT=['qc','tcx','rcdel','rcaok','cdz','whfrom','whf2','rreq','sxpull','add','del','ed','rep','fo','tk','tf','tkt','tkall','tkclr','whdone','cpy','rm','ws10','an','stp','swap','ratr','xs','xr','pick'];
const STEDIT=['rqsave','rqdel','rqmnt','rqst','rqphx','whcap','whr','wrsave','wha','whaok','csave','cdel','cman','cscan','cnew','cnewgo','calt','cimgx','cpic','msave','mdel','madd','mrep','mpic','mimgx','whst','whsave','whdel','whadd','whinv','invok','whgo','whpull','pk','docsave','docdel'];
function uGuardClick(d,b){const v=V.v;if(d.cpy||d.rm){const q=DB.ph.find(x=>x.id==(d.cpy||d.rm));if(q&&!uEditP(q)){toastT('👁 الصيدلية دي للعرض فقط');return 1}}if(['ph','qe','exec','sum','wht','xr','rev','rcv'].includes(v)){const p=curP();if(p&&!uEditP(p)&&Object.keys(d).some(k=>PHEDIT.includes(k))){toastT('👁 الصيدلية دي للعرض فقط');return 1}}
 if(['cust','ced','mnt','med','wh','whe','inv','docs'].includes(v)&&uStoreRO()&&!(v=='docs'&&U().docs=='all')&&Object.keys(d).some(k=>STEDIT.includes(k))){toastT('👁 بيانات مستخدم تاني — للعرض فقط');return 1}
 if(v=='wha'&&uStoreRO()&&Object.keys(d).some(k=>PHEDIT.includes(k))){toastT('👁 بيانات مستخدم تاني — للعرض فقط');return 1}
 if(d.newp&&U().edit=='none'){toastT('👁 صلاحيتك عرض وتصدير فقط');return 1}
 return 0}
function uGuardChange(x){const v=V.v;if(!x.closest||!x.closest('main'))return 0;if(['ph','qe','exec','wht','xr'].includes(v)||((v=='sum'||v=='rcv')&&x.dataset&&x.dataset.tv)||(v=='rev'&&x.id=='rvst')){const p=curP();if(p&&!uEditP(p)){toastT('👁 الصيدلية دي للعرض فقط');render();return 1}}
 if(['cust','ced','mnt','med','wh','whe','inv'].includes(v)&&uStoreRO()&&x.id!='ustsel'&&x.id!='cmosel'&&x.id!='mqsel'&&!(x.dataset&&x.dataset.whf)&&x.id!='whq'&&x.id!='whlow'){toastT('👁 بيانات مستخدم تاني — للعرض فقط');render();return 1}return 0}
const uRoBanner=p=>p&&!uEditP(p)?`<div class="ywarn">👁 للعرض فقط — صيدلية ${esc(uName(p.uid)||'مشرف تاني')}${(p.ex||[]).length?' · منفذ: '+esc(p.ex.map(uName).join('، ')):''}</div>`:'';
const uExHtml=p=>{const L=UL().filter(u=>u.edit!='none'&&u.id!=p.uid);return `<label>المشرف المسؤول<input value="${esc(uName(p.uid))}" disabled></label><label>منفذين إضافيين (لو مشرف غطّى الصيدلية)</label><div class="mwk">${L.map(u=>`<button class="${(p.ex||[]).includes(u.id)?'on':''}" style="--wc:#DDF1E4" data-uex="${u.id}">${esc(u.nm)}</button>`).join('')}</div>`};

const uAllSt=k=>[DB[k]].concat(Object.keys(DB.uw||{}).filter(id=>id!==STO).map(id=>(DB.uw[id]||{})[k]));
