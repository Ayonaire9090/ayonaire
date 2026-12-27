
(function(){const box=document.getElementById('hwSteps');if(!box)return;const H=JSON.parse(document.getElementById('hw-data').textContent);
const steps=[...box.children],card=document.getElementById('hwCard'),badge=document.getElementById('hwBadge');let cur=-1;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function show(i){if(i===cur)return;cur=i;const h=H[i];steps.forEach((s,k)=>s.classList.toggle('on',k===i));
 document.getElementById('hwMod').textContent=`Step ${String(i+1).padStart(2,'0')} of 08`;document.getElementById('hwSt').textContent=h.st;
 const t=document.getElementById('hwT');t.textContent=h.t;const l=document.getElementById('hwList');l.innerHTML=h.it.map(x=>`<li>${esc(x)}</li>`).join('');
 [t,l].forEach(e=>{e.classList.remove('fade');void e.offsetWidth;e.classList.add('fade')});
 badge.innerHTML=`<svg class="ic"><use href="#i-${h.i}"/></svg>`;badge.classList.add('pop');setTimeout(()=>badge.classList.remove('pop'),400);
 card.classList.add('swap');setTimeout(()=>card.classList.remove('swap'),350);
 document.getElementById('hwBar').style.width=((i+1)/8*100)+'%';document.getElementById('hwStage').classList.toggle('team',i===4||i===5)}
const pick=()=>{const mid=innerHeight*.45;let best=0,bd=1e9;steps.forEach((s,k)=>{const r=s.getBoundingClientRect();const d=Math.abs((r.top+r.bottom)/2-mid);if(d<bd){bd=d;best=k}});show(best)};
let r=0;addEventListener('scroll',()=>{if(!r)r=requestAnimationFrame(()=>{r=0;pick()})},{passive:true});addEventListener('resize',pick);show(0);pick();})();
