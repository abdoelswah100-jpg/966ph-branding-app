// ================= 1.0.0 (Abdullah 2026-12-27): the soft look for the whole app + the week strip on the home screen =================
// The look is only CSS under html[data-ui=soft]; «عادي» in ☰ ▸ الشكل takes the attribute away. Reports, print and PDF keep their own colours.
const uiSoft=()=>(DB&&DB.cfg&&DB.cfg.ui)!=='flat';
const _cfg100=cfg;cfg=function(){const o=_cfg100.apply(this,arguments),h=document.documentElement;if(uiSoft())h.setAttribute('data-ui','soft');else h.removeAttribute('data-ui');return o};
const _lookHtml100=lookHtml;lookHtml=function(){return _lookHtml100.apply(this,arguments).replace('<b>الوضع</b>',`<b>شكل الواجهة</b><div class="opt">${[['soft','ناعم (بارز)'],['flat','عادي']].map(x=>`<button data-ui100="${x[0]}" class="${(uiSoft()?'soft':'flat')==x[0]?'on':''}">${x[1]}</button>`).join('')}</div><b>الوضع</b>`)};
// ---------- the week ----------
const DN100=['أحد','اثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت'],DF100=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const wk100=d=>addD(d,-new Date(d+'T12:00:00').getDay()),day100=d=>DB.ph.filter(p=>vIn(p,d)).sort((a,b)=>(a.st=='مكتملة')-(b.st=='مكتملة')||pSort(a,b));
function wk100Html(){const t=TD(),d=V.wd100||t,w=wk100(d),D=[0,1,2,3,4,5,6].map(i=>addD(w,i)),L=day100(d),i0=D.indexOf(d);
 return `<div class="wcard wk100"><div class="wk1h"><div><b>${DF100[i0]}</b><small>${d.slice(0,7)}</small></div>${d!=t?`<button data-wd100="${t}">النهارده</button>`:''}<strong>${+d.slice(8)}</strong></div>
 <div class="wk1r"><button class="wk1a" data-wd100="${addD(d,-7)}" aria-label="الأسبوع اللي فات">‹</button><div class="wk1t"><span class="puck" style="inset-inline-start:calc(${i0} * 100% / 7)"></span>${D.map((x,i)=>{const P=day100(x),n=P.length;return `<button data-wd100="${x}" class="${x==d?'on':''}${x==t?' td':''}" aria-label="${DF100[i]} ${+x.slice(8)}، ${n} صيدلية"><small>${DN100[i]}</small><b>${+x.slice(8)}</b><i>${n>3?`<em>${n}</em>`:P.map(p=>`<u${p.st=='مكتملة'?' class="ok"':''}></u>`).join('')}</i></button>`}).join('')}</div><button class="wk1a" data-wd100="${addD(d,7)}" aria-label="الأسبوع الجاي">›</button></div>
 ${L.length?L.map(p=>{let g={d:0,n:0};try{g=tkProg(p,'x')}catch(e){}const c=g.n?Math.min(100,Math.round(g.d/g.n*100)):0;return `<button class="wk1p" data-go="${p.id}"><b>${esc(p.no)}${isMnt(p)?' 🔧':''}</b><span>${esc([p.name,p.ct].filter(Boolean).join(' · ')||p.mod||'')}</span><em>${p.st=='مكتملة'?'✓ مكتملة':c+'%'}</em>${p.st=='مكتملة'?'':`<span class="wk1b"><i style="width:${c}%"></i></span>`}</button>`}).join(''):`<small class="wk1e">مفيش شغل في اليوم ده.</small>`}</div>`}
const _homeHtml100=homeHtml;homeHtml=function(){let b='';try{b=wk100Html()}catch(e){console.warn('wk100',e)}return b+_homeHtml100.apply(this,arguments)};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b)return;const d=b.dataset;if(d.wd100){V.wd100=d.wd100;tkRe();return}if(d.ui100){DB.cfg.ui=d.ui100;svq();tkRe()}});
// the «انتقل لـ» row sits under the header, also when the pharmacy header is tall
const _render100=render;render=function(){const o=_render100.apply(this,arguments);try{const h=document.querySelector('#app>header');if(h)document.documentElement.style.setProperty('--hh100',h.offsetHeight+'px')}catch(e){}return o};
// 1.0.1: «تلقائي» on a dark phone gets the same dark colours as «داكن» (before, only a part of them)
const DM101=window.matchMedia?matchMedia('(prefers-color-scheme:dark)'):null,_cfg101=cfg;
cfg=function(){const o=_cfg101.apply(this,arguments),t=DB.cfg.th;if(t!='dark'&&t!='light'&&DM101)document.documentElement.setAttribute('data-th',DM101.matches?'dark':'light');return o};
if(DM101&&DM101.addEventListener)DM101.addEventListener('change',()=>{try{cfg()}catch(e){}});
