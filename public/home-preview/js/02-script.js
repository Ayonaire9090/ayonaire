
(function(){const h=document.querySelector('.hero.hx');if(!h||matchMedia('(prefers-reduced-motion: reduce)').matches||!matchMedia('(hover:hover)').matches)return;
const cols=[...h.querySelectorAll('.hgrid i')];let cur=-1,r=0,x=0;
const upd=()=>{r=0;let k=-1;cols.forEach((c,i)=>{if(!c.offsetParent)return;const b=c.getBoundingClientRect();if(x>=b.left&&x<b.right)k=i});if(k!==cur){cols[cur]&&cols[cur].classList.remove('on');cols[k]&&cols[k].classList.add('on');cur=k}};
h.addEventListener('pointermove',e=>{x=e.clientX;if(!r)r=requestAnimationFrame(upd)});
h.addEventListener('pointerleave',()=>{cols[cur]&&cols[cur].classList.remove('on');cur=-1});})();
