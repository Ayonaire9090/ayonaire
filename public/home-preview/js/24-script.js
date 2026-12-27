
(function(){const f=document.querySelector('.fx');if(!f)return;
f.querySelectorAll('.fx-col h3 button').forEach(b=>b.addEventListener('click',()=>{if(innerWidth>760)return;const c=b.closest('.fx-col'),o=!c.classList.contains('open');c.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}));
const w=f.querySelector('.fx-word');if(w&&'IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){w.classList.add('fx-anim');const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){w.classList.add('in');io.disconnect()}},{threshold:.25});io.observe(w)}})();
