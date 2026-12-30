
(function(){const els=[...document.querySelectorAll('.rvm-n')];if(!els.length)return;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt=(v,d)=>d?v.toFixed(d):Math.round(v).toString();
function run(e){const v=+e.dataset.v,d=+(e.dataset.d||0),t0=performance.now(),D=1400;
 (function f(now){const p=Math.min(1,(now-t0)/D),k=1-Math.pow(1-p,3);e.textContent=fmt(v*k,d);if(p<1)requestAnimationFrame(f)})(t0)}
if(RM||!('IntersectionObserver' in window))return;
els.forEach(e=>e.textContent=fmt(0,+(e.dataset.d||0)));
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){io.unobserve(x.target);run(x.target)}}),{threshold:.6});
els.forEach(e=>io.observe(e));})();
