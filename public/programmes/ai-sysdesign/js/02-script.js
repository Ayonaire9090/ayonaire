
{
const D=JSON.parse(document.getElementById('data').textContent);
const months=D.map(a=>a.when);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let A=0,M=0;
try{const s=JSON.parse(localStorage.getItem('sysd17-curr')||'{}');if(D[s.a]){A=s.a;M=Math.max(0,Math.min(s.m||0,D[A].modules.length))}}catch(e){}
const mq=matchMedia('(max-width:860px)');
const acts=document.getElementById('acts'),intro=document.getElementById('actintro'),list=document.getElementById('list'),det=document.getElementById('detail');

function save(){try{localStorage.setItem('sysd17-curr',JSON.stringify({a:A,m:M}))}catch(e){}}
function items(a){return [...a.modules.map(m=>({m})),...(a.capstone?[{cap:a.capstone}]:[])]}

function detailHTML(a,i){
 const it=items(a)[i],n=items(a).length;
 const prev=i>0?items(a)[i-1]:(A>0?null:null),next=i<n-1?items(a)[i+1]:null;
 const lab=x=>x.m?`Module ${esc(x.m.n)}`:`ACT ${esc(a.n)} ${esc(x.cap.kind.toLowerCase())}`,tit=x=>x.m?esc(x.m.title):esc(x.cap.title);
 const pn=`<div class="pn">${i>0?`<button data-go="${i-1}">← Previous: ${lab(items(a)[i-1])}<span>${tit(items(a)[i-1])}</span></button>`:''}${next?`<button data-go="${i+1}">Next: ${lab(next)} →<span>${tit(next)}</span></button>`:(A<D.length-1?`<button data-act="${A+1}">Next: ACT ${esc(D[A+1].n)} →<span>${esc(D[A+1].title)}</span></button>`:'')}</div>`;
 if(it.cap){
  return `<div class="cap"><p class="kick">ACT ${esc(a.n)} ${esc(it.cap.kind.toLowerCase())} · ${months[A]}</p><p class="ct">${esc(it.cap.title)}</p>${it.cap.text.map(t=>/^Capstone \d+ — /.test(t)?`<p class="ct">${esc(t)}</p>`:`<p>${esc(t)}</p>`).join('')}</div>${pn}`;
 }
 const m=it.m;
 return `<p class="kick">Module ${esc(m.n)} · ACT ${esc(a.n)}</p>
 <h4>${esc(m.title)}</h4><p class="intro">${esc(m.intro)}</p>
 <h5>What you'll learn</h5>
 <ul class="groups">${m.groups.map((g,k)=>`<li><button aria-expanded="false" aria-controls="g${m.n}-${k}"><span><span class="gt">${esc(g.t)}</span><span class="tz">${esc(g.items.slice(0,3).join(', '))}${g.items.length>3?` and ${g.items.length-3} more`:''}</span></span><span class="pm" aria-hidden="true">+</span></button><ul id="g${m.n}-${k}">${g.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></li>`).join('')}</ul>
  ${m.papers.length?`<h5>${esc(m.papT)}</h5><ul class="papers">${m.papers.map(p=>`<li>${esc(p)}</li>`).join('')}</ul>`:''}${m.focus?`<h5>${esc(m.focT||'Research focus')}</h5><p class="focus">${esc(m.focus)}</p>`:''}
<h5>Tools used</h5><ul class="tools">${m.tools.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
 ${m.fw.length?`<h5>Professional frameworks</h5><ul class="tools fw">${m.fw.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}
 <div class="hands"><h5>Assignment</h5>${m.hands.map(p=>`<p>${esc(p)}</p>`).join('')}</div>
 ${m.proj.length?`<div class="iproj"><h5>${esc(m.projT)}</h5><ul>${m.proj.map(p=>`<li>${esc(p)}</li>`).join('')}</ul></div>`:''}
 ${m.ev.length?`<h5>Portfolio evidence</h5><ul class="evid">${m.ev.map(p=>`<li>${esc(p)}</li>`).join('')}</ul>`:''}${m.notes.map(p=>`<p class="mnote">${esc(p)}</p>`).join('')}${pn}`;
}

function render(focusList){
 const a=D[A];
 acts.innerHTML=D.map((x,k)=>`<button role="tab" id="act${k}" aria-selected="${k===A}" data-act="${k}"><small>ACT ${esc(x.n)} · ${months[k]}</small><b>${esc(x.short)}</b></button>`).join('');
 intro.innerHTML=`<h3>${esc(a.title)}</h3><p><span class="am">${esc(a.meta)}</span>${esc(a.intro)}</p>`;
 const its=items(a);
 list.innerHTML=its.map((x,k)=>{
  const btn=x.m?`<button class="mod" role="listitem" data-go="${k}" aria-current="${k===M}"><span class="no">Module <em>${esc(String(+x.m.n))}</em></span><span class="t">${esc(x.m.title)}</span></button>`
   :`<button class="mod cap" role="listitem" data-go="${k}" aria-current="${k===M}"><span class="no"><em>${esc(x.cap.kind)}</em></span><span class="t">${esc(x.cap.title)}</span></button>`;
  return btn+(mq.matches&&k===M?`<div class="detail">${detailHTML(a,k)}</div>`:'');
 }).join('');
 det.innerHTML=mq.matches?'':detailHTML(a,M);
 det.scrollTop=0;
 save();
}
function go(i,scroll){M=i;render();if(mq.matches){const b=list.querySelector(`[data-go="${i}"]`);if(scroll&&b)b.scrollIntoView({block:'start'})}else{const b=list.querySelector('[aria-current=true]');if(b)b.scrollIntoView({block:'nearest'})}}
document.addEventListener('click',e=>{
 const g=e.target.closest('.groups button');if(g){g.setAttribute('aria-expanded',g.getAttribute('aria-expanded')!=='true');return}
 const t=e.target.closest('[data-act]');if(t&&(acts.contains(t)||t.closest('.pn'))){A=+t.dataset.act;M=0;render();if(t.closest('.pn'))document.getElementById('acts').scrollIntoView({block:'start'});return}
 const b=e.target.closest('[data-go]');if(b){const i=+b.dataset.go;if(mq.matches&&i===M&&!b.closest('.pn')){M=-1;render();return}go(i,!!b.closest('.pn'))}
});
acts.addEventListener('keydown',e=>{if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;A=(A+(e.key==='ArrowRight'?1:D.length-1))%D.length;M=0;render();document.getElementById('act'+A).focus()});
mq.addEventListener('change',()=>{if(M<0)M=0;render()});
render();

/* dotted globe */
const cv=document.getElementById('globe'),cx=cv.getContext('2d');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pts=[];for(let i=0;i<34;i++){const lat=-Math.PI/2+Math.PI*(i+.5)/34,r=Math.cos(lat),n=Math.max(8,Math.round(110*r));for(let j=0;j<n;j++)pts.push([lat,2*Math.PI*j/n])}
let W=0,H=0,rot=0,vis=true;
function size(){const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)}
function draw(){
 cx.clearRect(0,0,W,H);
 const R=W*.42,ox=W/2,oy=H*.62+R*.55,tilt=-.55,ct=Math.cos(tilt),st=Math.sin(tilt);
 for(const [lat,lon] of pts){
  const l=lon+rot,x=Math.cos(lat)*Math.sin(l),y=Math.sin(lat),z=Math.cos(lat)*Math.cos(l);
  const y2=y*ct-z*st,z2=y*st+z*ct;if(z2<-.05)continue;
  const px=ox+x*R,py=oy+y2*R;if(py<-4||py>H+4)continue;
  const a=Math.min(1,.18+z2*.85);cx.fillStyle=`rgba(240,100,30,${a*.42})`;
  const s=.6+z2*1.2;cx.fillRect(px,py,s,s);
 }
}
const ro=new ResizeObserver(()=>{size();draw()});ro.observe(cv);
const io=new IntersectionObserver(es=>{vis=es[0].isIntersecting});io.observe(cv);
function tick(){if(vis){rot+=.0012;draw()}requestAnimationFrame(tick)}
if(!still)requestAnimationFrame(tick);
}

{
/* show more / show fewer, read more, see more */
document.querySelectorAll('.reveal').forEach(b=>{
  b.addEventListener('click',()=>{
    const t=document.getElementById(b.getAttribute('aria-controls'));if(!t)return;
    const open=b.getAttribute('aria-expanded')!=='true';
    b.setAttribute('aria-expanded',open);
    b.querySelector('span').textContent=open?b.dataset.open:b.dataset.closed;
    if(t.hasAttribute('data-limit'))t.classList.toggle('open',open);else t.hidden=!open;
    if(!open&&t.hasAttribute('data-limit')){const r=t.getBoundingClientRect();if(r.top<0)t.scrollIntoView({block:'start'})}
  });
});
/* horizontal rails */
document.querySelectorAll('[data-rail]').forEach(r=>{
  const tr=r.querySelector('.track');
  r.querySelectorAll('.railnav button').forEach(b=>b.addEventListener('click',()=>{
    tr.scrollBy({left:(+b.dataset.dir)*tr.clientWidth*.9,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  }));
});
/* faq tabs */
const tabs=[...document.querySelectorAll('.faqtabs [role=tab]')];
function pick(i,focus){tabs.forEach((t,j)=>{const on=i===j;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!on});if(focus)tabs[i].focus()}
tabs.forEach((t,i)=>{t.addEventListener('click',()=>pick(i));t.addEventListener('keydown',e=>{
  const k=e.key;let n=-1;
  if(k==='ArrowDown'||k==='ArrowRight')n=(i+1)%tabs.length;else if(k==='ArrowUp'||k==='ArrowLeft')n=(i-1+tabs.length)%tabs.length;else if(k==='Home')n=0;else if(k==='End')n=tabs.length-1;
  if(n>=0){e.preventDefault();pick(n,true)}
})});
}

