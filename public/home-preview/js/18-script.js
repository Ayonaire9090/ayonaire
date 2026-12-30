
(function(){const box=document.getElementById('cavGroups');if(!box)return;
let D;try{D=JSON.parse(document.getElementById('site-data').textContent)}catch(e){return}
const G=D.cav||[];if(!G.length)return;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ic=n=>`<svg class="ic"><use href="#i-${n}"/></svg>`;
let cur=0;
box.innerHTML=`<div class="cvt" role="tablist" aria-label="Cavaliers OS services">${G.map((g,i)=>`<button type="button" role="tab" aria-selected="${i===0}" data-i="${i}">${esc(g.g)}<small>${g.items.length}</small></button>`).join('')}</div><div class="cvg" role="tabpanel" id="cvGrid"></div>`;
const grid=box.querySelector('#cvGrid');
function render(){grid.dataset.n=G[cur].items.length;grid.innerHTML=G[cur].items.map((s,k)=>`<a class="cvc" style="--k:${k}" href="#" data-route="/cavaliers-os/${esc(s.t.toLowerCase().replace(/[^a-z0-9]+/g,'-'))}"><span class="ci">${ic(s.i)}</span><div><b>${esc(s.t)}</b><p>${esc(s.d)}</p></div><span class="cg" aria-hidden="true">${ic('arrow')}</span></a>`).join('')}
box.querySelector('.cvt').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cur=+b.dataset.i;box.querySelectorAll('.cvt button').forEach(x=>x.setAttribute('aria-selected',x===b));render()});
render();})();
