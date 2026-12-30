
(function(){const s=document.getElementById('need'),bar=document.getElementById('ndBar');if(!s||!bar)return;
s.querySelectorAll('.nd-row').forEach(r=>{if(!r.querySelector(':scope>.nd-rb')){const d=document.createElement('span');d.className='nd-rb';d.setAttribute('aria-hidden','true');d.innerHTML='<i></i>';r.prepend(d)}});
const DUR=6500,rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const vis=()=>[...s.querySelectorAll('.nd-row')].filter(r=>!r.hidden);
const cur=()=>{const v=vis();return Math.max(0,v.findIndex(r=>r.classList.contains('open')))};
let t0=performance.now(),inView=false,hover=false,paused=0,last=performance.now();
function go(i){const v=vis();if(!v.length)return;const r=v[i%v.length];if(!r.classList.contains('open'))r.querySelector('.nd-q').click();t0=performance.now()}
function tick(now){const dt=now-last;last=now;
 if(!inView||hover||document.hidden||rm){t0+=dt}
 const p=Math.min(1,(now-t0)/DUR);
 s.querySelectorAll('.nd-rb i').forEach(i=>{const row=i.parentElement.parentElement;i.style.width=row.classList.contains('open')?(rm?'100%':(p*100)+'%'):'0'});
 if(!rm&&p>=1){go(cur()+1)}
 requestAnimationFrame(tick)}
new IntersectionObserver(e=>{inView=e[0].isIntersecting},{threshold:.35}).observe(s.querySelector('.nd-listw'));
const L=s.querySelector('.nd-listw');L.addEventListener('mouseover',e=>{const r=e.target.closest('.nd-row');hover=!!(r&&r.classList.contains('open'))});L.addEventListener('mouseleave',()=>hover=false);
s.querySelectorAll('.nd-q').forEach(b=>b.addEventListener('click',()=>{t0=performance.now();if(!s.querySelector('.nd-row.open'))setTimeout(()=>{},0)}));
s.querySelectorAll('.nd-chips button').forEach(b=>b.addEventListener('click',()=>{t0=performance.now()}));
requestAnimationFrame(tick)})();
