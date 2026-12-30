
(function(){const row=document.getElementById('hpRow');if(!row)return;let D;try{D=JSON.parse(document.getElementById('site-data').textContent)}catch(e){return}
const seen=new Set(),items=D.programmes.filter(p=>!seen.has(p.id)&&seen.add(p.id));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const clean=t=>t.replace(/^LIVE\s+/i,'').replace(/^Job-Ready\s+/i,'').replace(/\s+Fellowship$/i,'');
const li=(p,dup)=>`<li${dup?' aria-hidden="true"':''}><a href="#" data-route="/programmes/${esc(p.id)}"${dup?' tabindex="-1"':''} title="${esc(p.t)}">${esc(clean(p.t))}</a></li>`;
row.innerHTML=items.map(p=>li(p,0)).join('')+(matchMedia('(prefers-reduced-motion: reduce)').matches?'':items.map(p=>li(p,1)).join(''));})();
