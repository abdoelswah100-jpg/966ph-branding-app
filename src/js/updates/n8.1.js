// ================= 0.8.1 (Abdullah 2026-12-16: «5» km) =================
// Visit tracking saves battery: the GPS works only near a pharmacy of the day.
// New native plugin VisitLoc (android-src/VisitLocPlugin.java + VisitLocService.java): one foreground location service,
// «lite» = network/wifi position every ~3 minutes (no GPS) while every pharmacy of the day is farther than 5 km,
// «precise» = GPS (15 s / 25 m) within 5 km; back to lite beyond 6 km (and never while a visit is open).
// Arrival / leaving logic is the same vOn of 2.8, fed with precise positions only. Without the plugin (older APK) 2.8 works as before.
const VLR={near:5,far:6};
const VL=()=>{try{return window.Capacitor&&Capacitor.isPluginAvailable&&Capacitor.isPluginAvailable('VisitLoc')?CP('VisitLoc'):null}catch(e){return null}};
let VLON=0,VLP=0,VLH=null,VLB=0;
const vlTxt=(pr,n)=>pr&&n?`قريب من صيدلية ${n.p.no} (${n.km<1?Math.round(n.km*1000)+' متر':n.km.toFixed(1)+' كم'}): بيتابع وصولك ومشيك بالـ GPS`:`متابعة موفرة: الـ GPS مقفول، وهيشتغل لما تقرب ${VLR.near} كم من صيدلية النهارده`;
function vlNear(c,A){let b=null;A.forEach(p=>{const l=locC(p);if(!l)return;const km=hv(c,l);if(!b||km<b.km)b={p,km}});return b}
function vlOpen(){const S=DB.cfg.vst||{};return Object.keys(S).some(k=>S[k]&&(S[k].t0||S[k].arr))}
function vlOn(l){if(!l)return;if(l.error){if(l.error=='NOT_AUTHORIZED')DB.cfg.vden=1;return}DB.cfg.vden=0;
 const h=new Date().getHours(),A=vActive();if(h<VZ.h0||h>=VZ.h1||!A.length){vStop();return}
 const c=[l.latitude,l.longitude],n=vlNear(c,A);DB.cfg.vlast={c,at:nowIso(),acc:l.accuracy,pr:!!l.precise};
 if(VLP&&l.precise)vOn({latitude:l.latitude,longitude:l.longitude});
 if(!VLON)return;
 const want=n&&(n.km<=VLR.near||(VLP&&n.km<VLR.far))||(VLP&&vlOpen())?1:0;
 if(want!=VLP){VLP=want;const P=VL();if(P)P.setMode({precise:!!want,title:'966Ph: متابعة الزيارات',text:vlTxt(want,n)}).catch(()=>{});if(V&&V.v=='ntf')render()}}
const _vStart81=vStart,_vStop81=vStop;
vStart=async function(){const P=VL();if(!P)return _vStart81.apply(this,arguments);if(VLON||VLB||!vOnCfg())return;const h=new Date().getHours();if(h<VZ.h0||h>=VZ.h1||!vActive().length)return;VLB=1;
 try{if(!VLH)VLH=await P.addListener('loc',vlOn);let pr=0,n=null;const L=DB.cfg.vlast;if(L&&L.c&&Date.now()-new Date(L.at)<15*6e4){n=vlNear(L.c,vActive());pr=n&&n.km<=VLR.near?1:0}
  await P.start({title:'966Ph: متابعة الزيارات',text:vlTxt(pr,n),precise:!!pr});VLON=1;VLP=pr;VW='vl'}
 catch(e){console.warn('VisitLoc',e);if(String(e&&(e.code||e.message)).includes('NOT_AUTHORIZED'))DB.cfg.vden=1}
 VLB=0;if(V&&V.v=='ntf')render()};
vStop=async function(){const P=VL();if(!P)return _vStop81.apply(this,arguments);const was=VLON;VLON=0;VLP=0;VW=null;if(was||1){try{await P.stop()}catch(e){}}if(V&&V.v=='ntf')render()};
const _vCfgHtml81=vCfgHtml;vCfgHtml=function(){let h=_vCfgHtml81.apply(this,arguments);if(!VL())return h;
 const st=VLON?(VLP?'📍 قريب من صيدلية: الـ GPS شغال':'🔋 موفرة: الـ GPS مقفول لحد ما تقرب '+VLR.near+' كم'):'';
 return h.replace('</small>',`</small><small class="hint">🔋 الـ GPS بيشتغل لما تقرب ${VLR.near} كم من صيدلية من صيدليات النهارده، وبيقفل لما تبعد أكتر من ${VLR.far} كم. وانت بعيد، الموبايل بيعرف مكانك التقريبي من الشبكة كل كام دقيقة، فالبطارية ما بتخلصش.</small>${st?`<small class="hint"><b>${st}</b></small>`:''}`)};
