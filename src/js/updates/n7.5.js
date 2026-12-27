// ================= 0.7.5 =================
// (1) a folded line is a BUTTON (the app only listens to buttons) → tap opens it again
// (2) «🖨 رولاند» badge on Roland Floor Headers
// (3) «انتقل لـ» bar sits right under the header on any device (measured)
// (4) icons: «التسعير» tag, «الطلبات والأعطال» wrench
// (5) Roland rule (Abdullah, 2026-12-09): a section is Roland ONLY if every Floor Header name of it is fully covered by the Roland stock,
//     counted in start-date order over the month (what an earlier pharmacy takes is gone); one name short by one piece → regular.
//     Sheet suggestion follows it; «🖨 طبّق قاعدة الرولاند» in the checklist shows the table and applies it (never removes a Roland section he set).

// ---------- (1)
const _fold73b=fold73;fold73=function(h){return _fold73b(h).replace(/<div class="f73" (data-f73="[^"]*")>([\s\S]*?)<\/div>/g,'<button class="f73" $1>$2</button>')};
// ---------- (2)
MT72.unshift(['رولاند','rl']);
const _mtB72b=mtB72;mtB72=function(m){return m&&m[1]=='rl'?'<small class="mt72 mt-rl">🖨 رولاند</small>':_mtB72b(m)};
// ---------- (3)
const _render75=render;render=function(){const r=_render75.apply(this,arguments);try{const j=document.querySelector('.j73');if(j){const h=document.querySelector('header');j.style.top=(h?Math.ceil(h.getBoundingClientRect().height):0)+'px'}}catch(e){}return r};
// ---------- (4)
ICN.tag='<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>';
MENU.forEach(m=>{if(m[0]=='prc')m[2]='tag';if(m[0]=='req')m[2]='wrench'});

// ---------- (5) Roland rule over the month, in order
function rol75Plan(mo){const P=p70Ph(mo),t=T.find(x=>x.id=='fh'),sz=v=>String(v||'').replace(/\s+/g,''),used={},out=[];
 P.forEach(p=>{const R=(p.rows.fh||[]).filter(r=>RL4.includes(r.sec)&&rsh(r,p.sh)!=2&&!r.cx),S={};
  R.forEach(r=>{const need=Math.max(0,qn(r)-(+r.r||0));if(!need)return;const y=(_whParts37(t,r,p.sh)||[])[0];if(!y)return;const s=S[r.sec]=S[r.sec]||{sec:r.sec,items:{}};
   const k=r.nm+'|'+sz(y.size),it=s.items[k]=s.items[k]||{nm:r.nm,size:y.size,need:0,key:y.ty+'|'+y.nm+'|'+y.sec+'|'+sz(y.size)};it.need+=need;
   if(it.stock==null)it.stock=wq(WU().filter(x=>x.rol&&x.ty==y.ty&&x.nm==y.nm&&x.sec==y.sec&&sz(x.size)==sz(y.size)).reduce((a,x)=>a+(+x.qty||0),0))});
  RL4.filter(s=>S[s]).forEach(sec=>{const I=Object.values(S[sec].items);I.forEach(it=>{it.av=wq(Math.max(0,it.stock-(used[it.key]||0)));it.cov=Math.min(it.need,it.av)});
   const full=I.length>0&&I.every(it=>it.av>=it.need),set=!!(p.rl37&&p.rl37.on&&(p.rl37.s||{})[sec]),rol=full||set;
   if(rol)I.forEach(it=>{used[it.key]=wq((used[it.key]||0)+it.cov)});
   out.push({p,sec,n:I.length,c:I.filter(it=>it.av>=it.need).length,need:I.reduce((a,x)=>a+x.need,0),cov:I.reduce((a,x)=>a+x.cov,0),full,set,miss:I.filter(it=>it.av<it.need).map(it=>it.nm+' '+it.size+' ناقص '+wq(it.need-it.av))})})});
 return out}
// the Roland sheet suggestion follows the new rule
rl39Sug=function(p){const L=rol75Plan(p.mo).filter(x=>x.p.id==p.id);return L.map(x=>({sec:x.sec,n:x.n,c:x.c,rol:x.full}))};
function rol75Apply(){const mo=V.pm||V.xm||MN(),L=rol75Plan(mo),A=L.filter(x=>x.full&&!x.set);
 const tb=L.filter(x=>x.set||x.cov>0).map(x=>`${x.p.no} ${x.sec}: ${x.set?'رولاند (مطبّق)':x.full?'← رولاند':'عادي'} · متغطي ${x.c} من ${x.n} مسمى (${x.cov} من ${x.need} قطعة)${!x.full&&x.miss.length?' — '+x.miss.slice(0,2).join('، '):''}`).join('\n');
 if(!A.length)return alert('قاعدة الرولاند: القسم يبقى رولاند فقط لو كل مسمياته متغطية بالكامل.\n\n'+tb+'\n\nمفيش قسم جديد يتطبّق عليه رولاند.');
 if(!confirm('قاعدة الرولاند: القسم يبقى رولاند فقط لو كل مسمياته متغطية بالكامل (بالترتيب على صيدليات الشهر).\n\n'+tb+'\n\nهيتطبّق رولاند على: '+A.map(x=>x.p.no+' '+x.sec).join('، ')+'\nطلب الطباعة والسحب والتشيك ليست هيتغيروا معاه. علاماتك محفوظة. تكمل؟'))return;
 snap('قبل تطبيق قاعدة الرولاند');const by=new Map();A.forEach(x=>{if(!by.has(x.p))by.set(x.p,[]);by.get(x.p).push(x.sec)});
 by.forEach((secs,p)=>{const s=Object.assign({},(p.rl37&&p.rl37.on&&p.rl37.s)||{});RL4.forEach(k=>{if(s[k]==null)s[k]=0});secs.forEach(k=>s[k]=1);p.rl37={on:1,s,at:nowIso()};rl37Sync(p);p.modAt=nowIso()});
 sv();render();toastT('🖨 رولاند: '+A.map(x=>x.p.no+' '+x.sec).join('، '))}
const _prepHtml75=prepHtml;prepHtml=function(){const h=_prepHtml75();return h.replace('<button data-pp70x="p">','<button data-rol75="1">🖨 طبّق قاعدة الرولاند</button><button data-pp70x="p">')};
const _v24Click75=v24Click;v24Click=function(d,b){if(d.rol75){rol75Apply();return 1}return _v24Click75(d,b)};
