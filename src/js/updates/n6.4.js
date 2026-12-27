// ---------- 0.6.4 (file n6.4.js) ----------
// New version naming: the version is the update counter digit by digit (X.Y.Z): 64 = 0.6.4, 100 = 1.0.0
// 1) stock-take import: a Floor Header line whose name or big size is missing for its section is opened automatically
//    (name added to the section names, big size opened for the name) — only if the line then matches the catalog
// 2) the import sheet says exactly which lines will be fixed automatically and which stay unmatched, with the reason
// 3) clearer names for the two «تراجع عن آخر استيراد» buttons (edited in v1.2.js / v1.3.js)
// 4) «Toddler's Growth» Baby gets Floor Header big (BIGFH in core/02-colors-fields.js)
// (bulk management-report file names were already English since 2.9: fnEn)

const wiRes64=()=>{WCK=null;WCL=null};
// try to make a Floor Header line match: first only the name, then also the big size; commit=false only tests and puts everything back
// returns '' (no), 'n' (the name was enough) or 'b' (the big size had to be opened too)
function wiTry64(x,commit){
 if(!x||x.ty!='Floor Header'||!x.sec||!x.nm||x.old||x.sh==2||x.sec=='Medicated'||x.sec=='Pharmacy')return '';
 const X=DB.cfg.xn=DB.cfg.xn||{},k='nm:'+x.sec,B=DB.cfg.bgf=DB.cfg.bgf||[],bk=x.sec+'|'+x.nm;
 const hadN=(X[k]||[]).some(v=>nk(v)==nk(x.nm)),hadB=B.includes(bk);let addB=false,res='';
 if(!hadN){X[k]=X[k]||[];X[k].push(x.nm);xnApply();wiRes64()}
 try{if(whImpOk(x))res='n'}catch(e){}
 if(!res&&!hadB){B.push(bk);addB=true;xnApply();wiRes64();try{if(whImpOk(x))res='b'}catch(e){}}
 if(!(res&&commit)){if(!hadN)X[k]=X[k].filter(v=>v!==x.nm);if(addB)DB.cfg.bgf=DB.cfg.bgf.filter(v=>v!==bk);xnApply();wiRes64()}
 return res}
const _whImpGo64=whImpGo;
whImpGo=function(){const added=[];try{if(WIMP&&WIMP.L)WIMP.L.forEach(x=>{if(whImpOk(x))return;if(wiTry64(x,true))added.push(x.nm+' '+x.size)})}catch(e){console.error(e)}
 const r=_whImpGo64.apply(this,arguments);if(added.length)setTimeout(()=>toastT('✓ اتفتح تلقائي: '+[...new Set(added)].join('، ')),1500);return r};

// why a line does not match
function wiWhy64(x){
 const o=wiBase(x),sz=v=>String(v||'').replace(/\s+/g,''),C=wiCat(),same=c=>c.ty==o.ty&&(!o.sec||c.sec==o.sec);
 if(!C.some(c=>same(c)&&c.nm==o.nm))return 'الاسم «'+o.nm+'» مش موجود'+(o.sec?' في قسم '+o.sec:'')+' للنوع ده';
 if(!C.some(c=>same(c)&&c.nm==o.nm&&c.sh==o.sh))return 'نوع الرف '+(o.sh>=0?SH[o.sh]:'—')+' مش متاح للاسم ده';
 if(!C.some(c=>same(c)&&c.nm==o.nm&&c.sh==o.sh&&sz(c.size)==sz(o.size)))return 'المقاس «'+o.size+'» مش متاح للاسم ده';
 return 'الخامة «'+(x.mat||'—')+'» مش مطابقة';}
// 'auto' = will be fixed when added, otherwise the reason text
function wiState64(x){if(whImpOk(x))return '';const t=wiTry64(x,false);if(t=='n')return 'auto:الاسم جديد وهيتضاف للمسميات لوحده';if(t=='b')return 'auto:هيتفتح له الاسم أو المقاس الكبير لوحده';if(wiNew(x)&&x.ty!='Floor Header')return 'auto:الاسم جديد وهيتضاف للمسميات لوحده';return wiWhy64(x)}
function wiAnnotate64(){
 if(typeof WIMP=='undefined'||!WIMP||!WIMP.L)return;const el=document.querySelector('.csh .cshb');if(!el)return;
 const rows=el.querySelectorAll('.cnpi');if(rows.length!=WIMP.L.length)return;
 const mk=(c,t)=>{const g=document.createElement('b');g.className=c;if(c=='wimpok')g.style.color='#4caf50';g.textContent=t;return g};
 let nA=0,bad={},NN=[];
 WIMP.L.forEach((x,i)=>{const st=wiState64(x);if(!st)return;const b=rows[i].querySelector('small b.winew,small b.wimpbad');
  if(st.slice(0,5)=='auto:'){if(/الاسم جديد/.test(st))NN.push(x.nm);else nA++;if(b)b.replaceWith(mk('wimpok',' · ✓ '+st.slice(5)))}
  else{bad[st]=(bad[st]||0)+1;if(b)b.textContent=' · ⚠ '+st+' — مش هيتسحب'}});
 // the names are added by themselves when the lines are added (n3.8), so the old «➕ ضيف» button and its warning are not needed
 el.querySelectorAll('[data-wixn]').forEach(b=>{const c=b.closest('.cshr');(c||b).remove()});
 const nn=[...new Set(NN)];
 el.querySelectorAll(':scope > small > b.winew').forEach(b=>{if(/^🆕/.test(b.textContent)){if(nn.length)b.replaceWith(mk('wimpok','✓ '+nn.length+' اسم جديد هيتضاف للبرنامج لوحده لما تدوس «ضيفهم للمخزن» وهيتسحب عادي: '+nn.join('، ')));else{const pr=b.previousElementSibling;if(pr&&pr.tagName=='BR')pr.remove();b.remove()}}});
 const top=el.querySelector(':scope > small > b.wimpbad');if(!top)return;const nB=Object.values(bad).reduce((a,b)=>a+b,0);
 const w=document.createElement('span');
 if(nA){const a=mk('wimpok','✓ '+nA+' صنف اسمه أو مقاسه الكبير هيتفتح لوحده وهيتسحب عادي.');w.appendChild(a)}
 if(nB){if(nA)w.appendChild(document.createElement('br'));w.appendChild(mk('wimpbad','⚠ '+nB+' صنف مش مطابق: هيتضافوا للمخزن لكن مش هيتسحبوا لأي صيدلية.'));Object.keys(bad).forEach(k=>{w.appendChild(document.createElement('br'));w.appendChild(document.createTextNode('• '+k+' ('+bad[k]+')'))})}
 top.replaceWith(w)}
const _whImpOpen64=whImpOpen;
whImpOpen=function(q,fn){const r=_whImpOpen64.apply(this,arguments);try{if(!q||q.kind=='966-warehouse')wiAnnotate64()}catch(e){console.error(e)}return r};
