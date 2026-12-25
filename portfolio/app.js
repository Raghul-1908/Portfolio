const q=document.getElementById('q'),out=document.getElementById('out');
const pages={'~':'index.html',home:'index.html',projects:'projects.html',skills:'skills.html',about:'about.html',contact:'contact.html'};
document.getElementById('cli').onsubmit=e=>{e.preventDefault();
const [a,b='']=q.value.trim().toLowerCase().split(/\s+/);q.value='';
const t=(a==='cd'?b||'~':a).replace(/\/$/,'');
if(Object.hasOwn(pages,t))location.href=pages[t];
else if(a==='resume')location.href='resume.pdf';
else if(a==='ls')out.textContent='projects/  skills/  about/  contact/  resume.pdf';
else if(a==='help')out.textContent='ls, cd <page>, resume, clear';
else if(a==='clear')out.textContent='';
else if(a)out.textContent='bash: '+a+': command not found';};

// Opening boot screen: runs on every page load; click or press a key to skip
(()=>{try{if(sessionStorage.getItem('booted'))return;sessionStorage.setItem('booted','1')}catch(e){}
const lines=['booting student_kernel v1.0...','loading modules: [flutter, fastapi, esp32, gemini]','compiling profile... done','status: building & shipping'];
const el=document.createElement('div');el.id='boot';el.innerHTML='<div><span class="m">● ● ●  portfolio.sh</span></div>';document.body.append(el);
const done=()=>{el.remove();removeEventListener('keydown',done)};el.onclick=done;addEventListener('keydown',done);
const fast=matchMedia('(prefers-reduced-motion: reduce)').matches;
lines.forEach((t,i)=>setTimeout(()=>{const p=document.createElement('p');p.textContent=t;el.firstChild.append(p)},fast?0:250+i*450));
setTimeout(done,fast?900:2600)})();

// Light/dark toggle, remembered on this device
(()=>{const r=document.documentElement,b=document.createElement('button');b.id='theme';b.type='button';
const show=()=>{const d=r.dataset.theme==='dark';b.textContent=d?'☀':'☾';b.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode')};
const flip=()=>{r.dataset.theme=r.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('theme',r.dataset.theme)}catch(e){}show()};
b.onclick=()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return flip();
if(document.startViewTransition)return document.startViewTransition(flip);
r.classList.add('fading');flip();setTimeout(()=>r.classList.remove('fading'),700)};
document.querySelector('nav').append(b);show()})();
