// ================= 0.9.2 (Abdullah 2026-12-27 «نفذ بند 6»: step 2, company documents live on the device) =================
// Each document is a blob in IndexedDB ('doc:<id>'); names and dates are in 'doc:_idx' (a JSON blob) and mirrored in cfg.cdocs.
// The files built into the app are copied to the device once, so the next version can ship without them.
// The full backup carries the documents and their index; one small file (kind 966docs) moves them to another device.
const DFN92={vat:'VAT-Certificate.pdf',na:'National-Address.pdf'};
let DX92=null,DHAS92={},DP92=null;
const dTy92=t=>/^(application\/pdf|image\/(jpeg|png|webp|gif|heic|heif))$/i.test(t||'');
const dCln92=o=>({n:String(o.n||'مستند').slice(0,80),fn:String(o.fn||'').slice(0,120),exp:/^\d{4}-\d\d-\d\d$/.test(o.exp||'')?o.exp:'',at:String(o.at||'')});
const dId92=id=>/^[a-z0-9]{1,30}$/i.test(id||'');
async function dIdxRd92(b){try{const o=JSON.parse(await b.text());return o&&o.d?o:null}catch(e){return null}}
const dIdxSv92=()=>idbSet('doc:_idx',new Blob([JSON.stringify(DX92)],{type:'application/json'}));
// saved only when what was written reads back with the same size
async function dPutBlob92(id,b){if(!await idbSet('doc:'+id,b))return false;const r=await idbGet('doc:'+id);return !!r&&r.size==b.size}
function dSync92(){return DP92=(DP92||Promise.resolve()).then(dSyncRun92).catch(e=>console.warn('docs92',e))}
async function dSyncRun92(){if(!IDB.ok||!DB||!DB.cfg)return;const M=cdM(),b0=await idbGet('doc:_idx');DX92=(b0&&await dIdxRd92(b0))||{d:{},x:{}};DX92.x=DX92.x||{};let ch=!b0;
 for(const id of Object.keys(CDOCS)){if(DX92.d[id]||DX92.x[id]||(M[id]&&M[id].own)||!CDOCS[id].d)continue;const b=new Blob([Uint8Array.from(atob(CDOCS[id].d),c=>c.charCodeAt(0))],{type:'application/pdf'});
  if(await dPutBlob92(id,b)){DX92.d[id]=dCln92({n:CDOCS[id].n,fn:DFN92[id]||CDOCS[id].f,exp:M[id]&&M[id].exp!==undefined?M[id].exp:CDOCS[id].exp,at:nowIso()});ch=true}}
 DHAS92={};for(const id of new Set(Object.keys(DX92.d).concat(Object.keys(M)))){const b=await idbGet('doc:'+id);DHAS92[id]=b?b.size||0:0;if(b&&!DX92.d[id]&&M[id]&&!DX92.x[id]){DX92.d[id]=dCln92(Object.assign({n:(CDOCS[id]||{}).n,exp:(CDOCS[id]||{}).exp},M[id]));ch=true}}
 let mc=false;Object.keys(DX92.d).forEach(id=>{if(!DHAS92[id])return;const o=Object.assign({own:1},DX92.d[id]);if(JSON.stringify(M[id])!=JSON.stringify(o)){M[id]=o;mc=true}});
 if(ch)await dIdxSv92();if(mc)svq();if(V&&V.v=='cdoc')render()}
cdList=function(){const M=cdM(),D=(DX92&&DX92.d)||{};return [...new Set(Object.keys(D).concat(Object.keys(M)))].map(id=>Object.assign({id},M[id]||{},D[id]||{},{has:DHAS92[id]||0}))};
cdBlob=function(x){return idbGet('doc:'+x.id)};
const dName92=(x,b)=>{const e=/pdf/i.test(b.type)?'.pdf':/png/i.test(b.type)?'.png':/webp/i.test(b.type)?'.webp':'.jpg',f=String(x.fn||'').replace(/\.\w+$/,'');return (/^[\x20-\x7e]+$/.test(f)?f.replace(/[\\/:*?"<>|]/g,'').trim():'')?f.replace(/[\\/:*?"<>|]/g,'').trim()+e:(DFN92[x.id]||'Company-Document-'+x.id).replace(/\.\w+$/,'')+e};
const dSz92=n=>n>1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB',dD92=d=>d?String(d).slice(0,10).split('-').reverse().join('-'):'';
cdocHtml=function(){if(!DX92)return '<p class="em">جاري فتح المستندات…</p>';const L=cdList(),ok=L.filter(x=>x.has).length;
 return `<div class="wcard"><h2>${ic('sheet')}مستندات الشركة</h2><p class="sub">${L.length?(ok==L.length?'✅ '+ok+' مستند محفوظ على الجهاز ده، وبيفتح من غير نت.':'⚠ '+(L.length-ok)+' مستند مش على الجهاز ده.'):'مفيش مستندات على الجهاز ده.'} موجودين كمان في النسخة الكاملة.</p></div>`+
 L.map(x=>`<div class="wcard cdoc${cdExp(x)?' exp':''}"><div class="cdh"><b>${esc(x.n||'مستند')}</b><small class="rshc">${x.has?'✓ على الجهاز · '+dSz92(x.has):'⚠ مش على الجهاز ده'}</small></div>
 ${cdExp(x)?`<div class="alr cal"><small>⚠ <b>منتهي من ${dD92(x.exp)}</b>. طلّع نسخة جديدة وبدّلها.</small></div>`:x.exp?`<small class="sub">ينتهي ${dD92(x.exp)}</small>`:''}
 <div class="tt">${x.has?`<button class="pr" data-cdo="${x.id}">${ic('eye')}فتح</button><button data-cdsh="${x.id}">${ic('share')}مشاركة</button><button data-cds="${x.id}">${ic('download')}حفظ</button>`:''}<button data-cdr="${x.id}">${ic('upload')}${x.has?'تبديل':'إضافة الملف'}</button><button data-cdd="${x.id}" style="color:var(--rd)">${ic('trash')}حذف</button></div>
 <label class="cdel">تاريخ الانتهاء (اختياري)<input type="date" data-cde="${x.id}" value="${esc(x.exp||'')}"></label></div>`).join('')+
 `<button class="addb" data-cdr="new">${ic('add')}إضافة مستند (زي السجل التجاري)</button><div class="wcard"><b>نقل المستندات لجهاز تاني</b><small class="hint">«ملف المستندات» فيه كل المستندات اللي هنا. افتحه على الجهاز التاني من «استيراد ملف».</small><div class="tt">${ok?`<button data-cdx92="1">${ic('download')}ملف المستندات</button>`:''}<button data-mgo="imp34">${ic('upload')}استيراد ملف</button></div></div><input type="file" id="cdin" accept="application/pdf,image/*" hidden>`};
async function dGet92(id){const x=cdList().find(y=>y.id==id),b=x&&await cdBlob(x);if(!b){alert('الملف مش موجود على الجهاز ده');return null}return {x,b,fn:dName92(x,b)}}
cdOut=async function(id,share){const o=await dGet92(id);if(!o)return;const{b,fn}=o;if(CAPN())return nativeSave(fn,b,b.type||'application/pdf',share);if(share&&await shareFile(b,fn,b.type||'application/pdf'))return;return out(fn,b,b.type||'application/pdf')};
async function dView92(id){const o=await dGet92(id);if(!o)return;const{b,fn}=o;if(!/pdf/i.test(b.type)){zoom34([b],b,fn);return}
 if(CAPN()){const t=toast('⏳ بيفتح المستند…');let R=null;try{R=await pdfPages34(b)}catch(e){console.warn('doc view',e)}t.remove();if(R){zoom34(R.L,b,fn);return}nativeSave(fn,b,'application/pdf',true);return}pdfFrame34(b,fn)}
cdPut=async function(id,f){if(!dTy92(f.type))return alert('اختار ملف PDF أو صورة');let nm='';if(id=='new'){nm=(prompt('اسم المستند (مثلًا السجل التجاري):')||'').trim();if(!nm)return;id='u'+Date.now()}await dSync92();
 const old=cdList().find(x=>x.id==id)||{};if(!await dPutBlob92(id,f)){alert('تعذّر حفظ الملف على الجهاز ده');return}
 delete DX92.x[id];DX92.d[id]=dCln92({n:nm||old.n,fn:f.name,exp:old.has?'':old.exp,at:nowIso()});await dIdxSv92();cdM()[id]=Object.assign({own:1},DX92.d[id]);sv();await dSync92();render();toastT('✓ اتحفظ المستند')};
async function dDel92(id){const x=cdList().find(y=>y.id==id);if(!x||!confirm('تمسح «'+x.n+'» من الجهاز ده؟\nلو عايزه بعدين، خد «ملف المستندات» الأول.'))return;await idbDel('doc:'+id);delete DX92.d[id];DX92.x[id]=nowIso();await dIdxSv92();delete cdM()[id];sv();await dSync92();render()}
const _cdClick92=cdClick;cdClick=function(d){if(d.cdo){dView92(d.cdo);return 1}if(d.cdsh){cdOut(d.cdsh,true);return 1}if(d.cdd){dDel92(d.cdd);return 1}if(d.cdx92){dExp92();return 1}if(d.cdi92){dImp92();return 1}return _cdClick92.apply(this,arguments)};
const _cdChange92=cdChange;cdChange=function(x){if(x.dataset&&x.dataset.cde&&DX92){const id=x.dataset.cde,v=/^\d{4}-\d\d-\d\d$/.test(x.value)?x.value:'';if(DX92.d[id]){DX92.d[id].exp=v;dIdxSv92()}const M=cdM();(M[id]=M[id]||{}).exp=v;sv();render();return 1}return _cdChange92.apply(this,arguments)};
// ---------- one file for another device ----------
const dUrl92=b=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(b)});
async function dExp92(){const L=[];for(const x of cdList()){const b=x.has&&await cdBlob(x);if(b)L.push(Object.assign({id:x.id},dCln92(x),{data:await dUrl92(b)}))}if(!L.length)return alert('مفيش مستندات على الجهاز ده');
 const s=JSON.stringify({kind:'966docs',at:nowIso(),docs:L}),fn='966-in-company-docs-'+TD()+'.json';if(CAPN())return nativeSave(fn,new Blob([s],{type:'application/json'}),'application/json',true);return out(fn,s,'application/json')}
let DI92=null;
async function dOpen92(q,fn){await dSync92();const L=[];for(const z of (Array.isArray(q.docs)?q.docs:[])){const m=/^data:([\w\/.+-]+);base64,([A-Za-z0-9+\/=]+)$/.exec(String((z&&z.data)||''));if(!m||!dTy92(m[1])||!dId92(z.id))continue;let b;try{b=new Blob([Uint8Array.from(atob(m[2]),c=>c.charCodeAt(0))],{type:m[1]})}catch(e){continue}
  const c=cdList().find(x=>x.id==z.id&&x.has);let s='new';if(c){const cb=await cdBlob(c);s=cb&&cb.size==b.size&&await dUrl92(cb)==await dUrl92(b)?'same':'rep'}L.push({id:z.id,o:dCln92(z),b,s,c})}
 if(!L.length)return alert('الملف مفيهوش مستندات سليمة');DI92=L;const n=L.filter(x=>x.s!='same').length;
 sh83(`<b>📄 مستندات الشركة</b><small>${n?'هيتحفظوا على الجهاز ده. المخزن والصيدليات مش بيتغيروا.':'كلهم موجودين على الجهاز ده بنفس الملف.'}</small>${L.map(x=>`<label class="d92r"><input type="checkbox" data-ck92="${x.id}"${x.s=='same'?' disabled':x.s=='new'?' checked':''}><span><b>${esc(x.o.n)}</b><small>${dSz92(x.b.size)} · ${x.s=='new'?'جديد':x.s=='same'?'✓ موجود زي ما هو':'⚠ هياخد مكان نسختك بتاعة '+dD92(x.c.at)}</small></span></label>`).join('')}<div class="cshr">${n?'<button class="pr" data-cdi92="1">✓ احفظ المحدد</button>':''}<button data-csx83="1">${n?'إلغاء':'قفل'}</button></div>`)}
async function dImp92(){const L=DI92||[],on=new Set([...document.querySelectorAll('[data-ck92]:checked')].map(x=>x.dataset.ck92)),P=L.filter(x=>x.s!='same'&&on.has(x.id));if(!P.length)return alert('علّم مستند واحد على الأقل');DI92=null;cShClose();let n=0;
 for(const x of P){if(await dPutBlob92(x.id,x.b)){delete DX92.x[x.id];DX92.d[x.id]=Object.assign(x.o,{at:x.o.at||nowIso()});n++}}await dIdxSv92();await dSync92();if(n){sv();render()}if(n<P.length)alert('⚠ '+(P.length-n)+' مستند ما اتحفظش على الجهاز ده');else toastT('✓ اتحفظ '+n+' مستند')}
// ---------- full backup and restore ----------
const _fullBackup92=fullBackupWithFiles;fullBackupWithFiles=async function(){await dSync92();const o=await _fullBackup92.apply(this,arguments);try{const b=await idbGet('doc:_idx');if(b&&o._files)o._files['doc:_idx']=await dUrl92(b)}catch(e){console.warn('docs92',e)}return o};
// a restored document never replaces a newer one on the device
const _restoreExtras92=restoreExtras;restoreExtras=async function(ex){try{const f=ex&&ex.files;if(f&&f['doc:_idx']){await dSync92();const I=await dIdxRd92(await (await fetch(f['doc:_idx'])).blob()),g=Object.assign({},f);delete g['doc:_idx'];
   for(const id of Object.keys((I&&I.d)||{})){const k='doc:'+id,c=DX92.d[id];if(!g[k]||!dId92(id))continue;if(c&&DHAS92[id]&&String(c.at)>=String(I.d[id].at)){delete g[k];continue}const b=await (await fetch(g[k])).blob();delete g[k];if(dTy92(b.type)&&await dPutBlob92(id,b)){delete DX92.x[id];DX92.d[id]=dCln92(I.d[id])}}
   await dIdxSv92();ex=Object.assign({},ex,{files:g})}}catch(e){console.warn('docs92',e)}const r=await _restoreExtras92.call(this,ex);await dSync92();return r};
(function st(n){if(IDB.ok&&typeof DB!='undefined'&&DB&&DB.cfg){dSync92();return}if(n<120)setTimeout(()=>st(n+1),500)})(0);
