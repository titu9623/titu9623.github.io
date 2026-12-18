const SERVICES=[["keystone","Identity"],["nova","Compute"],["placement","Scheduling"],["neutron","Networking"],["glance","Images"],["cinder","Block storage"],["swift","Object storage"],["manila","Shared files"],["heat","Orchestration"],["octavia","Load balancing"],["designate","DNS"],["horizon","Dashboard"],["ceilometer","Telemetry"],["ceph","Storage backend"]];
const EDGES=[[0,1],[0,3],[0,4],[0,5],[11,0],[1,2],[1,3],[1,4],[1,5],[3,9],[3,10],[4,13],[5,13],[6,13],[7,13],[8,1],[8,3],[8,9],[12,1],[12,8],[7,3]];
const Topo=(()=>{const cv=document.getElementById('topo');if(!cv)return{ping(){return -1},nodes:[]};
const cx=cv.getContext('2d'),tip=document.getElementById('tip'),RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const band=cv.parentElement.classList.contains('band');let W,H,dpr=devicePixelRatio||1,P=[],drag=null,hover=null;
const col=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
function size(){W=cv.offsetWidth;H=cv.offsetHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0)}size();addEventListener('resize',size);
const cxp=()=>band?W*.6:W*.62,cyp=()=>band?H*.5:H*.45,L=()=>band?110:150;
const N=SERVICES.map((s,i)=>{const a=i/SERVICES.length*Math.PI*2;return{n:s[0],d:s[1],x:cxp()+Math.cos(a)*W*.25,y:cyp()+Math.sin(a)*H*.3,vx:0,vy:0,ms:10+Math.random()*30,r:s[0]=='ceph'?13:8,p:Math.random()*6.28,w:.3+Math.random()*.2}});
const send=(a,b)=>P.push({a,b,t:0});
const FLOAT=.012;
function frame(){const T=performance.now()/1000;for(const n of N){if(n===drag)continue;let fx=(cxp()-n.x)*.0008,fy=(cyp()-n.y)*.0012;
 if(!RM){fx+=Math.cos(T*n.w+n.p)*FLOAT;fy+=Math.sin(T*n.w*.8+n.p*1.3)*FLOAT}
 for(const m of N){if(m===n)continue;const dx=n.x-m.x,dy=n.y-m.y,d=Math.hypot(dx,dy)||1;if(d<L()){fx+=dx/d*(L()-d)*.002;fy+=dy/d*(L()-d)*.002}}
 n.vx=(n.vx+fx)*.92;n.vy=(n.vy+fy)*.92;if(!RM){n.x+=n.vx;n.y+=n.vy}n.x=Math.max(20,Math.min(W-90,n.x));n.y=Math.max(20,Math.min(H-20,n.y))}
 for(const[a,b]of EDGES){const A=N[a],B=N[b],k=(Math.hypot(A.x-B.x,A.y-B.y)-L())*.0006,dx=(B.x-A.x)*k,dy=(B.y-A.y)*k;if(A!==drag){A.vx+=dx;A.vy+=dy}if(B!==drag){B.vx-=dx;B.vy-=dy}}
 if(!RM&&Math.random()<.04)send(...EDGES[Math.random()*EDGES.length|0]);
 const sig=col('--sig'),amb=col('--amb'),ink=col('--ink');cx.clearRect(0,0,W,H);cx.strokeStyle=col('--line');
 for(const[a,b]of EDGES){cx.beginPath();cx.moveTo(N[a].x,N[a].y);cx.lineTo(N[b].x,N[b].y);cx.stroke()}
 cx.fillStyle=amb;P=P.filter(p=>{p.t+=.018;const A=N[p.a],B=N[p.b];cx.beginPath();cx.arc(A.x+(B.x-A.x)*p.t,A.y+(B.y-A.y)*p.t,3,0,7);cx.fill();
  if(p.t>=1){B.ms=10+Math.random()*30;const nx=EDGES.filter(e=>e[0]===p.b);if(nx.length&&P.length<60&&Math.random()<.5)send(...nx[Math.random()*nx.length|0]);return false}return true});
 cx.font='12px "IBM Plex Mono",monospace';for(const n of N){cx.beginPath();cx.arc(n.x,n.y,n.r+(n===hover?4:0),0,7);cx.fillStyle=n===hover?amb:sig;cx.fill();cx.fillStyle=ink;cx.fillText(n.n,n.x+n.r+6,n.y+4)}
 if(hover&&!drag){tip.style.left=hover.x+16+'px';tip.style.top=hover.y-36+'px'}
 requestAnimationFrame(frame)}frame();
function burst(i){EDGES.forEach(e=>{if(e[0]===i)send(i,e[1]);else if(e[1]===i)send(i,e[0])})}
const at=e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;return[x,y,N.find(n=>Math.hypot(n.x-x,n.y-y)<n.r+8)]};
cv.addEventListener('pointerdown',e=>{const[x,y,n]=at(e);if(n){drag=n;cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'}else{const c=N.reduce((b,m)=>Math.hypot(m.x-x,m.y-y)<Math.hypot(b.x-x,b.y-y)?m:b);burst(N.indexOf(c))}});
cv.addEventListener('pointermove',e=>{const[x,y,n]=at(e);if(drag){drag.x=x;drag.y=y;drag.vx=drag.vy=0}hover=n||drag;
 if(hover){tip.style.display='block';tip.style.left=hover.x+16+'px';tip.style.top=hover.y-36+'px';tip.textContent=`${hover.d} · ${hover.ms|0} ms · healthy`}else tip.style.display='none'});
cv.addEventListener('pointerup',()=>{drag=null;cv.style.cursor='grab'});
return{nodes:N,ping(name){const i=N.findIndex(n=>n.n===name);if(i>=0)burst(i);return i}}})();
