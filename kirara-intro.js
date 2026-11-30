(()=>{
 const it=document.getElementById('kr-intro');if(!it)return;
 const cv=it.querySelector('canvas'),g=cv.getContext('2d'),RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 document.documentElement.classList.add('kr-lock');
 const BG='#000',CY='#ff2bd6',GL='0123456789ABCDEF+-%~',WORD='LAB-04',hw=.1445;
 const h=(a,b,c)=>{const s=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return s-Math.floor(s)};
 let W,H,c,cx,cy,R,cols,rows,cells=[],S,colTop=[],colBot=[],drops=[],seen;
 const inLogo=(x,y)=>{const dx=(x-cx)/R,dy=(y-cy)/R;for(const a of [Math.PI/2,Math.PI/6,5*Math.PI/6]){const u=dx*Math.cos(a)+dy*Math.sin(a),w=-dx*Math.sin(a)+dy*Math.cos(a);if(Math.abs(u)<=.977&&Math.abs(w)<=hw)return true}return false};
 const grid=(i,j)=>i>=0&&j>=0&&i<cols&&j<rows?cells[j*cols+i]:null;
 const newDrop=(i,first)=>({i,y:first?colTop[i]-1-Math.random()*(S.u-S.t)*.9:colTop[i]-1-Math.random()*10,v:6+Math.random()*10,len:5+Math.random()*8,word:Math.random()<.12});
 const setup=()=>{W=innerWidth;H=innerHeight;const dp=Math.min(devicePixelRatio||1,2);cv.width=W*dp;cv.height=H*dp;g.setTransform(dp,0,0,dp,0,0);
  const D=Math.min(W*.25,H*.25);c=D/24;cx=W/2;cy=H/2;R=D/2;cols=Math.ceil(W/c)+1;rows=Math.ceil(H/c)+1;const ox=cx-Math.floor(cx/c)*c,oy=cy-Math.floor(cy/c)*c;
  cells=[];for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const x=ox+i*c,y=oy+j*c;cells.push({i,j,x,y,m:inLogo(x,y)})}
  S={a:1e9,b:-1e9,t:1e9,u:-1e9};cells.forEach(C=>{if(C.m){S.a=Math.min(S.a,C.i);S.b=Math.max(S.b,C.i);S.t=Math.min(S.t,C.j);S.u=Math.max(S.u,C.j)}});
  colTop=[];colBot=[];for(let i=S.a;i<=S.b;i++){let t=1e9,u=-1e9;for(let j=S.t;j<=S.u;j++){const C=grid(i,j);if(C&&C.m){t=Math.min(t,j);u=Math.max(u,j)}}colTop[i]=t;colBot[i]=u}
  drops=[];seen=new Uint8Array(cells.length);for(let i=S.a;i<=S.b;i++){if(colTop[i]>1e8)continue;for(let n=0;n<3;n++)drops.push(newDrop(i,true))}};
 setup();addEventListener('resize',()=>{if(it.isConnected&&!fronts)setup()});
 let mx=-1e4,my=-1e4,ready=false,exitT=null,fronts=null,lastT=0;const t0=performance.now();
 it.addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY});it.addEventListener('pointerleave',()=>{mx=my=-1e4});
 const startFronts=()=>{fronts=[];for(let i=0;i<cols;i++){const d=drops.filter(q=>q.i===i),head=d.length?Math.max(...d.map(q=>q.y)):-2;
   fronts.push({y:Math.max(-2,Math.min(head,rows*.2))-Math.random()*3,v:18+Math.random()*16,a:70+Math.random()*60,delay:Math.random()*.28,len:6+Math.random()*10})}};
 const finish=()=>{if(!it.isConnected)return;it.remove();document.documentElement.classList.remove('kr-lock');dispatchEvent(new Event('resize'));dispatchEvent(new Event('kirara:enter'))};
 const loop=()=>{if(!it.isConnected)return;const T=(performance.now()-t0)/1000,dt=Math.min(.05,T-lastT);lastT=T;
  for(const d of drops){let v=d.v;const C=grid(d.i,Math.floor(d.y));if(C&&mx>-1e3){const md=Math.hypot(C.x-mx,2*cy-C.y-my)/(R*.45);if(md<1)v*=1+(1-md)*2.5}
   d.y+=v*dt*(RM?0:1);if(d.y-d.len>colBot[d.i]+4)Object.assign(d,newDrop(d.i,false))}
  if(fronts){let done=true;const a=T-exitT;for(const f of fronts){if(a>f.delay){f.v+=f.a*dt;f.y+=f.v*dt}if(f.y-f.len<rows+1)done=false}if(done||RM)return finish()}
  g.clearRect(0,0,W,H);const MY=y=>2*cy-y;g.font=`600 ${c*.92}px "IBM Plex Mono",ui-monospace,Menlo,monospace`;g.textAlign='center';g.textBaseline='middle';
  const x0=cells[0].x-c/2,y0=cells[0].y-c/2;g.fillStyle=BG;
  if(!fronts)g.fillRect(0,0,W,H);
  else for(let i=0;i<cols;i++){const f=fronts[i],top=y0+(f.y-f.len)*c;if(top<H){const xl=i?x0+i*c:0,t2=Math.max(0,top),a=MY(H),b=MY(t2);g.fillRect(xl,Math.min(a,b)-1,x0+(i+1)*c-xl+.5,Math.abs(b-a)+2)}}
  const B=new Float32Array(cells.length),HD=new Uint8Array(cells.length),WC=new Array(cells.length);
  for(const d of drops){const hj=Math.floor(d.y);for(let j=hj-Math.ceil(d.len);j<=hj;j++){const C=grid(d.i,j);if(!C)continue;const k=j*cols+d.i;
    let b=1-(d.y-j)/d.len;if(!C.m){if(j<=colBot[d.i]||j>colBot[d.i]+3)continue;b*=.45*(1-(j-colBot[d.i])/4)}
    if(b>B[k]){B[k]=b;if(d.word)WC[k]=WORD[((hj-j)%WORD.length+WORD.length)%WORD.length]}if(C.m)seen[k]=1;if(j===hj&&C.m)HD[k]=1}}
  if(fronts)for(let i=0;i<cols;i++){const f=fronts[i],hj=Math.floor(f.y);for(let j=Math.floor(f.y-f.len);j<=hj;j++){if(j<0||j>=rows)continue;const k=j*cols+i,b=1-(f.y-j)/f.len;if(b>B[k]){B[k]=b;WC[k]=undefined}if(j===hj)HD[k]=1}}
  cells.forEach((C,k)=>{const b0=B[k];
   if(fronts){const f=fronts[C.i];if(C.j<f.y-f.len)return;if(C.j>f.y&&!C.m&&b0<=0)return}else if(!C.m&&b0<=0)return;
   if(T>3.2||RM)seen[k]=1;const b=C.m&&seen[k]?Math.max(b0,.16):b0;if(b<.05)return;
   const ch=WC[k]||GL[Math.floor(h(C.i,C.j,Math.floor(T*(2+h(C.j,C.i,1)*8)))*GL.length)];
   if(HD[k]){g.fillStyle=CY;g.fillRect(C.x-c/2+.5,MY(C.y)-c/2+.5,c-1,c-1);g.fillStyle='#000';g.fillText(ch,C.x,MY(C.y)+c*.04);return}
   const md=Math.hypot(C.x-mx,MY(C.y)-my)/(R*.35);
   if(!fronts&&md<1&&h(C.i,C.j,Math.floor(T*14))<(1-md)*.6){g.fillStyle=CY;g.fillText(ch,C.x,MY(C.y)+c*.04);return}
   const v=Math.round(55+200*Math.min(1,b));g.fillStyle=`rgb(${v},${v},${v})`;g.fillText(ch,C.x,MY(C.y)+c*.04)});
  requestAnimationFrame(loop)};
 requestAnimationFrame(loop);setTimeout(()=>{ready=true},RM?0:900);
 /* the lab underneath arrives as hex too: visible text on the first screen decodes letter by letter, bottom rows first */
 const decodePage=()=>{if(RM)return;const items=[],vh=innerHeight,tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>{
    if(!n.nodeValue.trim())return 2;const el=n.parentElement;if(!el||el.closest('#kr-intro,script,style,svg,canvas,noscript,textarea,input,select,option,output,meter,[aria-live],dialog,[hidden]'))return 2;
    const r=el.getBoundingClientRect();return r.bottom>0&&r.top<vh*1.05&&r.width>0?1:2}});
  let n;while(n=tw.nextNode()){const r=n.parentElement.getBoundingClientRect(),o=n.nodeValue,base=.6+Math.max(0,vh-r.bottom)/vh*1.2;items.push({n,o,last:null,t:o.split('').map((ch,i)=>ch.trim()?base+Math.random()*.9+i*.015:0)})}
  const s0=performance.now();const tick=()=>{const a=(performance.now()-s0)/1000;let live=0;
   for(const q of items){if(q.dead)continue;if(q.last!==null&&q.n.nodeValue!==q.last){q.dead=1;continue}
    let out='',left=0;for(let i=0;i<q.o.length;i++){const ch=q.o[i];if(!ch.trim()||a>=q.t[i])out+=ch;else{left++;out+=GL[(Math.random()*GL.length)|0]}}
    q.n.nodeValue=out;q.last=out;if(left)live++;else q.dead=1}
   if(live)requestAnimationFrame(tick)};tick()};
 const enter=()=>{if(!ready)return;ready=false;exitT=(performance.now()-t0)/1000;it.classList.add("kr-revealing");decodePage();startFronts()};
 it.addEventListener('click',enter);
 const btn=it.querySelector('button');btn.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();enter()}});btn.focus({preventScroll:true});
 addEventListener('keydown',function k(e){if(e.key==='Escape'&&it.isConnected){removeEventListener('keydown',k);finish()}});
})();
