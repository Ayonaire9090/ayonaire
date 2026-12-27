(function(){
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
// header
var hd=$('#hd');addEventListener('scroll',function(){hd&&hd.classList.toggle('sc',scrollY>8)},{passive:true});
var mb=$('#menuBtn'),mn=$('#mnav');
if(mb&&mn){var ps=$$('.waves path',mn),N=8,DUR=780,PD=95,RD=170,raf=0,busy=false,isOpen=false,tm=[];
var rm=matchMedia('(prefers-reduced-motion: reduce)');
function ez(t){return t<.5?8*t*t*t*t:1-Math.pow(-2*t+2,4)/2}
function draw(p,ys){var n=ys.length-1,s=100/n,P=function(i){i=Math.max(0,Math.min(n,i));return[s*i,ys[i]]},d='M 0 0 V '+ys[0].toFixed(2)+' ';for(var i=0;i<n;i++){var a=P(i-1),b=P(i),c=P(i+1),e=P(i+2),x1=b[0]+(c[0]-a[0])/6,y1=b[1]+(c[1]-a[1])/6,x2=c[0]-(e[0]-b[0])/6,y2=c[1]-(e[1]-b[1])/6;d+='C '+x1.toFixed(2)+' '+y1.toFixed(2)+' '+x2.toFixed(2)+' '+y2.toFixed(2)+' '+c[0].toFixed(2)+' '+c[1].toFixed(2)+' '}d+='V 0 Z';p.setAttribute('d',d)}
function run(open,done){cancelAnimationFrame(raf);var dl=[];for(var i=0;i<=N;i++)dl.push(RD*(1-Math.sin(Math.PI*i/N)));
 if(rm.matches){ps.forEach(function(p){draw(p,dl.map(function(){return open?100:0}))});done&&done();return}
 var t0=performance.now(),n=ps.length,total=(n-1)*PD+RD+DUR;
 (function f(now){var t=now-t0;ps.forEach(function(p,k){var o=open?k:(n-1-k),st=o*PD;draw(p,dl.map(function(d){var q=Math.min(1,Math.max(0,(t-st-d)/DUR));q=ez(q);return 100*(open?q:1-q)}))});
 if(t<total)raf=requestAnimationFrame(f);else done&&done()})(t0)}
function clr(){tm.forEach(clearTimeout);tm=[]}
function setOpen(o){if(o===isOpen)return;isOpen=o;clr();mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu');mn.setAttribute('aria-hidden',!o);
 if(o){document.body.classList.add('mlock');mn.classList.remove('closing');mn.classList.add('open');tm.push(setTimeout(function(){document.body.classList.add('mdark')},rm.matches?0:380));run(true);tm.push(setTimeout(function(){var f=$('.mi',mn);f&&f.focus({preventScroll:true})},900))}
 else{mn.classList.remove('open');mn.classList.add('closing');tm.push(setTimeout(function(){run(false,function(){mn.classList.remove('closing');document.body.classList.remove('mlock')});tm.push(setTimeout(function(){document.body.classList.remove('mdark')},rm.matches?0:(ps.length-1)*PD+RD+DUR*.55))},rm.matches?0:260))}}
mb.addEventListener('click',function(){setOpen(!isOpen)});
addEventListener('keydown',function(e){if(e.key==='Escape'&&isOpen){setOpen(false);mb.focus()}});
$$('a',mn).forEach(function(a){a.addEventListener('click',function(){if(a.getAttribute('href').charAt(0)==='#')setOpen(false)})});
addEventListener('resize',function(){if(innerWidth>1080&&isOpen)setOpen(false)});
ps.forEach(function(p){draw(p,[0,0])})}
var bx=$('#barX');if(bx)bx.addEventListener('click',function(){bx.closest('.bar').remove()});
// reveal
var rv=$$('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});rv.forEach(function(e){io.observe(e)})}else rv.forEach(function(e){e.classList.add('in')});
// stagger children
$$('[data-stag]').forEach(function(g){Array.prototype.forEach.call(g.children,function(c,i){c.style.transitionDelay=(i%4)*70+'ms'})});
// teaser rows / faq (single open within a group)
function tog(btnSel,itemSel,single){$$(btnSel).forEach(function(b){b.addEventListener('click',function(){var it=b.closest(itemSel),grp=it.parentNode,o=!it.classList.contains('open');if(single)$$(itemSel,grp).forEach(function(x){if(x!==it){x.classList.remove('open');var bb=$('button',x);bb&&bb.setAttribute('aria-expanded','false')}});it.classList.toggle('open',o);b.setAttribute('aria-expanded',o)})})}
tog('.row>button','.row',false);tog('.qa>button','.qa',true);
$$('.area .xp').forEach(function(b){b.addEventListener('click',function(){var a=b.closest('.area'),o=!a.classList.contains('open');a.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.querySelector('span').textContent=o?'Show less':'See specialisations'})});
// show more (faq / industries / pricing lists)
$$('[data-more]').forEach(function(b){var t=document.getElementById(b.getAttribute('data-more'));b.addEventListener('click',function(){var o=!t.classList.contains('all');t.classList.toggle('all',o);$$('[data-x]',t).forEach(function(x){x.hidden=!o});b.querySelector('span').textContent=o?b.getAttribute('data-less'):b.getAttribute('data-label');b.setAttribute('aria-expanded',o)})});
$$('.price .tgl').forEach(function(b){b.addEventListener('click',function(){var p=b.closest('.price'),o=!p.classList.contains('allopen');p.classList.toggle('allopen',o);b.querySelector('span').textContent=o?'Show fewer':b.getAttribute('data-label');b.setAttribute('aria-expanded',o)})});
// sliders
$$('.slider').forEach(function(s){var t=$('.strack',s),p=$('[data-prev]',s),n=$('[data-next]',s);if(!t)return;function st(){var m=t.scrollWidth-t.clientWidth-4;if(p)p.disabled=t.scrollLeft<=4;if(n)n.disabled=t.scrollLeft>=m}
function step(){var c=t.firstElementChild;return c?c.getBoundingClientRect().width+22:300}
p&&p.addEventListener('click',function(){t.scrollBy({left:-step(),behavior:'smooth'})});n&&n.addEventListener('click',function(){t.scrollBy({left:step(),behavior:'smooth'})});t.addEventListener('scroll',st,{passive:true});addEventListener('resize',st);setTimeout(st,60)});
// catalogue filters
$$('[data-cat]').forEach(function(root){var items=$$('[data-item]',root),state={},q='';var cnt=$('[data-count]',root),emp=$('.empty',root),lim=+(root.getAttribute('data-limit')||0),moreB=$('[data-showall]',root),showAll=false;
function apply(){var vis=0;items.forEach(function(it){var ok=true;for(var k in state){var v=state[k];if(v&&v!=='all'){var have=(it.getAttribute('data-'+k)||'').split(' ');if(have.indexOf(v)<0)ok=false}}if(q&&it.textContent.toLowerCase().indexOf(q)<0)ok=false;if(ok){vis++;it.hidden=lim&&!showAll&&vis>lim}else it.hidden=true});if(cnt)cnt.textContent=vis;if(emp)emp.classList.toggle('show',vis===0);if(moreB)moreB.hidden=!lim||showAll||vis<=lim;var tr=$('.strack',root);if(tr){tr.scrollLeft=0;tr.dispatchEvent(new Event('scroll'))}}
$$('[data-f]',root).forEach(function(g){var k=g.getAttribute('data-f');if(g.tagName==='SELECT'){g.addEventListener('change',function(){state[k]=g.value;apply()})}else{$$('button',g).forEach(function(b){b.addEventListener('click',function(){$$('button',g).forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');state[k]=b.getAttribute('data-v');apply()})})}});
var qi=$('[data-q]',root);qi&&qi.addEventListener('input',function(){q=qi.value.trim().toLowerCase();apply()});
moreB&&moreB.addEventListener('click',function(){showAll=true;apply()});apply()});
// featured tabs
$$('.ftabs').forEach(function(tl){var bs=$$('button',tl);bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.setAttribute('aria-selected','false');document.getElementById(x.getAttribute('aria-controls')).hidden=true});b.setAttribute('aria-selected','true');document.getElementById(b.getAttribute('aria-controls')).hidden=false})})});
// billing toggle
$$('[data-bill]').forEach(function(g){$$('button',g).forEach(function(b){b.addEventListener('click',function(){$$('button',g).forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');var y=b.getAttribute('data-v')==='y';$$('[data-m]').forEach(function(e){e.textContent=y?e.getAttribute('data-y'):e.getAttribute('data-m')});$$('[data-per]').forEach(function(e){e.textContent=y?'/ year':'/ month'});$$('[data-sv]').forEach(function(e){e.textContent=y?e.getAttribute('data-sv'):'Or save with annual billing.'})})})});
// form
$$('form.frm').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();if(!f.reportValidity())return;f.classList.add('sent');var ok=$('.ok',f);ok&&ok.scrollIntoView({behavior:'smooth',block:'center'})})});
})();
