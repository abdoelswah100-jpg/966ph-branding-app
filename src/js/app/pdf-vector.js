// ---------- v0.7.9: vector PDF ----------
// Every PDF the app makes goes through buildPdf. Here the laid-out pages (pdfLayout) are written as real PDF drawing:
// text = embedded Cairo glyphs shaped by HarfBuzz (sharp at any zoom, can be copied/searched), boxes/borders = vector paths,
// pictures = embedded images. Anything that fails falls back to the old picture renderer at 4x (3x if the device can't).
const PV={p:null,F:null};
const pvB64=s=>{const d=atob(s),u=new Uint8Array(d.length);for(let i=0;i<d.length;i++)u[i]=d.charCodeAt(i);return u};
const pvN=n=>{n=Math.round(n*1000)/1000;return Object.is(n,-0)?'0':String(n)};
function pvInit(){if(PV.p)return PV.p;PV.p=(async()=>{
 if(typeof HBJS=='undefined'||typeof PDFV=='undefined')throw new Error('vector PDF assets not in this build');
 await HBJS.hbInit(pvB64(PDFV.wasm));const F={};
 for(const k in PDFV.f){const d=PDFV.f[k],bin=pvB64(d.b),face=new HBJS.Face(new HBJS.Blob(bin),0),font=new HBJS.Font(face),set=new Set();
  d.r.forEach(([a,b])=>{for(let c=a;c<=b;c++)set.add(c)});
  const ur=d.r.map(([a,b])=>'U+'+a.toString(16)+(b>a?'-'+b.toString(16):'')).join(',');
  const ff=new FontFace('PdfCairo',bin,{weight:String(d.w),unicodeRange:ur});document.fonts.add(ff);await ff.load();
  const hh=face.referenceTable('hhea'),hd=face.referenceTable('head'),i16=(t,o)=>{const v=(t[o]<<8)|t[o+1];return v>32767?v-65536:v};
  F[k]={k,bin,font,set,upm:face.upem,w:d.w,asc:i16(hh,4),desc:-i16(hh,6),bb:[i16(hd,36),i16(hd,38),i16(hd,40),i16(hd,42)]}}
 const st=document.createElement('style');st.textContent='html.pvon .pdfpg,html.pvon .pdfpg *{font-family:"PdfCairo","Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif!important}.pvnb::before,.pvna::after{content:none!important}';document.head.appendChild(st);
 PV.F=F;return F})();PV.p.catch(()=>{PV.p=null});return PV.p}

// ---- colors / small helpers ----
function pvCol(s){const q=/color\(srgb ([^)]+)\)/.exec(s||'');if(q){const v=q[1].split(/[\s\/]+/).filter(Boolean).map(parseFloat);return{r:v[0],g:v[1],b:v[2],a:v.length>3?v[3]:1}}const m=/rgba?\(([^)]+)\)/.exec(s||'');if(!m)return null;const v=m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat);return{r:v[0]/255,g:v[1]/255,b:v[2]/255,a:v.length>3?v[3]:1}}
async function pvDeflate(u){try{if(typeof CompressionStream=='undefined')return null;const cs=new CompressionStream('deflate'),w=cs.writable.getWriter();w.write(u);w.close();return new Uint8Array(await new Response(cs.readable).arrayBuffer())}catch(e){return null}}
const pvRR=(x,y,w,h,r)=>{// rounded rect path (CSS px, y down). r=[tl,tr,br,bl]
 const m=Math.min(w,h)/2;r=r.map(v=>Math.max(0,Math.min(v,m)));const k=0.5523,N=pvN;
 if(!r.some(v=>v>0.01))return `${N(x)} ${N(y)} ${N(w)} ${N(h)} re `;
 const [a,b,c,d]=r;return `${N(x+a)} ${N(y)} m ${N(x+w-b)} ${N(y)} l ${N(x+w-b+b*k)} ${N(y)} ${N(x+w)} ${N(y+b-b*k)} ${N(x+w)} ${N(y+b)} c ${N(x+w)} ${N(y+h-c)} l ${N(x+w)} ${N(y+h-c+c*k)} ${N(x+w-c+c*k)} ${N(y+h)} ${N(x+w-c)} ${N(y+h)} c ${N(x+d)} ${N(y+h)} l ${N(x+d-d*k)} ${N(y+h)} ${N(x)} ${N(y+h-d+d*k)} ${N(x)} ${N(y+h-d)} c ${N(x)} ${N(y+a)} l ${N(x)} ${N(y+a-a*k)} ${N(x+a-a*k)} ${N(y)} ${N(x+a)} ${N(y)} c h `};

// ---- document (objects, fonts, images) ----
function pvDoc(ttl){const D={sh:[],pages:[],imgs:[],icache:new Map(),gs:new Map(),used:{},ttl};
 D.gsName=a=>{a=Math.round(a*100)/100;if(!D.gs.has(a))D.gs.set(a,'G'+D.gs.size);return D.gs.get(a)};
 D.addImg=(o,key)=>{if(key&&D.icache.has(key))return D.icache.get(key);const n='I'+D.imgs.length;D.imgs.push(o);if(key)D.icache.set(key,n);return n};
 D.use=(k,g,w,u)=>{const m=D.used[k]||(D.used[k]=new Map());const e=m.get(g);if(!e)m.set(g,{w,u});else if(!e.u&&u)e.u=u};
 D.out=async()=>{const E=new TextEncoder(),parts=[],off=[];let len=0,id=0;const add=x=>{const u=typeof x=='string'?E.encode(x):x;parts.push(u);len+=u.length};
  const objs=[];const nid=()=>++id;
  const put=(n,dict,data)=>objs.push({n,dict,data});
  const stream=async(n,dict,raw,noz)=>{let z=noz?null:await pvDeflate(raw);if(z&&z.length<raw.length)put(n,dict+' /Filter /FlateDecode /Length '+z.length,z);else put(n,dict+' /Length '+raw.length,raw)};
  const cat=nid(),pgs=nid(),info=nid();
  // fonts
  const fref={};
  for(const k in D.used){const F=PV.F[k],m=D.used[k],t0=nid(),cid=nid(),fd=nid(),ff=nid(),tu=nid(),nm='PdfCairo'+(k[0]=='a'?'Arabic':'Latin')+(F.w>=700?'-Bold':'');fref[k]=t0;
   const gids=[...m.keys()].sort((a,b)=>a-b),u2=x=>(x/F.upm*1000);
   const W=gids.map(g=>g+' ['+pvN(u2(m.get(g).w))+']').join(' ');
   put(t0,`<< /Type /Font /Subtype /Type0 /BaseFont /${nm} /Encoding /Identity-H /DescendantFonts [${cid} 0 R] /ToUnicode ${tu} 0 R >>`);
   put(cid,`<< /Type /Font /Subtype /CIDFontType2 /BaseFont /${nm} /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> /FontDescriptor ${fd} 0 R /DW 1000 /W [${W}] /CIDToGIDMap /Identity >>`);
   put(fd,`<< /Type /FontDescriptor /FontName /${nm} /Flags 4 /FontBBox [${F.bb.map(u2).map(pvN).join(' ')}] /ItalicAngle 0 /Ascent ${pvN(u2(F.asc))} /Descent ${pvN(-u2(F.desc))} /CapHeight 700 /StemV ${F.w>=700?120:80} /FontFile2 ${ff} 0 R >>`);
   await stream(ff,'<< /Length1 '+F.bin.length,F.bin);objs[objs.length-1].dict+=' >>';
   const hx=g=>g.toString(16).padStart(4,'0'),ux=s=>[...s].map(ch=>{const c=ch.codePointAt(0);if(c<0x10000)return hx(c);const v=c-0x10000;return hx(0xD800+(v>>10))+hx(0xDC00+(v&1023))}).join('');
   const bf=gids.filter(g=>m.get(g).u).map(g=>`<${hx(g)}> <${ux(m.get(g).u)}>`);let cm='/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def\n/CMapName /Adobe-Identity-UCS def\n/CMapType 2 def\n1 begincodespacerange\n<0000> <FFFF>\nendcodespacerange\n';
   for(let i=0;i<bf.length;i+=100){const c=bf.slice(i,i+100);cm+=c.length+' beginbfchar\n'+c.join('\n')+'\nendbfchar\n'}
   cm+='endcmap\nCMapName currentdict /CMap defineresource pop\nend\nend';await stream(tu,'<<',E.encode(cm));objs[objs.length-1].dict+=' >>'}
  // images
  const iref=[];for(const im of D.imgs){const n=nid();iref.push(n);let sm='';
   if(im.a){const s=nid();await stream(s,`<< /Type /XObject /Subtype /Image /Width ${im.w} /Height ${im.h} /ColorSpace /DeviceGray /BitsPerComponent 8`,im.a);objs[objs.length-1].dict+=' >>';sm=` /SMask ${s} 0 R`}
   if(im.jpg)put(n,`<< /Type /XObject /Subtype /Image /Width ${im.w} /Height ${im.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode${sm} /Length ${im.jpg.length}`,im.jpg);
   else{await stream(n,`<< /Type /XObject /Subtype /Image /Width ${im.w} /Height ${im.h} /ColorSpace /DeviceRGB /BitsPerComponent 8${sm}`,im.rgb)}
   const o=objs[objs.length-1];if(!o.dict.endsWith('>>'))o.dict+=' >>'}
  const gsd='<< '+[...D.gs].map(([a,n])=>`/${n} << /ca ${a} /CA ${a} >>`).join(' ')+' >>';
  const fdict='<< '+Object.keys(fref).map(k=>`/F${k} ${fref[k]} 0 R`).join(' ')+' >>';
  const kids=[];
  for(const p of D.pages){const pn=nid(),cn=nid();kids.push(pn);
   const xo='<< '+[...p.xo].map(n=>`/${n} ${iref[+n.slice(1)]} 0 R`).join(' ')+' >>';
   put(pn,`<< /Type /Page /Parent ${pgs} 0 R /MediaBox [0 0 ${D.a5?'419.53 595.28':'595.28 841.89'}] /Resources << /Font ${fdict} /XObject ${xo} /ExtGState ${gsd} /Shading << ${D.sh.join(' ')} >> >> /Contents ${cn} 0 R >>`);
   await stream(cn,'<<',E.encode(D.a5?'q 0.70476 0 0 0.70706 0 0 cm\n'+p.ops+'\nQ':p.ops));objs[objs.length-1].dict+=' >>'}
  put(cat,`<< /Type /Catalog /Pages ${pgs} 0 R >>`);put(pgs,`<< /Type /Pages /Kids [${kids.map(k=>k+' 0 R').join(' ')}] /Count ${kids.length} >>`);
  const u16=s=>'<FEFF'+[...String(s||'')].map(ch=>{const c=ch.codePointAt(0);const h=x=>x.toString(16).padStart(4,'0');if(c<0x10000)return h(c);const v=c-0x10000;return h(0xD800+(v>>10))+h(0xDC00+(v&1023))}).join('')+'>';
  put(info,`<< /Title ${u16(D.ttl)} /Producer ${u16('966Ph Branding '+(typeof VER!='undefined'?VER:''))} >>`);
  add('%PDF-1.7\n%âãÏÓ\n');objs.sort((a,b)=>a.n-b.n);
  for(const o of objs){off[o.n]=len;if(o.data){add(o.n+' 0 obj\n'+(o.dict.endsWith('>>')?o.dict:o.dict+' >>')+'\nstream\n');add(o.data);add('\nendstream\nendobj\n')}else add(o.n+' 0 obj\n'+o.dict+'\nendobj\n')}
  const x=len;let xr='xref\n0 '+(id+1)+'\n0000000000 65535 f \n';for(let i=1;i<=id;i++)xr+=String(off[i]||0).padStart(10,'0')+' 00000 n \n';
  add(xr+`trailer\n<< /Size ${id+1} /Root ${cat} 0 R /Info ${info} 0 R >>\nstartxref\n${x}\n%%EOF`);
  return new Blob(parts,{type:'application/pdf'})};
 return D}

// ---- pictures (images, emoji, gradients, rotated bits) ----
async function pvCanvasImg(cv,photo){const w=cv.width,h=cv.height,x=cv.getContext('2d'),d=x.getImageData(0,0,w,h).data;let alpha=false;for(let i=3;i<d.length;i+=4)if(d[i]<255){alpha=true;break}
 if(!alpha&&photo){const s=atob(cv.toDataURL('image/jpeg',0.9).split(',')[1]),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return{w,h,jpg:u}}
 const rgb=new Uint8Array(w*h*3),a=alpha?new Uint8Array(w*h):null;for(let i=0,j=0,k=0;i<d.length;i+=4){rgb[j++]=d[i];rgb[j++]=d[i+1];rgb[j++]=d[i+2];if(a)a[k++]=d[i+3]}
 return{w,h,rgb,a}}
function pvLoad(src){return new Promise((ok,no)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=()=>no(new Error('image'));im.src=src})}
function pvInline(s,d){if(s.nodeType!=1)return;const cs=getComputedStyle(s);let t='';for(let i=0;i<cs.length;i++){const p=cs[i];t+=p+':'+cs.getPropertyValue(p)+';'}d.setAttribute('style',t);const a=s.childNodes,b=d.childNodes;for(let i=0;i<a.length&&i<b.length;i++)pvInline(a[i],b[i])}
// CSS linear-gradient -> PDF axial shading (stays vector); anything else -> null (picture)
function pvGrad(bi,x,y,w,h,D){const m=/^linear-gradient\((.*)\)$/.exec(bi.trim());if(!m||/,\s*(linear|radial|conic|url)/.test(bi))return null;
 const parts=[];let d=0,cur='';for(const c of m[1]){if(c=='(')d++;if(c==')')d--;if(c==','&&!d){parts.push(cur.trim());cur=''}else cur+=c}parts.push(cur.trim());
 let ang=180;const a0=parts[0];if(/^-?[\d.]+(deg|turn|rad)$/.test(a0)){ang=parseFloat(a0)*(a0.endsWith('turn')?360:a0.endsWith('rad')?180/Math.PI:1);parts.shift()}
 else if(/^to /.test(a0)){const t=a0.slice(3);const M={'top':0,'right':90,'bottom':180,'left':270,'top right':45,'right top':45,'bottom right':135,'right bottom':135,'bottom left':225,'left bottom':225,'top left':315,'left top':315};if(!(t in M))return null;ang=M[t];parts.shift()}
 const st=parts.map(p=>{const c=pvCol(p),pm=/\)\s+(-?[\d.]+)(%|px)?\s*$/.exec(p);return{c,p:pm?(pm[2]=='px'?null:parseFloat(pm[1])/100):undefined,px:pm&&pm[2]=='px'?parseFloat(pm[1]):undefined}});
 if(st.length<2||st.some(z=>!z.c||z.c.a<1))return null;
 const t=ang*Math.PI/180,dx=Math.sin(t),dy=-Math.cos(t),L=Math.abs(w*dx)+Math.abs(h*dy),cx=x+w/2,cy=y+h/2;
 st.forEach(z=>{if(z.px!=null)z.p=z.px/L});if(st[0].p==null)st[0].p=0;if(st[st.length-1].p==null)st[st.length-1].p=1;
 for(let i=1;i<st.length-1;i++)if(st[i].p==null){let j=i;while(st[j].p==null)j++;for(let k=i;k<j;k++)st[k].p=st[i-1].p+(st[j].p-st[i-1].p)*(k-i+1)/(j-i+1)}
 for(let i=1;i<st.length;i++)st[i].p=Math.max(st[i].p,st[i-1].p);
 const C=z=>`[${pvN(z.c.r)} ${pvN(z.c.g)} ${pvN(z.c.b)}]`,f2=(a,b)=>`<< /FunctionType 2 /Domain [0 1] /C0 ${C(a)} /C1 ${C(b)} /N 1 >>`;
 const p0=st[0].p,p1=st[st.length-1].p,span=(p1-p0)||1;let fn;
 if(st.length==2)fn=f2(st[0],st[1]);else{const fs=[],bd=[],en=[];for(let i=0;i<st.length-1;i++){fs.push(f2(st[i],st[i+1]));en.push('0 1');if(i)bd.push(pvN((st[i].p-p0)/span))}fn=`<< /FunctionType 3 /Domain [0 1] /Functions [${fs.join(' ')}] /Bounds [${bd.join(' ')}] /Encode [${en.join(' ')}] >>`}
 const sx=cx-dx*L/2+dx*L*p0,sy=cy-dy*L/2+dy*L*p0,ex=cx-dx*L/2+dx*L*p1,ey=cy-dy*L/2+dy*L*p1;
 const n='S'+D.sh.length;D.sh.push(`/${n} << /ShadingType 2 /ColorSpace /DeviceRGB /Coords [${pvN(sx)} ${pvN(sy)} ${pvN(ex)} ${pvN(ey)}] /Function ${fn} /Extend [true true] >>`);return n}
async function pvSnap(el,r,deep,sc){// draw one element (deep) or only its own background/border box (shallow) as a picture
 const cl=el.cloneNode(!!deep);pvInline(el,cl);const ow=el.offsetWidth||r.width,oh=el.offsetHeight||r.height;
 cl.style.position='absolute';cl.style.left=pvN((r.width-ow)/2)+'px';cl.style.top=pvN((r.height-oh)/2)+'px';cl.style.margin='0';if(!deep){cl.style.color='transparent';cl.textContent=''}
 const W=Math.max(1,Math.ceil(r.width)),H=Math.max(1,Math.ceil(r.height));
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><foreignObject x="0" y="0" width="${W}" height="${H}"><div xmlns="http://www.w3.org/1999/xhtml" style="position:relative;width:${W}px;height:${H}px">${new XMLSerializer().serializeToString(cl)}</div></foreignObject></svg>`;
 const im=await pvLoad('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg));await new Promise(ok=>setTimeout(ok,10));
 const cv=document.createElement('canvas');cv.width=Math.ceil(W*sc);cv.height=Math.ceil(H*sc);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);return pvCanvasImg(cv,false)}
async function pvImgEl(el,r,cs){const nw=el.naturalWidth,nh=el.naturalHeight;if(!nw||!nh)return null;
 const k=Math.min(1,Math.max(r.width*3/nw,r.height*3/nh,0.01)),cw=Math.max(1,Math.round(r.width*Math.min(3,nw/r.width||3))),ch=Math.max(1,Math.round(r.height*Math.min(3,nh/r.height||3)));
 const cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const x=cv.getContext('2d'),fit=cs.objectFit||'fill';
 let dw=cw,dh=ch,dx=0,dy=0;if(fit=='contain'||fit=='cover'||fit=='scale-down'){const s=(fit=='cover'?Math.max:Math.min)(cw/nw,ch/nh);dw=nw*s;dh=nh*s;dx=(cw-dw)/2;dy=(ch-dh)/2}
 x.drawImage(el,dx,dy,dw,dh);return pvCanvasImg(cv,nw*nh>40000)}
async function pvTextPic(txt,r,cs,col,sc){const pad=Math.ceil(r.height*0.3),W=Math.ceil(r.width)+pad*2,H=Math.ceil(r.height)+pad*2,cv=document.createElement('canvas');cv.width=W*sc;cv.height=H*sc;
 const x=cv.getContext('2d');x.scale(sc,sc);x.font=`${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji","Segoe UI Symbol","DejaVu Sans",sans-serif`;x.fillStyle=col;x.textBaseline='middle';x.direction='ltr';
 const m=x.measureText(txt),sx=m.width>0?Math.min(1.5,r.width/m.width):1;x.translate(pad,0);x.scale(sx,1);x.fillText(txt,0,pad+r.height/2);return{img:await pvCanvasImg(cv,false),pad}}

// ---- text ----
const PV_A=/[؀-ٟٮ-ۓە-ۯۺ-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]/,PV_L=/[\p{L}\p{N}\p{M}]/u,PV_X=/\p{Extended_Pictographic}/u,PV_J=/[‍︎️\u{1F3FB}-\u{1F3FF}⃣]/u;
function pvRuns(s){const ch=[];for(let i=0;i<s.length;){const c=s.codePointAt(i),n=c>0xFFFF?2:1,t=s.slice(i,i+n);let k=/\s/.test(t)?'S':PV_X.test(t)?'X':PV_A.test(t)?'A':PV_L.test(t)?'L':'N';if(PV_J.test(t)&&ch.length&&ch[ch.length-1].k!='S')k=ch[ch.length-1].k;ch.push({i,j:i+n,c,k});i+=n}
 // runs of one script; every punctuation mark is its own piece, so the browser's own bidi placement (57×11.5, (الرياض)) is kept exactly
 const out=[];for(const c of ch){if(c.k=='S')continue;const l=out[out.length-1];if(l&&l.k==c.k&&c.k!='N'&&l.c[l.c.length-1].j==c.i)l.c.push(c);else out.push({k:c.k,c:[c]})}
 return{ch,runs:out}}
function pvDirOf(ch,idx,par){const s=x=>x.k=='A'?'rtl':x.k=='L'&&!(x.c>47&&x.c<58)?'ltr':null; // 1.0.2: digits have no direction of their own: «أكتوبر (10) — 5 عمل»
 let a=null,b=null;for(let i=idx-1;i>=0&&!a;i--)a=s(ch[i]);for(let i=idx+1;i<ch.length&&!b;i++)b=s(ch[i]);return a&&a==b?a:par}
async function pvText(node,cs,alpha,B,P,D){
 let s=node.data;if(!s||!/\S/.test(s))return;const tt=cs.textTransform;const S=tt=='uppercase'?s.toUpperCase():tt=='lowercase'?s.toLowerCase():s;if(S.length!=s.length)return pvText0(node,s,cs,alpha,B,P,D);return pvText0(node,S,cs,alpha,B,P,D)}
async function pvText0(node,S,cs,alpha,B,P,D){
 const col=pvCol(cs.color);if(!col||col.a*alpha<=0.01)return;const size=parseFloat(cs.fontSize)||13,wk=(parseInt(cs.fontWeight)||400)>=600?700:400,ls=parseFloat(cs.letterSpacing)||0,par=cs.direction=='ltr'?'ltr':'rtl';
 const {ch,runs}=pvRuns(S),rg=document.createRange();
 const rects=(i,j)=>{rg.setStart(node,i);rg.setEnd(node,j);return [...rg.getClientRects()].filter(r=>r.width>0.05&&r.height>0.05)};
 for(const run of runs){// split by font coverage
  const L=PV.F['l'+wk],A=PV.F['a'+wk];const pick=c=>run.k=='X'?'x':(run.k=='A'?(A.set.has(c.c)?'a':L.set.has(c.c)?'l':'x'):(L.set.has(c.c)?'l':A.set.has(c.c)?'a':'x'));
  let sub=[];for(const c of run.c){const k=PV_J.test(String.fromCodePoint(c.c))&&sub.length?sub[sub.length-1].f:pick(c);const l=sub[sub.length-1];if(l&&l.f==k)l.c.push(c);else sub.push({f:k,c:[c]})}
  for(const sb of sub){const i=sb.c[0].i,j=sb.c[sb.c.length-1].j,dir=run.k=='A'?'rtl':run.k=='L'?'ltr':pvDirOf(ch,ch.indexOf(sb.c[0]),par);
   let R=rects(i,j);if(!R.length)continue;
   let groups=[{i,j,r:R[0]}];
   if(R.length>1){groups=[];for(const c of sb.c){const r=rects(c.i,c.j)[0];if(!r)continue;const g=groups[groups.length-1];if(g&&Math.abs(g.r.top-r.top)<2&&g.j==c.i){const l=Math.min(g.r.left,r.left),rt=Math.max(g.r.right,r.right);g.r={left:l,right:rt,top:Math.min(g.r.top,r.top),bottom:Math.max(g.r.bottom,r.bottom),width:rt-l,height:Math.max(g.r.bottom,r.bottom)-Math.min(g.r.top,r.top)};g.j=c.j}else groups.push({i:c.i,j:c.j,r})}}
   for(const g of groups){const txt=S.slice(g.i,g.j),r=g.r,x0=r.left-B.left,y0=r.top-B.top;
    if(sb.f=='x'){const t=await pvTextPic(txt,r,cs,cs.color,4),n=D.addImg(t.img);P.xo.add(n);const k=t.img.w/(r.width+t.pad*2);
     P.ops+=`q ${col.a*alpha<1?'/'+D.gsName(col.a*alpha)+' gs ':''}${pvN(t.img.w/4)} 0 0 ${pvN(-t.img.h/4)} ${pvN(x0-t.pad)} ${pvN(y0-t.pad+t.img.h/4)} cm /${n} Do Q\n`;continue}
    const F=PV.F[sb.f+wk],buf=new HBJS.Buffer();buf.addText(txt);buf.setDirection(dir=='rtl'?HBJS.Direction.RTL:HBJS.Direction.LTR);buf.guessSegmentProperties();HBJS.shape(F.font,buf);
    const G=buf.getGlyphInfosAndPositions();if(!G.length)continue;
    // which characters each glyph stands for (for copy / search)
    const cl=[...new Set(G.map(x=>x.cluster))].sort((a,b)=>a-b),seen=new Set();
    let adv=0;for(const x of G)adv+=x.xAdvance;const nChar=[...txt].length,expect=adv/F.upm*size+ls*nChar;
    let k=expect>0?r.width/expect:1;if(!(k>0.6&&k<1.6))k=1;
    const asc=F.asc/F.upm*size,ch0=(F.asc+F.desc)/F.upm*size,by=y0+(r.height-ch0)/2+asc;
    let tj='',o=`BT /F${F.k} ${pvN(size)} Tf ${pvN(k*100)} Tz ${pvN(ls)} Tc ${pvN(col.r)} ${pvN(col.g)} ${pvN(col.b)} rg ${col.a*alpha<1?'/'+D.gsName(col.a*alpha)+' gs ':''}1 0 0 -1 ${pvN(x0)} ${pvN(by)} Tm `;
    const u2=v=>v/F.upm*1000;
    for(const x of G){const gw=F.font.glyphHAdvance(x.codepoint);let u='';if(!seen.has(x.cluster)){seen.add(x.cluster);const e=cl[cl.indexOf(x.cluster)+1];u=txt.slice(x.cluster,e==null?txt.length:e)}D.use(F.k,x.codepoint,gw,u);
     const hx='<'+x.codepoint.toString(16).padStart(4,'0')+'>',adj=u2(gw-x.xAdvance);
     if(x.xOffset||x.yOffset){o+=(tj?'['+tj+'] TJ ':'')+`${pvN(x.yOffset/F.upm*size)} Ts [${pvN(-u2(x.xOffset))} ${hx} ${pvN(u2(x.xOffset)+adj)}] TJ 0 Ts `;tj=''}
     else tj+=hx+(Math.abs(adj)>0.01?' '+pvN(adj)+' ':'')}
    if(tj)o+='['+tj+'] TJ ';P.ops+=(col.a*alpha<1?'q ':'')+o+'ET'+(col.a*alpha<1?' Q':'')+'\n'}}}}

// ---- boxes / walk ----
function pvPseudo(root){// ::before / ::after become real spans so they are drawn too (gold bar before titles, dots, …)
 [root,...root.querySelectorAll('*')].forEach(el=>{['before','after'].forEach(w=>{const cs=getComputedStyle(el,'::'+w),c=cs.content;if(!c||c=='none'||c=='normal'||cs.display=='none')return;
  let t='';const m=/^(["'])(.*)\1$/.exec(c);if(m)t=m[2].replace(/\\([0-9a-fA-F]{1,6})\s?/g,(_,h)=>String.fromCodePoint(parseInt(h,16))).replace(/\\(.)/g,'$1');else{const a=/^attr\(([^)]+)\)$/.exec(c);if(a)t=el.getAttribute(a[1].trim())||''}
  const sp=document.createElement('span');let st='';for(let i=0;i<cs.length;i++){const p=cs[i];if(p=='content')continue;st+=p+':'+cs.getPropertyValue(p)+';'}sp.setAttribute('style',st);sp.textContent=t;sp.className='pvps';
  el.classList.add(w=='before'?'pvnb':'pvna');if(w=='before')el.insertBefore(sp,el.firstChild);else el.appendChild(sp)})})}
function pvRad(cs,w,h){return ['borderTopLeftRadius','borderTopRightRadius','borderBottomRightRadius','borderBottomLeftRadius'].map(p=>{const v=(cs[p]||'0').split(' ')[0];return v.endsWith('%')?parseFloat(v)/100*Math.min(w,h):parseFloat(v)||0})}
function pvBox(el,cs,r,alpha,B,P,D,collapse,skipBg,bOnly){const x=r.left-B.left,y=r.top-B.top,w=r.width,h=r.height;if(w<=0||h<=0)return;const rad=pvRad(cs,w,h);
 const fill=(c,path)=>{const a=c.a*alpha;if(a<=0.01)return;P.ops+=(a<1?`q /${D.gsName(a)} gs `:'')+`${pvN(c.r)} ${pvN(c.g)} ${pvN(c.b)} rg ${path}f`+(a<1?' Q':'')+'\n'};
 const bg=pvCol(cs.backgroundColor);if(!skipBg&&bg&&bg.a>0)fill(bg,pvRR(x,y,w,h,rad));
 const S=['Top','Right','Bottom','Left'].map(s=>({w:cs['border'+s+'Style']=='none'||cs['border'+s+'Style']=='hidden'?0:parseFloat(cs['border'+s+'Width'])||0,c:pvCol(cs['border'+s+'Color']),s:cs['border'+s+'Style']}));
 if((skipBg&&!bOnly)||!S.some(b=>b.w>0&&b.c&&b.c.a>0))return;
 const same=S.every(b=>b.w==S[0].w&&b.s==S[0].s&&b.c&&S[0].c&&b.c.r==S[0].c.r&&b.c.g==S[0].c.g&&b.c.b==S[0].c.b&&b.c.a==S[0].c.a);
 const dash=(st,bw)=>st=='dashed'?`[${pvN(bw*3)} ${pvN(bw*2)}] 0 d `:st=='dotted'?`[0 ${pvN(bw*2)}] 0 d 1 J `:'';
 const stroke=(c,bw,st,path)=>{const a=c.a*alpha;if(a<=0.01)return;P.ops+=`q ${a<1?'/'+D.gsName(a)+' gs ':''}${pvN(c.r)} ${pvN(c.g)} ${pvN(c.b)} RG ${pvN(bw)} w ${dash(st,bw)}${path}S Q\n`};
 if(same&&S[0].w>0&&(S[0].s=='solid'||!collapse)){const bw=S[0].w,i=collapse?0:bw/2;
  if(S[0].s=='solid'||S[0].s=='double'||S[0].s=='groove'||S[0].s=='ridge'||S[0].s=='inset'||S[0].s=='outset'){if(rad.some(v=>v>0)||!collapse)stroke(S[0].c,bw,'solid',pvRR(x+i,y+i,w-2*i,h-2*i,rad.map(v=>Math.max(0,v-i))));else stroke(S[0].c,bw,'solid',`${pvN(x)} ${pvN(y)} ${pvN(w)} ${pvN(h)} re `)}
  else stroke(S[0].c,bw,S[0].s,pvRR(x+i,y+i,w-2*i,h-2*i,rad.map(v=>Math.max(0,v-i))));return}
 // rounded box with different sides (e.g. coloured bar on one side): ring between outer and inner rounded shapes, cut by the corner diagonals
 if(!collapse&&rad.some(v=>v>0)&&S.every(b=>b.s=='solid'||!b.w)){const [t,rt,bt,lt]=S.map(b=>b.w),inner=pvRR(x+lt,y+t,w-lt-rt,h-t-bt,[Math.max(0,rad[0]-Math.max(lt,t)),Math.max(0,rad[1]-Math.max(rt,t)),Math.max(0,rad[2]-Math.max(rt,bt)),Math.max(0,rad[3]-Math.max(lt,bt))]),ring=pvRR(x,y,w,h,rad)+inner;
  const M=Math.min(w,h)/2,dg=(cx,cy,dx,dy)=>{const l=Math.hypot(dx,dy)||1;return[cx+dx/l*M*1.5,cy+dy/l*M*1.5]};
  const tl=dg(x,y,lt||0.01,t||0.01),tr=dg(x+w,y,-(rt||0.01),t||0.01),br=dg(x+w,y+h,-(rt||0.01),-(bt||0.01)),bl=dg(x,y+h,lt||0.01,-(bt||0.01));
  const poly=a=>a.map((q,i)=>`${pvN(q[0])} ${pvN(q[1])} ${i?'l':'m'}`).join(' ')+' h ';
  const sides=[[S[0],[[x,y],[x+w,y],tr,tl]],[S[1],[[x+w,y],[x+w,y+h],br,tr]],[S[2],[[x+w,y+h],[x,y+h],bl,br]],[S[3],[[x,y+h],[x,y],tl,bl]]];
  for(const [b,pg] of sides){if(!(b.w>0&&b.c&&b.c.a*alpha>0.01))continue;const a=b.c.a*alpha;P.ops+=`q ${poly(pg)}W n ${a<1?'/'+D.gsName(a)+' gs ':''}${pvN(b.c.r)} ${pvN(b.c.g)} ${pvN(b.c.b)} rg ${ring}f* Q\n`}return}
 // sides one by one (straight; collapsed table borders are centred on the cell edge)
 const ln=(b,x1,y1,x2,y2)=>{if(!(b.w>0&&b.c))return;stroke(b.c,b.w,b.s=='solid'?'solid':b.s,`${pvN(x1)} ${pvN(y1)} m ${pvN(x2)} ${pvN(y2)} l `)};
 const [t,rt,bt,lt]=S,c=collapse?0:1;
 ln(t,x,y+c*t.w/2,x+w,y+c*t.w/2);ln(bt,x,y+h-c*bt.w/2,x+w,y+h-c*bt.w/2);ln(lt,x+c*lt.w/2,y,x+c*lt.w/2,y+h);ln(rt,x+w-c*rt.w/2,y,x+w-c*rt.w/2,y+h)}
async function pvWalk(el,alpha,B,P,D){const cs=getComputedStyle(el);if(cs.display=='none')return;alpha*=parseFloat(cs.opacity);if(!(alpha>0.005))return;
 const vis=cs.visibility!='hidden'&&cs.visibility!='collapse',tag=el.tagName;
 const rs=cs.display=='inline'?[...el.getClientRects()]:[el.getBoundingClientRect()];
 // whole element as a picture: svg / canvas / rotated decorations
 if(vis&&(tag=='svg'||tag=='CANVAS'||(cs.transform&&cs.transform!='none'))){const r=el.getBoundingClientRect();if(r.width>0&&r.height>0){let im;
   if(tag=='CANVAS'){const c=document.createElement('canvas');c.width=el.width;c.height=el.height;c.getContext('2d').drawImage(el,0,0);im=await pvCanvasImg(c,false)}else im=await pvSnap(el,r,true,4);
   const n=D.addImg(im);P.xo.add(n);P.ops+=`q ${alpha<1?'/'+D.gsName(alpha)+' gs ':''}${pvN(r.width)} 0 0 ${pvN(-r.height)} ${pvN(r.left-B.left)} ${pvN(r.bottom-B.top)} cm /${n} Do Q\n`}return}
 const tb=el.closest('table'),collapse=!!tb&&/^(TD|TH|TR|TABLE|THEAD|TBODY|TFOOT)$/.test(tag)&&getComputedStyle(tb).borderCollapse=='collapse';
 if(vis){const bgi=cs.backgroundImage&&cs.backgroundImage!='none';
  for(const r of rs){if(bgi){pvBox(el,cs,r,alpha,B,P,D,collapse,false);const gx=r.left-B.left,gy=r.top-B.top,gn=pvGrad(cs.backgroundImage,gx,gy,r.width,r.height,D);
   if(gn){P.ops+=`q ${alpha<1?'/'+D.gsName(alpha)+' gs ':''}${pvRR(gx,gy,r.width,r.height,pvRad(cs,r.width,r.height))}W n /${gn} sh Q\n`;pvBox(el,cs,r,alpha,B,P,D,collapse,true,true);continue}try{const im=await pvSnap(el,r,false,3),n=D.addImg(im);P.xo.add(n);P.ops+=`q ${alpha<1?'/'+D.gsName(alpha)+' gs ':''}${pvN(r.width)} 0 0 ${pvN(-r.height)} ${pvN(r.left-B.left)} ${pvN(r.bottom-B.top)} cm /${n} Do Q\n`}catch(e){}}
   else pvBox(el,cs,r,alpha,B,P,D,collapse,false)}
  if(tag=='IMG'){const r=el.getBoundingClientRect();if(r.width>0&&r.height>0){const im=await pvImgEl(el,r,cs);if(im){const n=D.addImg(im,el.src.length<4e6?el.src+'|'+Math.round(r.width)+'x'+Math.round(r.height):null);P.xo.add(n);
    P.ops+=`q ${alpha<1?'/'+D.gsName(alpha)+' gs ':''}${pvRR(r.left-B.left,r.top-B.top,r.width,r.height,pvRad(cs,r.width,r.height))}W n ${pvN(r.width)} 0 0 ${pvN(-r.height)} ${pvN(r.left-B.left)} ${pvN(r.bottom-B.top)} cm /${n} Do Q\n`}}return}}
 const clip=cs.overflowX!='visible'||cs.overflowY!='visible';
 if(clip&&el.childNodes.length){const r=el.getBoundingClientRect(),bl=parseFloat(cs.borderLeftWidth)||0,bt=parseFloat(cs.borderTopWidth)||0,br=parseFloat(cs.borderRightWidth)||0,bb=parseFloat(cs.borderBottomWidth)||0;
  P.ops+=`q ${pvRR(r.left-B.left+bl,r.top-B.top+bt,r.width-bl-br,r.height-bt-bb,pvRad(cs,r.width,r.height).map(v=>Math.max(0,v-Math.max(bl,bt))))}W n\n`}
 for(const c of [...el.childNodes]){if(c.nodeType==3){if(vis)await pvText(c,cs,alpha,B,P,D)}else if(c.nodeType==1)await pvWalk(c,alpha,B,P,D)}
 if(clip&&el.childNodes.length)P.ops+='Q\n'}
async function pvPage(pg,D){pvPseudo(pg);const B=pg.getBoundingClientRect(),k=595.28/A4W,P={ops:`q ${pvN(k)} 0 0 ${pvN(-k)} 0 841.89 cm\n`,xo:new Set()};
 await pvWalk(pg,1,B,P,D);P.ops+='Q';D.pages.push(P)}

// ---- buildPdf: vector first, picture renderer (4x) as the safety net ----
async function pvRaster(src,ttl){PV.last='raster';const L=await pdfLayout(src,ttl),imgs=[];try{for(const pg of L.pages){let im;try{im=await pgJpeg(pg,4)}catch(e){im=await pgJpeg(pg,3)}imgs.push(im)}}finally{L.host.remove()}return mkPdf(imgs)}
buildPdf=async function(src,ttl){
 try{await pvInit()}catch(e){console.warn('vector PDF off:',e);return pvRaster(src,ttl)}
 const H=document.documentElement;H.classList.add('pvon');let L=null;
 try{L=await pdfLayout(src,ttl);const D=pvDoc(ttl||(typeof pdfTitle=='function'?pdfTitle():''));D.a5=!!(src&&src.dataset&&src.dataset.a5);for(const pg of L.pages)await pvPage(pg,D);PV.last='vector';return await D.out()}
 catch(e){console.error('vector PDF failed, using picture PDF',e);if(L){L.host.remove();L=null}H.classList.remove('pvon');return pvRaster(src,ttl)}
 finally{if(L)L.host.remove();H.classList.remove('pvon')}};
