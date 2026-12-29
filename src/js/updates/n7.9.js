// ---------- v0.7.9: English file names everywhere + maintenance statement shows jobs in progress ----------
(()=>{
// 1) file names: Arabic never leaves the app. fnEn (n2.9) already covers dl/shareFile/pickSave/nWrite/shareFiles; this closes the paths that skipped it (sharePdf, direct navigator.share, <a download>)
[[/صيانات/g,'Maintenance'],[/المنطقة/g,''],[/كشف/g,'Statement'],[/تقرير/g,'Report'],[/الملغي/g,'Cancelled'],[/قائمة التجهيز|التجهيز|تجهيز/g,'Prep'],[/السحب من/g,'Pulled from'],[/السحب|سحب/g,'Pull'],[/كتالوج/g,'Catalog'],[/أصناف|اصناف/g,'Items'],[/بيانات/g,'Data'],[/نسخة احتياطية/g,'Backup'],[/صورة|صور/g,'Photos'],[/ورقي/g,'Paper'],[/جدول/g,'Table']].forEach(x=>FNE.push(x));
const AR=/[؀-ۿ]/;
if(navigator.share){const S=navigator.share.bind(navigator);navigator.share=function(d){try{if(d&&d.files&&d.files.some(f=>f&&AR.test(f.name||'')))d=Object.assign({},d,{files:d.files.map(f=>f&&AR.test(f.name||'')?new File([f],fnEn(f.name),{type:f.type}):f)})}catch(e){}return S(d)}}
try{const D=Object.getOwnPropertyDescriptor(HTMLAnchorElement.prototype,'download');if(D&&D.set)Object.defineProperty(HTMLAnchorElement.prototype,'download',{configurable:true,enumerable:D.enumerable,get:D.get,set(v){D.set.call(this,fnEn(v))}})}catch(e){}
// laptop print dialog (Save as PDF) takes its file name from the page title: use the same English name the app uses for its other exports
try{const _pr=window.print.bind(window);window.print=function(){const t=document.title;try{document.title=fnEn(fname())}catch(e){}const back=()=>{document.title=t};window.addEventListener('afterprint',back,{once:true});try{return _pr()}finally{setTimeout(back,60000)}}}catch(e){}
// 2) maintenance statement: jobs of pharmacies still in progress (جاري) are listed with «لم تنفذ بعد», in the exported PDF/Excel only
const MP={on:0};
function pend(){const C=MU(),o=[];DB.ph.filter(p=>isMnt(p)&&(p.st=='جاري'||p.st=='بانتظار النواقص')).forEach(p=>{try{const c=JSON.parse(JSON.stringify(p));c.st='مكتملة';Object.values(c.rows||{}).forEach(a=>(a||[]).forEach(r=>{r.x=+r.q||1}));(mntLines(c)||[]).forEach(x=>{if(x.src&&C.items.some(i=>i.src==x.src))return;o.push(Object.assign({},x,{id:'pend:'+p.id+':'+o.length,at:p.modAt||'',ct:x.ct||p.ct||'',note:(x.note?x.note+' · ':'')+'لم تنفذ بعد',pend:1}))})}catch(e){console.error(e)}});return o}
window.mPend104=pend;window.mWith104=f=>{const o=MP.on;MP.on=1;try{return f()}finally{MP.on=o}};
const _mList=mList;mList=function(q){const L=_mList(q);if(!MP.on)return L;return L.concat(pend().filter(x=>mQx(x)==q)).sort((a,b)=>(a.dt||'').localeCompare(b.dt||'')||(a.at||'').localeCompare(b.at||''))};
['mntPdfEl','mntXlsx'].forEach(n=>{const f=eval(n);const w=function(){MP.on=1;try{return f.apply(this,arguments)}finally{MP.on=0}};if(n=='mntPdfEl')mntPdfEl=w;else mntXlsx=w});
const _mntHtml=mntHtml;mntHtml=function(){const h=_mntHtml.apply(this,arguments);try{const q=MU().cur,n=pend().filter(x=>mQx(x)==q).length;if(n)return `<div class="ph"><small style="flex:1">ℹ️ فيه <b>${n}</b> عمل صيانة لصيدليات تحت التنفيذ. بيظهروا في الكشف المصدّر (PDF وExcel) بعلامة «لم تنفذ بعد»، وهنا بعد ما تتنفذ.</small></div>`+h}catch(e){}return h};
})();
