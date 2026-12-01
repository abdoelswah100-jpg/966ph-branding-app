// ---------- 3.8 (file n3.8.js) ----------
// 1) Beauty gets Body Lotion / Body Cream / Body Mists (Wall + Floor Header) in the code itself (every device, every update)
// 2) stock-take import: a name new to its section («🆕 اسم جديد») is added to that section's list by itself when he presses «ضيفهم»
// 3) pharmacy Excel: a coloured mark (the cell next to the count, the size / count cells, or the whole row) in another section's colour
//    = that name in that section's colour. Compared with the section colours of column A in the same file. Wall / Floor Header only.
//    Image: the section's own picture when there is one; else the original picture + «🎨 مطلوب بلون <section>» (review, summary, shortages, Khobar)
const NAT38=Object.fromEntries(Object.entries(XNB.NM).map(([k,v])=>[k,v.slice()])),ADD38={Beauty:['Body Lotion','Body Cream','Body Mists']};
Object.entries(ADD38).forEach(([s,L])=>L.forEach(n=>{if(!XNB.NM[s].includes(n))XNB.NM[s].push(n);if(!NM[s].includes(n))NM[s].push(n)}));
// ---- colour tag
const natIn38=(n,s)=>(NAT38[s]||[]).some(v=>nk(v)==nk(n));
function clr38(r){if(!r||!S4.includes(r.sec)||!r.nm)return '';if(natIn38(r.nm,r.sec))return '';if(!S4.some(s=>s!=r.sec&&natIn38(r.nm,s)))return '';
 if(IMG[nk(r.sec+'|'+r.nm)]||BIMG[nk(r.sec+'|'+r.nm)])return '';return '🎨 مطلوب بلون '+r.sec}
['wh','fh'].forEach(id=>{const t=T.find(x=>x.id==id);if(!t)return;const z0=t.z;t.z=function(r){const z=z0.apply(this,arguments),c=clr38(r);return c?z+' · '+c:z}});
const _nqLines38=nqLines;nqLines=function(p,k){return _nqLines38.apply(this,arguments).map(x=>{const c=x&&x.t&&(x.t.id=='wh'||x.t.id=='fh')?clr38(x.r):'';return c&&!String(x.mat||'').includes('🎨')?Object.assign({},x,{mat:(x.mat||'')+' · '+c}):x})};
// ---- 2) stock import: add new names silently
function wi38Add(){if(typeof WIMP=='undefined'||!WIMP)return [];const X=DB.cfg.xn=DB.cfg.xn||{},A=[];WIMP.L.forEach(x=>{const k=wiNew(x);if(!k)return;X[k]=X[k]||[];if(!X[k].some(v=>nk(v)==nk(x.nm))){X[k].push(x.nm);A.push(x.nm)}});if(A.length){xnApply();if(typeof WCL!='undefined')WCL=null}return A}
const _whImpGo38=whImpGo;whImpGo=function(){const A=wi38Add();const out=_whImpGo38.apply(this,arguments);if(A.length)setTimeout(()=>toastT('✓ اتضاف للمسميات: '+[...new Set(A)].join('، ')),900);return out};
// ---- 3) Excel colours
const XLA=['lt1','dk1','lt2','dk2','accent1','accent2','accent3','accent4','accent5','accent6','hlink','folHlink'];
function rgbHex(h){h=String(h||'').replace(/^#/,'');if(h.length==8)h=h.slice(2);return h.length==6?[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)):null}
function tint38(c,t){if(!t)return c;let[r,g,b]=c.map(v=>v/255);const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let h=0,s=0,l=(mx+mn)/2;if(mx!=mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx==r?(g-b)/d+(g<b?6:0):mx==g?(b-r)/d+2:(r-g)/d+4;h/=6}
 l=t<0?l*(1+t):l*(1-t)+t;const f=(p,q,x)=>{if(x<0)x+=1;if(x>1)x-=1;return x<1/6?p+(q-p)*6*x:x<1/2?q:x<2/3?p+(q-p)*(2/3-x)*6:p};let R,G,B;if(!s)R=G=B=l;else{const q=l<.5?l*(1+s):l+s-l*s,p=2*l-q;R=f(p,q,h+1/3);G=f(p,q,h);B=f(p,q,h-1/3)}return [R,G,B].map(v=>Math.round(v*255))}
async function xlFills38(buf){const z=await unzip(buf),P=x=>new DOMParser().parseFromString(x||'','application/xml'),th={};
 try{const T0=P(z['xl/theme/theme1.xml']),cs=T0.getElementsByTagNameNS('*','clrScheme')[0];if(cs)[...cs.children].forEach(e=>{const c=e.firstElementChild;if(!c)return;th[e.localName]=c.getAttribute('lastClr')||c.getAttribute('val')})}catch(e){}
 const S=P(z['xl/styles.xml']),F=[...S.getElementsByTagName('fills')[0]?.getElementsByTagName('fill')||[]].map(f=>{const p=f.getElementsByTagName('patternFill')[0];if(!p||(p.getAttribute('patternType')||'none')=='none')return null;const c=p.getElementsByTagName('fgColor')[0];if(!c)return null;
  const t=+(c.getAttribute('tint')||0);if(c.getAttribute('rgb'))return tint38(rgbHex(c.getAttribute('rgb')),t);if(c.getAttribute('theme')!=null){const h=th[XLA[+c.getAttribute('theme')]];return h?tint38(rgbHex(h),t):null}return null});
 const X=[...S.getElementsByTagName('cellXfs')[0]?.getElementsByTagName('xf')||[]].map(x=>F[+(x.getAttribute('fillId')||0)]||null);
 let sp='xl/worksheets/sheet1.xml';try{const wb=P(z['xl/workbook.xml']),s1=wb.getElementsByTagName('sheet')[0],rid=s1.getAttribute('r:id')||s1.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id'),rl=[...P(z['xl/_rels/workbook.xml.rels']).getElementsByTagName('Relationship')].find(r=>r.getAttribute('Id')==rid);if(rl){const t=rl.getAttribute('Target');sp=t.startsWith('/')?t.slice(1):'xl/'+t}}catch(e){}
 const R=[];[...P(z[sp]).getElementsByTagName('row')].forEach(r=>{const ri=+(r.getAttribute('r'))-1,o=[];const rs=r.getAttribute('s');[...r.getElementsByTagName('c')].forEach(c=>{const L=((c.getAttribute('r')||'').match(/^[A-Z]+/)||[''])[0];let ci=0;for(const ch of L)ci=ci*26+ch.charCodeAt(0)-64;if(ci)o[ci-1]=X[+(c.getAttribute('s')||0)]||null});if(rs&&r.getAttribute('customFormat')=='1')o.row=X[+rs]||null;R[ri]=o});return R}
const sat38=c=>c?Math.max(...c)-Math.min(...c):0,hue38=c=>{const[r,g,b]=c,mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;if(!d)return 0;let h=mx==r?((g-b)/d)%6:mx==g?(b-r)/d+2:(r-g)/d+4;h*=60;return h<0?h+360:h},d38=(a,b)=>{const x=Math.abs(hue38(a)-hue38(b));return Math.min(x,360-x)};
function xMark38(rows,fills,items){const hi=rows.findIndex(r=>r&&r.some(c=>/^c\s*desc$/i.test(String(c).trim())));if(hi<0)return 0;const H=rows[hi].map(c=>String(c).trim().toLowerCase()),cA=H.indexOf('a desc'),cG=H.findIndex(h=>h.startsWith('grouping')),cS=H.indexOf('size'),cQ=H.indexOf('qty');
 const ref={};let last='';for(let i=hi+1;i<rows.length;i++){const a=String((rows[i]||[])[cA]||'').trim();if(a)last=XSEC[xkey(a)]||last;const f=(fills[i]||[])[cA];if(last&&S4.includes(last)&&f&&sat38(f)>40&&!ref[last])ref[last]=f}
 S4.forEach(s=>{if(!ref[s]){const c=rgbHex(COL[s]);if(c)ref[s]=c}});const c0=Math.min(...[cG,cS,cQ].filter(x=>x>=0)),c1=Math.max(cS,cQ)+1;let n=0;
 items.forEach(x=>{if(x.t!='wh'&&x.t!='fh'||!S4.includes(x.sec))return;const F=fills[x.row]||[];let m=null;for(let c=c0;c<=c1;c++){const f=F[c]||F.row;if(f&&sat38(f)>15){m=f;break}}if(!m)return;
  const best=S4.map(s=>[s,d38(m,ref[s])]).sort((a,b)=>a[1]-b[1])[0][0];if(best==x.sec)return;x.csw=x.sec;x.sec=best;n++;const k='nm:'+best,X=DB.cfg.xn=DB.cfg.xn||{};if(x.nm&&!(NM[best]||[]).some(v=>nk(v)==nk(x.nm))){X[k]=X[k]||[];X[k].push(x.nm);xnApply()}});return n}
xOpen=async function(pid,blob,name){try{const buf=await blob.arrayBuffer(),rows=await readXlsx(buf);const p=DB.ph.find(y=>y.id==pid),r=xParse(rows,[],p);if(r.err)return alert(r.err);
 try{const F=await xlFills38(buf);xMark38(rows,F,r.items)}catch(e){console.warn('excel colours',e)}goV({v:'xr',xr:{pid,file:name,items:r.items},op:{},dr:{},q:V.q,p:pid})}catch(e){console.error(e);alert('تعذّر قراءة ملف الـ Excel')}};
// review screen: the section's picture and the colour note
const _render038=render0;render0=function(){const out=_render038.apply(this,arguments);try{if(V.v=='xr'&&V.xr){V.xr.items.forEach((x,i)=>{if(!x.csw)return;const s=document.querySelector(`[data-xr="${i}:nm"]`),row=s&&s.closest('.xri');if(!row||row.querySelector('.x38'))return;const im=row.querySelector('img'),u=imgOf(x.nm,x.sec);if(im&&u)im.src=u;
 const c=clr38({sec:x.sec,nm:x.nm});row.querySelector('.xf')?.insertAdjacentHTML('beforebegin',`<div class="x38">🎨 بلون ${esc(x.sec)} (المسمى من ${esc(x.csw)})${c?' · مفيش صورة بلون '+esc(x.sec)+'، الصورة الأصلية':''}</div>`)})}}catch(e){console.warn(e)}return out};
