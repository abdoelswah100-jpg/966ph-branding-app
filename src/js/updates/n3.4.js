// ---------- 3.4 (file n3.4.js) ----------
// 1) 📥 «استيراد ملف» = a highlighted card at the top of the backups screen (always visible, outside the groups), the old small link removed;
//    also «📥 استيراد ملف» in the ☰ menu right under «النسخ والاستيراد» (opens the file picker from any screen)
// 2) the layout (plan / plan2) opens inside the app:
//    phone: PDF pages rendered by PdfTools (Android PdfRenderer) into the zoom viewer, page by page; laptop: the browser shows the PDF in the same screen;
//    a plan image opens in the zoom viewer too; save / share = the original file; if rendering fails → the old way (external viewer)
const PDFP34=12;
function imp34Card(){return `<button class="imp34" data-pick="imp"><span class="i34">📥</span><span class="t34"><b>استيراد ملف</b><small>ملف صيدلية واحدة أو دمج نسخة</small><small class="s34">صيدليات · مخزن · جرد · استلام</small></span><span class="a34">›</span></button>`}
// menu entry under «النسخ والاستيراد»
(function(){const i=MENU.findIndex(m=>m[0]=='bk');MENU.splice(i<0?1:i+1,0,['imp34','استيراد ملف','upload'])})();
function imp34Pick(){document.querySelectorAll('.hmenu,.mshade').forEach(x=>x.remove());let i=document.getElementById('imp');
 if(!i){i=document.createElement('input');i.type='file';i.id='imp';i.accept='.json,application/json';i.hidden=true;document.body.appendChild(i)}i.click()}
// ---- layout viewer
function zoom34(pages,orig,name){zoom33(pages[0],name);const o=[...document.querySelectorAll('.z33')].pop();if(!o)return;o.classList.add('z34');o._z.blob=orig;o._z.name=name;
 const n=pages.length;if(n<2)return;let i=0;const im=o.querySelector('.z33v img'),U=pages.map(b=>URL.createObjectURL(b));
 o.querySelector('.z33b').insertAdjacentHTML('beforeend',`<span class="z34n"><button data-z34="-1">‹</button><b>صفحة <i>1</i> من ${n}</b><button data-z34="1">›</button></span>`);
 o._pg=d=>{i=Math.min(n-1,Math.max(0,i+d));im.src=U[i];o.querySelector('.z34n i').textContent=i+1;o._z.reset()}}
function pdfFrame34(blob,name){const u=URL.createObjectURL(blob),o=document.createElement('div');o.className='ovl pov z33 z34';
 o.innerHTML=`<div class="z33b"><button class="pr" data-ovlx="1">✕ إغلاق</button><button data-z33s="1">${ic('share')}حفظ / مشاركة</button></div><div class="z33v"><iframe src="${u}" title="PDF"></iframe></div>`;document.body.appendChild(o);o._z={blob,name,reset:()=>{}}}
async function pdfPages34(blob){const P=CP('PdfTools'),FS=CP('Filesystem');if(!P||!FS||!P.render)return null;
 const w=await FS.writeFile({path:'plan-'+Date.now()+'.pdf',data:await b64of(blob),directory:'CACHE'});let r;
 try{r=await P.render({path:w.uri,pages:PDFP34,width:2000})}finally{FS.deleteFile({path:w.uri,directory:'CACHE'}).catch(()=>{})}
 const L=[];for(const pg of (r&&r.pages)||[])L.push(await (await fetch('data:image/jpeg;base64,'+pg)).blob());return L.length?{L,count:(r&&r.count)||L.length}:null}
async function plan34(p,k){const m=(p.att||{})[k]||{},b=await attGet(p,k);if(!b){alert('الملف مش موجود على الجهاز ده. انقله بـ "نسخة كاملة مع الصور والمرفقات" أو ارفقه تاني.');return}
 const ty=b.type||m.t||'',nm=m.n||('Al-Dawaa '+p.no+' - plan'+(k=='plan2'?' 2':'')+(/pdf/i.test(ty)?'.pdf':'.jpg')),isPdf=/pdf/i.test(ty)||/\.pdf$/i.test(nm);
 if(!isPdf){zoom34([b],b,nm);return}
 if(CAPN()){const t=toast('⏳ بيفتح المخطط…');try{const R=await pdfPages34(b);t.remove();if(R){zoom34(R.L,b.type?b:new Blob([b],{type:'application/pdf'}),nm);if(R.count>R.L.length)toastT('⚠ المخطط '+R.count+' صفحة، اتعرض أول '+R.L.length+'. «حفظ / مشاركة» بيفتح الملف كله');return}}catch(e){t.remove();console.warn('plan render',e)}
  toastT('⚠ ما قدرتش أعرضه هنا، هيتفتح في عارض الموبايل');dl(nm,b,ty||'application/pdf');return}
 pdfFrame34(b.type?b:new Blob([b],{type:'application/pdf'}),nm)}
// ---- clicks
const _v24Click34=v24Click;v24Click=function(d,b){
 if(d.attopen&&/^plan/.test(d.attopen)){const p=curP();if(p){plan34(p,d.attopen);return 1}}
 if(d.z34){const o=b.closest('.z33');if(o&&o._pg)o._pg(+d.z34);return 1}
 if(d.mgo=='imp34'){imp34Pick();return 1}
 return _v24Click34(d,b)};
// ---- backups screen: the card on top
const _render034=render0;render0=function(){const out=_render034.apply(this,arguments);try{
 if(V.v=='bk'){const m=document.querySelector('#app main');if(m&&!m.querySelector('.imp34')){m.querySelectorAll('button.lnk[data-pick="imp"]').forEach(x=>x.remove());
  const w=document.createElement('div');w.className='imp34w';w.innerHTML=imp34Card();const u=m.querySelector('[data-phundo]');if(u)w.appendChild(u);m.insertBefore(w,m.firstChild)}}
}catch(e){console.warn(e)}return out};
