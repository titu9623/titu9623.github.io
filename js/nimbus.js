/* Nimbus: a roaming cloud guide that tours the site on its own and answers questions */
(()=>{const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const pages=['home','experience','skills','projects','contact'];
const cur=()=>{const h=location.hash.slice(1);if(pages.includes(h))return h;const f=(location.pathname.split('/').pop()||'index.html').replace('.html','');return f==='index'?'home':f};
const go=p=>{location.href=(p==='home'?'index':p)+'.html'};
const S={get:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{v==null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch(e){}}};
const vis=sel=>[...document.querySelectorAll(sel)].find(e=>e.offsetParent!==null);
const wait=ms=>new Promise(r=>setTimeout(r,RM?Math.min(ms,300):ms));

document.body.insertAdjacentHTML('beforeend',`<div id="hl"></div>
<div id="bubble" role="dialog" aria-label="Nimbus, the cloud guide"><button class="x" aria-label="Close">×</button>
<div id="say" aria-live="polite"></div><div class="bar" id="bar" hidden><i></i></div><div class="chips" id="chips"></div>
<div class="row" id="trow" hidden><button id="tback">Back</button><button id="tpause">Pause</button><button id="tskip">End tour</button><button class="go" id="tnext">Next</button></div>
<form id="ask"><input id="q" placeholder="Ask me about Vrushabh…" autocomplete="off"><button style="all:unset;cursor:pointer;color:var(--sig);font-weight:600">Ask</button></form></div>
<div id="nimwrap"><button id="nimbus" aria-label="Nimbus, the cloud guide"><svg viewBox="0 0 120 90">
<path d="M28 78a22 22 0 0 1-4-43 26 26 0 0 1 48-12 20 20 0 0 1 32 16 18 18 0 0 1-4 39z" fill="#fff" stroke="#c9d6ee" stroke-width="2"/>
<circle cx="48" cy="50" r="8" fill="#14204a"/><circle cx="76" cy="50" r="8" fill="#14204a"/>
<circle class="pu" cx="50" cy="48" r="3" fill="#fff"/><circle class="pu" cx="78" cy="48" r="3" fill="#fff"/>
<rect class="lid" x="38" y="41" width="48" height="18" fill="#fff"/>
<path id="mouth" d="M54 64q8 7 16 0" stroke="#14204a" stroke-width="3" fill="#14204a" fill-opacity="0" stroke-linecap="round"/>
<circle cx="38" cy="62" r="4" fill="#f6a5b8" opacity=".7"/><circle cx="86" cy="62" r="4" fill="#f6a5b8" opacity=".7"/></svg></button></div>`);
const $=id=>document.getElementById(id),bub=$('bubble'),say=$('say'),wrap=$('nimwrap'),nim=$('nimbus'),hl=$('hl');
const NW=96,NH=72;let px=innerWidth-NW-20,py=innerHeight-NH-30,typing;

/* movement */
function moveTo(x,y){x=Math.max(8,Math.min(innerWidth-NW-8,x));y=Math.max(60,Math.min(innerHeight-NH-12,y));
 wrap.classList.toggle('flip',x<px);px=x;py=y;wrap.style.transform=`translate(${x}px,${y}px)`;place()}
function place(){if(!bub.classList.contains('on'))return;const w=bub.offsetWidth,h=bub.offsetHeight;
 let l=Math.max(8,Math.min(innerWidth-w-8,px+NW/2-w/2));let t=py>h+80?py-h-12:py+NH+12;
 bub.style.left=l+'px';bub.style.top=Math.max(60,Math.min(innerHeight-h-8,t))+'px'}
moveTo(px,py);addEventListener('resize',()=>moveTo(px,py));
setInterval(()=>{if(!tourOn()&&!bub.classList.contains('on'))moveTo(Math.random()*innerWidth,80+Math.random()*(innerHeight-200))},5000);
document.addEventListener('pointermove',e=>{const dx=e.clientX-(px+NW/2),dy=e.clientY-(py+NH/2),d=Math.hypot(dx,dy)||1;
 document.querySelectorAll('#nimbus .pu').forEach((p,i)=>{p.setAttribute('cx',(i?76:48)+dx/d*4);p.setAttribute('cy',50+dy/d*4)})});

/* speaking */
function talk(t,chips=[]){return new Promise(res=>{clearInterval(typing);bub.classList.add('on');say.textContent='';$('mouth').setAttribute('fill-opacity','1');
 $('chips').innerHTML=chips.map(c=>`<button>${c}</button>`).join('');place();
 const done=()=>{$('mouth').setAttribute('fill-opacity','0');place();res()};
 if(RM){say.textContent=t;done()}else{let i=0;typing=setInterval(()=>{say.textContent=t.slice(0,++i);if(i%20==0)place();if(i>=t.length){clearInterval(typing);done()}},16)}})}
$('chips').addEventListener('click',e=>{if(e.target.tagName==='BUTTON')ask(e.target.textContent)});
function rain(){if(RM)return;for(let i=0;i<10;i++){const d=document.createElement('span');d.className='drop';d.style.left=px+20+Math.random()*(NW-40)+'px';d.style.top=py+NH-10+'px';d.style.animationDelay=i*50+'ms';document.body.appendChild(d);setTimeout(()=>d.remove(),1400)}}
nim.addEventListener('click',()=>{nim.classList.remove('wiggle');void nim.offsetWidth;nim.classList.add('wiggle');rain();
 if(tourOn())return togglePause();if(bub.classList.contains('on'))return close();
 talk("Hi again! Ask me anything about Vrushabh, or watch the tour again.",['Take the tour','Current role','Skills','Contact']);setTimeout(()=>$('q').focus(),50)});
function close(){bub.classList.remove('on');endTour()}
bub.querySelector('.x').addEventListener('click',close);
addEventListener('keydown',e=>{if(e.key==='Escape'&&bub.classList.contains('on'))close()});

/* answers from resume data */
const all=Object.values(SKILLS).flat();
const A=[[/tour|show me around|guide/,()=>{startTour();return null}],
[/^(hi|hello|hey|namaste)/,()=>["Hello! I can tell you about Vrushabh's experience, skills, projects or how to reach him.",['Experience','Projects','Take the tour']]],
[/contact|email|phone|call|hire|reach|linkedin/,()=>[`You can reach Vrushabh at ${PROFILE.email} or ${PROFILE.phone}. He's based in Nagpur, Maharashtra.`,['Experience']]],
[/current|now|jio|nic|present|today/,()=>[`Right now he's ${JOBS[0][1]} at ${JOBS[0][2]}. ${JOBS[0][3][0]}`,['Experience','Skills']]],
[/experience|work|job|career|compan|role/,()=>[`He has ${JOBS.length} roles on record:\n`+JOBS.map(j=>`• ${j[0]}: ${j[1]}, ${j[2].split(',')[0]}`).join('\n'),['Current role','Projects']]],
[/project|built|portfolio/,()=>["Some projects:\n"+PROJECTS.map(p=>`• ${p[0]}: ${p[2]}`).join('\n'),['Skills','Take the tour']]],
[/educat|degree|college|study|btech|certif/,()=>["He has a BTech from RTMNU (2023) and is certified as an Associate OpenStack Cloud Engineer and in Linux System Administration.",['Experience']]],
[/where|location|based|city|live/,()=>["He's based in Nagpur, Maharashtra, and works with NIC National Data Centre, North East Region.",['Contact']]],
[/skill|tech|stack|tools|know/,()=>["His toolkit:\n"+Object.entries(SKILLS).map(([k,v])=>`• ${k}: ${v.slice(0,5).join(', ')}…`).join('\n'),['OpenStack','Ceph','AWS']]],
[/who|about|summary|yourself|vrushabh/,()=>["Vrushabh Dahat is a cloud and OpenStack engineer who runs production clouds on OpenStack, OpenShift and Ceph.",['Current role','Skills']]],
[/joke|fun/,()=>["Why did the VM break up with the hypervisor? It needed more space. ☁️",['Skills']]]];
function ask(raw){const q=raw.toLowerCase().trim();if(!q)return;
 for(const[re,f]of A)if(re.test(q)){const r=f();if(r)talk(...r);return}
 const s=all.find(x=>q.includes(x.toLowerCase()));
 if(s){const roles=[...new Set(JOBS.filter(j=>j[3].join(' ').toLowerCase().includes(s.toLowerCase().split(' ')[0])).map(j=>j[2].split(',')[0]))];
  Topo.ping(s.toLowerCase());talk(`Yes, ${s} is part of Vrushabh's toolkit${roles.length?`. He used it at ${roles.join(', ')}`:''}.`,['Skills','Projects']);return}
 talk("I'm not sure about that one. Try asking about his experience, skills, projects, education or contact details.",['Experience','Skills','Contact'])}
$('ask').addEventListener('submit',e=>{e.preventDefault();ask($('q').value);$('q').value=''});

/* demo helpers */
const clickEl=async(sel,txt)=>{const b=[...document.querySelectorAll(sel)].find(x=>x.offsetParent&&(!txt||x.textContent===txt));if(b){b.click();await wait(1400)}};
async function typeCmd(t){const i=$('cmd');if(!i)return;i.focus({preventScroll:true});i.value='';for(const c of t){i.value+=c;await wait(110)}await wait(300);i.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))}

/* the tour: plays on its own */
const J=JOBS[0];
const T=[
['home','.over h1',"Hi, I'm Nimbus! Welcome to Vrushabh Dahat's cloud. He's a cloud and OpenStack engineer, and I'll walk you through everything."],
['home','#topo',"This is a live map of the 14 OpenStack services he operates, from Keystone for identity to Ceph for storage. Watch, I'll send some traffic.",async()=>{for(const s of['keystone','nova','neutron','ceph']){Topo.ping(s);await wait(700)}}],
['home','main .grid',"His work comes down to three things: running production OpenStack, building Ceph storage, and automating hybrid clouds across OpenStack, AWS and Azure."],
['home','#reveal',"This button reveals the street-art wall behind the whole site. Try it after the tour."],
['experience','.job',`Today he's ${J[1]} at ${J[2]}. He owns L2 operations of the production cloud, leads incident response, and plans upgrades with minimal tenant impact.`],
['experience','#jobs',`Before that: Senior Cloud Engineer at Ishan Technologies running RHOSO, then DevOps at StackUp, OpenStack at Vincentio, and Linux admin at Precept. He also runs his own practice, CloudNexora.`],
['experience','main h2',"He holds a BTech from RTMNU (2023) and certifications in OpenStack cloud engineering and Linux system administration."],
['skills','#skills',`His toolkit spans ${Object.keys(SKILLS).length} areas: private cloud, storage, public cloud, automation, monitoring, and Linux security. Click any skill and it lights up the map. Like this.`,()=>clickEl('#skills button','Ceph')],
['projects','#filter',"Projects can be filtered by type. Here are just the storage ones…",async()=>{await clickEl('#filter button','Storage');await clickEl('#filter button','All')}],
['projects','#projects',"He's deployed OpenStack with Ceph in Chennai, kept NSDI's storage highly available, and built secure multi-cloud networks with Transit Gateway and Virtual WAN."],
['contact','main .big',`Want to work with him? Email ${PROFILE.email} or call ${PROFILE.phone}.`],
['contact','#term',"And this is a real terminal. Watch me ping Nova…",()=>typeCmd('ping nova')],
['contact','#term',"That's the tour! Click me any time to ask a question. Enjoy exploring. ☁️"]];
let paused=false,run=0;
const tourOn=()=>S.get('tour')!=null;
function startTour(){S.set('tour','0');paused=false;show()}
function endTour(){S.set('tour',null);run++;hl.style.display='none';$('trow').hidden=true;$('bar').hidden=true;$('ask').hidden=false}
function togglePause(){paused=!paused;$('tpause').textContent=paused?'Resume':'Pause';if(!paused)show()}
async function show(){const id=++run,i=+S.get('tour'),s=T[i];if(!s)return endTour();if(s[0]!==cur())return go(s[0]);
 $('trow').hidden=false;$('ask').hidden=true;$('bar').hidden=false;$('tback').disabled=!i;$('tnext').textContent=i===T.length-1?'Finish':'Next';$('tpause').textContent='Pause';
 const bar=$('bar').firstChild;bar.style.transition='none';bar.style.width='0';
 const el=vis(s[1]);if(el){el.scrollIntoView({behavior:RM?'auto':'smooth',block:'center'});await wait(500);if(id!==run)return;
  const r=el.getBoundingClientRect();Object.assign(hl.style,{display:'block',left:r.left+scrollX-8+'px',top:r.top+scrollY-8+'px',width:r.width+16+'px',height:Math.min(r.height,innerHeight*.7)+16+'px'});
  moveTo(r.right+NW+20<innerWidth?r.right+12:r.left-NW-12>0?r.left-NW-12:r.left+r.width/2-NW/2,r.top+Math.min(r.height,200)/2-NH/2)}
 await talk(s[2]);if(id!==run)return;if(s[3])await s[3]();if(id!==run)return;
 const hold=1500+s[2].length*25;bar.offsetWidth;bar.style.transition=`width ${hold}ms linear`;bar.style.width='100%';
 await wait(hold);if(id!==run||paused)return;next()}
function next(){const i=+S.get('tour')+1;if(i>=T.length){endTour();bub.classList.remove('on')}else{S.set('tour',i);show()}}
$('tnext').addEventListener('click',()=>{paused=false;next()});
$('tback').addEventListener('click',()=>{paused=false;S.set('tour',Math.max(0,+S.get('tour')-1));show()});
$('tpause').addEventListener('click',togglePause);
$('tskip').addEventListener('click',()=>{endTour();talk("No problem. Click me any time if you have a question.",['Projects','Contact'])});
const resume=()=>{if(tourOn())setTimeout(show,300)};
addEventListener('hashchange',resume);
if(tourOn())resume();else if(!S.get('toured')){S.set('toured','1');setTimeout(startTour,1200)}

/* animated name */
const h1=document.querySelector('.over h1');if(h1&&!RM)h1.innerHTML=[...h1.textContent].map((c,i)=>c===' '?' ':`<span class="ch" style="animation-delay:${i*45}ms">${c}</span>`).join('');
})();
