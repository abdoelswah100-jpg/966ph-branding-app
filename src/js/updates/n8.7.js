// ================= 0.8.7 (Abdullah 2026-12-22 13:36 «انفذ التحديث دلوقتي») =================
// (1) Side Acrylic Shelves Wall for Regular Turkish too (was Old Turkish only), size 218×62 (height × width); side = curve direction
// (2) Floor Header: «رولاند؟» on the row itself (نعم / لا / empty = the pharmacy's section setting); rl37Sync keeps the row choice
// (3) status «لم تبدأ» turns «جاري» by itself on the recorded start day (status only: no quantities, receipts or custody change)

// ---------- (1) wall side acrylic for Regular Turkish ----------
SZD['saw.0']=['218×62'];
(function(){const t=T.find(x=>x.id=='saw');if(!t)return;if(t.only&&!t.only.includes(0))t.only=t.only.concat([0]);
 const f=t.f.find(x=>x.k=='sz');if(f)f.o=(r,s)=>{const o=s===0?SZ('saw.0'):SZ('saw');return (o&&o.length?o:SZD[s===0?'saw.0':'saw']).slice()};})();
function saw87Cfg(){try{const z=DB&&DB.cfg&&DB.cfg.sz;if(z&&Array.isArray(z['saw.0'])&&!z['saw.0'].length)delete z['saw.0']}catch(e){}}

// ---------- (2) Roland on the Floor Header row ----------
(function(){const t=T.find(x=>x.id=='fh');if(!t)return;if(!t.f.some(x=>x.k=='rlx')){const i=t.f.findIndex(x=>x.k=='q');
 const f=Object.assign(sel('rlx','رولاند؟',()=>['','نعم','لا']),{hint:'فاضي = حسب إعداد القسم في الصيدلية · نعم = طباعة رولاند للبند ده · لا = عادي (باك لايت)',hide:(d,s)=>rsh(d,s)===2});
 t.f.splice(i<0?t.f.length:i,0,f)}})();
if(typeof FPX!='undefined'&&!FPX.includes('rlx'))FPX.push('rlx');
rl37Sync=function(p){if(!p||!p.rows)return 0;let n=0;(p.rows.fh||[]).forEach(r=>{const old=rsh(r,p.sh)==2;const v=old?0:r.rlx=='نعم'?1:r.rlx=='لا'?0:(rlSec37(p,r.sec)?1:0);if((r.rlm?1:0)!==v){if(v)r.rlm=1;else delete r.rlm;n++}});return n};

// ---------- (3) «لم تبدأ» → «جاري» on the start day ----------
function st87Auto(){let n=0;const td=TD();(DB.ph||[]).forEach(p=>{if(p&&p.st==ST[0]&&/^\d{4}-\d{2}-\d{2}$/.test(p.ds||'')&&p.ds<=td){p.st=ST[1];p.st87=td;p.modAt=nowIso();n++}});return n}

const _render087=render0;render0=function(){try{saw87Cfg();let n=st87Auto();(DB.ph||[]).forEach(p=>{if(p&&p.rows&&(p.rows.fh||[]).some(r=>r.rlx))n+=rl37Sync(p)});if(n)sv()}catch(e){console.warn('n87',e)}return _render087.apply(this,arguments)};
