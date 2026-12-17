// ================= 0.8.2 (Abdullah 2026-12-17 16:44 «ابتدي نفذ») =================
// (1) «إلغاء» in the row edit sheet closes it again: custClick took every data-ced (custody «تعديل») even outside the custody screen
// (2) the number on each type card / top chip = pieces (q), not rows; types with more than one shelf type show the split; «⏹ لم يُنفذ» counted apart
// (3) spare rows (note «احتياطي») that were not installed: one button returns them to the warehouse and takes them off the pharmacy order,
//     so they are neither short nor «طُلب ولم يُنفذ». Installed spares stay as executed.

// ---------- (1) ----------
const _custClick82=custClick;custClick=function(d,b){if(d.ced&&V.v!='cust')return 0;return _custClick82.apply(this,arguments)};

// ---------- (2) ----------
function pc82(p,tid){const o={n:0,cx:0,by:{}};(p.rows[tid]||[]).forEach(r=>{const q=qn(r);if(r.cx){o.cx+=q;return}o.n+=q;const k=SH[rsh(r,p.sh)]||'';o.by[k]=(o.by[k]||0)+q});return o}
function pc82Ph(){const p=curP();if(!p)return;const m=document.querySelector('#app main');if(!m)return;
 m.querySelectorAll('details[data-id]').forEach(d=>{const t=T.find(x=>x.id==d.dataset.id);if(!t)return;const s=d.querySelector(':scope>summary');if(!s)return;const i=s.querySelector(':scope>i');const R=p.rows[t.id]||[];if(!i||!R.length)return;
  const c=pc82(p,t.id),ks=Object.keys(c.by).filter(k=>c.by[k]>0);i.textContent=wq(c.n);i.title=R.length+' سطر';
  const sub=[ks.length>1?ks.map(k=>k+' '+wq(c.by[k])).join(' · '):'',c.cx?'⏹ لم يُنفذ '+wq(c.cx):''].filter(Boolean).join(' · ');
  if(sub&&!s.querySelector('.pc82')){const tic=s.querySelector('.tic');(tic||s).insertAdjacentHTML('beforeend',`<small class="pc82">${esc(sub)}</small>`)}});
 document.querySelectorAll('.jmp [data-jmp]').forEach(b=>{const i=b.querySelector('i');if(!i)return;i.textContent=wq(pc82(p,b.dataset.jmp).n)});
 const sb=document.querySelector('.sbar');if(sb){const tot=TY(p).reduce((a,t)=>a+pc82(p,t.id).n,0);[...sb.querySelectorAll('i')].forEach(i=>{if(/^\d+ بند$/.test(i.textContent.trim()))i.textContent=wq(tot)+' قطعة · '+i.textContent.trim()})}}

// ---------- (3) spares ----------
const isSp82=r=>/احتياطي/.test([r.nt,r.xn].filter(Boolean).join(' '));
function sp82List(p){const L=[];if(!p||isMnt(p))return L;TY(p).forEach(t=>(p.rows[t.id]||[]).forEach((r,i)=>{if(r.cx||!isSp82(r))return;const q=qn(r),x=Math.min(q,+r.x||0),got=Math.min(q,+r.r||0),back=Math.max(0,got-x);if(q>x)L.push({t,r,i,q,x,back})}));return L}
function sp82Card(p){const L=sp82List(p);if(!L.length||p.st=='مكتملة')return '';const nb=wq(L.reduce((a,o)=>a+o.back,0)),nq=wq(L.reduce((a,o)=>a+o.q-o.x,0));
 return `<div class="wcard sp82"><b>🧰 احتياطي ما اتركّبش: ${nq} قطعة</b><small>${L.map(o=>esc(o.t.n+' · '+o.t.z(o.r,p.sh))+` <b>${wq(o.q-o.x)}</b>`).join('<br>')}</small><small class="hint">لما تخلص الصيدلية: الزرار بيشيلهم من طلب الصيدلية (لا ناقص ولا «طُلب ولم يُنفذ»)${nb>0?` ويرجّع ${nb} قطعة مستلمة للمخزن`:''}. اللي اتركّب منهم بيفضل منفذ.</small><div class="tt"><button class="pr" data-sp82="${p.id}">🧰 رجّع الاحتياطي وشيله من الطلب</button></div></div>`}
function sp82Go(pid){const p=DB.ph.find(x=>String(x.id)==pid);if(!p||!uEditP(p))return;const L=sp82List(p);if(!L.length)return toastT('مفيش احتياطي فاضل');
 const nb=wq(L.reduce((a,o)=>a+o.back,0));if(!confirm(`الاحتياطي اللي ما اتركّبش في ${p.no}:\n`+L.map(o=>'• '+o.t.n+' · '+o.t.z(o.r,p.sh)+' × '+wq(o.q-o.x)).join('\n')+`\n\nهيتشالوا من طلب الصيدلية${nb>0?'، و'+nb+' قطعة مستلمة هترجع المخزن':''}. متأكد؟`))return;
 try{snap('قبل رجوع الاحتياطي · '+p.no)}catch(e){}let ret=0;
 L.slice().sort((a,b)=>b.i-a.i).forEach(o=>{const r=o.r,sh=rsh(r,p.sh);if(o.back>0){let P=[];try{P=whParts(o.t,r,p.sh)||[]}catch(e){}
   P.forEach(y=>{const c=wq(o.back*(+y.f||0));if(c>0){whAdd(Object.assign({},y,{sh}),c,'in','ret','🧰 رجوع احتياطي ما اتركّبش · صيدلية '+p.no);ret+=c}})}
  if(o.x>0){r.q=o.x;r.r=Math.min(+r.r||0,o.x);if(r.wf!=null)r.wf=Math.min(+r.wf||0,o.x);['rpR','rpL'].forEach(k=>{if(r[k]!=null)r[k]=Math.min(+r[k]||0,o.x)});r.nt=(r.nt||'').replace(/احتياطي/,'احتياطي (اتركّب '+o.x+')')}
  else (p.rows[o.t.id]||[]).splice(o.i,1)});
 p.modAt=nowIso();sv();snd('ok');render();toastT('🧰 الاحتياطي اتشال من الطلب'+(ret?' ورجع '+wq(ret)+' للمخزن':''))}

// ---------- hooks ----------
const _render82=render;render=function(){const r=_render82.apply(this,arguments);
 try{if(V.v=='ph'){pc82Ph();const p=curP(),m=document.querySelector('#app main');if(p&&m&&!m.querySelector('.sp82')){const h=sp82Card(p);if(h){const j=m.querySelector('.j80');if(j)j.insertAdjacentHTML('afterend',h);else m.insertAdjacentHTML('afterbegin',h)}}}}catch(e){console.warn('n8.2',e)}return r};
const _v24Click82=v24Click;v24Click=function(d,b){if(d.sp82){sp82Go(d.sp82);return 1}return _v24Click82(d,b)};
