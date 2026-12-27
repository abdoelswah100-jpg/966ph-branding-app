// ================= 0.9.4 (Abdullah 2026-12-27 «كمّل»): safe sync between the phone and the laptop, safe restore, right shortage numbers =================
// (0) an automatic change on opening is not an edit: st87Auto (n8.7) and rnFix30 (n3.0) no longer touch modAt
// (1) before a merge every pharmacy is compared with what the other device last saw. Edited on both devices, or a file that would bring
//     lower numbers with no known history: nothing is replaced, the two versions wait for a decision. Everything that did change is listed.
// (14) a restore that would bring older data back says exactly what goes back, before it runs
// (10) receive-file preview: install-only rows and nails are not shortages (n1.9)   (11) late roll deduction is shown
// device-only store (IndexedDB 'syn94'): base = the other device's version each pharmacy was last agreed on, pend = waiting, log = last merges
let SY94={base:{},pend:[],log:[],seen:1},SY94OK=0;
const did94=(()=>{let v='';try{v=localStorage.getItem('did94')||'';if(!v){v=Math.random().toString(36).slice(2)+Date.now().toString(36);localStorage.setItem('did94',v)}}catch(e){v='x'+Date.now()}return v})();
const sySave94=()=>idbSet('syn94',JSON.parse(JSON.stringify(SY94)));
const syLoad94=(async()=>{for(let i=0;i<60&&!IDB.ok;i++)await new Promise(r=>setTimeout(r,100));try{const o=await idbGet('syn94');if(o&&o.base)SY94=Object.assign({base:{},pend:[],log:[],seen:1},o)}catch(e){console.warn('syn94',e)}SY94OK=1;try{if(SY94.pend.length&&V&&V.v=='home')render()}catch(e){}})();
const oth94=()=>GWEB()||!CAPN()?'الموبايل':'اللاب توب',me94=()=>CAPN()?'الموبايل':'اللاب توب';
const all94=()=>DB.ph.concat(typeof HID!='undefined'&&HIDDB===DB?HID:[]),find94=z=>all94().find(x=>x.id==z.id)||all94().find(x=>String(x.no)==String(z.no)&&x.mo==z.mo);
const core94=p=>{const o=Object.assign({},p);delete o.modAt;delete o.st87;delete o.id;return o},same94=(a,b)=>syncEq(core94(a),core94(b));
function num94(p){let r=0,x=0;Object.values(p.rows||{}).forEach(L=>{if(Array.isArray(L))L.forEach(y=>{if(y&&typeof y=='object'){r+=+y.r||0;x+=+y.x||0}})});return {r:wq(r),x:wq(x),st:p.st||'',n:cntRows(p)}}
const low94=(a,b)=>b.r<a.r||b.x<a.x||(a.st=='مكتملة'&&b.st!='مكتملة');
const norm94=z=>{const c=JSON.parse(JSON.stringify(z));mig(c);c.modAt=c.modAt||BASE;return c};
const dif94=z=>{try{const d=im83Diff({ph:[z]})[0];return d?d.L:[]}catch(e){return []}};
// 'pass' = the usual merge decides · 'hold' = both versions wait
function judge94(l,z,sb){if((l.modAt||BASE)==z.modAt||same94(l,z))return 'pass';const b=SY94.base[l.id],s=sb&&sb[z.id],lm=l.modAt||BASE;
 if(b!=null&&b==z.modAt)return 'pass';if(b==lm||(s!=null&&s==lm))return 'pass';if(b!=null||s!=null)return 'hold';
 const a=num94(l),c=num94(z);return z.modAt>lm?(low94(a,c)?'hold':'pass'):(low94(c,a)?'hold':'pass')}
const _gdDay94=gdDay;gdDay=function(){return Object.assign({},_gdDay94.apply(this,arguments),{did94,sb94:SY94.base})};
const _gdMerge94=gdMerge;gdMerge=function(q,why){if(!q||!Array.isArray(q.ph))throw new Error('ملف مش نسخة 966Ph');
 const own=q.did94&&q.did94==did94,sb=q.sb94||null,ch=[],hold=[],td=Object.assign({},DB.del);
 const pre=q.ph.map(z0=>{const z=norm94(z0),l=find94(z);return {z0,z,l}});
 q.ph=pre.filter(({z,l})=>{if(td[z.id]&&td[z.id]>=z.modAt)return true;if(!l){ch.push({no:z.no,mo:z.mo,id:z.id,k:'add',b:num94(z),L:[]});return true}
  if(own)return true;if(judge94(l,z,sb)=='hold'){hold.push({z,lid:l.id});return false}
  if(z.modAt>(l.modAt||BASE)&&!same94(l,z)){const a=num94(l),b=num94(z),lo=low94(a,b);ch.push({no:z.no,mo:z.mo,id:l.id,k:'upd',a,b,lo,L:dif94(z).slice(0,60),old:lo?JSON.parse(JSON.stringify(l)):null})}return true}).map(x=>x.z0);
 const dl=Object.keys(q.del||{}).map(id=>all94().find(x=>x.id==id)).filter(l=>l&&(l.modAt||BASE)<=q.del[l.id]);
 const res=_gdMerge94.apply(this,arguments);
 dl.forEach(l=>{if(!all94().some(x=>x.id==l.id))ch.push({no:l.no,mo:l.mo,id:l.id,k:'del',a:num94(l),L:[]})});
 if(!own){pre.forEach(({z})=>{const l=find94(z);if(l&&!hold.some(h=>h.lid==l.id)&&(l.modAt==z.modAt||same94(l,z)))SY94.base[l.id]=z.modAt});
  hold.forEach(h=>{const o={lid:h.lid,z:h.z,at:nowIso(),dev:q.device||oth94()},i=SY94.pend.findIndex(x=>x.lid==h.lid);if(i<0)SY94.pend.push(o);else SY94.pend[i]=o});
  // waiting items that agree now (decided on the other device) go away
  SY94.pend=SY94.pend.filter(x=>{const l=all94().find(y=>y.id==x.lid);return l&&(hold.some(h=>h.lid==x.lid)||!pre.some(y=>y.l&&y.l.id==x.lid))&&!same94(l,x.z)});
  try{const d=((q.cfg||{}).in85||{}).done||[],s=inS85();s.od=[...new Set(d.concat(s.od||[]))].slice(0,400)}catch(e){}
  if(ch.length||hold.length||res.sec.length){SY94.log.unshift({at:nowIso(),dev:q.device||oth94(),fat:q.at||'',ch,hold:hold.map(h=>h.z.no),sec:res.sec.slice()});SY94.log=SY94.log.slice(0,10);SY94.log.slice(3).forEach(g=>g.ch.forEach(c=>{delete c.old}));SY94.seen=0}
  sySave94()}
 res.hold94=hold.length;delete DB.sb94;delete DB.did94;return res};
const _gdApply94=gdApply;gdApply=async function(q,mode,why){await syLoad94;const rep=mode=='replace'||!DB.ph.length,sb=q.sb94,did=q.did94;if(rep){delete q.sb94;delete q.did94}const r=await _gdApply94.apply(this,arguments);
 if(rep&&did!=did94){SY94.base={};DB.ph.forEach(p=>SY94.base[p.id]=p.modAt||BASE);SY94.pend=[];delete SY94.wf;delete SY94.wbad;sySave94()}
 const n=!rep&&SY94.log[0]&&Date.now()-new Date(SY94.log[0].at)<4000?SY94.log[0].hold.length:0;return r+(n?' · ⚠ '+n+' مستنية قرارك':'')};
// the decision: the chosen version becomes the newest one, and the other device takes it at its next sync
function pick94(lid,w){const i=SY94.pend.findIndex(x=>String(x.lid)==String(lid)),o=SY94.pend[i];if(!o)return;let j=DB.ph.findIndex(p=>p.id==o.lid),A=DB.ph;if(j<0&&typeof HID!='undefined'){A=HID;j=HID.findIndex(p=>p.id==o.lid)}if(j<0){SY94.pend.splice(i,1);sySave94();return render()}
 const l=A[j];if(!uEditP(l))return toastT('👁 الصيدلية دي للعرض فقط');const a=num94(l),b=num94(o.z);if(w=='z'&&low94(a,b)&&!confirm('⚠ نسخة '+oth94()+' أرقامها أقل:\nالمستلم '+a.r+' ← '+b.r+'\nالمتنفذ '+a.x+' ← '+b.x+'\nالحالة '+a.st+' ← '+b.st+'\n\nتاخدها؟'))return;
 snap('قبل اختيار نسخة صيدلية '+l.no);if(w=='z'){const z=JSON.parse(JSON.stringify(o.z));z.id=l.id;z.modAt=nowIso();A[j]=z}else l.modAt=nowIso();
 SY94.base[o.lid]=o.z.modAt;SY94.pend.splice(i,1);sySave94();sv();snd('ok');render();toastT('✓ صيدلية '+l.no+': نسخة '+(w=='z'?oth94():me94()))}
function back94(gi,ci){const c=((SY94.log[gi]||{}).ch||[])[ci],i=c&&c.old?DB.ph.findIndex(p=>p.id==c.id):-1;if(i<0)return;if(!uEditP(DB.ph[i]))return toastT('👁 الصيدلية دي للعرض فقط');if(!confirm('ترجّع نسخة صيدلية '+c.no+' اللي كانت على الجهاز ده قبل المزامنة؟\nالمستلم '+c.a.r+' · المتنفذ '+c.a.x+'\nأي تعديل عليها بعد المزامنة هيروح.'))return;
 snap('قبل ترجيع نسخة صيدلية '+c.no);const z=JSON.parse(JSON.stringify(c.old));z.modAt=nowIso();DB.ph[i]=z;delete c.old;c.bk=1;sySave94();sv();render();toastT('✓ رجعت نسخة '+me94())}
const cmp94=(a,b,ta,tb)=>{const c=(x,y)=>y<x?' class="c-exp"':'';return `<div class="sc"><table class="ctab cp94"><tr><th></th><th>${ta}</th><th>${tb}</th></tr><tr><td>المستلم</td><td${c(b.r,a.r)}>${a.r}</td><td${c(a.r,b.r)}>${b.r}</td></tr><tr><td>المتنفذ</td><td${c(b.x,a.x)}>${a.x}</td><td${c(a.x,b.x)}>${b.x}</td></tr><tr><td>البنود</td><td>${a.n}</td><td>${b.n}</td></tr><tr><td>الحالة</td><td>${esc(a.st)}</td><td>${esc(b.st)}</td></tr></table></div>`};
const lst94=(L,id)=>L.length?`<details class="df94" data-id="${id}"${V.op[id]?' open':''}><summary>${L.length} تغيير</summary>${L.slice(0,60).map(t=>`<small>${esc(t)}</small>`).join('')}</details>`:'';
function syn94Html(){const P=SY94.pend,G=SY94.log;if(!SY94.seen){SY94.seen=1;sySave94()}
 return (P.length?`<div class="alr s94h"><b>⚠ ${P.length} صيدلية مستنية قرارك</b><small>اتعدلت على الجهازين، أو نسخة ${oth94()} مختلفة ومش معروف مين الأصح. مفيش حاجة اتغيرت هنا لحد ما تختار.</small></div>`+P.map(o=>{const l=all94().find(p=>p.id==o.lid);if(!l)return '';const a=num94(l),b=num94(o.z);return `<div class="wcard"><h3>🏥 ${esc(l.no)} <small>${esc([l.name,l.mo].filter(Boolean).join(' · '))}</small></h3>${cmp94(a,b,'هنا ('+me94()+')',oth94())}<small class="hint">هنا: ${fd(l.modAt||BASE)} · ${oth94()}: ${fd(o.z.modAt)}</small>${lst94(dif94(o.z),'p94_'+l.id)}<div class="tt"><button class="pr" data-pk94="${l.id}:l">✓ سيب نسخة ${me94()}</button><button data-pk94="${l.id}:z">خد نسخة ${oth94()}</button></div></div>`}).join(''):'')+
 (G.length?G.map((g,gi)=>`<details class="wcard" data-id="g94_${g.at}"${V.op['g94_'+g.at]||(gi==0&&V.op['g94_'+g.at]!==false)?' open':''}><summary><b>☁️ من ${esc(g.dev)} · ${fd(g.at)}</b><i>${g.ch.length}</i></summary>${g.ch.map((c,ci)=>`<div class="c94"><b>${c.k=='add'?'➕':c.k=='del'?'🗑':c.lo?'⚠':'✏️'} ${esc(c.no)} <small>${esc(c.mo||'')}</small></b>${c.k=='add'?'<small>صيدلية جديدة</small>':c.k=='del'?'<small>اتحذفت (موجودة في نقطة الاستعادة)</small>':`<small>المستلم ${c.a.r} ← ${c.b.r} · المتنفذ ${c.a.x} ← ${c.b.x}${c.a.st!=c.b.st?' · '+esc(c.a.st)+' ← '+esc(c.b.st):''}</small>${c.lo?'<small class="c-exp">⚠ الأرقام أو الحالة رجعت لورا</small>':''}${lst94(c.L,'d94_'+gi+'_'+ci)}${c.old?`<div class="tt"><button data-bk94="${gi}:${ci}">↩ رجّع نسخة ${me94()}</button></div>`:c.bk?'<small>↩ رجعت نسختك</small>':''}`}</div>`).join('')||'<small class="mu">مفيش صيدليات اتغيرت.</small>'}${g.hold.length?`<small>⚠ استنت قرارك: ${g.hold.map(esc).join('، ')}</small>`:''}${g.sec.length?`<small>أقسام اتحدثت: ${g.sec.map(k=>SECN[k]||k).join('، ')}</small>`:''}</details>`).join(''):P.length?'':'<p class="em">لسه مفيش تغييرات من الجهاز التاني.</p>')}
Object.assign(TABOF,{syn94:'home'});
const _render0_94=render0;render0=function(){if(V.v!='syn94')return _render0_94.apply(this,arguments);cfg();V.op=V.op||{};let h;try{h=syn94Html()}catch(e){console.error(e);h='<p class="em">حصل خطأ في الشاشة دي. ابعت لـ Claude.</p>'}$('#app').innerHTML=hdr(backBtn(),'من الجهاز التاني')+`<main class="p91">${h}</main>`};
const _homeHtml94=homeHtml;homeHtml=function(){let b='';const n=SY94.pend.length,g=SY94.log[0];if(n)b=`<button class="alr s94b" data-mgo="syn94"><b>⚠ ${n} صيدلية متعدلة على الجهازين</b><small>اختار النسخة الصح: ${SY94.pend.map(o=>esc(o.z.no)).join('، ')} ›</small></button>`;else if(!SY94.seen&&g&&g.ch.length)b=`<button class="wcard pb91" data-mgo="syn94"><b>☁️ ${g.ch.length} صيدلية اتغيرت من ${esc(g.dev)}</b><small>${g.ch.slice(0,8).map(c=>(c.lo?'⚠ ':'')+esc(c.no)).join('، ')} · اضغط للتفاصيل ›</small></button>`;return b+_homeHtml94.apply(this,arguments)};
const _gdPullHtml94=gdPullHtml;gdPullHtml=function(){const h=_gdPullHtml94.apply(this,arguments);return h&&(SY94.log.length||SY94.pend.length)?h+`<div class="tt"><button data-mgo="syn94">📋 اللي اتغير من ${oth94()}${SY94.pend.length?' (⚠ '+SY94.pend.length+')':''}</button></div>`:h};

// ---------- «ملفات من Claude»: opened on one device = not new on the other ----------
// company documents live on each device, so that file stays visible; an ignored file is ignored on this device only
const inHid94=f=>{const s=inS85();return (s.ig||[]).includes(f.id)||((s.od||[]).includes(f.id)&&!/company-docs/i.test(f.name))};
const _in85Html94=in85Html;in85Html=function(){const A=IN85;if(!A||!A.length)return _in85Html94.apply(this,arguments);const s=inS85(),hid=A.filter(f=>inHid94(f)),od=hid.filter(f=>!(s.ig||[]).includes(f.id));IN85=V.in94?A.filter(f=>!(s.ig||[]).includes(f.id)):A.filter(f=>!inHid94(f));const n=IN85.length;let h='';try{h=_in85Html94.apply(this,arguments)}finally{IN85=A}
 if(n>1)h=h.replace(/<\/div>$/,'<div class="tt"><button data-igall="1">✕ تجاهل الكل</button></div></div>');
 return n&&od.length&&!V.in94?h.replace(/<\/div>$/,`<button class="lnk" data-in94="1">${od.length} ملف اتفتح على ${oth94()} قبل كده · اعرضهم</button></div>`):h};
const ig94=ids=>{const s=inS85();s.ig=[...new Set(ids.concat(s.ig||[]))].slice(0,400);sv();in85Draw()};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.in85x){e.stopImmediatePropagation();if(confirm('تتجاهل الملف ده على الجهاز ده؟ مش هيظهر تاني.'))ig94([d.in85x]);return}
 if(d.in85o&&V.in94&&(inS85().od||[]).includes(d.in85o)&&!confirm('⚠ الملف ده اتفتح على '+oth94()+' قبل كده، وفتحه تاني ممكن يكرر الكميات.\nتفتحه؟')){e.stopImmediatePropagation();return}
 if(d.igall){const L=(IN85||[]).filter(f=>V.in94||!inHid94(f)).map(f=>f.id);if(confirm('تتجاهل الـ '+L.length+' ملف على الجهاز ده؟\nالملفات بتفضل في Drive.'))ig94(L);return}
 if(d.in94){V.in94=1;in85Draw();return}
 if(d.pk94){const k=d.pk94.lastIndexOf(':');pick94(d.pk94.slice(0,k),d.pk94.slice(k+1));return}if(d.bk94){const x=d.bk94.split(':');back94(+x[0],+x[1]);return}
 if(d.old94){const f=OLD94;OLD94=null;cShClose();if(f)f();return}},true);

// ---------- (14) restoring something older than what is here ----------
let OLD94=null;
function older94(q){const o={ph:[],miss:[],sec:[]},QP=q.ph||[],qf=l=>QP.find(z=>z.id==l.id)||QP.find(z=>String(z.no)==String(l.no)&&z.mo==l.mo);
 all94().forEach(l=>{const z=qf(l);if(!z){o.miss.push(l);return}if((l.modAt||BASE)>(z.modAt||BASE)){const c=norm94(z);if(!same94(l,c))o.ph.push({l,a:num94(l),b:num94(c),at:z.modAt||''})}});
 const uid=STO||U().id,qa=(q.cfg||{}).sat||{},la=DB.cfg.sat||{},qu=q.uw||{};UST.forEach(k=>{const v=qu[uid]&&qu[uid][k]!==undefined?qu[uid][k]:q[k];if((la[k]||'')>(qa[k]||'')&&!gdEmpty(DB[k])&&!syncEq(DB[k],v===undefined?null:v))o.sec.push({k,l:la[k],z:qa[k]||''})});return o}
function ask94(q,ti,go){let o;try{o=older94(q)}catch(e){console.warn('old94',e);o={ph:[],miss:[],sec:[]}}
 if(!o.ph.length&&!o.miss.length&&!o.sec.length)return false;OLD94=go;const W=o.ph.filter(x=>x.a.r!=x.b.r||x.a.x!=x.b.x||x.a.st!=x.b.st).sort((x,y)=>low94(y.a,y.b)-low94(x.a,x.b)),N=o.ph.length-W.length;
 sh83(`<b>⚠ ${esc(ti)}</b><div class="alr"><b>النسخة دي${q.at?' (بتاريخ '+fd(q.at)+')':''} أقدم من بياناتك.</b><small>لو كملت، اللي تحت ده هيرجع لورا.</small></div>${o.miss.length?`<p class="c-exp"><b>هتختفي ${o.miss.length} صيدلية مش موجودة في النسخة:</b> ${o.miss.slice(0,40).map(p=>esc(p.no+' ('+(p.mo||'')+')')).join('، ')}</p>`:''}${o.sec.length?`<p class="c-exp"><b>أقسام هترجع لورا:</b> ${o.sec.map(x=>esc(SECN[x.k]||x.k)+' (آخر تعديل هنا '+fd(x.l)+')').join('، ')}</p>`:''}${W.length?`<div class="sc"><table class="ctab"><tr><th>صيدلية</th><th>المستلم</th><th>المتنفذ</th><th>الحالة</th></tr>${W.slice(0,60).map(x=>`<tr><td><b>${esc(x.l.no)}</b><small>${esc(x.l.mo||'')}</small></td><td${x.b.r<x.a.r?' class="c-exp"':''}>${x.a.r} ← ${x.b.r}</td><td${x.b.x<x.a.x?' class="c-exp"':''}>${x.a.x} ← ${x.b.x}</td><td>${x.a.st==x.b.st?esc(x.a.st):`<span class="c-exp">${esc(x.a.st)} ← ${esc(x.b.st)}</span>`}</td></tr>`).join('')}</table></div>`:''}${N?`<small>و${N} صيدلية فيها تعديلات أحدث من غير فرق في الأرقام.</small><br>`:''}<small>قبل الاستعادة بتتاخد نقطة استعادة تقدر ترجع لها من «النسخ والاستيراد».</small><div class="cshr"><button class="pr" data-csx83="1">إلغاء (سيب بياناتي)</button><button class="dn94" data-old94="1">كمّل ورجّع القديم</button></div>`);return true}
function rst94(q){const go=()=>{delete q.ver;delete q.at;delete q.device;delete q.sb94;delete q.did94;snap('قبل استعادة نسخة احتياطية');const EXR={imgs:q._imgs,files:q._files,photos:q._photos};delete q._imgs;delete q._files;delete q._photos;DB=q;norm();restoreExtras(EXR);V={v:'home',op:{},dr:{},q:{t:'',st:'',mo:''}};sv();render();alert('تمت الاستعادة')};
 if(ask94(q,'استعادة نسخة احتياطية',go))return;if(confirm('سيتم استبدال كل البيانات الحالية ('+DB.ph.length+' صيدلية) بالنسخة ('+q.ph.length+' صيدلية'+(q.ver?' · من إصدار '+q.ver:'')+(q.at?' · بتاريخ '+fd(q.at):'')+'). متابعة؟'))go()}
const _gdRestore94=gdRestore;gdRestore=async function(id,mode){if(mode!='replace')return _gdRestore94.apply(this,arguments);const f=(V.gdl||[]).find(x=>(x.id||x.name)==id);if(!f)return;const t=toast('☁️ جاري التحميل…');let q;try{q=f.id?await gdGet(f.id):JSON.parse(await (await f.h.getFile()).text());if(!q||!Array.isArray(q.ph))throw new Error('ملف مش نسخة 966Ph')}catch(e){t.remove();return alert('⚠ ما نجحش: '+(e.message||e))}t.remove();
 const go=async()=>{try{const m=await gdApply(q,'replace','قبل استبدال '+f.name);render();alert('✓ '+m)}catch(e){alert('⚠ ما نجحش: '+(e.message||e))}};if(!ask94(q,'استبدال البيانات بـ '+f.name,go)&&confirm('استبدال كل البيانات اللي هنا بـ '+f.name+'؟ هتتاخد نقطة استعادة قبلها.'))go()};
function snr94(i){const x=snaps()[i];if(!x)return;let q;try{q=JSON.parse(x.db)}catch(e){return alert('نقطة الاستعادة دي مش سليمة')}
 const go=()=>{snap('قبل الاسترجاع');DB=q;norm();sv();V={v:V.v=='bk'?'bk':'sync',op:{},dr:{},q:V.q};render();toastT('✓ تم الاسترجاع')};
 if(!ask94(Object.assign({at:x.at},q),'استرجاع نقطة الاستعادة: '+x.why,go)&&confirm('استرجاع النسخة المحفوظة بتاريخ '+fd(x.at)+' ('+x.why+')؟ ستستبدل البيانات الحالية.'))go()}

// ---------- (11) rolls: metres taken late, for work already done when the stock was not enough ----------
// kept on the device in cfg.rl94: ow = metres still owed («pharmacy id|roll»), L = what was taken late
const R94=()=>{const c=DB.cfg.rl94=DB.cfg.rl94||{ow:{},L:[]};c.ow=c.ow||{};c.L=c.L||[];return c};let RA94=0,RM94=[];
function owe94(p){const X=rlMeters(p,'x'),o={};if(p.m26r)Object.keys(X).forEach(s=>{const d=wq(X[s].m-(+((p.rlx||{})[s])||0));if(d>0)o[s]=d});return o}
const _rlTake94=rlTake;rlTake=function(p,k,m){const n0=(DB.wlog||[]).length,t=_rlTake94.apply(this,arguments);try{if(RA94&&p){const c=R94(),s=rlKs(k),id=p.id+'|'+s,ow=c.ow[id],lt=Math.min(t,ow||0);if(lt>0){c.L.unshift({at:nowIso(),pid:p.id,no:p.no,s,m:lt});c.L=c.L.slice(0,40);RM94.push(lt+' م '+s+' ('+p.no+')');
   const N=(DB.wlog||[]).filter(e=>e.src=='ph:'+p.no&&e.typ=='out'&&e.ty==RLTY&&Date.now()-new Date(e.at)<3000&&!/خصم متأخر/.test(e.note||'')&&String(e.note||'').includes(s));N.forEach(e=>e.note+=' · خصم متأخر: الشغل كان متنفذ والرصيد مش مكفّي')}
  const left=wq(m-t);if(left>0)c.ow[id]=left;else delete c.ow[id]}}catch(e){console.warn('rl94',e)}return t};
const _rlAuto94=rlAuto;rlAuto=function(){RA94++;try{return _rlAuto94.apply(this,arguments)}finally{RA94--;if(!RA94&&RM94.length){const M=RM94;RM94=[];setTimeout(()=>{const t=toast('<span>🧻 اتخصم '+esc(M.join(' · '))+' على شغل متنفذ قبل كده (الرصيد ما كانش مكفّي)</span>');setTimeout(()=>t.remove(),7000)},50)}}};
let RI94=null;const _render94=render;render=function(){if(DB&&DB.cfg&&RI94!==DB){RI94=DB;try{const c=R94(),o={};DB.ph.forEach(p=>{const w=owe94(p);Object.keys(w).forEach(s=>o[p.id+'|'+s]=w[s])});c.ow=o}catch(e){console.warn('rl94',e)}}return _render94.apply(this,arguments)};
const owL94=()=>DB.ph.flatMap(p=>{const w=owe94(p);return Object.keys(w).map(s=>({p,s,m:w[s]}))});
function rl94Html(){const O=owL94(),L=R94().L;if(!O.length&&!L.length)return '';return `<details class="wcard" data-id="rl94"${V.op.rl94?' open':''}><summary><b>🧻 رولات متخصمة على شغل متنفذ</b><i>${O.length+L.length}</i></summary>${O.length?`<h4>⏳ هيتخصم أول ما الرصيد يوصل</h4>${O.map(x=>`<div class="li91"><span>${esc(x.s)} · صيدلية ${esc(x.p.no)}</span><b class="c-exp">${x.m} م</b></div>`).join('')}`:''}${L.length?`<h4>✓ اتخصم متأخر</h4>${L.slice(0,15).map(x=>`<div class="li91"><span>${esc(x.s)} · صيدلية ${esc(x.no)}<small class="mu"> · ${fd(x.at)}</small></span><b>${x.m} م</b></div>`).join('')}`:''}<small class="hint">لما التنفيذ يتسجل والرول مش مكفّي، الباقي بيتخصم من أول رول جديد يدخل المخزن.</small></details>`}
const _whHtml94=whHtml;whHtml=function(){const h=_whHtml94.apply(this,arguments);try{const i=h.indexOf('<div class="wcard"><input class="sf" id="whq"');return i<0?h+rl94Html():h.slice(0,i)+rl94Html()+h.slice(i)}catch(e){return h}};
// before a stock file with rolls goes in: how much of it is already spent
const _whImpOpen94=whImpOpen;whImpOpen=function(q,fn){const r=_whImpOpen94.apply(this,arguments);try{const I=(q&&q.items||[]).filter(x=>x&&x.ty==RLTY),O=owL94().filter(o=>I.some(x=>rlKs({nm:x.nm,sec:x.sec||''})==o.s)),m=document.querySelector('.csh .cshr');if(O.length&&m)m.insertAdjacentHTML('beforebegin',`<div class="alr rl94p"><small>🧻 هيتخصم من الرولات دي على طول: ${O.map(o=>o.m+' م '+esc(o.s)+' (صيدلية '+esc(o.p.no)+')').join('، ')}، لأن شغلها متنفذ والرصيد ما كانش مكفّي.</small></div>`)}catch(e){console.warn('rl94',e)}return r};
