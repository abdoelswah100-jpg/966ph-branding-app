// ---------- 3.6 (file n3.6.js) ----------
// تخطيط = plain colour from ready rolls only (no text, cut by need). Health room walls / door and Thank you have text or logo → printed by size → never «تخطيط».
//  - the health room button writes the walls as «لوجو» (n2.9 edited)
//  - Wall Sticker kind list for Health Room / Thank you = لوجو / لون فقط only
//  - existing rows: Health Room / Thank you with kind تخطيط (or سي ثرو / ثلجي) → لوجو, once per row, on every load and import
const PS36=['Health Room','Thank you - نشكركم'],LY36=['تخطيط','سي ثرو','ثلجي'];
(function(){const t=T.find(x=>x.id=='ws');if(!t)return;const f=t.f.find(y=>y.k=='kd');if(!f)return;const o=f.o;
 f.o=function(r){const L=(typeof o=='function'?o.apply(this,arguments):o).slice();return r&&PS36.includes(r.sec)?L.filter(x=>!LY36.includes(x)):L}})();
function ws36Fix(){let n=0;(DB.ph||[]).concat(typeof HID!='undefined'&&Array.isArray(HID)?HID:[]).forEach(p=>{((p.rows||{}).ws||[]).forEach(r=>{if(PS36.includes(r.sec)&&(LY36.includes(r.kd)||!r.kd)){r.kd='لوجو';n++}})});return n}
// runs after the first render (after the 3.1 roll conversion and the other one-time steps), then on every later render (imports / sync)
let WS36=0;const _render036=render0;render0=function(){const out=_render036.apply(this,arguments);if(WS36){try{if(ws36Fix())setTimeout(()=>sv(),0)}catch(e){console.warn(e)}}else setTimeout(()=>{WS36=1;try{if(ws36Fix()){sv();render()}}catch(e){console.warn(e)}},1500);return out};
// the add / edit form: a row switched to Health Room / Thank you takes لوجو
const _form036=typeof form=='function'?form:null;if(_form036)form=function(t,s){if(t&&t.id=='ws'){const d=draft(t,s);if(d&&PS36.includes(d.sec)&&(LY36.includes(d.kd)||!d.kd))d.kd='لوجو'}return _form036.apply(this,arguments)};
