
/* Blend every section boundary: the top of each section fades in from the colour the previous one ends with */
(function(){
const main=document.querySelector('main')||document.body;
const bodyC=[255,255,255];
const rgbs=s=>(s.match(/rgba?\([^)]*\)/g)||[]).map(c=>c.match(/[\d.]+/g).map(Number));
const solid=c=>c&&!(c.length===4&&c[3]===0);
function ends(el){const s=getComputedStyle(el);const g=rgbs(s.backgroundImage).filter(solid);const bg=rgbs(s.backgroundColor)[0];
 const base=solid(bg)?bg.slice(0,3):bodyC;
 if(g.length&&/linear-gradient/.test(s.backgroundImage))return[g[0].slice(0,3),g[g.length-1].slice(0,3)];
 if(g.length)return[g[0].slice(0,3),g[g.length-1].slice(0,3)];
 return[base,base]}
const lum=c=>(0.299*c[0]+0.587*c[1]+0.114*c[2])/255;
const mix=(a,b,t)=>'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join(',')+')';
function run(){
 document.querySelectorAll('.sec-blend').forEach(e=>e.remove());
 const secs=[...main.children].filter(e=>e.tagName==='SECTION'&&e.offsetHeight&&getComputedStyle(e).position!=='fixed');
 const mob=innerWidth<=760;
 for(let i=1;i<secs.length;i++){
  const a=ends(secs[i-1])[1],el=secs[i],b=ends(el)[0];
  const d=Math.max(...a.map((v,k)=>Math.abs(v-b[k])));if(d<4)continue;
  const big=Math.abs(lum(a)-lum(b))>.35;if(big)continue;
  const H=big?(mob?170:220):(mob?120:170);
  const cs=getComputedStyle(el);if(cs.position==='static')el.style.position='relative';el.style.isolation='isolate';
  if(big){const pt=parseFloat(cs.paddingTop);const need=H+(mob?44:64);if(pt<need&&!el.dataset.ptBoost){el.dataset.ptBoost=1;el.style.setProperty('padding-top',need+'px','important')}}
  const stops=[0,.08,.2,.36,.54,.72,.88,1].map(t=>{const e=t*t*(3-2*t);return mix(a,b,e)+' '+Math.round(t*100)+'%'}).join(',');
  const d2=document.createElement('div');d2.className='sec-blend';d2.setAttribute('aria-hidden','true');d2.style.height=H+'px';d2.style.background='linear-gradient(180deg,'+stops+')';
  el.prepend(d2)}
}
let w=innerWidth;run();addEventListener('load',run);addEventListener('resize',()=>{if(Math.abs(innerWidth-w)>40){w=innerWidth;run()}});
})();
