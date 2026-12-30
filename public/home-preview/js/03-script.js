
(function(){const h=document.querySelector('.hero.hx'),m=h&&h.querySelector('.hmark');if(!m||matchMedia('(prefers-reduced-motion: reduce)').matches||!matchMedia('(hover:hover)').matches)return;
let r=0,ex=0,ey=0;h.addEventListener('pointermove',e=>{const b=h.getBoundingClientRect();ex=(e.clientX-b.left)/b.width*2-1;ey=(e.clientY-b.top)/b.height*2-1;if(!r)r=requestAnimationFrame(()=>{r=0;m.style.setProperty('--px',ex.toFixed(3));m.style.setProperty('--py',ey.toFixed(3))})});
h.addEventListener('pointerleave',()=>{m.style.setProperty('--px',0);m.style.setProperty('--py',0)})})();
