// ================= 0.7.4 =================
// (1) menu icons: «تجهيز الشغل» clipboard (no longer the same ✓ as «فحص البيانات»), «العهدة» box (no longer the same sheet as «مستندات الشركة»)
// (2) «بس» → «فقط» (and «لكن» where it meant «but») in the app texts; the stored option values that still hold «بس»
//     (End gandola «باك لايت + ستيكر بس» / «أكريليك بس», Medicated «Header بس» / «Side بس») are only shown with «فقط»
ICN.clip='<path d="M9 4h6a1 1 0 0 1 1 1v1H8V5a1 1 0 0 1 1-1z"/><path d="M16 5h2a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2"/><path d="M9 14l2 2 4-4"/>';
MENU.forEach(m=>{if(m[0]=='prep')m[2]='clip';if(m[0]=='cust')m[2]='box'});
const BS74=[['باك لايت + ستيكر بس','باك لايت + ستيكر فقط'],['أكريليك بس','أكريليك فقط'],['Header بس','Header فقط'],['Side بس','Side فقط']];
function bs74(root){if(!root)return;const H=root.innerHTML;if(!H||H.indexOf(' بس')<0)return;
 const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=tw.nextNode()){let t=n.nodeValue;if(t.indexOf(' بس')<0)continue;BS74.forEach(([a,b])=>{if(t.includes(a))t=t.split(a).join(b)});if(t!==n.nodeValue)n.nodeValue=t}}
const _render74=render;render=function(){const r=_render74.apply(this,arguments);try{bs74(document.querySelector('main'))}catch(e){}return r};
