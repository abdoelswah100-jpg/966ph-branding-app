// ---------- 4.0 (file n3.9.js) ----------
// 1) End gandola side (and side acrylic) pulls the side of the name's section colour on every shelf type, new design only
//    (Premium Deo / Elc. hair grooming / Body Mists / Mouthwash … → Care side, Lenses / Beauty Device … → Beauty side,
//    Home care / Sports Nutrition … → Health side, Baby (Big) / Baby Food → Baby side). Old Turkish keeps its own mapping (اطفال / جمال / عناية / صحة).
// 2) Old Turkish End gandola header also takes the old stock recorded by section in Arabic (اطفال / جمال / عناية / صحة), same size
// 3) Roland sheet: a suggestion per section by the owner's rule (Roland covers the names → Roland; more than 2 names short → regular). He still decides.
// 4) default reserve for December-on pharmacies (not maintenance): Floor Header Mouthwash 1, End gandola Premium Deo 1, Die Cut 4 per section,
//    Care for Life 1 — shown as a bar with «➕ ضيف الناقص» (adds only what is missing) or «إخفاء»; never added by itself
// 5) Medicated: «➕ الـ 8 ماركات» (Laroch posay … Oilatum, 1 each) and «➕ الاحتياطي» (Vichy, FILORGA, BEPANTHEN, Cerave)
const SIDE39={Personal:'Personal · Personal Care · نهتم بعنايتك',Beauty:'Beauty · Beauty care · نهتم بجمالك',Baby:'Baby (Small) · Baby Care · نهتم بطفلك',Health:'Health · Health care · نهتم بصحتك'};
const egSec39=nm=>{const m=/^(Personal|Beauty|Baby|Health)\b/.exec(String(nm||''));return m?m[1]:''};
const rid39=()=>'m'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
// ---- 1) side by section colour
const _whParts39=whParts;whParts=function(t,r,s){const L=_whParts39.apply(this,arguments);try{if(!t||t.id!='eg'||!r)return L;const sh=rsh(r,s);if(sh==2)return L;
 if(r.od=='قديم')return L;const sc=egSec39(r.nm);if(!sc)return L;
 L.forEach(y=>{if(y.ep=='s'||y.ep=='a'){y.nm=SIDE39[sc];y.sec=sc}})}catch(e){console.warn(e)}return L};
// ---- 2) Old Turkish header: old stock named by section in Arabic
const _whPool39=whPool;whPool=function(y){const B=_whPool39.apply(this,arguments);try{if(!y||y.ty!='End gandola - Header'||y.sh!=2)return B;const a=EGSEC[y.sec];if(!a||y.nm==a)return B;
 const sz=v=>String(v||'').replace(/\s+/g,''),X=WU().filter(x=>+x.qty>0&&x.ty==y.ty&&x.nm==a&&sz(x.size)==sz(y.size)&&nk(x.mat)==nk(y.mat)&&!B.includes(x));return B.concat(X)}catch(e){console.warn(e);return B}};
// ---- 3) Roland suggestion
function rl39Sug(p){return rl37Data(p).map(s=>{const I=Object.values(s.items||{}).filter(i=>i.need>0),n=I.length,c=I.filter(i=>i.rol>=i.need).length;return {sec:s.sec,n,c,rol:n>0&&s.rol>0&&n-c<=2}})}
const _rl37Open39=rl37Open;rl37Open=function(){const out=_rl37Open39.apply(this,arguments);try{const p=curP(),b=document.querySelector('.cshb.rl37');if(p&&b&&!b.querySelector('.rl39')){const S=rl39Sug(p).filter(x=>x.n);
 if(S.length){const h=`<div class="ph rl39"><small>💡 <b>الاقتراح (قاعدتك):</b> ${S.map(x=>`${esc(x.sec)} <b>${x.rol?'رولاند':'عادي'}</b> (الرولاند مغطي ${x.c} من ${x.n} مسمى)`).join(' · ')}. القرار ليك.</small></div>`,r=b.querySelector('.cshr');if(r)r.insertAdjacentHTML('beforebegin',h);else b.insertAdjacentHTML('beforeend',h)}}}catch(e){console.warn(e)}return out};
// ---- 4) default reserve
const DC39=['Beauty','Personal','Baby','Health'],PD39='Personal · Premium Deo · مزيلات عرق طبية';
function d39Miss(p){if(!p||!p.rows||p.st=='مكتملة'||p.mod=='صيانة'||isMnt(p)||String(p.mo||'')<'2026-12'||p.d39x)return [];const R=p.rows,o=[];
 if(!(R.fh||[]).some(r=>!r.cx&&r.nm=='Mouthwash'))o.push('Mouthwash');if(!(R.eg||[]).some(r=>!r.cx&&r.nm==PD39))o.push('Premium Deo');
 const dc=s=>(R.dc||[]).filter(r=>!r.cx&&r.sec==s).reduce((a,r)=>a+(+r.q||0),0);if(DC39.some(s=>dc(s)<4))o.push('Die Cut 4 لكل قسم');if(!(R.c4||[]).length)o.push('Care for Life');return o}
function d39Add(p){const R=p.rows,M=d39Miss(p);if(!M.length)return 0;
 if(M.includes('Mouthwash'))(R.fh=R.fh||[]).push({sec:'Personal',nm:'Mouthwash',sz:'قياسي',q:1,nt:'احتياطي',_i:rid39()});
 if(M.includes('Premium Deo')){const r={nm:PD39,sz:p.sh==2?'قياسي':'صغير',q:1,nt:'احتياطي',_i:rid39()};if(p.sh==2)r.egp='كامل';(R.eg=R.eg||[]).push(r)}
 R.dc=R.dc||[];DC39.forEach(s=>{const L=R.dc.filter(r=>!r.cx&&r.sec==s),n=L.reduce((a,r)=>a+(+r.q||0),0);if(n>=4)return;if(L.length)L[0].q=(+L[0].q||0)+4-n;else R.dc.push({sec:s,q:4,_i:rid39()})});
 if(!(R.c4||[]).length)R.c4=[{sz:'صغير 40×100',q:1,_i:rid39()}];if(typeof rl37Sync=='function')rl37Sync(p);p.modAt=nowIso();return M.length}
// ---- 5) Medicated brands
const MD39=['Laroch posay','EUCERIN','BIODERMA','QV','Ducray','AVENE','CetaphiL','Oilatum'],MDR39=['Vichy','FILORGA','BEPANTHEN','Cerave'];
function md39Add(p,res){const R=p.rows;R.md=R.md||[];let n=0;(res?MDR39:MD39).forEach(m=>{if(R.md.some(r=>!r.cx&&nk(r.nm)==nk(m)))return;const r={nm:m,q:1,_i:rid39()};if(res)r.nt='احتياطي';R.md.push(r);n++});if(n)p.modAt=nowIso();return n}
// ---- rendering
const _render039=render0;render0=function(){const out=_render039.apply(this,arguments);try{
 if(V.v=='ph'){const p=curP();if(p&&uEditP(p)){
  const M=d39Miss(p);if(M.length&&!document.querySelector('.d39')){const f=document.querySelector('.ck33')||document.querySelector('details[data-id]:not(.pinfo)');if(f)f.insertAdjacentHTML('beforebegin',`<div class="ywarn d39 np"><small>🧰 <b>الاحتياطي الافتراضي ناقص:</b> ${M.map(esc).join('، ')}</small><div class="tt"><button class="pr" data-d39go="1">➕ ضيف الناقص</button><button data-d39x="1">إخفاء</button></div></div>`)}
  const d=document.querySelector('details[data-id="md"]');if(d&&!d.querySelector('.md39')){const s=d.querySelector('summary');if(s)s.insertAdjacentHTML('afterend','<div class="md39 tt"><button data-md39="8">➕ الـ 8 ماركات</button><button data-md39="r">➕ الاحتياطي (4)</button></div>')}}}
}catch(e){console.warn(e)}return out};
const _v24Click39=v24Click;v24Click=function(d,b){
 if(d.d39go){const p=curP();if(p){const n=d39Add(p);sv();render();toastT(n?'✓ اتضاف الاحتياطي الافتراضي':'مفيش ناقص')}return 1}
 if(d.d39x){const p=curP();if(p){p.d39x=1;p.modAt=nowIso();sv();render()}return 1}
 if(d.md39){const p=curP();if(p){const n=md39Add(p,d.md39=='r');sv();render();toastT(n?'✓ اتضاف '+n+' ماركة':'كلهم موجودين')}return 1}
 return _v24Click39(d,b)};
setTimeout(()=>{try{PHEDIT.push('d39go','d39x','md39')}catch(e){console.warn(e)}},0);
