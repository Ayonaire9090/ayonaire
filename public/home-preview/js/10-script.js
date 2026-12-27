
(function(){const rail=document.getElementById('cpRail');if(!rail)return;const D=JSON.parse(document.getElementById('site-data').textContent);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const IC={ai:'spark',data:'chart',prod:'pen',ops:'cloud',dev:'code',eng:'shield'};
const cats=[{id:'all',n:'All roles'},...D.pathCats];let ci='all';
const tabs=document.getElementById('cpTabs');tabs.innerHTML=cats.map((c,i)=>`<button type="button" role="tab" aria-selected="${i===0}" data-c="${c.id}">${esc(c.n)}</button>`).join('');
const short=t=>t.replace('Machine Learning','ML').replace('Forward Deployed','FDE');
const slug=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-');
const prev=document.getElementById('cpPrev'),next=document.getElementById('cpNext');
const nav=()=>{prev.disabled=rail.scrollLeft<4;next.disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-4};
function render(){rail.innerHTML=D.roles.filter(r=>ci==='all'||r.c===ci).map((r,i)=>`<a class="cpc t${i%4}" href="#" data-route="/roadmaps/${slug(r.t)}" aria-label="${esc(r.t)} roadmap, $${r.lo}K to $${r.hi}K per year"><div class="cpc-art" aria-hidden="true"><span><svg class="ic"><use href="#i-${IC[r.c]||'spark'}"/></svg></span></div><div class="cpc-b"><h3>${esc(r.t)}</h3><p>$${r.lo}K – $${r.hi}K / year</p></div></a>`).join('');rail.scrollLeft=0;requestAnimationFrame(nav)}
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;ci=b.dataset.c;tabs.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b));render()});
const step=d=>{const c=rail.querySelector('.cpc');rail.scrollBy({left:d*(c?c.offsetWidth+16:300),behavior:'smooth'})};
prev.addEventListener('click',()=>step(-1));next.addEventListener('click',()=>step(1));rail.addEventListener('scroll',nav,{passive:true});addEventListener('resize',nav);render();})();
