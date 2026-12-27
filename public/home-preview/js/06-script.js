
(function(){const S=document.getElementById('challenges');if(!S||!document.getElementById('sx-data'))return;
const C=JSON.parse(document.getElementById('sx-data').textContent),tabs=S.querySelector('#sxCats'),list=S.querySelector('#sxList'),q=S.querySelector('#sxQ');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));let ci=0;
tabs.innerHTML=C.map((c,i)=>`<button type="button" role="tab" aria-selected="${i===0}" data-i="${i}"><span title="${esc(c.name)}">${esc(c.short||c.name)}</span><small>${c.items.length}</small></button>`).join('');
const row=(it,n,cat)=>`<li class="sx-row"><button type="button" class="sx-q" aria-expanded="false"><span class="sx-n">${String(n).padStart(2,'0')}</span><span class="sx-p">“${esc(it.p)}”</span><span class="sx-o" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M8 3v10M3 8h10"/></svg></span></button><div class="sx-a" hidden><div><span class="sx-k">${esc(it.k)}${cat?`<em>· ${esc(cat)}</em>`:''}</span><p class="sx-s"><b>Ayonaire:</b> ${esc(it.s)}</p></div></div></li>`;
function render(){const t=(q.value||'').trim().toLowerCase();let items,head,count;
 if(t){items=[];C.forEach(c=>c.items.forEach((it,j)=>{if((it.p+' '+it.k+' '+it.s).toLowerCase().includes(t))items.push(row(it,j+1,c.name))}));head='Search results';count=`${items.length} ${items.length===1?'match':'matches'} across all categories`;
  list.innerHTML=items.join('')||`<li class="sx-empty">No challenges match “${esc(q.value)}”. Try another word or pick a category.</li>`}
 else{const c=C[ci];head=c.head;count=`Category ${ci+1} of ${C.length} · ${c.items.length} challenges`;list.innerHTML=c.items.map((it,j)=>row(it,j+1)).join('')}
 S.querySelector('#sxHead').textContent=head;S.querySelector('#sxCount').textContent=count}
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;ci=+b.dataset.i;q.value='';tabs.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b));render()});
tabs.addEventListener('keydown',e=>{if(!/Arrow(Up|Down|Left|Right)/.test(e.key))return;e.preventDefault();const bs=[...tabs.querySelectorAll('button')];const k=(ci+(/Down|Right/.test(e.key)?1:-1)+bs.length)%bs.length;bs[k].click();bs[k].focus()});
let qt;q.addEventListener('input',()=>{clearTimeout(qt);qt=setTimeout(render,140)});
list.addEventListener('click',e=>{const b=e.target.closest('.sx-q');if(!b)return;const li=b.parentElement,on=!li.classList.contains('open');
 list.querySelectorAll('.sx-row.open').forEach(r=>{r.classList.remove('open');r.querySelector('.sx-q').setAttribute('aria-expanded','false');r.querySelector('.sx-a').hidden=true});
 if(on){li.classList.add('open');b.setAttribute('aria-expanded','true');li.querySelector('.sx-a').hidden=false}});
render();})();
