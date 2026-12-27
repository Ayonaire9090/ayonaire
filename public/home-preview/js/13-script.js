
(function(){const S=document.getElementById('faq'),list=document.getElementById('fqList');if(!list)return;
const C=JSON.parse(document.getElementById('fq-data').textContent),T=document.getElementById('fqTabs'),Q=document.getElementById('fqQ');let ci=0;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
T.innerHTML=C.map((c,i)=>`<button type="button" role="tab" aria-selected="${i===0}" data-i="${i}" title="${esc(c.n)}">${esc(c.s)}<small>${c.q.length}</small></button>`).join('');
const PL='<svg viewBox="0 0 16 16"><path d="M8 3v10M3 8h10"/></svg>';
const row=(x,n,cat)=>`<li class="fq2-row"><button type="button" class="fq2-q" aria-expanded="false"><span class="fq2-n">${String(n).padStart(2,'0')}</span><span class="fq2-t">${esc(x.q)}${cat?`<small>${esc(cat)}</small>`:''}</span><span class="fq2-o" aria-hidden="true">${PL}</span></button><div class="fq2-a" hidden><p>${esc(x.a)}</p></div></li>`;
function render(){const t=(Q.value||'').trim().toLowerCase();
 if(t){const r=[];C.forEach(c=>c.q.forEach(x=>{if((x.q+' '+x.a).toLowerCase().includes(t))r.push(row(x,r.length+1,c.n))}));list.innerHTML=r.join('')||`<li class="fq2-empty">No questions match “${esc(Q.value)}”. Try another word, or ask a career advisor below.</li>`;document.getElementById('fqStat').textContent=`${r.length} ${r.length===1?'result':'results'} across all categories`}
 else{list.innerHTML=C[ci].q.map((x,j)=>row(x,j+1)).join('');document.getElementById('fqStat').textContent=`${C[ci].n} · ${C[ci].q.length} questions`;const f=list.querySelector('.fq2-row');f&&open(f,true)}}
const open=(li,on)=>{li.classList.toggle('open',on);li.querySelector('.fq2-q').setAttribute('aria-expanded',on);li.querySelector('.fq2-a').hidden=!on};
list.addEventListener('click',e=>{const b=e.target.closest('.fq2-q');if(!b)return;const li=b.parentElement,on=!li.classList.contains('open');list.querySelectorAll('.fq2-row.open').forEach(r=>open(r,false));if(on)open(li,true)});
T.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;ci=+b.dataset.i;Q.value='';T.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b));render()});
let qt;Q.addEventListener('input',()=>{clearTimeout(qt);qt=setTimeout(render,140)});render();})();
