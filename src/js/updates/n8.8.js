// ================= 0.8.8 (Abdullah 2026-12-22 13:58) =================
// management report (and every screen / PDF / Excel built from it): acrylic letters split by material
//  · Acrylic letters 8 mm = white acrylic 8 mm: one line per sentence «section · height × width», count; total = sentences
//    (Baby / Personal / Health / Beauty / Pharmacy / Mizan / Parcelat / Health Room outside …)
//  · Acrylic 4 mm green = Health Room inside: heart line (height × width) and 30×30 boards, on their own table and total
// (0.8.6 put every sentence under the material of the first row, so 8 mm letters showed «أكريليك أخضر 4 مم»)
const AL88W='أكريليك أبيض 8 مم',AL88G='أكريليك أخضر 4 مم',AL88T='Acrylic 4 mm · غرفة الصحة (داخلي)';
const AL88N=Object.assign({},typeof ALS86!='undefined'?ALS86:{},{Mizan:'Mizan · ميزان'});
function al88Lab(r){const s=r.sec||'';if(typeof HRO!='undefined'&&s==HRO)return 'غرفة الصحة · خارجي';return AL88N[s]||s||'—'}
const _mrr88=managementReportRows;managementReportRows=function(P0){const R=_mrr88.apply(this,arguments);try{
  const tal=(T.find(t=>t.id=='al')||{}).n||'Acrylic letters 8 mm';const i0=R.findIndex(r=>(r.ty||r.n)==tal);if(i0<0)return R;
  const P=(P0||[]).map(p=>{try{return typeof mr86Prep=='function'?mr86Prep(p):p}catch(e){return p}});
  const W=new Map(),G=new Map();
  P.forEach(p=>(p.rows.al||[]).forEach(r=>{if(r.cx)return;const q=qn(r);if(!q)return;const ri=isRI(r)?' · إزالة وتركيب':'';
   if(mm4(r)){const pc=!!r.pc,sz=pc?'30×30':((r.lh||r.h||'—')+'×'+(r.w||'—')),k=(pc?'p':'l')+'|'+sz+ri;const o=G.get(k)||{n:(pc?'لوحات 30×30 · غرفة الصحة (داخلي)':'تخطيط قلب · غرفة الصحة (داخلي)')+ri,sz,mat:AL88G,q:0,a:0,lm:0,ty:AL88T,pc88:pc?1:0};o.q=wq(o.q+q);G.set(k,o);return}
   if(r.pc){const k='pc'+ri;const o=W.get(k)||{n:tal+' · قطع 30×30'+ri,sz:'30×30',mat:AL88W,q:0,a:0,lm:0,ty:tal};o.q=wq(o.q+q);W.set(k,o);return}
   const lab=al88Lab(r),sz=(r.lh||'—')+'×'+(r.w||'—'),k=lab+'|'+sz+ri;const o=W.get(k)||{n:tal+' · '+lab+ri,sz,mat:AL88W,q:0,a:0,lm:0,ty:tal};o.q=wq(o.q+q);W.set(k,o)}));
  if(!W.size&&!G.size)return R;
  const L=R.filter(r=>(r.ty||r.n)!=tal);L.splice(Math.min(i0,L.length),0,...W.values(),...G.values());R.length=0;L.forEach(x=>R.push(x))
 }catch(e){console.warn('mr88',e)}return R};
const _gTot88=gTot;gTot=function(ty,L){try{
  if(ty==AL88T){const pc=L.filter(x=>x.pc88).reduce((a,x)=>a+(+x.q||0),0),ln=L.filter(x=>!x.pc88).reduce((a,x)=>a+(+x.q||0),0);return [ln?'تخطيط قلب '+ln:'',pc?'لوحات 30×30: '+pc:''].filter(Boolean).join(' · ')}
  if(/^Acrylic letters/.test(ty)&&L.length&&L.every(x=>x.mat==AL88W)){const pc=L.filter(x=>/30×30/.test(x.sz)).reduce((a,x)=>a+(+x.q||0),0),q=L.reduce((a,x)=>a+(+x.q||0),0)-pc;return q+' جملة'+(pc?' · قطع 30×30: '+pc:'')}
 }catch(e){}return _gTot88.apply(this,arguments)};
