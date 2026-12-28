
/* Animated wave menu (same behaviour as the other Ayonaire pages) */
(function(){var mb=document.getElementById('mBtn2'),mn=document.getElementById('mnav2');if(!mb||!mn)return;
var ps=[].slice.call(mn.querySelectorAll('.waves path')),N=8,DUR=820,PD=120,RD=240,raf=0,isOpen=false,tm=[],rm=matchMedia('(prefers-reduced-motion: reduce)');
function ez(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function draw(p,ys){var d='M 0 0 V '+ys[0].toFixed(2)+' ',s=100/(ys.length-1);for(var i=0;i<ys.length-1;i++){var x=s*(i+1),cx=x-s/2;d+='C '+cx.toFixed(2)+' '+ys[i].toFixed(2)+' '+cx.toFixed(2)+' '+ys[i+1].toFixed(2)+' '+x.toFixed(2)+' '+ys[i+1].toFixed(2)+' '}d+='V 0 Z';p.setAttribute('d',d)}
function run(open,done){cancelAnimationFrame(raf);N=Math.max(5,Math.min(12,Math.round(innerWidth/80)));var dl=[];for(var i=0;i<=N;i++)dl.push(Math.random()*RD);
 if(rm.matches){ps.forEach(function(p){draw(p,dl.map(function(){return open?100:0}))});done&&done();return}
 var t0=performance.now(),n=ps.length,total=(n-1)*PD+RD+DUR;
 (function f(now){var t=now-t0;ps.forEach(function(p,k){var o=open?k:(n-1-k),st=o*PD;draw(p,dl.map(function(d){var q=Math.min(1,Math.max(0,(t-st-d)/DUR));q=ez(q);return 100*(open?q:1-q)}))});if(t<total)raf=requestAnimationFrame(f);else done&&done()})(t0)}
function clr(){tm.forEach(clearTimeout);tm=[]}
function setOpen(o){if(o===isOpen)return;isOpen=o;clr();mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu');mn.setAttribute('aria-hidden',!o);
 if(o){document.body.classList.add('mlock');mn.classList.remove('closing');mn.classList.add('open');tm.push(setTimeout(function(){document.body.classList.add('mdark')},rm.matches?0:380));run(true);tm.push(setTimeout(function(){var f=mn.querySelector('.mi');f&&f.focus({preventScroll:true})},900))}
 else{mn.classList.remove('open');mn.classList.add('closing');tm.push(setTimeout(function(){run(false,function(){mn.classList.remove('closing');document.body.classList.remove('mlock')});tm.push(setTimeout(function(){document.body.classList.remove('mdark')},rm.matches?0:(ps.length-1)*PD+RD+DUR*.55))},rm.matches?0:260))}}
mb.addEventListener('click',function(){setOpen(!isOpen)});
addEventListener('keydown',function(e){if(e.key==='Escape'&&isOpen){setOpen(false);mb.focus()}});
[].forEach.call(mn.querySelectorAll('a'),function(a){a.addEventListener('click',function(){if((a.getAttribute('href')||'').charAt(0)==='#')setOpen(false)})});
addEventListener('resize',function(){if(innerWidth>1080&&isOpen)setOpen(false)});
ps.forEach(function(p){draw(p,[0,0])})})();
