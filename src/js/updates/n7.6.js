// ================= 0.7.6 =================
// shelf type on checklist / pull lines: a row whose shelf is not Regular / New Turkish (same sizes) gets « · يوناني / أوكراني / تركي قديم»
// in its text (PDF / Excel / grouping) and a coloured badge on screen (Greek red, Ukrainian purple, Old Turkish muted)
const SHA76={2:'تركي قديم',3:'أوكراني',4:'يوناني'};
function sh76(s){return SHA76[s]?' · '+SHA76[s]:''}
const shB76=n=>`<small class="sh76 sh76-${n=='يوناني'?'gr':n=='أوكراني'?'ua':'ot'}">${n}</small>`;
const _prepHtml76=prepHtml;prepHtml=function(){const h=_prepHtml76();if(!/ · (يوناني|أوكراني|تركي قديم)/.test(h))return h;const d=document.createElement('div');d.innerHTML=h;
 d.querySelectorAll('.ppx,.f73n').forEach(el=>{const m=el.innerHTML.match(/\s·\s(يوناني|أوكراني|تركي قديم)(?=\s*(<|$))/);if(!m)return;el.innerHTML=el.innerHTML.replace(m[0],'');el.insertAdjacentHTML('beforebegin',shB76(m[1]))});
 return d.innerHTML};
