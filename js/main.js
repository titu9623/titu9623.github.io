const $=id=>document.getElementById(id);
const page=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('nav .links a').forEach(a=>{if(a.getAttribute('href')===page)a.setAttribute('aria-current','page')});
$('menu')?.addEventListener('click',e=>{const n=e.target.closest('nav');n.classList.toggle('open');e.target.setAttribute('aria-expanded',n.classList.contains('open'))});
document.querySelectorAll('[data-email]').forEach(a=>{a.href='mailto:'+PROFILE.email;a.textContent=PROFILE.email});
document.querySelectorAll('[data-phone]').forEach(a=>{a.href='tel:'+PROFILE.tel;a.textContent=PROFILE.phone});
document.querySelectorAll('[data-linkedin]').forEach(a=>a.href=PROFILE.linkedin);
document.querySelectorAll('[data-github]').forEach(a=>a.href=PROFILE.github);
const li=a=>a.map(l=>`<li>${l}</li>`).join('');
if($('jobs'))$('jobs').innerHTML=JOBS.map((j,i)=>`<article class="job"><time class="mono">${j[0]}</time><div><h3>${j[1]}</h3><div class="org">${j[2]}</div><ul id="j${i}" ${i?'hidden':''}>${li(j[3])}</ul><button class="more tags" style="all:unset;color:var(--sig);cursor:pointer" aria-controls="j${i}" aria-expanded="${!i}">${i?'Show details':'Hide details'}</button></div></article>`).join('');
$('jobs')?.addEventListener('click',e=>{const b=e.target.closest('[aria-controls]');if(!b)return;const u=$(b.getAttribute('aria-controls'));u.hidden=!u.hidden;b.setAttribute('aria-expanded',!u.hidden);b.textContent=u.hidden?'Show details':'Hide details'});
if($('skills')){$('skills').innerHTML=Object.entries(SKILLS).map(([h,t])=>`<div><h3>${h}</h3><div class="tags">${t.map(x=>`<button data-s="${x.toLowerCase()}">${x}</button>`).join('')}</div></div>`).join('');
 $('skills').addEventListener('click',e=>{const s=e.target.dataset.s;if(s&&Topo.ping(s)<0)Topo.ping('keystone')})}
if($('projects')){const cats=['All',...new Set(PROJECTS.map(p=>p[1]))];
 $('filter').innerHTML=cats.map((c,i)=>`<button aria-pressed="${!i}">${c}</button>`).join('');
 $('projects').innerHTML=PROJECTS.map(p=>`<div class="proj" data-c="${p[1]}"><small class="mono">${p[1]}</small><h3>${p[0]}</h3><p>${p[2]}</p></div>`).join('');
 $('filter').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$('filter').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  document.querySelectorAll('.proj').forEach(p=>p.hidden=b.textContent!=='All'&&p.dataset.c!==b.textContent)})}
if($('cmd')){const out=$('out'),go=p=>()=>{location.href=p;return'Opening…'};
 const C={help:()=>"whoami  experience  skills  services  ping <service>  contact  goto <page>  clear",
 whoami:()=>"Vrushabh Dahat. Cloud and OpenStack engineer, Nagpur.\nDeputy Manager L2 at Jio Platforms Limited.",
 experience:()=>JOBS.map(j=>`${j[0].padEnd(12)} ${j[1]}`).join('\n'),
 skills:()=>Object.entries(SKILLS).map(([k,v])=>`${k}: ${v.join(', ')}`).join('\n\n'),
 services:()=>Topo.nodes.map(n=>`${n.n.padEnd(11)} ${n.d.padEnd(16)} ${n.ms|0} ms`).join('\n'),
 contact:()=>`${PROFILE.email}\n${PROFILE.phone}`,
 ping:a=>{const i=Topo.ping(a);return i<0?`No service named “${a||''}”. Try: ping nova`:`${a} is healthy, ${Topo.nodes[i].ms|0} ms. Traffic sent; watch the map above.`},
 goto:a=>{const m={home:'index.html',experience:'experience.html',skills:'skills.html',projects:'projects.html',contact:'contact.html'};return m[a]?go(m[a])():'Pages: home, experience, skills, projects, contact'},
 clear:()=>{out.innerHTML='';return null}};
 $('cmd').addEventListener('keydown',e=>{if(e.key!=='Enter')return;const[c,a]=e.target.value.trim().split(/\s+/);e.target.value='';if(!c)return;
  const r=C[c]?C[c](a):`Command not found: ${c}. Type help to see commands.`;if(r===null)return;
  out.insertAdjacentHTML('beforeend',`<div class="c"></div><div class="o"></div>`);out.lastChild.previousSibling.textContent=`$ ${c}${a?' '+a:''}`;out.lastChild.textContent=r;$('term').scrollTop=1e9})}
$('year')&&($('year').textContent=new Date().getFullYear());
/* background interaction: spotlight, parallax, ripple, reveal */
(()=>{const bg=$('bg'),root=document.documentElement,RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
addEventListener('pointermove',e=>{root.style.setProperty('--mx',e.clientX+'px');root.style.setProperty('--my',e.clientY+'px');
 if(!RM&&bg){const x=(e.clientX/innerWidth-.5)*-30,y=(e.clientY/innerHeight-.5)*-30;bg.style.transform=`translate(${x}px,${y}px) scale(1.03)`}});
addEventListener('pointerdown',e=>{if(RM||e.target.closest('input'))return;const r=document.createElement('span');r.className='ripple';r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';document.body.appendChild(r);setTimeout(()=>r.remove(),700)});
const b=$('reveal');b?.addEventListener('click',()=>{const on=document.body.classList.toggle('reveal');b.textContent=on?'Back to site':'View the wall';b.setAttribute('aria-pressed',on)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('reveal'))b.click()})})();
