// ================= 0.8.9 (Abdullah 2026-12-22 23:08 «نفذ كله في التحديث دلوقتي») =================
// (1) management report: Wall Header total = metres apart from the magnetic pieces («39 م · ماجنتيك 24×85: 7 قطع»)
// (2) management report: Side Acrylic Shelves Wall with its section and side («Baby · نهتم بطفلك · يمين»)
// (3) an empty «ملاحظات» box is not printed (PDF / Excel / WhatsApp)
// (4) End gandola executed part by part: r.xxh / r.xxs / r.xxa = pieces installed on top of the complete gondolas (r.x)
//     (read with egXk in 14-checklists; full sets turn into r.x)
// (5) maintenance work «نقل لوحة»: a sign moved to another place: no new piece, no printing, no pull, no shortage in printing
// (6) End gandola side with another name than the header (r.esn), in the stock, the texts and the reports
// (7) «دليل المسميات»: product name -> sign name, offline

// ---------- (1) + (2) + (5) + (6) management report ----------
const SWS89={Baby:'Baby · نهتم بطفلك',Personal:'Personal · نهتم بعنايتك',Health:'Health · نهتم بصحتك',Beauty:'Beauty · نهتم بجمالك',Pharmacy:'Pharmacy · الصيدلية'};
const mg89=x=>{const n=v=>String(v||'').replace(/\s+/g,'');return [].concat(SZ('wh.wood')||[]).some(s=>n(s)==n(x.sz))};
const _gTot89=gTot;gTot=function(ty,L){try{if(ty=='Wall Header'){const M=L.filter(mg89);if(M.length){const N=L.filter(x=>!mg89(x)),by={};M.forEach(x=>by[x.sz]=wq((by[x.sz]||0)+(+x.q||0)));
  return (N.length?[_gTot89.call(this,ty,N)]:[]).concat(Object.keys(by).map(s=>'ماجنتيك '+s+': '+by[s]+' '+(by[s]>2&&by[s]<11?'قطع':'قطعة'))).join(' · ')}}}catch(e){}return _gTot89.apply(this,arguments)};
const _mrr89=managementReportRows;managementReportRows=function(P0){let P=P0||[];const MV=new Map();
 try{P=P.map(p=>{if(!p||!p.rows)return p;let ch=0;const rows=Object.assign({},p.rows);
   TY(p).forEach(t=>{const L=rows[t.id];if(t.auto||!Array.isArray(L)||!L.some(mv89))return;ch=1;
    L.filter(mv89).forEach(r=>{const z=t.z(r,p.sh),sz=szOf(z),k=t.n+'|'+sz,o=MV.get(k)||{n:t.n+' · '+MV89,sz,mat:'—',q:0,a:0,lm:0,ty:'نقل لوحات'};o.q=wq(o.q+qn(r));MV.set(k,o)});rows[t.id]=L.filter(r=>!mv89(r))});
   if((rows.eg||[]).some(egSd89)){ch=1;rows.eg=rows.eg.map(r=>egSd89(r)?Object.assign({},r,{nm:(r.nm||'')+egSdT89(r)}):r)}
   return ch?Object.assign({},p,{rows}):p})}catch(e){console.warn('mr89',e);P=P0;MV.clear()}
 const R=_mrr89.call(this,P);
 try{const t=T.find(x=>x.id=='saw'),j=R.findIndex(r=>r.ty==t.n);if(j>=0){const m=new Map();P.forEach(p=>((p.rows||{}).saw||[]).forEach(r=>{if(r.cx)return;const z=t.z(r,p.sh),sz=szOf(z),lab=(SWS89[r.sec]||r.sec||'')+(r.sd?' · '+r.sd:''),ri=isRI(r)?' · إزالة وتركيب':'',k=lab+'|'+sz+ri;
    let c=r;if(typeof sp86=='function'&&sp86(r)){const x=Math.min(qn(r),+r.x||0);if(!x)return;c=Object.assign({},r,{q:x})}
    const o=m.get(k)||{n:t.n+' · '+lab+ri,sz,mat:R[j].mat,q:0,a:0,lm:0,ty:t.n};o.q=wq(o.q+qn(c));m.set(k,o)}));
   if(m.size){const L=R.filter(r=>r.ty!=t.n);L.splice(Math.min(j,L.length),0,...m.values());R.length=0;L.forEach(x=>R.push(x))}}
  if(MV.size){const i=R.findIndex(r=>r.kind);R.splice(i<0?R.length:i,0,...MV.values())}
 }catch(e){console.warn('mr89b',e)}return R};

// ---------- (3) empty notes are not printed ----------
const nt89=c=>{const src=document.querySelector('#rp #rnt');c.querySelectorAll('#rnt').forEach(x=>{const v=src?src.value:x.value;if(!String(v||'').trim()){const l=x.closest('label');(l||x).remove()}})};
const _rpClean89=rpClean;rpClean=function(){const s=document.querySelector('#rp #rnt'),l=s&&!s.value.trim()&&s.closest('label');if(!l)return _rpClean89.apply(this,arguments);const m=document.createComment('rnt');l.replaceWith(m);try{return _rpClean89.apply(this,arguments)}finally{m.replaceWith(l)}};

// ---------- (4) End gandola: executed part by part ----------
const PN89={h:'هيدر لوحده',s:'سايد لوحده',a:'سايد أكريليك لوحده'};
function exParts89(p,r){const t=T.find(x=>x.id=='eg');if(!t||egAO(r,p.sh))return [];return [['h',egFh(r)],['s',egFs(r)],['a',egFa(r)]].filter(a=>a[1]>0)}
function exNorm89(p,r){const P=exParts89(p,r),q=qn(r);let g=0;while(P.length&&(+r.x||0)<q&&P.every(([k,f])=>(+r['xx'+k]||0)+1e-9>=f)&&++g<999){P.forEach(([k,f])=>r['xx'+k]=egRd((+r['xx'+k]||0)-f));r.x=(+r.x||0)+1}
 ['h','s','a'].forEach(k=>{if((+r.x||0)>=q||!((+r['xx'+k]||0)>0))delete r['xx'+k]})}
function exSet89(p,r,ep,v){const P=exParts89(p,r),a=P.find(x=>x[0]==ep);if(!a)return 0;const f=a[1],q=qn(r),mx=egRd(f*Math.max(0,q-(+r.x||0)));v=Math.max(0,Math.round(+v||0));if(v>mx){toastT('⚠ الباقي من الجزء ده '+mx+' قطعة');v=mx}
 r['xx'+ep]=v;const got=egRd(f*(+r.r||0)+egX(r,ep)),need=egRd(f*(+r.x||0)+v);if(need>got){r['wx'+ep]=egRd(egX(r,ep)+need-got);toastT('✓ المستلم اتعدّل (المتنفذ لازم يكون مستلم)');egNorm(r)}
 exNorm89(p,r);return 1}
const _tkPk89=tkPk;tkPk=function(x,k){const h=_tkPk89.apply(this,arguments);try{if(k!='x'||!x||x.t.id!='eg'||x.r.cx||mv89(x.r)||(+x.r.x||0)>=qn(x.r))return h;const p=curP(),P=p?exParts89(p,x.r):[];if(P.length<2)return h;const ro=tkRO(k)||!uEditP(p);
  return P.map(([ep,f])=>{const v=egXk(x.r,ep,'x'),mx=egRd(f*(qn(x.r)-(+x.r.x||0)));if(ro&&!v)return '';return `<tr class="tkp tk78 tk89"><td>↳</td><td>${PN89[ep]}<small> متركب من غير باقي الجندولة</small></td><td><small>من ${mx}</small></td><td>${ro?`<b class="tkro">${v}</b>`:`<input type="number" inputmode="numeric" min="0" max="${mx}" data-tv89="${ep}:${x.i}" value="${v}" aria-label="العدد">`}</td></tr>`}).join('')+h}catch(e){return h}};
document.addEventListener('change',e=>{const x=e.target;if(!x||!x.dataset||x.dataset.tv89==null)return;e.stopPropagation();const p=curP();if(!p||!uEditP(p))return;const[ep,i]=x.dataset.tv89.split(':'),r=(p.rows.eg||[])[+i];if(!r)return;
 const m=rcvSnap(p,[r]);if(!exSet89(p,r,ep,x.value))return;rcvDiff(p,m);if(p.st=='لم تبدأ')p.st='جاري';p.modAt=nowIso();sv();snd('tick');tkRe()},true);
const _tkSet89=tkSet;tkSet=function(p,k,tid,i,v){const o=_tkSet89.apply(this,arguments),r=((p.rows||{})[tid]||[])[+i];if(r&&tid=='eg'&&k=='x'){if(!(+r.x>0))['h','s','a'].forEach(z=>delete r['xx'+z]);else['h','s','a'].forEach(z=>{if(r['xx'+z]!=null){const c=egXk(r,z,'x');if(c)r['xx'+z]=c;else delete r['xx'+z]}})}return o};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-tkclr="x"]');if(!b)return;const p=curP();if(!p||!uEditP(p))return;setTimeout(()=>{let n=0;((p.rows||{}).eg||[]).forEach(r=>{if(+r.x>0)return;['h','s','a'].forEach(z=>{if(r['xx'+z]!=null){delete r['xx'+z];n++}})});if(n){sv();tkRe()}},0)});
// what is installed alone is not «فائض»
const _whSur89=whSurplus;whSurplus=function(p){const m=_whSur89.apply(this,arguments);try{if(typeof isHold=='function'&&isHold(p))return m;const t=T.find(x=>x.id=='eg');((p.rows||{}).eg||[]).forEach(r=>{if(r.sw&&r.cx)return;const P=exParts89(p,r).filter(([k])=>egXk(r,k,'x')>0);if(!P.length)return;
  (whParts(t,r,p.sh)||[]).forEach(y=>{const n=y.ep?egXk(r,y.ep,'x'):0;if(!n)return;const k=whKey(y);if(!m[k])return;m[k].q=wq(m[k].q-Math.min(n,m[k].q));if(!(m[k].q>0))delete m[k]})})}catch(e){console.warn('sur89',e)}return m};
const _mntLines89=mntLines;mntLines=function(p){const o=_mntLines89.apply(this,arguments);try{if(!isMnt(p)||p.st!='مكتملة')return o;(p.rows.eg||[]).forEach(r=>{exParts89(p,r).forEach(([k])=>{const v=egXk(r,k,'x');if(v>0)o.push({dt:p.de||TD(),ph:String(p.no),ct:p.name||p.ct||'',work:r.mw||MWD,note:r.nt||'',ad:'End gandola - '+({h:'Header',s:'Side',a:'Side Acrylic'})[k],det:r.nm||'',sz:'',q:v,src:'ph:'+p.id+':'+r._i+':x'+k})})})}catch(e){}return o};
try{FPX.push('xxh','xxs','xxa');KEEP25.push('xxh','xxs','xxa')}catch(e){}

// ---------- (5) «نقل لوحة» ----------
const mvZ89=p=>p&&p.rows&&TY(p).some(t=>Array.isArray(p.rows[t.id])&&p.rows[t.id].some(mv89));
const mvMap89=(p,f)=>{if(!mvZ89(p))return p;const rows=Object.assign({},p.rows);Object.keys(rows).forEach(k=>{if(Array.isArray(rows[k]))rows[k]=f(rows[k])});return Object.assign({},p,{rows})};
const mvDrop89=p=>mvMap89(p,L=>L.filter(r=>!mv89(r))),mvZero89=p=>mvMap89(p,L=>L.map(r=>mv89(r)?Object.assign({},r,{q:0}):r));
T.forEach(t=>{if(!t.z)return;const z0=t.z;t.z=function(r){const z=z0.apply(this,arguments);return mv89(r)?z+' · '+MV89:z}});
const _whParts89=whParts;whParts=function(t,r,s){if(mv89(r))return [];const L=_whParts89.apply(this,arguments);try{if(t&&t.id=='eg'&&egSd89(r)){const n=egSd89(r),sc=egSec39(n),old=rsh(r,s)==2;L.forEach(y=>{if(y.ep!='s'&&y.ep!='a')return;y.nm=old?(EGSEC[sc]||n):n;y.sec=old?'':sc})}}catch(e){}return L};
const _nqLines89=nqLines;nqLines=function(p,k){const L=_nqLines89.apply(this,arguments);return k=='r'?L.filter(x=>!mv89(x.r)):L};
const _prepRows89=prepRows;prepRows=function(){return _prepRows89.apply(this,arguments).filter(x=>!mv89(x.r))};
const _tkProg89=tkProg;tkProg=function(p,k){return _tkProg89.call(this,k=='r'?mvZero89(p):p,k)};
const _tkHtml89=tkHtml;tkHtml=function(p,k){return _tkHtml89.call(this,k=='r'?mvZero89(p):p,k)};
const _sumHtml89=sumHtml;sumHtml=function(p){const a=[...arguments];a[0]=mvDrop89(p);return _sumHtml89.apply(this,a)};
const _x35A89=x35A;x35A=function(p){const a=[...arguments];a[0]=mvDrop89(p);return _x35A89.apply(this,a)};

// ---------- (6) End gandola: the side has another name ----------
const EGN89=()=>Object.values(SIDE39).concat(EG.filter(n=>/ · /.test(n)&&!Object.values(SIDE39).includes(n)));
(function(){const t=T.find(x=>x.id=='eg');if(!t||!t.f)return;const j=t.f.findIndex(f=>f.k=='es');
 t.f.splice(j<0?t.f.length:j+1,0,Object.assign(sel('esn','مسمى السايد',()=>[ESN0].concat(EGN89())),{hide:(d,s)=>{const p=curP();return !!(p&&(p._wh||p._rc))||egpOf(d,s)===EGPO[2]||(d&&(d.es===0||d.es==='0'))}}));
 const z0=t.z;t.z=function(r,s){const z=z0.apply(this,arguments);return egSd89(r)&&egFs(r)>0&&!egAO(r,s)?z+egSdT89(r):z}})();
const _egPart89=egPart72;egPart72=function(z,ep){const q=_egPart89.apply(this,arguments);const m=/ · السايد: ([^·]+)$/.exec(String(z||'').trim());if(m&&ep!='h'){const n=EGN89().find(x=>egSh89(x)==m[1].trim());return Object.assign({},q,{nm:n||m[1].trim()})}return q};

// ---------- (7) «دليل المسميات» ----------
// k: FH floor header · WH wall header · EC end cap · EG end gandola | [kinds, section, app name, Arabic on the sign, products, note, old sign]
const GD89=[
['FH','Baby','Baby milk','حليب الأطفال','حليب أطفال، بودرة حليب، Aptamil، NAN، S-26، Similac، Novalac، Blemil، Humana، Nuralac، Tummies، Isilac، Ronalac، Biomil، Nido'],
['FH','Baby','Baby food','طعام الأطفال','سيريلاك، Cerelac، سيريال Humana، Bibena، بسكويت أطفال، Hero، Blevit، مهروس الفاكهة'],
['FH WH','Baby','Baby wipes','مناديل الأطفال','مناديل مبللة أطفال، Kokon، Huggies wipes، Johnson\'s wipes، WaterWipes، Toddies wipes، BabyJoy wipes، Pampers wipes، Sebamed wipes'],
['FH','Baby','Baby Bath Essentials','استحمام الأطفال','شامبو أطفال، زيت أطفال، لوشن أطفال، بودرة أطفال، Johnson\'s baby، Toddies، Nunu، Mustela، Sebamed baby، QV baby، Sanosan، كريم تسلخات، Bepanthen، Sudocrem'],
['WH','Baby','Baby Diaper','حفائض الأطفال','حفاضات أطفال، حفاظات، Pampers، Toddies، Bambi، Fine Baby، BabyJoy، Huggies','','اكسسوارات الأطفال Baby accessories'],
['WH','Baby','Premium Baby Diaper','حفائض العناية الفائقة','حفاضات بريميوم، Huggies Extra Care، Pampers Premium (الدهبي)','⚠ Huggies Extra Care اتشافت كمان تحت Baby Diaper'],
['WH','Baby','Feeding Essentials','مستلزمات الرضاعة','رضّاعات، لهايات، سكاتات، مستلزمات رضاعة'],
['FH WH','Health','First aid','الإسعافات الأولية','لزق جروح، Nexcare، DawaaAid، ضمادات، AquaBloc، Leukomed، Primapore، Opsite، Leukoplast، شاش، قطن طبي، مسحات كحول، جوانتيات، شنطة إسعافات'],
['FH','Health','Home Care Ess','العناية المنزلية','طارد ناموس، قاتل حشرات، Mousti Block، Repell، ARS، Dettol مطهر، قطن كبير، غطا كرسي حمام'],
['FH WH','Health','Muscle & Joints Supp','دعامات العضلات والمفاصل','مشدات، جبائر، Oppo، Futuro، معصم، كاحل، ركبة، ظهر، رقبة، حزام حوامل','','الدعامات الطبية Medical supports'],
['FH WH','Health','Strong H Vitamins','فيتامينات العناية بصحتك','فيتامينات، كولاجين، D3، كالسيوم، ماغنسيوم، مفاصل، Jointace، Seven Seas، صحة الرجل، جامي','','الفيتامينات Vitamins'],
['WH','Health','Medical device','الأجهزة الطبية','جهاز ضغط، جهاز سكر، شرايط سكر، إبر، نيبولايزر، بخار، ميزان، ترمومتر، Omron، Beurer، OneTouch'],
['WH','Health','Geriatric care','العناية بالمسنين','حفاضات كبار، مفارش، Tena، Lifree، Fine Care، MoliCare، Hollaid'],
['WH','Health','Healthy food','الأغذية الصحية','بروتين، كرياتين، شيبس وسناكس صحية، عسل، سكر دايت، Tropicana Slim، Steviana','⚠ متوقع: لسه ما اتشافش راكب'],
['FH WH','Health','Cough & Cold','الكحة والبرد','Theraflu، Vicks، Telfast، Flutab','⚠ متوقع: اتشاف من بعيد'],
['WH','Health','Pain Killers','المسكنات','Panadol، Adol، Fevadol، بنادول','⚠ متوقع: لسه ما اتشافش راكب'],
['FH WH','Health','Topical Preparation','الاستعمال الموضعي','Moov، Salonpas، مرهم عضلات','⚠ متوقع: اتشاف من بعيد'],
['FH WH','Beauty','Brightening & Radiance','بشرة متألقة ومشرقة','كريم وجه، غسول وجه، سيروم وجه، ماسكات، Garnier، Pond\'s، Olay، Nivea للوجه'],
['FH','Beauty','Cleansers & Moisturizers','التنظيف والترطيب','ميسيلار، مزيل مكياج، مناديل مكياج، قطن مكياج، أعواد قطن، مزيل مناكير، فرش مكياج'],
['FH','Beauty','Professional Hair Care','العناية المتخصصة بالشعر','OGX، Dr Organic، Mielle، Cantu، Argan، شامبو متخصص','','العناية المتكاملة للشعر والبشرة'],
['FH','Beauty','Complete skin care','العناية المتكاملة بالبشرة','Beesline، Bio Balance، Dexa، Argania','','العناية المتكاملة للشعر والبشرة'],
['FH','Beauty','Beauty accessories','اكسسوارات الجمال','فرش شعر، مبرد أظافر، مقص أظافر، ملقاط'],
['FH','Beauty','Lip Care','العناية بالشفاه','مرطب شفايف، Labello، Carmex، Beesline للشفايف، Sebamed للشفايف'],
['WH','Beauty','Hair colorants','صبغات الشعر','صبغة شعر، Garnier Color، Palette، Koleston، L\'Oréal، Bigen، Olia'],
['WH','Beauty','Hair Cleansing & Moisturizing','غسيل وترطيب الشعر','شامبو، بلسم، Head & Shoulders، Clear، Dove شامبو، Pantene، Elvive، Ultra Doux، Vatika، Herbal Essences، Pert','','شامبو وبلسم Shampoo & conditioner'],
['FH WH','Beauty','Hair Care Routine','روتين العناية بالشعر','كريم شعر، حمام زيت، زيت شعر، سبراي شعر، ليف إن، كريم فرد','','العناية المتكاملة للشعر والبشرة'],
['FH WH','Personal','Hand Wash','غسول اليدين','صابون سايل بمضخة، Dettol، Lifebuoy، Lux، صابون قطع','','صابون Soap'],
['FH','Personal','Feminine Napkins','الفوط النسائية','فوط، Always، Kotex، Sofy، Fam، Private، Nana، Carefree، Freshdays'],
['FH','Personal','Feminine Blades & Razors','شفرات الحلاقة النسائية','Venus، شفرات نسائية'],
['FH','Personal','Feminine Hair Removers','مزيلات الشعر','Veet، Nair، Enjoy، شمع، كريم إزالة شعر'],
['FH WH','Personal','Razors & Blades','شفرات الحلاقة الرجالية','Gillette، LGND، Philips OneBlade، شفرات رجالي'],
['FH','Personal','Pre & Post Shave Care','العناية قبل وبعد الحلاقة','رغوة حلاقة، جل حلاقة، بلسم حلاقة، Arko، Nivea Men، مكن حلاقة Philips'],
['FH','Personal','Condoms & Lubes','الواقيات والمزلقات','Durex، Smart، Ultra، Pjur، Preboost'],
['FH','Personal','Toothbrushes','فرش الأسنان العادية','فرشة أسنان، Oral-B، Colgate فرش، Sensodyne فرش، Meridol، Banat'],
['FH','Personal','Ortho. & Special. Toothbru','الفرش المتخصصة والتقويم','خيط أسنان، Floss Picks، Dentu، Plackers، فرش بين الأسنان، Fittydent'],
['FH','Personal','Mouthwash','غسول الفم','غسول فم، Listerine، Dentu، Avohex، Parodontax، Colgate Plax، AloeDent غسول'],
['FH','Personal','Complete Care','العناية المتكاملة','معجون أسنان، AloeDent، Signal، Closeup، Sensodyne، Colgate، Crest'],
['FH','Personal','Deodorant Spray','مزيل العرق بخاخ','مزيل عرق سبراي، Nivea، Axe، Dove، Blade'],
['FH','Personal','Deodorant Roll On','مزيل العرق رول أون','مزيل عرق رول، Nivea، Rexona، Dove'],
['FH','Personal','Deodorant Stick','مزيل العرق ستيك','مزيل عرق ستيك، كريم مزيل عرق'],
['WH','Personal','Body Wash','غسول الجسم','شاور جل، Dettol، Lifebuoy، Johnson\'s، Lux، Dove','','سائل الاستحمام Shower gel'],
['FH WH','Personal','BODY LOTION','لوشن الجسم','زجاجة لوشن، Vaseline لوشن، Jergens، Johnson\'s، Creme 21، Nivea لوشن','زجاجة = BODY LOTION · علبة مدورة = Body Cream','مرطب الجسم Body lotion'],
['FH WH','Personal','Body Cream','كريم الجسم','علبة كريم مدورة، فازلين، Vaseline جيلي، Nivea كريم، Herboline، Herbolene، Glysolid، Dove كريم','زجاجة = BODY LOTION · علبة مدورة = Body Cream'],
['WH','Personal','Body Mists','عطور الجسم','بخاخ عطر جسم، بودي ميست','','العناية بالجسم Body care'],
['WH','Personal','Bath Accessories','اكسسوارات الاستحمام','ليفة، إسفنج، فوطة استحمام','','مستلزمات الحمام'],
['WH','Pharmacy','Medicine','الأدوية','أدوية ورا الكاونتر'],
['EC','Baby','Baby milk · حليب الطفل','','طرف رف Baby milk'],
['EC','Baby','Baby Food · طعام الطفل','','طرف رف حليب وطعام الأطفال'],
['EC','Baby','Baby wipes · مناديل الطفل','','طرف رف Baby wipes'],
['EC','Baby','Baby Bath · مستلزمات حمام الطفل','','طرف رف Baby Bath Essentials'],
['EC','Health','First aid · الاسعافات الاولية','','طرف رف First aid، Home Care Ess'],
['EC','Health','Medical supports · الدعامات الطبية','','طرف رف Muscle & Joints Supp'],
['EC','Health','Vitamins · فيتامينات','','طرف رف Strong H Vitamins'],
['EC','Beauty','Complete hair & skin · العناية المتكاملة','','طرف رف Professional Hair Care، Complete skin care'],
['EC','Personal','Feminine care · العناية النسائية','','طرف رف Feminine Napkins'],
['EC','Personal','Oral care · العناية بالفم','','طرف رف Toothbrushes، Complete Care'],
['EC','Personal','Deodorant · مزيل عرق','','طرف رف Deodorant Spray، Roll On، Stick'],
['EG','Baby','Baby (Small) · Baby Care · نهتم بطفلك','نهتم بطفلك Baby Care','علاج قمل الأطفال، Licoo، Nyda، Liceal، Vara، حليب، Tummies، Humana، Blemil','الجندولة الكبيرة اسمها Baby (Big)'],
['EG','Beauty','Beauty · Beauty care · نهتم بجمالك','نهتم بجمالك Beauty Care','مجفف شعر، مكواة شعر، Ronix، StylePro، قطن، مزيل مناكير'],
['EG','Beauty','Beauty · Lenses · عدسات لاصقة','عدسات لاصقة','عدسات لاصقة، محلول عدسات'],
['EG','Personal','Personal · Personal Care · نهتم بعنايتك','نهتم بعنايتك Personal Care','فرشة أسنان كهربائية، Dentu كهربائية، بخاخ عطر جسم'],
['EG','Personal','Personal · Premium Deo · مزيلات عرق طبية','مزيلات العرق الطبية Premium Deodorants','مزيل عرق طبي، Vichy، Beesline، Uriage، QV، Dr Organic، Arola، SVR'],
['EG','Personal','Personal · Men\'s Hair Coloration · الصبغات الرجالية','الصبغات الرجالية','صبغة رجالي، Garnier Men، Bigen Men\'s'],
['EG','Personal','Personal · Mouthwash · غسول الفم','غسول الفم','غسول فم']
];
const GK89={FH:'Floor Header',WH:'Wall Header',EC:'End cap',EG:'End gandola'};
const gn89=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[^a-z0-9\u0600-\u06ff]+/g,' ').trim();
const gs89=w=>w.replace(/^(ال|لل)(?=...)/,'');
function gdFind89(q,k){const W=gn89(q).split(' ').filter(Boolean).map(gs89);const H=s=>gn89(s).split(' ').map(gs89).join(' '),o=[];
 GD89.forEach((g,i)=>{if(k&&!g[0].split(' ').includes(k))return;if(!W.length){o.push({g,i,s:0,hit:[]});return}const all=H(g.slice(1).join(' '));if(!W.every(w=>all.includes(w)))return;
  const PR=String(g[4]).split('، '),hit=PR.filter(p=>W.every(w=>H(p).includes(w))),nm=H(g[2]+' '+g[3]);const s=(hit.some(p=>H(p)==W.join(' '))?4:hit.length?3:0)+(W.every(w=>nm.includes(w))?2:0);o.push({g,i,s,hit})});
 return W.length?o.sort((a,b)=>b.s-a.s||a.i-b.i):o}
function gdRes89(){const q=V.gq89||'',k=V.gk89||'',L=gdFind89(q,k);
 if(!L.length)return `<p class="em">مفيش نتيجة لـ «${esc(q)}». جرّب اسم الماركة لوحده أو نوع المنتج (مثال: شامبو). لو المنتج جديد ابعت صورته لـ Claude.</p>`;
 return `<small class="hint">${q?'النتايج: '+L.length:'كل المسميات · '+L.length}</small>`+L.map(({g,hit})=>{const c=COL[g[1]]||'#ccc';return `<div class="g89" style="border-inline-start-color:${c}"><div class="g89h"><b dir="ltr">${esc(g[2])}</b><span>${g[0].split(' ').map(x=>`<i>${GK89[x]}</i>`).join('')}</span></div>${g[3]?`<div class="g89a">${esc(g[3])}</div>`:''}<small>${esc(g[1])} · ${hit.length?'<mark>'+esc(hit.join('، '))+'</mark>':esc(g[4])}</small>${g[5]?`<small class="g89n">${esc(g[5])}</small>`:''}${g[6]?`<small>التصميم السابق: ${esc(g[6])}</small>`:''}</div>`}).join('')}
function gdHtml89(){const k=V.gk89||'';return `<div class="wcard g89t"><p class="sub">اكتب اسم المنتج أو الماركة ويطلعلك مسمى اللوحة. شغال من غير نت.</p><input class="sf" id="gq89" type="search" placeholder="مثال: Licoo، شامبو، Panadol" value="${esc(V.gq89||'')}">
 <div class="g89k">${[['','الكل']].concat(Object.entries(GK89)).map(([a,t])=>`<button class="${a==k?'pr':''}" data-gk89="${a}">${t}</button>`).join('')}</div>
 </div><div id="gr89">${gdRes89()}</div><div class="ph"><small>بص على أغلب المنتجات في الباي، مش منتج واحد. المقاس بييجي من نوع رفوف الصيدلية. الجندولة بتاخد مسمى قسم الرف اللي هي في طرفه.</small></div>`}
document.addEventListener('input',e=>{if(!e.target||e.target.id!='gq89')return;V.gq89=e.target.value;const r=document.getElementById('gr89');if(r){r.innerHTML=gdRes89();try{trNode(r)}catch(_){}}});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-gk89]');if(!b)return;V.gk89=b.dataset.gk89;document.querySelectorAll('[data-gk89]').forEach(x=>x.classList.toggle('pr',x===b));const r=document.getElementById('gr89');if(r){r.innerHTML=gdRes89();try{trNode(r)}catch(_){}}});
{const i=MENU.findIndex(m=>m[0]=='types');MENU.splice(i<0?MENU.length:i,0,['gd89','دليل المسميات','list'])}
TABOF.gd89='';
const _render0_89=render0;render0=function(){if(V.v=='gd89'){cfg();const a=$('#app');a.innerHTML=hdr(backBtn(),'دليل المسميات')+`<main>${gdHtml89()}</main>`;return}return _render0_89.apply(this,arguments)};
