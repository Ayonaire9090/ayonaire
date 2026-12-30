
(function(){
/* highlight delay = after the last word lands */
const h=document.querySelector('.hc h1');if(h){const n=h.querySelectorAll('.w').length||12;h.style.setProperty('--bxd',(n*82+620+150)/1000+'s')}
/* rays: perspective lines fanning down from the top centre, streaks travelling along them */
const c=document.getElementById('hRays');if(!c)return;const x=c.getContext('2d');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const L=28,NS=80;let W=0,H=0,dpr=1,lines=[],st=[],raf=0,on=true;
function build(){lines=[];const cx=W/2,t=.18*W/2,a=.75*W/2;
 for(let r=0;r<L;r++){const n=r/(L-1)*2-1,o=cx+n*t,d=cx+n*a,pts=[];
  for(let e=0;e<=120;e++){const k=e/120;let px=o+(d-o)*k;px+=Math.pow(k,2.2)*n*(a-t)*4.8;px=Math.max(-W*.2,Math.min(W*1.2,px));pts.push([px,k*H])}lines.push(pts)}}
function at(i,p){const a=lines[i],f=(1-p)*(a.length-1),n=Math.floor(f),m=Math.min(n+1,a.length-1),l=f-n;return[a[n][0]+(a[m][0]-a[n][0])*l,a[n][1]+(a[m][1]-a[n][1])*l]}
function mk(){return{i:Math.floor(L*Math.random()),p:0,sp:.3+1.5*Math.random(),len:14+26*Math.random(),w:1.5+1.5*Math.random(),o:.22+.3*Math.random()}}
function size(){const b=c.parentElement.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2);W=b.width;H=b.height;c.width=W*dpr;c.height=H*dpr;c.style.width=W+'px';c.style.height=H+'px';x.setTransform(dpr,0,0,dpr,0,0);build()}
function draw(){x.clearRect(0,0,W,H);x.lineWidth=1.2;x.strokeStyle='rgba(240,100,30,.12)';
 for(const p of lines){x.beginPath();x.moveTo(p[0][0],p[0][1]);for(let k=1;k<p.length;k++)x.lineTo(p[k][0],p[k][1]);x.stroke()}
 for(const s of st){const t=at(s.i,s.p),q=at(s.i,Math.max(0,s.p-s.len/H));let o=1;if(s.p<.08)o=s.p/.08;if(s.p>.88)o=(1-s.p)/.12;
  x.beginPath();x.moveTo(q[0],q[1]);x.lineTo(t[0],t[1]);x.strokeStyle=`rgba(240,100,30,${s.o*Math.max(0,Math.min(1,o))})`;x.lineWidth=s.w;x.lineCap='butt';x.stroke()}}
function tick(){if(!on)return;for(let e=0;e<st.length;e++){const s=st[e];s.p+=s.sp*(1+2*s.p)/H;if(s.p>1)st[e]=mk()}draw();raf=requestAnimationFrame(tick)}
size();st=Array.from({length:NS},()=>{const s=mk();s.p=Math.random();return s});draw();
setTimeout(()=>c.classList.add('on'),300);
if(!RM){raf=requestAnimationFrame(tick);
 if('IntersectionObserver' in window)new IntersectionObserver(e=>{on=e[0].isIntersecting;cancelAnimationFrame(raf);if(on)raf=requestAnimationFrame(tick)},{threshold:.05}).observe(c.parentElement)}
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{size();draw()},150)});
})();
