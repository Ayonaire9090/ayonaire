
(function(){const tray=document.getElementById('imTray');if(!tray)return;const T=[...tray.children];let cur=2,timer=0,seen=new Set();
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const set=i=>{cur=i;T.forEach((t,k)=>t.classList.toggle('on',k===i));const f=T[i].querySelector('.im-fig');if(!seen.has(i)&&window.odo&&!RM){seen.add(i);window.odo(f)}};
const run=()=>{clearInterval(timer);if(RM)return;timer=setInterval(()=>set((cur+1)%T.length),2600)};
T.forEach((t,i)=>{t.addEventListener('mouseenter',()=>{clearInterval(timer);set(i)});t.addEventListener('focus',()=>{clearInterval(timer);set(i)})});
tray.addEventListener('mouseleave',run);
if('IntersectionObserver' in window){const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){set(cur);run()}else clearInterval(timer)},{threshold:.35});io.observe(tray)}else set(cur);})();
